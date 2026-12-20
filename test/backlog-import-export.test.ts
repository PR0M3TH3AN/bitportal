import { describe, expect, it } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, verifyEvent, type NostrEvent } from "@nswp/core";
import { askTemplate, planWords, readImportPlan, sealForReaders } from "../src/shared/agent-backlog.js";
import { EXPORT_NOTE_D, keepExport, openFile, readExportNote, restoreExport, sealFile, sha256Hex, type ExportVault } from "../src/shared/backlog-export.js";
import { publishSigned, type PublishSocket } from "../src/shared/backlog-publish.js";

const sk = () => crypto.getRandomValues(new Uint8Array(32));
const OWNER = sk(), ASTRA = sk();
const owner = getPublicKey(OWNER), astra = getPublicKey(ASTRA);
const bytesOf = (h: string) => new Uint8Array((h.match(/../g) ?? []).map((x) => parseInt(x, 16)));
/** The hosts' unseal (nswp-agents backlog.mjs, v2), for checking what this page seals. */
function unseal(content: string, mySk: Uint8Array): string | null {
  const c = JSON.parse(content) as { v: number; by: string; keys: Record<string, string>; body: string };
  const w = c.keys[getPublicKey(mySk)];
  if (c.v !== 2 || !w) return null;
  return nip44Decrypt(c.body, bytesOf(nip44Decrypt(w, getConversationKey(mySk, c.by))));
}

describe("importing the asks already written down, signed by the visitor (nswp-agents D348)", () => {
  it("seals an item as the hosts do: every reader opens it, nobody else, and the signer's key isn't needed", () => {
    const sealed = sealForReaders("the words", [owner, astra]);
    expect(unseal(sealed, ASTRA)).toBe("the words");
    expect(unseal(sealed, OWNER)).toBe("the words");
    expect(unseal(sealed, sk())).toBeNull();
    expect(JSON.parse(sealed).by).not.toBe(owner);
  });
  it("an ask becomes a proposed item event with how it stood, and its words only sealed", () => {
    const t = askTemplate({ title: "A door that knocks back", area: "doors", priority: 2, body: "From doors docs/TODO.md", state: "on hold" }, [owner, astra], 2000, "0123456789ab");
    expect(t.kind).toBe(30442);
    expect(t.tags).toEqual([["d", "0123456789ab"], ["L", "bitblocks.backlog"], ["p", owner], ["p", astra], ["l", "item", "bitblocks.backlog"]]);
    expect(t.content).not.toContain("knocks");
    expect(JSON.parse(unseal(t.content, ASTRA)!)).toEqual({ title: "A door that knocks back", area: "doors", priority: 2, body: "From doors docs/TODO.md", state: "on hold" });
    expect(verifyEvent(finalizeEvent(t, OWNER))).toBe(true);
  });
  it("reads a runner's count, and says it in a line", () => {
    const p = readImportPlan({ ok: true, found: 682, already: 2, total: 680, states: { done: 109, open: 367, "on hold": 48 }, repos: ["NSWP"], next: 60, items: [{ title: "T", area: "NSWP", priority: 9, state: "done" }, { title: "", area: "x" }, { title: "Bad area", area: "../etc" }], readers: [owner, "nope"], relays: ["wss://relay.bitblocks.network", "https://x"] })!;
    expect(p.items).toEqual([{ title: "T", area: "NSWP", priority: 2, body: "", state: "done" }]);
    expect(p.readers).toEqual([owner]);
    expect(p.relays).toEqual(["wss://relay.bitblocks.network"]);
    expect(planWords(p)).toBe("680 asks to import: 367 open, 48 on hold, 109 done. 2 already in the backlog are left out.");
    expect(readImportPlan({ ok: false, why: "no roster" })).toBeNull();
  });
});

/** A relay that asks the visitor to sign in before it takes more than `free` of their events, and counts them. */
function fakeRelay(free = 1, limit = Infinity) {
  const took: NostrEvent[] = [];
  let authed = false, sent = 0;
  const socket = (): PublishSocket => {
    const ws: PublishSocket = {
      readyState: 1,
      onopen: null, onmessage: null, onclose: null, onerror: null,
      close() {},
      send(data: string) {
        const [verb, e] = JSON.parse(data) as [string, NostrEvent];
        const reply = (m: unknown[]) => queueMicrotask(() => ws.onmessage?.({ data: JSON.stringify(m) }));
        if (verb === "AUTH") {
          authed = e.kind === 22242 && e.tags.some((t) => t[0] === "challenge" && t[1] === "ch");
          return reply(["OK", e.id, authed, ""]);
        }
        if (!authed && took.length >= free) return reply(["AUTH", "ch"]), reply(["OK", e.id, false, "auth-required: sign in as the author to use your Plus allowance"]);
        if (++sent > limit) return reply(["OK", e.id, false, "rate-limited: 3,000 new records today on BitRelay"]);
        took.push(e);
        reply(["OK", e.id, true, ""]);
      },
    };
    queueMicrotask(() => ws.onopen?.());
    return ws;
  };
  return { socket, took };
}
const vaultOf = (secret: Uint8Array) => ({
  pubkey: getPublicKey(secret),
  sign: async (t: { kind: number; created_at: number; tags: string[][]; content: string }) => finalizeEvent(t, secret),
});

describe("sending what the visitor signed, signed in as them", () => {
  const events = [0, 1, 2].map((i) => finalizeEvent({ kind: 30442, created_at: 1000 + i, tags: [["d", `00000000000${i}`]], content: "" }, OWNER));
  it("signs in when the relay asks and sends the refused one again, so their plan applies", async () => {
    const relay = fakeRelay(1);
    const r = await publishSigned("wss://relay.bitblocks.network", events, vaultOf(OWNER), { socket: relay.socket });
    expect(r).toEqual({ took: 3, refused: [] });
    expect(relay.took.map((e) => e.id)).toEqual(events.map((e) => e.id));
  });
  it("stops at a limit that would refuse the rest, and says so", async () => {
    const relay = fakeRelay(Infinity, 1);
    const r = await publishSigned("wss://relay.bitblocks.network", events, vaultOf(OWNER), { socket: relay.socket });
    expect(r.took).toBe(1);
    expect(r.stopped).toMatch(/^rate-limited/);
  });
});

describe("the export: a private file on Blossom under the visitor's key", () => {
  it("seals a file as BitLogin's Files does: IV first, AES-GCM, a hex key; a changed byte won't open", async () => {
    const plain = new TextEncoder().encode('{"v":1}');
    const { body, key } = await sealFile(plain);
    expect(body.length).toBe(12 + plain.length + 16);
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    expect(new TextDecoder().decode(await openFile(body, key))).toBe('{"v":1}');
    body[20] ^= 1;
    await expect(openFile(body, key)).rejects.toBeTruthy();
  });

  /** Blossom in memory: HEAD and PUT /upload with a token, GET by hash. */
  function fakeBlossom() {
    const kept = new Map<string, Uint8Array>();
    const tokens: NostrEvent[] = [];
    const request = (async (url: string, init: RequestInit) => {
      const u = new URL(url);
      const auth = (init.headers as Record<string, string> | undefined)?.Authorization;
      const tokenOf = () => {
        const b64 = auth!.slice(6).replaceAll("-", "+").replaceAll("_", "/");
        const e = JSON.parse(atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4))) as NostrEvent;
        tokens.push(e);
        return e;
      };
      if (u.pathname === "/upload" && init.method === "HEAD") return new Response(null, { status: tokenOf().tags.some((t) => t[0] === "server" && t[1] === "blossom.bitblocks.network") ? 200 : 401 });
      if (u.pathname === "/upload" && init.method === "PUT") {
        tokenOf();
        const body = new Uint8Array(init.body as Uint8Array);
        const sha256 = await sha256Hex(body);
        kept.set(sha256, body);
        return Response.json({ sha256, size: body.length, url: `${u.origin}/${sha256}` });
      }
      if (init.method === "GET") {
        const b = kept.get(u.pathname.slice(1));
        return b ? new Response(b as BodyInit) : new Response(null, { status: 404 });
      }
      return new Response(null, { status: 405 });
    }) as unknown as typeof fetch;
    return { request, kept, tokens };
  }
  /** Their signer: signs, and seals to and opens for themselves (as BitLogin's worker does for BitPortal's notes). */
  const vault: ExportVault = {
    ...vaultOf(OWNER),
    seal: async (text) => {
      const { nip44Encrypt } = await import("@nswp/core");
      return nip44Encrypt(text, getConversationKey(OWNER, owner));
    },
    open: async (note) => nip44Decrypt(note.content, getConversationKey(OWNER, owner)),
  };

  it("keeps it, says where in a note only they can open, keeps it once while nothing changes, and gives it back", async () => {
    const b = fakeBlossom();
    const text = JSON.stringify({ v: 1, items: [{ id: "0123456789ab", title: "Hand menu" }], markdown: "# Backlog" });
    const r = await keepExport(text, 1, [], vault, { request: b.request });
    if (r.unchanged) throw Error("it should keep the first");
    expect(b.kept.size).toBe(1);
    const [blob] = [...b.kept.values()];
    expect(new TextDecoder().decode(blob)).not.toContain("Hand menu");
    expect(b.tokens.every((t) => t.kind === 24242 && t.tags.some((x) => x[0] === "x" && x[1] === r.kept[0]!.sha256) && t.tags.some((x) => x[0] === "expiration"))).toBe(true);
    expect(r.note.kind).toBe(30078);
    expect(r.note.tags).toEqual([["d", EXPORT_NOTE_D]]);
    expect(r.note.content).not.toContain(r.kept[0]!.key);
    const listed = await readExportNote(r.note, vault);
    expect(listed[0]!.sha256).toBe(r.kept[0]!.sha256);
    expect(await keepExport(text, 1, listed, vault, { request: b.request })).toEqual({ unchanged: true });
    expect(await restoreExport(listed[0]!, b.request)).toBe(text);
    const someoneElse = finalizeEvent({ kind: 30078, created_at: 1, tags: [["d", EXPORT_NOTE_D]], content: r.note.content }, ASTRA);
    expect(await readExportNote(someoneElse, vault)).toEqual([]);
  });
  it("keeps the last three, and lets the older go", async () => {
    const b = fakeBlossom();
    let kept: Awaited<ReturnType<typeof readExportNote>> = [];
    let dropped: string[] = [];
    for (let i = 0; i < 4; i++) {
      const r = await keepExport(`{"n":${i}}`, i, kept, vault, { request: b.request });
      if (r.unchanged) throw Error("each is new");
      kept = r.kept.map((x, j) => ({ ...x, at: 10 - j + i * 10 }));
      dropped = r.drop.map((x) => x.sha256);
    }
    expect(kept.length).toBe(3);
    expect(dropped.length).toBe(1);
  });
});

