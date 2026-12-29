/**
 * The page that holds the screen (src/shared/shell.ts). Everything a visitor sees is in its one frame: the room,
 * the Airlock, each world. The frame's page changes at every door and this one never does, so a filled screen
 * stays filled.
 *
 * It does these things and nothing else:
 *
 * - **It fills the screen when the place in its frame asks,** at the visitor's press there, and says back whether
 *   it is filled (the kit's client-frame.ts; the same few words from this site's own Airlock). So the visitor's
 *   own control for it, in every menu, works here as anywhere, and their preference is what decides.
 * - **It remembers where they are,** so loading this page again comes back to the same place and not to the room.
 * - **It goes the ordinary way when the frame fails.** A place that doesn't say it came up is opened as a page
 *   of its own, as it always was.
 * - **It shows the sign-in address's panel when the place in its frame asks,** at the visitor's press there, over
 *   the world and in place of a window (panel.ts). So signing in doesn't give up the screen either.
 *
 * - **It draws the visitor's menu over a world that speaks the menu's words** (menu.ts): one menu, theirs, the same
 *   in every such world. A place that doesn't speak them draws its own, and this page draws none over it.
 *
 * It can't see into a world it frames, or into the panel, and doesn't try to.
 */
import { fromLocal, menuVersionOf, toLocal, type MenuRoomWord } from "@nswp/core";
import { fillAgain, keepFill, loadedAgain, markRoom } from "../shared/renew.js";
import { believedRoom, forgetRoomRecord, leftPlace, roomRecordHeld, roomWordFor } from "../shared/room-record.js";
import { micMayTravel } from "../shared/travel.js";
import { switchFor, WORDS_FOR_ROOM, type ShellWindow } from "../shared/usage-words.js";
import { bindUsage, countOutcome, countUsage, deviceWord, publicWorld, timeWord, usageWords, waitWord } from "../shared/usage.js";
import { lastWord, readOutcome } from "../shared/tell-outcome.js";
import { MAIN_PLACE_PATH, MAIN_PLACE_TITLE } from "../shared/main-place.js";
import { INSTANCE } from "../shared/instance.js";
import { markRefuses, placeStands, PLAIN_KEY, showsInShell, strangersSite } from "../shared/shell.js";
import { isMenuKey } from "../shared/menu-keys.js";
import { whereTheyAre } from "./where-they-are.js";
import { believed, isUp, whoseWord } from "./whose-word.js";
import type { ShellMenu } from "./menu.js";
// The settings reader, in a build with the menu on; a stand-in that reads nothing, in a build with it off
// (scripts/build.mjs chooses): so an ordinary build's first file loads nothing for a menu it hasn't got.
import { shellSettings } from "shell-first-settings";
import { createPanel, isPanelMode, readMenuPlace, type Panel, type PanelMode } from "./panel.js";
import { handOver } from "../shared/moved.js";
import { DebugLog } from "nswp-sdk/debug-log";
import { bitportal } from "../shared/debug/bitportal.js";
import { followSwitch, LOG_SWITCH } from "../shared/debug/switch.js";
import { madeHere } from "../shared/debug/device.js";
import { failedWords, keepSince, openingOf, openingWords, type Failed, type Opening, type OpeningWindow } from "../opening/words.js";
import { SIGN_IN_PRESS_MS, signInPressedAt } from "../shared/sign-in-press.js";
import { commentWindow } from "./comment-window.js";

const view = document.getElementById("view") as HTMLIFrameElement;
/**
 * What this page saw of the places it opened, in listed words and times: never which world, or who (shared/debug/). It
 * is kept in this tab over a page of its own, read under Help in the menu, and sent nowhere.
 */
const log = new DebugLog(bitportal, madeHere(), undefined, (() => {
  try {
    return sessionStorage;
  } catch {
    return undefined;
  }
})());
// "Keep a fault log" is one switch for this log and the world's: as it is now, and when another of this site's pages changes it.
followSwitch(log, () => localStorage);
addEventListener("storage", (e: StorageEvent) => (e.key === LOG_SWITCH || e.key === null) && followSwitch(log, () => localStorage));
addEventListener("pagehide", () => log.on && log.keep());
type PlaceResult = (typeof bitportal.events.place.result)[number];
/** The kind of place an address is, and no more. */
const kindOf = (at: string): (typeof bitportal.events.place.what)[number] => {
  const u = new URL(at, location.href);
  if (u.origin === location.origin) return u.pathname.startsWith("/walk/") ? "room" : u.pathname.startsWith("/go/") ? "door" : "other";
  return strangersSite(u.href) ? "other" : "listed-world";
};
const device = deviceWord(madeHere().ran.device);
/** The first place of a visit, for the daily totals: its kind, how it turned out, and how long it took if it came up. */
const countPlace = (what: ReturnType<typeof kindOf>, result: PlaceResult, ms?: number): void => {
  // The door page is a moment on the way, and no place.
  if (what === "door") return;
  countOutcome("world", "place", what, result);
  if (result === "came-up" && ms !== undefined) countOutcome("world", "place-time", timeWord(ms), device);
};
const countMenu = (result: "ready" | "failed"): void => countOutcome("world", "menu", result, device);
/** How the place being waited for turned out. */
const placeWas = (result: PlaceResult): void => {
  if (awaited) log.add("place", { what: kindOf(awaited.at), result, ms: Date.now() - awaited.since });
};
/** When BitLogin's panel was last asked for. */
let panelAsked = 0;
const panelWas = (result: (typeof bitportal.events.panel.result)[number]): void => log.add("panel", { result, ms: performance.now() - panelAsked });
/** Where this tab keeps the place that is in the frame. */
const AT_KEY = "bitportal:shell-at";
/**
 * How long a place is given to say it came up: once the browser says its page has loaded, and at the very most.
 * A browser doesn't always say that a page it refused to show in a frame has "loaded", so the second is what a
 * world that won't be framed costs: a blank for that long, and then the ordinary way. A world says it came up as
 * soon as its script begins, well before it has finished loading, so only a very slow line is ever caught by it.
 */
const HELLO_MS = 4000;
const AT_MOST_MS = 15_000;
/** How long a place may take before this page says over the view which one is opening, with a way back. */
const SLOW_MS = 500;
/** And while the place they are leaving is still in sight: later, so an ordinary crossing doesn't flash a line by. */
const LINE_MS = 1500;
/** After this long it is "still" opening. */
const STILL_MS = 5000;
/** The last stretch before the whole tab goes to it, said beforehand: the jump looked like a fault. */
const LAST_MS = 3000;

/** The sign-in address: the real one, which is what a world knows its own signer by. */
const SIGN_IN = new URL(INSTANCE.signer ?? "https://bitlogin.network/").origin;
const filled = (): boolean => !!document.fullscreenElement;
/** Asked, by the front page's "Enter Cyberspace", to fill the screen at the visitor's first press (fillAtFirstPress). */
let fillWanted = false;
const tell = (): void => {
  // To whatever is in the frame: whether the screen is filled is nobody's secret, nor that this page can show the
  // sign-in address's panel, and whose.
  // `holds` is whether this page can fill a screen at all: where a browser can't (a phone's, some of them), the
  // place in the frame is told so and offers no control for it, as it wouldn't as a page of its own.
  // `mouse`: your computers, or the window for a comment, are up over the place, and the visitor needs the mouse for them (the kit's
  // protocol/02-doors.md, "The mouse left free"). In every word while they are: one without it ends it. A place on an
  // older kit passes over it, and may hold the mouse still; the menu's own rows put the window away there.
  view.contentWindow?.postMessage({ nswp: "screen", holds: document.fullscreenEnabled === true, filled: filled(), signIn: SIGN_IN, ...(shellMenu?.computersUp() || choosing.up ? { mouse: "free" } : {}), ...(fillWanted && !filled() ? { fillAtPress: true } : {}) }, "*");
};
/** BitPortal's own sign-in, asked for from the window for a comment: told how it ended. The place below is told nothing. */
let ownSignIn: ((yes: boolean) => void) | null = null;
/** The panel, once it is known where the sign-in address is reached from here (a local copy, on a development server). */
let panel: Panel | null = null;
void toLocal(`${SIGN_IN}/`)
  .then((at) => new URL(at).origin)
  .catch(() => SIGN_IN)
  .then((at) => {
    panel = createPanel({
      at,
      noted: panelWas,
      told: (open, more) => {
        panelWas(open ? "ready" : more?.failed ? "never-ready" : more?.allowed ? "allowed" : "closed");
        const own = ownSignIn;
        if (!own) view.contentWindow?.postMessage({ nswp: "sign-in", open, ...(more?.failed ? { failed: true } : {}), ...(more?.allowed ? { allowed: true } : {}) }, "*");
        // As the panel goes: the menu's sheet comes back up where the panel was asked for from it, and has the keys;
        // otherwise the keys go back to the world.
        if (!open && !shellMenu?.panelClosed()) view.focus();
        if (!open && own) {
          ownSignIn = null;
          own(more?.allowed === true);
        }
      },
    });
  });
/** Whether the visitor has only just pressed something, by the browser's own account (a press in a frame counts for this page). */
const pressed = (): boolean => (navigator as Navigator & { userActivation?: { isActive: boolean } }).userActivation?.isActive !== false;

/** An address as a secure web address, or null: nothing else is ever gone to from here. */
const webAddress = (address: string): string | null => {
  try {
    const to = new URL(address, location.href);
    return to.protocol === "https:" || to.origin === location.origin ? to.href : null;
  } catch {
    return null;
  }
};

/** Since when somebody waits for what is opening, for the page in the frame to go on from (src/opening/opening.ts). */
const opened = window as OpeningWindow;
let firstPlace = true;
/** The room, asked for the ordinary way: what is gone to when nothing here works. */
const ROOM_PLAIN = "/walk/?plain=1";
/** What the frame was last sent to, if it has yet to say it came up: gone to as a page of its own if it never does. */
// (`failed`: said so, with "Try again". `again`: this site's own page, loaded again by itself in the frame: `loadedItselfAgain`.)
let awaited: { to: string; at: string; name: string; since: number; until: number; failed?: boolean; again?: boolean; timer: ReturnType<typeof setTimeout>; slow: ReturnType<typeof setTimeout> } | null = null;
const whereNow = whereTheyAre(AT_KEY, (where) => mayShow(where));
// Kept whole by the browser and shown again: they are here.
window.addEventListener("pageshow", (e) => {
  if (e.persisted) whereNow.stays();
});
/**
 * The whole tab, somewhere the frame can't show: this page's one way out (a place that didn't come up here, or this
 * site's own page asking for the whole tab). Not asked about, though a world below had said a round was being played.
 * (Before the menu has loaded, nothing is being played, and nothing is asked.)
 */
const leave = (to: string, why = "asked", replace = false): void => {
  // Said on the console, so a visitor's own log says why the page that keeps the screen was left.
  console.info(`[bitportal] shell: the whole tab goes to ${to} (${why})`);
  shellMenu?.leaving();
  // Another site by the whole tab, one of BitPortal's own worlds too: Back opens this page anew, at the last place that came
  // up here.
  if (new URL(to, location.href).origin !== location.origin) whereNow.leaves(lastProven);
  if (!replace) return location.assign(to);
  location.replace(to);
};
const giveUp = (why: string): void => {
  const to = awaited?.to ?? ROOM_PLAIN;
  // The place they were leaving is still in the frame: nothing has come from the new one yet, so it is slow to answer
  // and hasn't refused anything.
  const slow = leavingStill();
  placeWas("never-said");
  if (awaited) countPlace(kindOf(awaited.at), "never-said");
  // With no connection, a page of its own would be the browser's own error. Ours is said here instead, and asked for again here.
  if (awaited && offlineAt(awaited.at)) return;
  // This site's own page says it is opening too: its seconds go on there.
  if (opened.__bitportalOpening && !strangersSite(to) && new URL(to, location.href).origin === location.origin) keepSince(opened.__bitportalOpening);
  cameUp();
  // Someone else's site that didn't come up here: it refuses to be framed. Remembered on this device, so the Airlock
  // says so before the next door to it, and it is gone to the ordinary way from then on.
  if (!slow && strangersSite(to)) markRefuses(to);
  try {
    sessionStorage.removeItem(AT_KEY);
    // The room itself didn't come up in the frame: this tab goes the ordinary way from now on.
    if (to === ROOM_PLAIN) sessionStorage.setItem(PLAIN_KEY, "1");
  } catch {
    /* it goes all the same */
  }
  // What stands in the frame is the refusal, or the Airlock that sent them: neither is a place to come Back to, since each
  // would send them on into that world again. The page of a place they were leaving is one, and keeps its step.
  leave(to, why, !slow || atAirlock());
};
/** The site of a place they went back from while it was opening: what it says after that is too late, and not heard. */
let givenUp: string | null = null;
/**
 * `at` is the place itself, where `to` is only how it is gone to if it doesn't come up here (or a copy of it). `title`
 * is its name, from the door they went through, said by this site's own page.
 */
const await_ = (to: string, at = to, title?: unknown): void => {
  cameUp();
  givenUp = null;
  whereNow.stays();
  const place = new URL(at, location.href).href;
  const now = Date.now();
  awaited = {
    to,
    at: place,
    name: cleanTitle(title) || nameOf(place),
    since: now,
    until: now + AT_MOST_MS,
    timer: setTimeout(() => giveUp(`it didn't say it came up within ${AT_MOST_MS / 1000} s`), AT_MOST_MS),
    slow: setTimeout(sayOpening, SLOW_MS),
  };
  shellMenu?.opening({ name: awaited.name, address: hostOf(place) });
  // For the place's own page, whose sign goes on from this one's (src/opening/opening.ts). The first place's seconds run already.
  if (!firstPlace || !opened.__bitportalOpening) opened.__bitportalOpening = { at: now, said: true };
  firstPlace = false;
};
const cameUp = (): void => {
  if (!awaited) return;
  clearTimeout(awaited.timer);
  clearTimeout(awaited.slow);
  awaited = null;
  shellMenu?.opening(null);
};
/** A door's name for its world, as one short line of plain words: whoever announced the world chose it. */
const cleanTitle = (title: unknown): string => (typeof title === "string" ? title.replace(/[\p{C}\p{Zl}\p{Zp}]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60) : "");
const hostOf = (at: string): string => new URL(at, location.href).host;
/**
 * Whether the page they are leaving is still in the frame. A door is always left from this site's own page (the
 * room, the Airlock), which this page can see; once the next one has come it can't, or it is at the place's own path.
 */
const leavingStill = (): boolean => {
  try {
    const now = view.contentDocument?.URL;
    return !!awaited && !!now && now !== "about:blank" && new URL(now).pathname !== new URL(awaited.at).pathname;
  } catch {
    return false;
  }
};
/** Whether the Airlock's page is in the frame. */
const atAirlock = (): boolean => {
  try {
    return !!view.contentWindow?.location.pathname.startsWith("/go/");
  } catch {
    return false;
  }
};
/** A place by the name a visitor knows it by: this site's own two, or a world's address. */
const nameOf = (at: string): string => {
  const u = new URL(at, location.href);
  if (u.origin !== location.origin) return u.host;
  return u.pathname === MAIN_PLACE_PATH ? MAIN_PLACE_TITLE : u.pathname === "/walk/" ? "Your room" : "BitPortal";
};
/**
 * Where Back goes from a place that is still opening: the last one that came up, or the room. Null where there is
 * nowhere to go back to: the first place of the visit, where it is this site's own.
 */
const backFrom = (at: string): string | null => {
  if (!lastHere && new URL(at, location.href).origin === location.origin) return null;
  const place = (a: string): string => {
    const u = new URL(a, location.href);
    return u.origin + u.pathname;
  };
  return [lastProven, "/walk/"].find((to) => place(to) !== place(at)) ?? null;
};
/**
 * The place they went to isn't up yet: say which, and give the way back. Over the whole view once the page they left
 * has gone, since what is there then is blank; and until then only a line, so the room or the crossing's own picture
 * stays in sight. As the time runs out it says what comes next.
 */
const sayOpening = (): void => {
  if (!awaited) return;
  if (awaited.failed) return;
  const { name, at, since, until } = awaited;
  const now = Date.now();
  clearTimeout(awaited.slow);
  awaited.slow = setTimeout(sayOpening, 250);
  const line = leavingStill();
  if (line && now - since < LINE_MS) return;
  const opening = openingOf(at, location.href, name);
  // One that loaded itself again isn't opened on its own when the time is up: it is said, with "Try again".
  const last = !awaited.again && until - now <= LAST_MS ? `${name} is taking a while. Opening it on its own…` : "";
  // Over the whole view the sign says for itself that it is still loading (public/bitportal.css, "Opening").
  if (line) covered(last || (now - since >= STILL_MS ? `Still opening ${opening.name}…` : openingWords(opening)), backFrom(at) !== null, { line, address: opening.address });
  else covered(openingWords(opening), backFrom(at) !== null, { opening, last });
};

/**
 * What the frame is handed, for where it is sent (docs/plans/full-screen-in-every-world.md, 2): set before it goes,
 * since a browser reads both when the frame is sent somewhere. BitPortal's own pages and worlds: as they always were.
 * Someone else's world: the headset, a gamepad and sound, and a sandbox with no way to move the whole tab by itself
 * (travel goes through this page, as kit worlds' does). The microphone in someone else's world follows the visitor's
 * own switch (the plan's step 3; the owner, 2026-12-04: "if a user turns on their mic, it should not matter what world
 * they go to"): handed at the crossing where this page's own record says it was on as they left the last place
 * (room-record.ts, written only from a frame it handed the microphone), and lent at their own press of Mic in the world
 * (`lendMic`, below). Never because a world asked.
 */
const OWN_ALLOW = "xr-spatial-tracking *; microphone *; autoplay *; gamepad *; clipboard-write *; fullscreen 'none'";
const STRANGER_ALLOW = "xr-spatial-tracking *; autoplay *; gamepad *; fullscreen 'none'";
const STRANGER_ALLOW_MIC = "xr-spatial-tracking *; microphone *; autoplay *; gamepad *; fullscreen 'none'";
/** Whether the frame's `allow` hands it the microphone now. */
const micLent = (): boolean => /\bmicrophone\b/.test(view.getAttribute("allow") ?? "");
// `allow-storage-access-by-user-activation`: a frame in their world (the sign-in address's, signing for them there)
// may ask the browser, at a press, for its own storage, as it may anywhere else. Without it the browser refuses
// ("The document is sandboxed"), and the visitor is a guest in every such world (runner job 10c, 2026-12-16). It lets
// a frame reach only its own site's storage, and nothing of this page's.
const STRANGER_SANDBOX = "allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads allow-storage-access-by-user-activation";
const dressFor = (to: string): void => {
  const theirs = strangersSite(to);
  const allow = !theirs ? OWN_ALLOW : roomRecordHeld() ? STRANGER_ALLOW_MIC : STRANGER_ALLOW;
  if (view.getAttribute("allow") !== allow) view.setAttribute("allow", allow);
  if (theirs) view.setAttribute("sandbox", STRANGER_SANDBOX);
  else view.removeAttribute("sandbox");
};
/**
 * "Sign in", pressed on this site's own front page (src/shared/sign-in-press.ts): read as this page opens, since the
 * browser forgets the press with the page it was on. It stands for one press, once, and only for this site's own room
 * asking for BitLogin's question.
 */
let signInPress = signInPressedAt();
const pressedBefore = (origin: string, mode: PanelMode): boolean => {
  if (signInPress === null || origin !== location.origin || mode !== "ask") return false;
  const fresh = Date.now() - signInPress < SIGN_IN_PRESS_MS;
  signInPress = null;
  return fresh;
};

/**
 * The cover: this page's own, over the frame, so a page that hasn't proven where it is can't be pressed or read as
 * ours (the plan, 1). Up while a page that came into the frame hasn't said where it is; and, where what came is not a
 * world BitPortal shows, it stays up saying so, with the way back, and the frame is cleared.
 */
const cover = document.getElementById("opening")!;
cover.classList.add("shell-cover");
const coverWords = cover.querySelector<HTMLElement>(".opening-name")!;
/** What is heard of it (a screen reader): each thing once, not the lines that come as it waits. */
const coverAloud = document.getElementById("opening-aloud")!;
const coverBack = document.createElement("button");
coverBack.type = "button";
coverBack.className = "button";
coverBack.textContent = "Back";
/** The address of what is opening, by this page's own reading of it: a name is whatever its maker called it. */
const coverAddress = cover.querySelector<HTMLElement>(".opening-at")!;
coverAddress.classList.add("shell-cover-address");
coverBack.hidden = true;
cover.querySelector(".opening-do")!.prepend(coverBack);
const coverStill = cover.querySelector<HTMLElement>(".opening-still")!;
const STILL_LOADING = coverStill.textContent ?? "";
/** The last place that proved where it was, to go back to. */
let lastProven = "/walk/";
let cleared = false;
let usage: ReturnType<typeof countUsage>;
let usageEpoch = 0;
function leaveUsage(): void {
  usageEpoch++;
  usage?.stop();
  usage = undefined;
}
/** Whether one of our own places is in sight, on a flat screen, with nothing over it that they are busy with. */
const placeClear = (): boolean => {
  // On the way to another place it goes with the one they leave.
  if (!lastHere || awaited || !cover.hidden || !shellMenu || shellMenu.open || shellMenu.chatUp || shellMenu.computersUp() || choosing.up || panel?.open) return false;
  const { world } = shellMenu.below;
  if (world?.playing || world?.state.headset.presenting || document.querySelector("dialog[open]")) return false;
  const at = (lastHere.data as { at?: unknown }).at;
  if (lastHere.origin !== location.origin) return publicWorld(lastHere.origin, at);
  // The room, unless a sheet of its own is up.
  return typeof at === "string" && at.startsWith("/walk/") && !view.contentDocument?.querySelector("dialog[open]");
};
/** For the room's notice on arriving, which says in one sheet what the line would (shared/usage-words.ts, `wordsFromShell`). */
(window as ShellWindow)[WORDS_FOR_ROOM] = () => {
  const words = usageWords("world");
  return words && { ...words, bind: (box) => bindUsage(box) };
};
/** Has the line on counting look again whether it may stand here, at once. */
let lookAtLine: (() => void) | undefined;
/** Whoever hasn't been told what is counted is told in a line over the place (counting.ts). A browser driven by a script isn't. */
function tellInPlace(): void {
  if (navigator.webdriver || !usageWords("world")?.short) return;
  const box = switchFor(bindUsage);
  void import("./counting.js").then(({ startCounting }) => { lookAtLine = startCounting({
    words: () => usageWords("world"),
    clear: placeClear,
    topTaken: (left, right) => shellMenu?.topTaken(left, right) ?? 0,
    messages: () => shellMenu?.messages ?? [],
    more: () => {
      const words = usageWords("world");
      if (words) void import("../shared/notice.js").then(({ usageNotice }) => {
        if (usageNotice(words, { box, manage: "You can switch this off here, or later in the menu, under View." })) document.querySelector("dialog.notice[open]")?.addEventListener("close", () => view.focus(), { once: true });
      }).catch(() => {});
    },
    off: () => {
      box.checked = false;
      box.dispatchEvent(new Event("change"));
    },
    back: () => view.focus(),
  }); }).catch(() => {});
}
const covered = (words: string, back: boolean, o: { line?: boolean; address?: string; opening?: Opening; last?: string } = {}): void => {
  leaveUsage();
  const address = o.opening?.address ?? o.address ?? "";
  const whole = !o.line && (cover.hidden || cover.classList.contains("line"));
  // Changed only where it differs: a line said again as it waits isn't read out again.
  if (coverWords.textContent !== words) coverWords.textContent = words;
  if (coverAddress.textContent !== address) coverAddress.textContent = address;
  cover.classList.toggle("line", o.line === true);
  // The sign, with its lines, only while a place opens; anything else this says stands by itself.
  cover.classList.toggle("only-words", !o.opening && !o.line);
  cover.classList.toggle("theirs", o.opening?.own !== true);
  cover.classList.toggle("last", !!o.last);
  const still = o.last || STILL_LOADING;
  if (coverStill.textContent !== still) coverStill.textContent = still;
  if (whole) cover.classList.remove("failed");
  if (whole && awaited) cover.style.setProperty("--since", `${Math.min(0, (opened.__bitportalOpening?.at ?? awaited.since) - Date.now())}ms`);
  const heard = o.opening ? words.replace("…", "") : words;
  if (coverAloud.textContent !== heard && !(o.opening && !lastHere)) coverAloud.textContent = heard;
  // Back is new here where the page itself began covered, too.
  const backComes = back && !o.line && (whole || coverBack.hidden);
  coverBack.hidden = !back;
  cover.hidden = false;
  // The keys go to Back as the view is covered, there being nothing else to use them on; never while the place they
  // are leaving is still in sight, nor from under the menu's sheet.
  if (backComes && !shellMenu?.open) coverBack.focus();
};
const uncover = (): void => {
  const had = document.activeElement === coverBack;
  cover.hidden = true;
  if (had) view.focus();
};
/** A file of the place in the frame didn't come, or it met a fault as it was built: said here, and nothing more is waited for (src/opening/opening.ts). */
const openingFailed = (how: Failed): void => {
  if (!awaited) return;
  clearTimeout(awaited.timer);
  clearTimeout(awaited.slow);
  awaited.failed = true;
  const opening = openingOf(awaited.at, location.href, awaited.name);
  covered(openingWords(opening), backFrom(awaited.at) !== null, { opening });
  cover.querySelector(".opening-failed")!.textContent = failedWords(opening, how);
  cover.classList.add("failed");
  // Its own page, under this one, has said it to a screen reader.
};
/** This site's own page in the frame, where that is what is there: the browser shows its document to no other site's page. */
const ownInFrame = (): Document | null => {
  try {
    const page = view.contentDocument;
    return page && page.URL.startsWith(`${location.origin}/`) && showsInShell(page.URL) ? page : null;
  } catch {
    return null;
  }
};
/**
 * The browser itself says that there is no connection, and the place asked for is this site's own: that is why it didn't
 * come. The frame is cleared as ever (what is in it can't be told from somebody else's page); only the words and the
 * button are the ones of a place that didn't load. False, and nothing done, anywhere else.
 */
const offlineAt = (at: string): boolean => {
  const place = new URL(at, location.href);
  if (navigator.onLine !== false || place.origin !== location.origin || !place.pathname.startsWith("/walk/")) return false;
  cleared = true;
  sendFrame("about:blank");
  await_(ROOM_PLAIN, place.href);
  openingFailed("load");
  return true;
};
/** The page of ours that has loaded and hasn't said that it is up yet: its `here`, however late, is this page's and not the next one's. */
let ownLate: Document | null = null;
/**
 * This site's own page loaded itself again in the frame ("Try again" on its own sign or on the card without graphics,
 * the kit's Refresh) and hasn't said that it is up. It is never somebody else's, so it is never cleared as one: it has
 * the whole time a place is given (`AT_MOST_MS`), under its own name, and then it is said that it didn't load.
 */
const loadedItselfAgain = (page: Document): void => {
  ownLate = page;
  // It says itself already that it failed, with its own "Try again".
  if (page.getElementById("opening")?.classList.contains("failed")) return;
  await_(ROOM_PLAIN, page.URL);
  if (!awaited) return;
  awaited.again = true;
  clearTimeout(awaited.timer);
  awaited.timer = setTimeout(() => {
    placeWas("never-said");
    openingFailed("load");
  }, AT_MOST_MS);
  // Its own sign has run since it was asked for: this one goes on from there.
  const began = page.defaultView?.performance.timeOrigin;
  if (began) opened.__bitportalOpening = { at: began, said: true };
  sayOpening();
};
/** "Try again": the same place, asked for again. What had come of it is still kept by the browser. */
cover.addEventListener("opening-again", (e) => {
  if (!awaited) return;
  e.preventDefault();
  const { to, at, name } = awaited;
  opened.__bitportalOpening = null;
  await_(to, at, name);
  cover.hidden = true;
  covered(openingWords(openingOf(at, location.href, name)), backFrom(at) !== null, { opening: openingOf(at, location.href, name) });
  try {
    // Our own page, there already without its code: loaded again. The same address given to the frame may load nothing.
    if (view.contentWindow && view.contentWindow.location.origin === location.origin && view.contentWindow.location.href !== "about:blank") return view.contentWindow.location.reload();
  } catch {
    /* someone else's: sent there again */
  }
  sendFrame(at);
});
coverBack.addEventListener("click", () => {
  const from = awaited?.at;
  const to = (from && backFrom(from)) ?? lastProven;
  uncover();
  cleared = false;
  if (unheard) clearTimeout(unheard);
  unheard = null;
  // Waited for as any place is, in place of the one they gave up on: that one is never gone to now.
  await_(to.startsWith("/") ? ROOM_PLAIN : to, to);
  // Its page may have come already, with its scripts on their way: what it says from now on isn't heard.
  const slow = from ? new URL(from).origin : null;
  if (slow && slow !== new URL(to, location.href).origin) givenUp = slow;
  sendFrame(to);
});
/** What came into the frame isn't a world BitPortal shows: cleared, said, and the way back. */
const notShown = (): void => {
  log.add("place", { what: "other", result: "not-shown" });
  countPlace("other", "not-shown");
  cleared = true;
  forgetWhere();
  sendFrame("about:blank");
  covered("That world sent you somewhere BitPortal doesn't show.", true);
};
/**
 * Against impersonation only (a copy of a sign-in or a pay screen drawn inside a world, under BitPortal's bar): the
 * first time a visitor stands in a world that isn't one of BitPortal's own, said once on this device, as a passing line.
 * Signing in and paying happen only in the sign-in address's own panel over this page, never in a world's frame.
 */
const STRANGER_LINE_KEY = "bitportal:stranger-line";
const STRANGER_LINE = "BitPortal never asks you to sign in or pay inside a world.";
const strangerLine = document.createElement("p");
strangerLine.className = "shell-line";
strangerLine.hidden = true;
view.after(strangerLine);
const sayStrangerLineOnce = (): void => {
  try {
    if (localStorage.getItem(STRANGER_LINE_KEY) === "1") return;
    localStorage.setItem(STRANGER_LINE_KEY, "1");
  } catch {
    /* said every time, then */
  }
  strangerLine.textContent = STRANGER_LINE;
  strangerLine.hidden = false;
  setTimeout(() => (strangerLine.hidden = true), 8000);
};
/** Send the frame somewhere, dressed for it. */
const sendFrame = (to: string, replace = false): void => {
  dressFor(to);
  leaveUsage();
  if (replace) view.contentWindow?.location.replace(to);
  else view.src = to;
};

/**
 * The words the frame says, for the menu (menu.ts). The menu's code is loaded after the frame has been sent on its
 * way, so a place can say where it is before the menu is listening: its last `here` is kept, and said again to the
 * menu as it starts. An answer that reaches a world late still stands (the kit's own rule).
 */
const menuHears = new Set<(e: MessageEvent) => void>();
let lastHere: MessageEvent | null = null;
/**
 * What the place in the frame has said in the menu's words since its `here`, while no menu was listening: its
 * description, a key of the visitor's it forwarded, a line it said. This page tells a place that it has the menu
 * from its first file, before the menu's own file has come, so a place may speak into that gap. Nothing is lost:
 * it is all said again to the menu, in order, as the menu starts. Only so much is kept, the newest; a place can't
 * fill this page by talking.
 */
const KEPT_WORDS = 48;
let unheardWords: MessageEvent[] = [];
const heardByMenu = {
  addEventListener(_type: "message", fn: (e: MessageEvent) => void): void {
    menuHears.add(fn);
    // Once whoever is listening has finished being made: the place's `here`, and then what it said after it.
    const said = lastHere;
    const after = unheardWords;
    unheardWords = [];
    if (said)
      queueMicrotask(() => {
        if (said !== lastHere || said.source !== view.contentWindow || !menuHears.has(fn)) return;
        fn(said);
        for (const word of after) fn(word);
      });
  },
  removeEventListener(_type: "message", fn: (e: MessageEvent) => void): void {
    menuHears.delete(fn);
  },
};
/**
 * Whether the menu's own file didn't come (it failed, or took too long): then a place is told this page hasn't the
 * menu, and draws its own. If the file comes after all, the menu says it has it, and the place puts its own away:
 * the kit's rule for an answer that changes.
 */
let menuFailed = false;
/** How long the menu's file is given before the place is told to draw its own. */
const MENU_FILE_MS = 8000;
/**
 * The room word this page says to a place in its first word, beside its settings: its own record that the microphone
 * was on where they came from (room-record.ts), taken once for each place that says `here`, so its first file's answer
 * below and the menu's (the kit's `portBelow`) say the same. Only to a frame this page handed the microphone: someone
 * else's world handed none is told nothing, and the record is left as it is. The look is the menu's file's to say
 * (menu.ts): this first file loads nothing of who the visitor is.
 */
let placeRoom: { here: MessageEvent; room: MenuRoomWord | null } | null = null;
const roomFor = (place: { origin: string; path: string }): MenuRoomWord | null => {
  if (placeRoom && placeRoom.here === lastHere) return placeRoom.room;
  const room = strangersSite(place.origin) && !micLent() ? null : roomWordFor(place, location.origin);
  if (lastHere) placeRoom = { here: lastHere, room };
  return room;
};
/** Say to the place that last said `here` whether this page has the menu. Only before the menu's own file listens. */
const answerPlace = (): void => {
  const said = lastHere;
  if (!said || said.source !== view.contentWindow || !said.origin || said.origin === "null") return;
  const v = menuVersionOf(said.data);
  if (!v) return;
  if (SHELL_MENU && !menuFailed) {
    // With the switch on: "this page has the menu", from this first file and before anything else is loaded, with
    // the visitor's settings as the menu's own file will say them (the same reader: settings.ts). A place that
    // starts fast can speak before the menu's file has come, and must not be kept waiting on it.
    const at = (said.data as { at?: unknown }).at;
    const room = roomFor({ origin: said.origin, path: typeof at === "string" ? at : "" });
    view.contentWindow?.postMessage({ nswp: "menu", has: true, v, settings: { ...shellSettings(), faultLog: log.on }, ...(room ? { room } : {}) }, said.origin);
  } else {
    // With the menu's switch off, or its file not come: "this page hasn't the menu", and the place draws its own at
    // once. Otherwise the place waits for an answer that never comes, and its menu is late for every visitor.
    view.contentWindow?.postMessage({ nswp: "menu", has: false }, said.origin);
  }
};
/** Whether the frame's page has finished loading since it was last sent somewhere. */
let viewLoaded = false;
let shellMenu: ShellMenu | null = null;
/**
 * The microphone lent to the place in the frame at the visitor's own press of Mic there (the kit's `portBelow` asks
 * this page only during its own user activation): the frame's `allow` gains it, and this page's own record says the
 * microphone is on, so the world, which loads itself again to take it up, is told so in its first word. Never on a
 * world's word alone.
 */
const LENT_RELOAD_MS = 30_000;
let lentFor: { origin: string; at: number } | null = null;
const lendMic = (): void => {
  const origin = lastHere?.origin;
  if (!origin) return;
  if (!micLent()) view.setAttribute("allow", strangersSite(origin) ? STRANGER_ALLOW_MIC : OWN_ALLOW);
  leftPlace({ has: true, joined: true, mic: true, count: 0 }, true);
  lentFor = { origin, at: Date.now() };
};
/** How long a reload may take to go before this page says it is still here. */
const STAYED_MS = 10_000;
let renewing = false;
const renewBoth = (): void => {
  if (renewing) return;
  const answer = (word: "going" | "no" | "stayed"): void => view.contentWindow?.postMessage({ bitportal: "renew", answer: word }, location.origin);
  if (!shellMenu?.mayRenew() || choosing.up) return answer("no");
  renewing = true;
  answer("going");
  keepFill(filled());
  // A moment for the room to hear it, so that the browser doesn't ask there about leaving.
  setTimeout(() => {
    shellMenu?.leaving();
    location.reload();
  }, 150);
  // Still here: they chose to stay when the browser asked.
  setTimeout(() => {
    renewing = false;
    keepFill(false);
    answer("stayed");
  }, STAYED_MS);
};
/** Whether the place in the frame was handed the microphone by this page (set as it arrives, read as it is left). */
let micHandedThere = false;
/** "Send to an agent", over the world a comment was just made in (comment-window.ts). */
const choosing = commentWindow({
  ready: () => (shellMenu && !shellMenu.busy() && !panel?.open && cover.hidden && !document.hidden ? { agents: shellMenu.agents, look: shellMenu.look, large: device !== "desktop" && device !== "phone" } : null),
  displaced: () => !!panel?.open || !shellMenu || shellMenu.open || shellMenu.headset(),
  // With the menu's own BitAgents, which may not have come yet: without it the comment waits there, as ever.
  load: () => Promise.all([import("./chooser.js"), shellMenu?.agentsCome()]).then(([file, come]) => {
    if (!come) throw new Error("BitAgents didn't load");
    return file;
  }),
  signIn: () => (panel && !panel.open ? () => new Promise((done) => {
    if (!panel || panel.open || !pressed()) return done(false);
    ownSignIn = done;
    panelAsked = performance.now();
    panel.show(location.origin, "ask", null);
  }) : null),
  changed: (open) => {
    if (open) shellMenu?.down();
    // One thing at a time: the line on counting goes, and its time stands still.
    if (open) lookAtLine?.();
    tell();
    if (!open && !shellMenu?.open && !panel?.open) view.focus();
  },
});
/** Only from a place that may be shown here. Its file is fetched at the first one: this page starts without it. */
const keepComment = async (said: unknown, origin: string): Promise<void> => {
  // Read now: the browser forgets a press within seconds.
  const at = lastHere, press = pressed();
  if (origin !== location.origin && !(await mayShow(origin))) return;
  const choose = choosing.comes(origin, press);
  const { commentWord } = await import("./commentWord.js");
  const answer = await commentWord(said, origin);
  if (!answer || lastHere?.origin !== origin) return;
  const post = (word: object): void => view.contentWindow?.postMessage(word, origin);
  if (answer.t !== "comment-kept") return post(answer);
  // `choose`: they are being asked here which session gets it. Nothing of who they are, or what they choose.
  // Still there is still in that place: one that says `here` twice, or is loaded again, hasn't been left.
  const same = (): boolean => !!lastHere && !!at && lastHere.origin === at.origin && (lastHere.data as { at?: unknown }).at === (at.data as { at?: unknown }).at;
  await choose(answer.id, same, (now) => post(now ? { ...answer, choose: true } : answer));
};

addEventListener("message", (sent: MessageEvent) => {
  if (sent.source !== view.contentWindow && !lastWord(sent)) return;
  const e = believed(sent, sent.source === view.contentWindow && isUp({ ours: sent.origin === location.origin, stays: whose.stays(), sameSite: lastHere?.origin === sent.origin, awaited: !!awaited, unproven: !!unheard }));
  // They went back from it while it was opening: whatever it says now is too late.
  if (givenUp && e.origin === givenUp) return;
  const said = e.data as { nswp?: unknown; fill?: unknown; at?: unknown; to?: unknown } | null;
  if (!said || typeof said !== "object") return;
  let twice = false;
  /** The page that is up says where it is: no load is to come for this word, and its visit is counted already. */
  const stays = said.nswp === "here" && (said as { again?: unknown }).again === true;
  // Refresh pressed in our own room or Cyberspace: this page is loaded again, and the room with it (shared/renew.ts).
  if ((said as { bitportal?: unknown }).bitportal === "renew") {
    if (e.origin === location.origin) renewBoth();
    return;
  }
  if (said.nswp === "here") {
    // Another place is up, so nothing of the one given up on can still be coming: from here it is a place like any other,
    // and heard if this one sends its own frame there.
    givenUp = null;
    // The same place again (a reload, or its own page's `here` said twice) is no arrival: the room it showed isn't
    // carried into itself. The world's own storage keeps what the visitor pressed there.
    const samePlace = !!lastHere && lastHere.origin === e.origin && (lastHere.data as { at?: unknown }).at === said.at;
    if (stays) whose.again();
    else twice = whose.here();
    lastHere = e;
    unheardWords = [];
    // Answered from here, always, and before anything else is done about the new place: this is a few lines,
    // where the kit's own end has the whole menu's work to do before it answers. Once the menu's file is listening
    // the kit's end answers too, after this, with the same settings from the same reader.
    answerPlace();
    // A new place has arrived: the menu's sheet, if it was left up in the last one, is put away.
    shellMenu?.arrived(e.origin);
    // So is the window for a comment made there: it waits in BitAgents.
    if (!samePlace) choosing.close();
    // Whether this page handed the place that has just arrived the microphone: its frame was dressed with it, and it is
    // BitPortal's own (a world of someone else's never is, in this step). Read when it is left (`leftPlace` above).
    micHandedThere = micLent();
    // A reload of the same place forgets the record (it isn't an arrival), except the one a world makes to take up the
    // microphone just lent at the visitor's press (`lendMic`): that one is told it, once.
    if (samePlace && !(lentFor && lentFor.origin === e.origin && Date.now() - lentFor.at < LENT_RELOAD_MS)) forgetRoomRecord();
    lentFor = null;
  } else if (SHELL_MENU && said.nswp === "menu" && menuHears.size === 0 && lastHere && e.origin === lastHere.origin) {
    // Spoken into the gap before the menu's file has come: kept, the newest of it, and said to the menu as it starts.
    // Only where a menu can come: with the switch off nothing ever listens, and nothing is kept for it.
    unheardWords.push(e);
    if (unheardWords.length > KEPT_WORDS) unheardWords.shift();
  }
  // A page's last word (`lastWord`) is only counted: the menu hears the frame alone.
  if (e.source === view.contentWindow) for (const fn of [...menuHears]) {
    fn(e);
    // The page before it loaded without a word: said once, the menu would drop this place at its own load (whose-word.ts).
    if (twice) fn(e);
  }
  if (said.nswp === "here") {
    // Proven by the browser's word for where it came from: a world BitPortal shows stays, anything else is cleared.
    if (!stays) leaveUsage();
    const epoch = usageEpoch;
    const fromOrigin = e.origin;
    // Counted once it is known that the place may be shown: until then it only says it came up.
    // One that loaded itself again had been counted as it first came up.
    const came = awaited && !awaited.again ? { what: kindOf(awaited.at), ms: Date.now() - awaited.since } : null;
    void (fromOrigin === location.origin ? Promise.resolve(true) : mayShow(fromOrigin)).then((may) => {
      if (e.source !== view.contentWindow) return;
      if (!may) return notShown();
      if (came) countPlace(came.what, "came-up", came.ms);
      uncover();
      if (strangersSite(fromOrigin)) sayStrangerLineOnce();
      if (!stays && epoch === usageEpoch && publicWorld(fromOrigin, said.at)) {
        // Before they have been shown what is counted (notice.ts), the script sends no view.
        usage = countUsage("world", () => epoch === usageEpoch && cover.hidden && !panel?.open && !shellMenu?.open);
      }
    });
    placeWas("came-up");
    cameUp();
    // The line on counting doesn't stand over a place that isn't on the list, not for a moment.
    lookAtLine?.();
    // A panel kept for the last place is not for this one, unless this is a page of the same origin.
    panel?.placeIs(e.origin);
    // Where they are, to come back to: a page of this site by its path, a world by its address. Never the
    // Airlock, which is a moment on the way, and never anything but a place that may be shown here.
    const at = typeof said.at === "string" && said.at.startsWith("/") && said.at.length <= 300 ? said.at : "/";
    const where = e.origin === location.origin ? at : `${e.origin}${at}`;
    // At the Airlock they are between places, and if they stay there (a door that won't open, a way home it
    // couldn't read) the place to come back to is the room: never the world they were in before it.
    if (e.origin === location.origin && at.startsWith("/go/")) void whereNow.remember("/walk/");
    else {
      void whereNow.remember(where);
      void mayShow(where).then((may) => {
        if (may) lastProven = where;
      });
    }
    // Said for the page that has just loaded (late), or for the one about to (a place says it as its script starts,
    // before its page has finished loading).
    if (unheard) {
      clearTimeout(unheard);
      unheard = null;
    } else if (!stays && (!ownLate || ownLate !== ownInFrame())) heard = true;
    ownLate = null;
    tell();
  } else if (said.nswp === "comment" && e.source === view.contentWindow && lastHere?.origin === e.origin) {
    // A comment laid ready for an agent of theirs. It waits for their press, here or in BitAgents: it never goes by itself.
    void keepComment(e.data, e.origin);
  } else if (said.nswp === "opening" && e.origin === location.origin && (said as { failed?: unknown }).failed) {
    openingFailed((said as { failed?: unknown }).failed === "fault" ? "fault" : "load");
  } else if (said.nswp === "screen" && typeof said.fill === "boolean") {
    // Asked at the visitor's own press in the frame, which a browser counts for this page too.
    void (said.fill ? document.documentElement.requestFullscreen() : document.exitFullscreen()).catch(() => tell());
  } else if (said.nswp === "sign-in" && isPanelMode((said as { mode?: unknown }).mode)) {
    // Only at the visitor's own press in the frame: a world doesn't get to put a sign-in in front of someone.
    // (Or at the press on this site's own Sign in that brought them here, for this site's own room.)
    if (!panel || panel.open) return;
    const mode = (said as { mode: PanelMode }).mode;
    if (!pressedBefore(e.origin, mode) && !pressed()) return;
    const menu = readMenuPlace((said as { menu?: unknown }).menu);
    const asker = e.origin;
    // And only for a place that may be shown here: this site's own pages, and the worlds named.
    void (asker === location.origin ? Promise.resolve(true) : mayShow(asker)).then((may) => {
      // Still the same place in the frame: the answer is for whoever asked.
      if (!may || e.source !== view.contentWindow) return;
      // The sheet is never under the panel: a place's own row, pressed in the sheet, puts it away first, as the menu's
      // own rows do, and it comes back up when the panel goes.
      shellMenu?.aside();
      panelAsked = performance.now();
      panel?.show(asker, mode, menu);
    });
  } else if (said.nswp === "send" && e.origin === location.origin && typeof said.to === "string") {
    // This site's own page (the Airlock, the room) sending the frame on: dressed for where it goes, then sent; and if
    // the place doesn't come up here, it is gone to whole. Only ever to a web address.
    const to = webAddress(said.to);
    const real = typeof (said as { real?: unknown }).real === "string" ? webAddress((said as { real: string }).real) : to;
    if (!to || !real) return;
    const replace = (said as { replace?: unknown }).replace === true;
    // By where it really leads: a local copy stands for its world (`mayShow`, as every other way into the frame).
    void mayShow(real).then((may) => {
      if (!may) {
        log.add("place", { what: kindOf(real), result: "whole-tab" });
        countPlace(kindOf(real), "whole-tab");
        return leave(to, "not one this page shows", replace);
      }
      await_(to, real, (said as { title?: unknown }).title);
      sendFrame(to, replace);
    });
  } else if (said.nswp === "outcome" && e.origin === location.origin) {
    // What this site's own page in the frame saw, in listed words: counted from here, by the same choices as the rest.
    const told = readOutcome(said);
    if (told?.name === "answer-time") countOutcome("world", told.name, timeWord(told.ms), told.b);
    else if (told?.name === "door-time") countOutcome("world", told.name, waitWord(told.ms), device);
    else if (told?.name === "used-today") countOutcome("world", told.name, told.a, device);
    else if (told) countOutcome("world", told.name, told.a, told.b);
    if (told?.name === "arrive" && told.ms !== undefined) countOutcome("world", "arrive-time", timeWord(told.ms), device);
  } else if (said.nswp === "whole" && e.origin === location.origin && typeof said.to === "string") {
    // This site's own page asking for the whole tab to go somewhere the frame can't show (the front page, the lobby).
    const to = webAddress(said.to);
    if (to) leave(to, "this site's own page asked for the whole tab", (said as { replace?: unknown }).replace === true);
  } else if (said.nswp === "going" && e.origin === location.origin && typeof said.to === "string") {
    // This site's own Airlock is sending the frame on: if the place doesn't come up here, it is gone to whole.
    // Only ever to a web address: what is kept here is what this whole page may be sent to.
    const to = webAddress(said.to);
    if (to) await_(to);
  }
});
document.addEventListener("fullscreenchange", () => {
  if (filled()) fillWanted = false;
  tell();
  // The keys are the world's: they go to whatever is in the frame, not to this page, unless the menu's sheet is up.
  if (!shellMenu?.open) view.focus();
});
/** Whether the page coming into the frame has said where it is, before its page finished loading. */
let heard = false;
/** The same as the menu has to hear it (whose-word.ts). Another site's page shows no document: null. */
const whose = whoseWord(() => {
  try {
    return view.contentDocument;
  } catch {
    return null;
  }
});
/** Waiting, after a page loaded without saying, for it to say so late. */
let unheard: ReturnType<typeof setTimeout> | null = null;
view.addEventListener("load", () => {
  viewLoaded = true;
  whose.load();
  // A panel that was up was for the place that has gone. Its frame is kept, hidden, until this place says whose it
  // is ("here"); a place that never says is never shown the panel at all.
  panel?.close();
  // A page came into the frame and never said where it is (a browser's own "refused to connect", say): what was
  // kept is no longer where they are, so a refresh comes back to the room instead of an older place.
  if (unheard) clearTimeout(unheard);
  unheard = null;
  ownLate = null;
  // What loaded itself again has been loaded once more, or has gone somewhere else: looked at afresh.
  if (awaited?.again) cameUp();
  const own = ownInFrame();
  if (heard) heard = false;
  else if (cleared && view.getAttribute("src") === "about:blank") {
    // The frame, cleared by this page: nothing to prove.
  } else if (own && !awaited) {
    loadedItselfAgain(own);
  } else if (own) {
    // This site's own page, for the first time or asked for again: it keeps the whole time it was given (`AT_MOST_MS`).
    if (awaited?.failed) return;
    ownLate = own;
    sayOpening();
  } else {
    // Not yet proven: covered until it says where it is.
    if (awaited?.failed) return;
    if (awaited) {
      awaited.until = Math.min(awaited.until, Date.now() + HELLO_MS);
      sayOpening();
    } else covered("Opening…", false);
    unheard = setTimeout(() => {
      unheard = null;
      forgetWhere();
      // Never said where it is, and not a crossing this page is waiting on (that one is gone to whole, below): it
      // is not a world BitPortal shows.
      if (awaited) return;
      // The place that was there was this site's own, and the connection is gone: that is what is said.
      const at = lastHere?.origin === location.origin ? (lastHere.data as { at?: unknown }).at : null;
      if (typeof at !== "string" || !offlineAt(at)) notShown();
    }, HELLO_MS);
  }
  // Each place that comes into the frame is given the keys as it arrives: a visitor walks on with no press. Not
  // from under the menu's sheet: a page can finish loading long after it came up, and by then the visitor may have
  // the sheet open, which has the keys while it is up; nor from Back, where the view is covered.
  if (!shellMenu?.open && document.activeElement !== coverBack) view.focus();
  // Its page has loaded, so it has had its chance to say so: a little longer, and then the ordinary way. A page of this
  // site's own isn't hurried: on a slow phone its code can need longer than that after the load.
  if (awaited && !own && !awaited.failed) {
    clearTimeout(awaited.timer);
    awaited.timer = setTimeout(() => giveUp(`its page loaded and didn't say it came up within ${HELLO_MS / 1000} s`), HELLO_MS);
  }
});

/**
 * Whether a place may be shown here, by where it really is: on a development server a world is a copy at a local
 * address, and it is the world it is a copy of that is on the list.
 */
const mayShow = async (where: string): Promise<boolean> => {
  if (where.startsWith("/")) return showsInShell(where);
  try {
    return showsInShell(await fromLocal(where));
  } catch {
    return false;
  }
};
const forgetWhere = (): void => {
  try {
    sessionStorage.removeItem(AT_KEY);
  } catch {
    /* nothing kept */
  }
};
/**
 * Asked to fill the screen (the front page's "Enter Cyberspace", the owner's "the selling point entry into BitPortal"):
 * a browser fills a screen only at a press, so it is filled at the visitor's first press. On this page itself, here;
 * in the frame, BitPortal's own room asks for it at that press (`fillAtPress` in what it is told, src/walk/main.ts),
 * as a world's own Full screen does, and a browser counts the press for this page too. Once, and only where a screen
 * can be filled at all.
 *
 * Never at a press on the menu's own bar or sheet, nor at one of the menu's own keys (`isMenuKey`: the bar's digits,
 * M, the summons, Escape; the room keeps to the same, src/walk/main.ts): asking to fill the screen uses up the press for
 * every page in the tab, the frame's too, and a world's control pressed there (Enter VR, above all) is the world's to
 * act on with that press. The first press on the view, or any other key, fills it, as before.
 */
const fillAtFirstPress = (): void => {
  if (!document.fullscreenEnabled) return;
  fillWanted = true;
  const fill = (e: Event): void => {
    if (!fillWanted || filled() || !pressed()) return;
    if (e.type === "pointerdown" && e.composedPath().some((n) => n instanceof Element && n.classList.contains("shell-menu"))) return;
    if (e instanceof KeyboardEvent && isMenuKey(e)) return;
    void document.documentElement.requestFullscreen().catch(() => tell());
  };
  addEventListener("pointerdown", fill, { capture: true });
  addEventListener("keydown", fill, { capture: true });
};
/** Where to begin: where this page was asked to open, else where they were, else the room. */
const begin = async (): Promise<string> => {
  // At BitPortal's old address after the move's switch: handed over, or sent on, to the new (shared/moved.ts), and
  // nothing is shown here meanwhile.
  if (handOver()) return new Promise<string>(() => {});
  const said = new URLSearchParams(location.hash.replace(/^#/, ""));
  const asked = said.get("to");
  if (said.get("fill") === "1" || fillAgain()) fillAtFirstPress();
  if (asked) {
    // Taken off the address at once, so loading this page again doesn't arrive a second time.
    history.replaceState(history.state, "", location.pathname);
    // A page of this site, by its path; or a page of one of the worlds named, by its address, shown here as a door
    // to that world would show it. Never anything else: this is not a way to have some other site shown here.
    if (asked.startsWith("/") && !asked.startsWith("//") && showsInShell(asked)) return asked;
    if (/^https:\/\//.test(asked) && asked.length <= 6000 && (await mayShow(asked))) return asked;
  }
  try {
    const kept = sessionStorage.getItem(AT_KEY);
    if (kept && (await mayShow(kept))) {
      // Loaded again, and not arrived: the room about to come up puts them back where they stood.
      if (loadedAgain()) markRoom(kept);
      return kept;
    }
  } catch {
    /* the room, then */
  }
  return "/walk/";
};
/**
 * Whether this page draws the visitor's menu at all. Set when the site is built, and off unless a trial's build
 * turned it on (scripts/build.mjs): nothing a visitor does, and nothing a page or a link says, can change it. Off,
 * this page says nothing of a menu to any place, so every place draws its own as it always has, and the menu's
 * file isn't in the site.
 */
declare const SHELL_MENU: boolean;
/** Show the panel for the place in the frame, at the visitor's press on this page's own menu. */
const openPanel = (origin: string, mode: PanelMode): void => {
  if (!panel?.open) panelAsked = performance.now();
  if (!panel || panel.open || !pressed()) return;
  void (origin === location.origin ? Promise.resolve(true) : mayShow(origin)).then((may) => {
    // Still the same place in the frame.
    if (may && shellMenu?.below.origin === origin) panel?.show(origin, mode, null);
  });
};
void begin().then((first) => {
  await_(first.startsWith("/") ? ROOM_PLAIN : first, first);
  sendFrame(first);
  // Only in a build that has the menu: with it off, none of this is in the page at all.
  if (SHELL_MENU) {
    // If the menu's file hasn't come in good time, the place is told to draw its own meanwhile.
    const tooLong = setTimeout(() => {
      if (menuHears.size > 0) return;
      menuFailed = true;
      log.add("menu", { result: "failed", ms: performance.now() });
      countMenu("failed");
      answerPlace();
    }, MENU_FILE_MS);
    // The frame is on its way first. Then the menu: this site's own copy of the kit's, as a file of its own.
    void (import("/shell/menu.js" as string) as Promise<typeof import("./menu.js")>)
      .then(({ startMenu, cameFor }) => {
        let host = SIGN_IN;
        try {
          host = new URL(SIGN_IN).host;
        } catch {
          /* said as it is */
        }
        shellMenu = startMenu({
          log,
          bindUsage,
          tellCounts: (box) => {
            const words = usageWords("world");
            if (words) void import("../shared/notice.js").then(({ usageNotice }) => {
              if (shellMenu?.open) usageNotice(words, { large: device !== "desktop" && device !== "phone", box, manage: "You can switch this off here, or later in the menu, under View." });
            }).catch(() => {});
          },
          agentsCounts: {
            ended: (how, kind) => countOutcome("world", "message", how, kind),
            answeredIn: (ms, kind) => countOutcome("world", "answer-time", timeWord(ms), kind),
            used: () => countOutcome("world", "used-today", "menu", device),
          },
          view,
          // The room says `here` before its first picture, so it says that too (walk/main.ts).
          standing: () => {
            if (!lastHere || !cover.hidden || lastHere.origin !== location.origin) return !!lastHere && cover.hidden === true;
            // Null while the frame is on its way to somebody else's place.
            return placeStands(view.contentDocument);
          },
          hear: heardByMenu,
          // Not where the place that is up has said so and its own load is still to come.
          loaded: viewLoaded && !whose.early,
          signInHost: host,
          openPanel,
          panelOpen: () => !!panel?.open,
          computersChanged: tell,
          goHome: () => {
            await_(ROOM_PLAIN);
            sendFrame("/walk/");
          },
          // The frame left a place: this page's own record of the room it showed, for the next world (room-record.ts).
          // Believed only as far as this page handed the place the microphone (room-record.ts, believedRoom).
          leftPlace: (room) => leftPlace(believedRoom(room, micHandedThere), micMayTravel()),
          roomWord: (place) => roomFor(place),
          mic: { lent: micLent, lend: lendMic },
          // Opened to sign in (the landing's Sign in), or for their look or agents: the move question waits.
          cameFor: cameFor(first),
          goMain: () => {
            await_(ROOM_PLAIN, MAIN_PLACE_PATH);
            sendFrame(MAIN_PLACE_PATH);
          },
          atRoom: () => !!lastHere && lastHere.origin === location.origin && typeof (lastHere.data as { at?: unknown }).at === "string" && (lastHere.data as { at: string }).at.startsWith("/walk/"),
        });
      })
      .then(() => {
        clearTimeout(tooLong);
        menuFailed = false;
        log.add("menu", { result: "ready", ms: performance.now() });
        countMenu("ready");
        if (awaited) shellMenu?.opening({ name: awaited.name, address: hostOf(awaited.at) });
        tellInPlace();
      })
      .catch(() => {
        // Without it every place draws its own menu: the place in the frame is told so now, and each one after.
        clearTimeout(tooLong);
        if (!menuFailed) log.add("menu", { result: "failed", ms: performance.now() });
        countMenu("failed");
        menuFailed = true;
        answerPlace();
      });
  }
});
