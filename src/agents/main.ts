import { conversations } from "./conversations.js";
/**
 * Agents, a page of its own (NSWP docs/backlog/all-my-agents-in-bitportal.md, #1766; the owner, 2026-12-16: "Yes, add
 * the Agents button to BitBrowser"): every Claude Code and Codex session on the visitor's computers, using the same
 * transport as the in-world tab, with its own interface on the web and in BitBrowser.
 *
 * A page of its own so the visitor's own client can open it over anything, never a world: BitBrowser opens it as its
 * trusted panel. The signer is BitLogin's quiet one and the list of computers is this site's, as in the room and the
 * shell. Nothing here is told to any world, and no world frames it (the site's own rules: `frame-ancestors 'none'`).
 */
import { threads, WORDS_MOVED } from "./threads.js";
import { askingForAgentFiles, asks, keptSignIn, quietVault, needsAllow, signedOutHere, visitOnly } from "../shared/session.js";
import { createControls } from "nswp-sdk/ui";
import { setup, threadAccess } from "./setup.js";
import { keepDrafts, sameWords } from "./drafts.js";
import { answerHolds } from "./holds.js";
import { keepAgain, keptAgain, pressToLoad, theirs } from "./open-again.js";
import { detectTier } from "../shared/device.js";
import { loadNewer, NEWER } from "../shared/newer.js";
import { homeAgents } from "../shared/agents-home.js";
import { boardHere } from "../shared/board-here.js";
import { agentsMe } from "../shared/agents-me.js";
import { HAVE_IT } from "../shared/agents-controls.js";
import { goesAsGuest } from "../shared/look.js";
import { onSignedInChange, readSignedIn, signIn, signInHost } from "../shared/session.js";
import { loadSettings } from "../shared/settings.js";
import { readAddLink, type AddLink } from "../shared/agent-hosts.js";
import { startSync } from "../shared/sync-run.js";
import type { UsageWords } from "../shared/usage-words.js";
import { usageSwitch } from "./usage-switch.js";
import { unseen } from "./unseen.js";
import { inBitBrowser } from "../shared/shell-way.js";

// Presentation only. The same page, pairing, controls and permission checks run in either browser.
if (inBitBrowser()) document.body.dataset.agentsSurface = "bitbrowser";

const SECTION = "agents";

interface AgentsPageHooks {
  state: { ready: boolean };
  controls?: unknown;
}
const hooks: AgentsPageHooks = { state: { ready: false } };
(window as unknown as { __bitportalTest?: AgentsPageHooks }).__bitportalTest = hooks;

// A computer's host opened /agents/add/ to be added (nswp-agents A1): what it asks is read from the address, and the
// address goes back to plain /agents/ at once, so its one-time code isn't kept in history, a restored tab or a picture
// of the address bar (BitBrowser's ask). Kept for this tab alone while it lasts (10 minutes), through a sign-in's reload.
const PAIR_KEY = "bitportal:agents-pair";
const PAIR_MS = 10 * 60_000;
let pairing: AddLink | null = readAddLink(location.hash);
if (location.hash || location.pathname !== "/agents/") history.replaceState(null, "", "/agents/");
try {
  if (pairing) sessionStorage.setItem(PAIR_KEY, JSON.stringify({ ...pairing, at: Date.now() }));
  else {
    const kept = JSON.parse(sessionStorage.getItem(PAIR_KEY) ?? "null") as (AddLink & { at: number }) | null;
    if (kept && Date.now() - kept.at < PAIR_MS) pairing = readAddLink(`host=${kept.pubkey}&code=${encodeURIComponent(kept.code)}&name=${encodeURIComponent(kept.name)}&relays=${encodeURIComponent(kept.relays.join(","))}`);
    else sessionStorage.removeItem(PAIR_KEY);
  }
} catch {
  /* a private window: the link works until the page is read again */
}

const me = (): string | null => agentsMe(goesAsGuest());
// The window's title says whether they are signed in (BitBrowser's ask, 2026-12-16: its Agents tab logs the title, so a
// headset's log shows whether the tab opened signed in under the browser's storage partitioning). Kept up to date.
// In front of the name, how many chats have something new since they last looked: only the number (unseen.ts).
let news = 0;
const titled = (): void => {
  const title = me() ? (news ? `(${news}) ` : "") + "BitAgents" : "BitAgents · Sign in";
  if (document.title !== title) document.title = title;
};
titled();
onSignedInChange(titled);
const controls = createControls({ title: "BitAgents", address: location.host });
hooks.controls = controls;

// A visit-only grant belongs to the current signer frame. Reloading here discards
// it immediately. Let the signer confirm the account before starting its hosts.
let signing = false;
const signInHere = async (): Promise<boolean> => {
  if (signing) return false;
  signing = true;
  try {
    if (await signIn() && await readSignedIn()) {
      home.again();
      home.agents.looking();
      up();
      return true;
    }
    controls.say("You weren't signed in. Press Sign in to try again.", `Nothing was changed. Signing in is at ${signInHost()}, in its own window.`);
    return false;
  } finally { signing = false; }
};
const home = homeAgents({
  controls,
  me,
  signIn: signInHere,
  // The tab's own "Sign in" row: BitPortal's own client of the sign-in address, the one Agents signs with.
  // By the link their own computer opened, they have the program: then it is only a sign-in.
  signInRow: { label: () => pairing ? "Sign in with BitLogin" : HAVE_IT, press: () => void signInHere() },
  relays: () => loadSettings().relays,
  presenting: () => false,
  pairing: () => pairing,
  paired: () => {
    pairing = null;
    try {
      sessionStorage.removeItem(PAIR_KEY);
    } catch {
      /* nothing kept */
    }

  },
  counts: {
    ended: (how, kind) => total(t => t.usage.countOutcome("agents", "message", how, kind)),
    answeredIn: (ms, kind) => total(t => t.usage.countOutcome("agents", "answer-time", t.usage.timeWord(ms), kind)),
    used: () => total(t => t.usage.countOutcome("agents", "used-today", inBitBrowser() ? "browser-panel" : "page", t.device)),
  },
});
// Their settings and computers, from their account, as the room and Cyberspace keep them.
startSync();

// A headset may show this page over a world: there a newer version is only mentioned.
const headset = inBitBrowser() || detectTier(navigator.userAgent, undefined) === "standalone";
const showSetup = setup(controls);
const kept = keptAgain();
/** When this person was first seen signed in here. */
let started = Date.now();
let previousAccount: string | null = null;
let managing = false, offerRequests = false, openedOffline = false;
/** The daily totals (shared/usage.ts), fetched once somebody signed in has their threads: nothing here waits for them. */
interface Totals { usage: typeof import("../shared/usage.js"); words: UsageWords | null; device: string }
let totals: Promise<Totals | null> | undefined, here: Totals | null = null;
let toTell: UsageWords | null = null;
const counting = () => totals ??= Promise.all([import("../shared/usage.js"), import("../shared/debug/device.js")]).then(([usage, { madeHere }]) => {
  offerSwitch(usage);
  return here = { usage, words: toTell = usage.usageWords("agents"), device: usage.deviceWord(madeHere().ran.device) };
}, () => null);
/** At once where the script is here already: a page that is going has no later. */
const total = (count: (t: Totals) => void): void => here ? count(here) : void counting().then(t => { if (t) count(t); });
/** The switch for it, the same choice as in BitPortal's Settings: in what is said first, and under Computers afterwards. */
const share = document.createElement("input");
share.type = "checkbox";
const offerSwitch = (usage: Totals["usage"]): void => usageSwitch({
  controls, section: SECTION, box: share, bind: usage.bindUsage, hidden: () => !managing,
  // At this press, over Computers. Where another sheet is open it comes later in this visit, over their threads.
  pressed: () => { if (toTell = usage.usageWords("agents")) void notice(); },
});
/** What is counted is said once, before any of it is sent. */
const notice = async (may = () => true): Promise<void> => {
  const { usageNotice } = await import("../shared/notice.js");
  if (toTell && may() && usageNotice(toTell, { large: headset, short: true, box: share, manage: "You can switch this off here, or later under Computers." })) toTell = null;
};
/** By itself it never comes over something they are doing. */
const tell = async (): Promise<void> => {
  await counting();
  if (toTell) await notice(() => !words.waiting() && !signing && !pairing && render.quiet());
};
const board = boardHere(home.agents, me);
const render = threads(home.agents, () => { managing = true; up(); }, document, undefined, home.follow?.sent, board);
home.follow?.watch((host, session) => render.watching(host, session));
for (const press of ["pointerdown", "keydown"]) addEventListener(press, () => home.follow?.used(), { capture: true, passive: true });
/** Words not sent stay on this device, sealed, whatever closes the page, with what was open as it loaded a newer version (drafts.ts). */
const words = sameWords({
  render, drafts: keepDrafts({ vault: quietVault, mayKeep: account => !visitOnly(account) }), signedOut: signedOutHere, came: () => up(), again: kept.again,
  // The words wait for as long as it takes, the thread for half a minute: by then they have chosen for themselves.
  openToo: () => Date.now() - started < 30_000,
});
const now = words.here;
const closeConversation = conversations(home.agents, () => hooks.state.ready && !pairing && !managing && !needsAllow() && asks().includes("messages") ? me() : null);
onSignedInChange(() => { if (hooks.state.ready) closeConversation(); });
controls.add({
  id: "agents-back-to-threads", section: SECTION, icon: "chat", label: "Back to threads",
  hidden: () => !managing, act: () => { managing = false; openedOffline = true; controls.letters.detach(); up(); },
});
controls.add({
  id: "agents-offline-requests", section: SECTION, icon: "chat", label: "My requests",
  hidden: () => !offerRequests, act: () => {
    if (!offerRequests) return;
    openedOffline = true;
    controls.letters.detach();
    up();
    if (!document.getElementById("threads")!.hidden) document.getElementById("requests-open")!.click();
  },
});
const up = (): void => {
  if (!hooks.state.ready) return;
  const account = me();
  // A temporary needsMore during file approval belongs to the new signer.
  // Keep the existing chat mounted. All signing still requires a fresh grant.
  const keepingChat = askingForAgentFiles() && account === previousAccount && !document.getElementById("threads")!.hidden;
  const temporary = !!account && visitOnly(account);
  if (account !== previousAccount) openedOffline = false;
  const access = account && !pairing && (!needsAllow() || keepingChat) && asks().includes("messages")
    ? threadAccess(home.agents.computers(), temporary ? "" : account, openedOffline || keepingChat || managing)
    : "setup";
  if (access === "setup") managing = openedOffline = false;
  offerRequests = access === "requests";
  const show = access === "threads" && !managing;
  showSetup(!show, previousAccount !== account);
  document.getElementById("visit-only")!.hidden = !temporary;
  document.getElementById("visit-badge")!.hidden = !temporary;
  if (account && account !== previousAccount) started = Date.now();
  previousAccount = account;
  words.draw(account, show);
  if (show && (!totals || toTell)) void tell();
};
home.agents.onChange(up);
// Only in a window of its own: a page that opened this one, or would hold it, gets no number.
if (window.top === window && !window.opener) {
  const { look } = unseen({ me, views: () => home.agents.computers(), hidden: () => document.hidden, mayKeep: account => !visitOnly(account), show: n => { news = n; titled(); }, storage: localStorage });
  home.agents.onChange(look);
  onSignedInChange(look);
  document.addEventListener("visibilitychange", look);
  look();
}
// What they wrote on the board goes out by itself, whether or not it is open.
home.agents.onChange(() => board.tick());
for (const gone of ["pagehide", "visibilitychange"]) addEventListener(gone, () => { if (gone === "pagehide" || document.hidden) board.hurry(); }, true);
onSignedInChange(up);
// Wait for BitLogin's first answer instead of flashing a sign-in button during restore.
// Setup remains available if the signer is unreachable.
document.getElementById("checking")!.hidden = false;
// Who is signed in, asked of the sign-in address now: a sign-in elsewhere on this site is seen without a press.
// The whole window is Agents, so they are looking: each computer is asked at once, as the page comes up, signs in or
// is shown again, and one that doesn't answer says so (agents-controls.ts, `computerWords`).
void readSignedIn().finally(() => {
  document.getElementById("checking")!.hidden = true;
  hooks.state.ready = true;
  up();
  home.agents.looking();
});
onSignedInChange(() => home.agents.looking());
setInterval(() => {
  if (!document.hidden) home.agents.looking("check");
}, 30_000);
let leftAt = 0;
document.addEventListener("visibilitychange", () => { if (document.hidden) leftAt = Date.now(); });
const resume = () => {
  // The browser can report offline even with a working relay connection.
  if (!document.hidden && hooks.state.ready) {
    // The account or grants may have changed while this panel was inactive.
    up();
    home.agents.looking(Date.now() - leftAt < 60_000 ? "glance" : "resume");
  }
};
const reload = document.getElementById("new-version") as HTMLButtonElement;
reload.textContent = NEWER;
const keep = () => keepAgain(now());
/** What would be lost if this page were closed now, in one word; "" for nothing. A sign-in or a computer being added counts. */
const holds = () => {
  return render.holds() || (signing || pairing ? "sending" : words.unsaved() ? "words" : "");
};
/** The same on the page's root as `data-holds`, for a look from outside and the trials. */
const mark = () => {
  const what = holds();
  if (what) document.documentElement.dataset.holds = what;
  else delete document.documentElement.dataset.holds;
};
const saveDrafts = () => {
  mark();
  void words.save().then(mark);
};
document.getElementById("draft")!.addEventListener("input", () => { mark(); words.wrote(); });
document.addEventListener(WORDS_MOVED, saveDrafts);
setInterval(saveDrafts, 2000);
window.addEventListener("message", event => { if (window.top === window && !window.opener) answerHolds(event, holds, saveDrafts); });
reload.onclick = pressToLoad({
  busy: render.busy, losing: render.losing, keep: () => keep() || !theirs(now()),
  reload: () => location.reload(), say: words => { reload.textContent = words; },
});
const version = loadNewer({
  // Where that can't be kept, it couldn't tell that it has just done so.
  last: kept.last, reload: () => { if (keep()) location.reload(); }, offer: () => { reload.hidden = false; },
  safe: () => !headset && hooks.state.ready && !signing && !pairing && !managing && !words.waiting() && !!me() && keptSignIn() && render.quiet(),
});
for (const kind of ["pointerdown", "keydown", "wheel"]) addEventListener(kind, () => version.touch(), { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (!document.hidden) void version.back(); });
window.addEventListener("pageshow", event => { if (event.persisted) void version.back(); });
setInterval(() => { if (!document.hidden) void version.stay(); }, 60_000);
document.addEventListener("visibilitychange", resume);
window.addEventListener("online", () => { leftAt = 0; resume(); });
window.addEventListener("pageshow", event => { if (event.persisted) { leftAt = 0; resume(); } });
