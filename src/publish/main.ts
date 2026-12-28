/**
 * Announce a world (NSWP spec §20, Phase 2).
 *
 * Checking a site and filling the form need no account. Publishing needs a
 * signer, which comes from BitLogin and is handed to this page's code
 * explicitly. Nothing is published until the visitor presses the button.
 *
 * Test aid: `?signer=test` signs with a throwaway key and never publishes.
 */
import {
  buildAirlockUrl,
  encodeNaddr,
  fetchManifest,
  finalizeEvent,
  getPublicKey,
  latestAddressable,
  parseWorldEvent,
  verifyOrigin,
  WORLD_KIND,
  type Manifest,
  type NostrEvent,
} from "@nswp/core";
// Relays are asked and sent to with a backup behind them (NIP-66): the kit tries relays that monitors found working when none of these answers.
import { publishBacked as publishEvent, queryBacked as queryRelays, surelyNone } from "nswp-sdk/ui";
import { changedEvent, filledFrom, manifestFor, manifestLocation, slugify, validateForm, worldToForm, writeRelays, type WorldForm } from "../shared/publishing.js";
import { checkedSigner, signIn, signInHeldBack, signInHost, watchSignIn, type Session } from "../shared/session.js";
import { label } from "../shared/profiles.js";
import { attachJumpList } from "../shared/jump.js";
import { loadSettings } from "../shared/settings.js";
import { VERSION } from "../shared/version.js";

declare global {
  interface Window {
    bitportal?: { version: string };
  }
}
window.bitportal = { version: VERSION };

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const settings = loadSettings();
attachJumpList($<HTMLButtonElement>("jump-button"), { relays: () => settings.relays, from: "list" });
const dryRun = new URLSearchParams(location.search).get("signer") === "test";

const form = $<HTMLFormElement>("form");
const who = $("who");
const identity = $<HTMLDetailsElement>("identity");
const checkButton = $<HTMLButtonElement>("check");
const checkResult = $("check-result");
const publishButton = $<HTMLButtonElement>("publish");
const publishResult = $("publish-result");
const issuesBox = $("form-issues");
const relayNote = $("relay-note");
const manifestBox = $("manifest-box");
const manifestIntro = $("manifest-intro");

let session: Session | null = null;
let manifest: Manifest | null = null;
let manifestUrl = "";
/** The site's file as it stands, every word of it: the one offered here is built on it. */
let manifestFile: Record<string, unknown> | null = null;
/** Whether the last check found that the site has no such file, and not only that it couldn't be read. */
let noFile = false;
let checkedOrigin = "";
let targets: { relays: string[]; fromOwnList: boolean } = { relays: settings.relays, fromOwnList: false };
let idTouched = false;
/** Whether this person's own relay list was read, or surely isn't there: until then `targets` may be the wrong place to look. */
let listRead = false;
/** The world they were told of that BitPortal couldn't look up. Publishing it again is their word that it is new. */
let toldOf = "";
/** The world whose announcement the form shows, by its ID, and what its maker has changed in the form since. */
let shownOf = "";
const answered = new Set<string>();

type Child = Node | string | null | false | undefined;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  for (const c of children) if (c !== null && c !== false && c !== undefined) e.append(c);
  return e;
}
const line = (kind: "ok" | "warn" | "bad" | "", ...children: Child[]) => el("p", kind ? { class: `verify verify-${kind}` } : { class: "verify" }, ...children);

function readForm(): WorldForm {
  const data = new FormData(form);
  const text = (k: string) => String(data.get(k) ?? "").trim();
  return {
    url: text("url"),
    id: text("id"),
    title: text("title"),
    summary: text("summary"),
    modes: data.getAll("modes").map(String),
    locomotion: text("locomotion"),
    intensity: text("intensity"),
    seated: text("seated"),
    perf: text("perf"),
    topics: text("topics"),
    audience: text("audience"),
    category: text("category"),
    status: text("status") || "live",
    rooms: data.get("rooms") !== null,
  };
}

function fillForm(f: WorldForm): void {
  const set = (name: string, value: string) => {
    const input = form.elements.namedItem(name);
    if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement) input.value = value;
  };
  for (const k of ["url", "id", "title", "summary", "locomotion", "intensity", "seated", "perf", "topics", "audience", "category", "status"] as const) set(k, f[k]);
  for (const box of form.querySelectorAll<HTMLInputElement>('input[name="modes"]')) box.checked = f.modes.includes(box.value);
  $<HTMLInputElement>("f-rooms").checked = f.rooms;
  idTouched = true;
  shownOf = f.id;
}

/** Sign in, from a press: set once this page can (not in a test run). */
let signInNow: (() => Promise<void>) | null = null;

/** Redraw everything that depends on the form, the session or the last check. */
function refresh(): void {
  const f = readForm();
  who.replaceChildren();
  if (session) {
    who.append("Announcing as ", el("span", { class: "key", title: session.pubkey }, label(session.pubkey, { key: true })), dryRun ? " (a test key: nothing will be published)." : ".");
  } else {
    // A way to sign in, right where it is said (the owner, 2026-11-25): the same as the button in "Sign in, or use a
    // different identity".
    who.append("You're signed out. You can check a site and fill this in first, then sign in to publish. ");
    if (signInNow) {
      const now = el("button", { class: "button", type: "button" }, `Sign in at ${signInHost()}`);
      now.addEventListener("click", () => void signInNow?.());
      who.append(now);
    }
  }

  // The manifest the creator needs to host, once we know who they are and where.
  const sameSite = !!checkedOrigin && f.url.startsWith(checkedOrigin);
  if (session && f.url && f.id) {
    manifestBox.hidden = false;
    $("manifest-path").textContent = manifestLocation(f.url);
    $("manifest-json").textContent = JSON.stringify(manifestFor(session.pubkey, f, sameSite ? manifestFile : null, targets.relays), null, 2);
    const listed = sameSite && !!manifest?.publishers[session.pubkey]?.worlds.includes(f.id);
    manifestIntro.textContent = listed
      ? "Your site already lists your key for this world. If its entry address matches, the announcement will show as verified."
      : sameSite && (manifestFile || noFile)
        ? "Your site doesn't list your key for this world yet. Host this file to be shown as verified."
        : "Host this file to be shown as verified. If your site has one already, press “Check this site” first: this one was made without it, and putting it in its place would lose what yours says, such as who may enter.";
  } else {
    manifestBox.hidden = true;
    manifestIntro.textContent = "Sign in and enter your address to see the file your site needs to host.";
  }

  relayNote.textContent = session
    ? `${dryRun ? "Would publish" : "Publishes"} to ${targets.relays.map((r) => r.replace("wss://", "")).join(", ")} (${targets.fromOwnList ? "your own write relays" : "BitPortal's relays, because you have no relay list"}).`
    : "";
  publishButton.disabled = !session;
  publishButton.textContent = dryRun ? "Sign (test run, nothing is published)" : "Sign and publish";
}

// ------------------------------------------------------------- identity
async function onSession(next: Session | null): Promise<void> {
  session = next;
  identity.open = !next;
  targets = { relays: settings.relays, fromOwnList: false };
  listRead = false;
  toldOf = "";
  shownOf = "";
  refresh();
  if (!next || dryRun) return;
  // Where this person publishes: their own relay list, if they have one.
  const lists = await queryRelays(settings.relays, { kinds: [10002], authors: [next.pubkey], limit: 4 }, 4000);
  if (session?.pubkey !== next.pubkey) return;
  targets = writeRelays(lists.events, next.pubkey, settings.relays);
  listRead = targets.fromOwnList || surelyNone(lists.relays, Date.now(), settings.relays);
  refresh();
}

if (dryRun) {
  const key = crypto.getRandomValues(new Uint8Array(32));
  const pubkey = getPublicKey(key);
  void onSession({ pubkey, method: "test", signer: checkedSigner(pubkey, { signEvent: async (t) => finalizeEvent(t, key) }) });
} else {
  const host = signInHost();
  const button = $<HTMLButtonElement>("sign-in");
  button.textContent = `Sign in at ${host}`;
  $("sign-in-at").textContent = host;
  watchSignIn((s, error, state) => {
    button.disabled = false;
    void onSession(s);
    if (error) who.textContent = error.message;
    else if (!s && state?.needsMore) who.textContent = `You allowed BitPortal at ${host} before, for less than it asks for now. Sign in again and it will list the rest.`;
    if (!s) {
      identity.open = true;
      refresh();
    }
  });
  signInNow = async () => {
    button.disabled = true;
    const done = await signIn();
    button.disabled = false;
    // Closed without a yes, nothing is said: they know. The same button opens a window the browser held back.
    if (!done && signInHeldBack()) {
      who.textContent = "Your browser held BitLogin's window back.";
      button.textContent = "Open BitLogin";
    }
  };
  button.addEventListener("click", () => void signInNow?.());
  refresh();
}

// ---------------------------------------------------------- check a site
checkButton.addEventListener("click", async () => {
  const f = readForm();
  const urlIssue = validateForm(f).find((i) => i.field === "url");
  checkResult.replaceChildren();
  if (urlIssue) {
    checkResult.append(line("bad", urlIssue.message));
    return;
  }
  checkButton.disabled = true;
  checkResult.append(line("", "Checking the site."));
  try {
    const origin = new URL(f.url).origin;
    let answer: Response | null = null;
    const m = await fetchManifest(f.url, async (...asked) => {
      const got = await fetch(...asked);
      answer = got.clone();
      return got;
    });
    manifest = m.manifest ?? null;
    manifestFile = manifest && answer ? ((await (answer as Response).json()) as Record<string, unknown>) : null;
    noFile = !manifest && m.issues.length > 0 && m.issues.every((i) => i.code === "manifest_not_found");
    manifestUrl = m.url;
    checkedOrigin = origin;
    checkResult.replaceChildren();
    if (m.manifest) {
      const worlds = Object.keys(m.manifest.worlds);
      checkResult.append(line("ok", `Found a manifest listing ${worlds.length} world${worlds.length === 1 ? "" : "s"}${worlds.length ? `: ${worlds.join(", ")}` : ""}.`));
      if (session && !m.manifest.publishers[session.pubkey]) checkResult.append(line("warn", "It doesn't list your key. Add it with the file below to be shown as verified."));
      if (m.manifest.listing === "deny") checkResult.append(line("warn", "It asks not to be listed by third parties. Your own announcement is unaffected."));
    } else {
      checkResult.append(
        line(
          "warn",
          noFile
            ? "This site has no manifest yet. You can still announce it; it will show as listed, not verified."
            : `The manifest couldn't be read: ${m.issues.map((i) => i.message).join(" ")}`,
        ),
      );
    }
    for (const w of m.warnings) checkResult.append(line("warn", w.message));

    // An earlier announcement of this address by this person: start from it.
    if (session && !dryRun) {
      const mine = await queryRelays(targets.relays, { kinds: [WORLD_KIND], authors: [session.pubkey], "#r": [new URL(f.url).href] }, 4000);
      const latest = latestAddressable(mine.events)[0];
      const parsed = latest ? parseWorldEvent(latest) : null;
      if (parsed?.ok) {
        fillForm(worldToForm(parsed.value));
        answered.clear();
        checkResult.append(line("", "You've announced this address before. The form now shows that announcement; publishing replaces it."));
      }
    }
  } finally {
    checkButton.disabled = false;
    refresh();
  }
});

// ------------------------------------------------------------- the form
$<HTMLInputElement>("f-id").addEventListener("input", () => (idTouched = true));
$<HTMLInputElement>("f-title").addEventListener("input", (e) => {
  if (!idTouched) $<HTMLInputElement>("f-id").value = slugify((e.target as HTMLInputElement).value);
});
for (const kind of ["input", "change"]) form.addEventListener(kind, (e) => answered.add((e.target as HTMLInputElement).name));
form.addEventListener("input", refresh);
form.addEventListener("change", refresh);

$("copy-manifest").addEventListener("click", async () => {
  const button = $<HTMLButtonElement>("copy-manifest");
  try {
    await navigator.clipboard.writeText($("manifest-json").textContent ?? "");
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select the text above and copy it";
  }
  setTimeout(() => (button.textContent = "Copy the file's contents"), 2500);
});

// -------------------------------------------------------------- publish
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  publishResult.replaceChildren();
  const f = readForm();
  const issues = validateForm(f);
  issuesBox.hidden = issues.length === 0;
  issuesBox.replaceChildren(...issues.map((i) => el("li", {}, i.message)));
  if (issues.length || !session) return;

  publishButton.disabled = true;
  try {
    // What is out under this name is read again now, however the form was filled: the new one replaces it whole.
    let was: NostrEvent | null = null;
    if (!dryRun) {
      const by = session.pubkey;
      publishResult.append(line("", "Looking for an earlier announcement of this world."));
      // BitPortal's relays too: it may have been announced before they had a list of their own.
      const asked = await queryRelays([...new Set([...targets.relays, ...settings.relays])], { kinds: [WORLD_KIND], authors: [by], "#d": [f.id] }, 6000);
      publishResult.replaceChildren();
      if (session?.pubkey !== by) return;
      was = latestAddressable(asked.events).find((e) => e.pubkey === by && e.tags.some((t) => t[0] === "d" && t[1] === f.id)) ?? null;
      // Not found is not the same as there being none, and what an earlier one says beyond this form would be lost.
      if (!was && !(listRead && surelyNone(asked.relays, Date.now(), targets.relays)) && toldOf !== f.id) {
        toldOf = f.id;
        publishResult.append(line("warn", "Nothing is published yet. Some relays didn't answer, so BitPortal can't tell whether you have announced this world before. If you have, try again later: publishing now could lose its pictures, its price or who may enter. If it's new, press the button again."));
        return;
      }
    }
    // Typed by hand, for a world that is out: what they left out is shown to them first, not published as empty.
    const out = was && shownOf !== f.id ? parseWorldEvent(was) : null;
    if (out?.ok) {
      const { form: whole, filled } = filledFrom(f, out.value, answered);
      fillForm(whole);
      refresh();
      if (filled) {
        publishResult.append(line("warn", "Nothing is published yet. You've announced this world before, so what you left out is filled in above as it was. Look it over, then press the button again."));
        return;
      }
    }
    const { event, kept } = changedEvent(f, Math.floor(Date.now() / 1000), was);
    let signed: NostrEvent;
    try {
      signed = await session.signer.signEvent(event);
    } catch (err) {
      publishResult.append(line("bad", `Signing didn't complete: ${err instanceof Error ? err.message : "the signer refused"}`));
      return;
    }
    const parsed = parseWorldEvent(signed, { requireSigned: true });
    if (!parsed.ok) {
      publishResult.append(line("bad", `The announcement is invalid: ${parsed.errors.map((x) => x.message).join(" ")}`));
      return;
    }
    const verified = !!manifest && f.url.startsWith(checkedOrigin) && verifyOrigin(parsed.value, manifest, manifestUrl).verified;
    const naddr = encodeNaddr({ kind: WORLD_KIND, pubkey: signed.pubkey, identifier: parsed.value.d, relays: targets.relays.slice(0, 2) });

    if (dryRun) {
      publishResult.append(
        line("ok", "Test run: the announcement was signed and is valid. Nothing was published."),
        line(verified ? "ok" : "warn", verified ? "It would show as verified for this site." : "It would show as listed, not verified."),
        el("pre", { class: "code", tabindex: "0" }, JSON.stringify(signed, null, 2)),
      );
      return;
    }

    const sent = await publishEvent(targets.relays, signed);
    const accepted = Object.entries(sent.relays).filter(([, s]) => s === "ok");
    const refused = Object.entries(sent.relays).filter(([, s]) => s !== "ok");
    if (accepted.length === 0) {
      publishResult.append(line("bad", `No relay accepted the announcement. ${refused.map(([r, s]) => `${r.replace("wss://", "")}: ${s}`).join("; ")}`));
      return;
    }
    publishResult.append(line("ok", `Published to ${accepted.length} of ${Object.keys(sent.relays).length} relays.`));
    if (kept) publishResult.append(line("", "What this form doesn't show, such as pictures, a price or where the world may be found, was kept as it was."));
    if (refused.length) publishResult.append(line("warn", `Not accepted by ${refused.map(([r, s]) => `${r.replace("wss://", "")} (${s})`).join(", ")}.`));
    publishResult.append(
      line(verified ? "ok" : "warn", verified ? "It shows as verified for this site." : "It shows as listed, not verified, until your site hosts the file above."),
      el("p", {}, el("a", { class: "button", href: buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url: parsed.value.url }) }, "See it in the Airlock")),
      el("p", { class: "small" }, "Share this address so others can find it: ", el("span", { class: "key" }, naddr)),
    );
  } finally {
    publishButton.disabled = !session;
  }
});

refresh();
