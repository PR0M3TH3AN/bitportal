/**
 * `/carry/`: a visitor's things handed from BitPortal's old address to its new one, once, in their own browser
 * (docs/plans/move-to-bitportal-network.md, "The carry"; the owner, 2026-12-05: "bitportal.network is the main one going
 * forward"). Nothing goes to any server. The same page at both addresses, three quick loads:
 *
 *   1. at the new address (`#to=`): a one-time key pair, its private half kept in this tab only; BitLogin's frame here
 *      makes its own one-time key (`carryReady`). On to the old address with both public halves.
 *   2. at the old address (`#k=`): what BitPortal keeps here, sealed to the first; the guest, sealed by BitLogin's frame
 *      here to the second (`carrySeal`). On to the new address with the two boxes.
 *   3. at the new address (`#box=`): BitPortal's box opened and written only where nothing is kept yet; the guest's
 *      opened and kept by BitLogin's frame (`carryOpen`). Then once through our worlds' own carries: the Agent
 *      Playground and the Starter Home each on its own, then the kit's chain through the rest (`nextHop`), each coming
 *      back here, and on to where they were going.
 *
 * The address bar and history only ever hold public halves and sealed boxes, and each is taken off the address at once.
 * BitPortal never sees the guest's key: only BitLogin's two frames can open what they seal. A guest that can't be
 * carried yet stays at the old address, as does everything else of theirs, rather than be lost (the owner's answer):
 * the old address is told so, and this tab stays there.
 */
import { toLocal } from "@nswp/core";
import { signInAddress } from "../shared/session.js";
import { carried, CARRIED_KEY, HOPS, LATER_KEY, MOVED_FROM, movedTo, nextHop } from "../shared/moved.js";

const KEY = "bitportal:carry-key";
const say = (words: string): void => void ((document.getElementById("carry-says") as HTMLElement).textContent = words);
const b64 = (bytes: ArrayBuffer | Uint8Array): string => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (text: string): Uint8Array<ArrayBuffer> => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const ECDH = { name: "ECDH", namedCurve: "P-256" } as const;

/** Only a path of this site's: never somewhere else by way of the `to` a link carries. */
const pathOnly = (to: string | null): string => (to && to.startsWith("/") && !to.startsWith("//") && !to.includes("\\") ? to : "/");

/** gzip, and back: BitPortal's things are mostly the same few words again and again. */
const squeeze = async (text: string): Promise<Uint8Array<ArrayBuffer>> => new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
const unsqueeze = async (bytes: Uint8Array<ArrayBuffer>): Promise<string> => new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();

/** The shared key for one box, from one side's private half and the other's public one. */
const boxKey = (privateKey: CryptoKey, publicRaw: Uint8Array<ArrayBuffer>): Promise<CryptoKey> =>
  crypto.subtle.importKey("raw", publicRaw, ECDH, false, []).then((pub) => crypto.subtle.deriveKey({ name: "ECDH", public: pub }, privateKey, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]));

/** What this address keeps that is carried (moved.ts, `carried`), sealed to `to` (a public half, raw P-256). */
async function sealThings(to: Uint8Array<ArrayBuffer>): Promise<string> {
  const keys: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && carried(k)) keys[k] = localStorage.getItem(k) ?? "";
  }
  const mine = await crypto.subtle.generateKey(ECDH, true, ["deriveKey"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const shut = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await boxKey(mine.privateKey, to), await squeeze(JSON.stringify({ v: 1, keys })));
  return [b64(await crypto.subtle.exportKey("raw", mine.publicKey)), b64(iv), b64(shut)].join(".");
}

/** Open a box sealed to this tab's one-time key, and write what is in it only where nothing is kept yet. */
async function openThings(box: string): Promise<number> {
  const kept = sessionStorage.getItem(KEY);
  if (!kept) throw new Error("no key");
  const privateKey = await crypto.subtle.importKey("jwk", JSON.parse(kept) as JsonWebKey, ECDH, false, ["deriveKey"]);
  const [from, iv, shut] = box.split(".");
  if (!from || !iv || !shut) throw new Error("not a box");
  const open = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await boxKey(privateKey, unb64(from)), unb64(shut));
  const got = JSON.parse(await unsqueeze(new Uint8Array(open))) as { v?: unknown; keys?: Record<string, unknown> };
  if (got.v !== 1 || !got.keys || typeof got.keys !== "object") throw new Error("not a box");
  let wrote = 0;
  for (const [k, value] of Object.entries(got.keys)) {
    if (!carried(k) || typeof value !== "string" || localStorage.getItem(k) !== null) continue;
    localStorage.setItem(k, value);
    wrote++;
  }
  return wrote;
}

/**
 * BitLogin's signer, framed by this page alone, asked one thing (BitLogin's `carryReady`, `carrySeal`, `carryOpen`). Its
 * answer, or a refusal with BitLogin's reason (`address`, `none`, `taken`, `slow`, `expired`, `box`), or `quiet` where it
 * never answers: a sign-in address that doesn't know the carry yet.
 */
async function askSigner(ask: Record<string, unknown>): Promise<{ ok: true; said: Record<string, unknown> } | { ok: false; why: string }> {
  const at = new URL(await toLocal(signInAddress())).origin;
  const frame = document.createElement("iframe");
  frame.src = `${at}/signer/`;
  frame.title = "BitLogin signer";
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.className = "carry-signer";
  const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  return new Promise((done) => {
    const end = (got: { ok: true; said: Record<string, unknown> } | { ok: false; why: string }) => {
      clearTimeout(timer);
      removeEventListener("message", heard);
      frame.remove();
      done(got);
    };
    const timer = setTimeout(() => end({ ok: false, why: "quiet" }), 12000);
    const heard = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow || e.origin !== at) return;
      const m = e.data as { nswp?: unknown; v?: unknown; t?: unknown; id?: unknown; why?: unknown } | null;
      if (!m || m.nswp !== "nswp-signer" || m.v !== 1) return;
      if (m.t === "ready") return void frame.contentWindow?.postMessage({ nswp: "nswp-signer", v: 1, id, ...ask }, at);
      if (m.id !== id) return;
      if (m.t === "refused") end({ ok: false, why: typeof m.why === "string" ? m.why : "refused" });
      else end({ ok: true, said: m as Record<string, unknown> });
    };
    addEventListener("message", heard);
    document.body.append(frame);
  });
}

/** Back to the old address, to stay there for now in this tab, nothing of theirs lost. */
const stayAtOld = (to: string): void => location.replace(`${MOVED_FROM}/carry/#${new URLSearchParams({ undo: "1", to })}`);

async function run(): Promise<void> {
  const said = new URLSearchParams(location.hash.replace(/^#/, ""));
  // Back from one of our worlds carried on its own (`nextHop`): on to the next, from what this page's own list names.
  const asked = new URLSearchParams(location.search);
  history.replaceState(null, "", location.pathname);
  if (asked.has("hops") && movedTo() && location.origin !== MOVED_FROM) return location.replace(nextHop((asked.get("hops") ?? "").split(","), pathOnly(asked.get("to"))));
  const to = pathOnly(said.get("to"));
  const newAddress = movedTo();
  if (!newAddress) return location.replace(to);
  const atOld = location.origin === MOVED_FROM;

  if (atOld && said.get("undo") === "1") {
    // The new address couldn't take it: this tab stays here, and the next visit tries again.
    localStorage.removeItem(CARRIED_KEY);
    sessionStorage.setItem(LATER_KEY, "1");
    return location.replace(to);
  }
  if (atOld && said.get("k")) {
    // 2. Here at the old address: seal BitPortal's things, and ask BitLogin to seal the guest.
    say("Packing your things…");
    const box = await sealThings(unb64(said.get("k")!));
    const bl = said.get("bl");
    const guest = bl ? await askSigner({ t: "carrySeal", to: bl }) : ({ ok: false, why: "quiet" } as const);
    const sealed = guest.ok ? guest.said.sealed : null;
    // No guest here (`none`): nothing of BitLogin's to carry. Sealed: it goes too. Anything else (BitLogin can't carry
    // yet, or not just now): they stay here, guest and all, rather than lose it. The next visit tries again.
    if (!guest.ok && guest.why !== "none") {
      sessionStorage.setItem(LATER_KEY, "1");
      return location.replace(to);
    }
    localStorage.setItem(CARRIED_KEY, String(Date.now()));
    const next = new URLSearchParams({ box, to, ...(sealed && typeof sealed === "object" ? { guest: JSON.stringify(sealed) } : {}) });
    return location.replace(`${newAddress}/carry/#${next}`);
  }
  if (!atOld && said.get("box")) {
    // 3. Here at the new address: open BitPortal's box, and have BitLogin open the guest's.
    say("Unpacking…");
    try {
      await openThings(said.get("box")!);
      const guest = said.get("guest");
      if (guest) {
        const opened = await askSigner({ t: "carryOpen", sealed: JSON.parse(guest) });
        // Already a guest or an account here (`taken`): theirs stands, and nothing is written over it.
        if (!opened.ok && opened.why !== "taken") throw new Error(opened.why);
      }
    } catch {
      sessionStorage.removeItem(KEY);
      return stayAtOld(to);
    }
    sessionStorage.removeItem(KEY);
    // Then, once, through our worlds' own carries: each was shown in this site's frame, where its old address was never
    // the top page, so its own things wait there. The kit's chain goes through each and comes back to `to` here.
    say("Bringing your things from our worlds…");
    return location.replace(nextHop(HOPS, to));
  }
  if (!atOld) {
    // 1. Here at the new address, sent by the old: a one-time key for BitPortal's things, and BitLogin's for the guest.
    const pair = await crypto.subtle.generateKey(ECDH, true, ["deriveKey"]);
    sessionStorage.setItem(KEY, JSON.stringify(await crypto.subtle.exportKey("jwk", pair.privateKey)));
    const ready = await askSigner({ t: "carryReady" });
    const next = new URLSearchParams({ k: b64(await crypto.subtle.exportKey("raw", pair.publicKey)), to, ...(ready.ok && typeof ready.said.to === "string" ? { bl: ready.said.to } : {}) });
    return location.replace(`${MOVED_FROM}/carry/#${next}`);
  }
  location.replace(to);
}

void run().catch(() => {
  // Whatever went wrong, nobody is left on this page: at the old address they stay there, at the new they go back.
  const to = "/";
  if (location.origin === MOVED_FROM) {
    try {
      sessionStorage.setItem(LATER_KEY, "1");
    } catch {
      /* the page goes on anyway */
    }
    location.replace(to);
  } else stayAtOld(to);
});
