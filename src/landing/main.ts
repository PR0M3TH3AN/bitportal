/**
 * BitPortal's front page: the way in, and a few words. Its one job is to get someone into Cyberspace (the owner,
 * 2026-12-04: "the portal.bitblocks.network landing needs an update to show that it links to the new cyberspace
 * default entry for worlds and what that is", and "lets update the site to focus on this as the selling point entry
 * into BitPortal"; before that, landing-01: "keeping users on the landing is not necessary"). Every door as a list,
 * Settings and the rest are at `/doors/`.
 *
 * It contacts no relay and no world. Its picture is Cyberspace as it is (scripts/capture-landing.mjs): a still, and a
 * short loop added only where motion isn't turned down and data isn't being saved. It says who is signed in from this
 * browser's own note.
 */
import { noticeDue, prototypeNotice } from "../shared/notice.js";
import { switchFor } from "../shared/usage-words.js";
import { detectTier } from "../shared/device.js";
import { askAgain } from "../shared/ask-again.js";
// Only what the first picture of the page needs is loaded with it: the rest (your doors, who is signed in) once it is
// up, from ./later.ts. On a phone that is most of the page's weight.
import { inBitBrowser, SHELL_PATH, shellWanted } from "../shared/shell-way.js";
import { oldLinkTarget } from "./forward.js";
import { handOver } from "../shared/moved.js";
import { noteSignInPress } from "../shared/sign-in-press.js";
import { forgetBack } from "../shared/cyber-back.js";

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** Cyberspace, in the page that keeps the screen, filling it at the visitor's first press there. */
export const ENTER_CYBERSPACE = `${SHELL_PATH}#to=${encodeURIComponent("/walk/cyberspace/")}&fill=1`;

/**
 * How long the first notice waits for the words on what is counted, before it goes up without them. Set above `start()`'s
 * call: below it, the wait was none at all, and every new visitor got the older sentence.
 */
const WORDS_WITHIN = 1500;

// A link someone kept to the lobby, when it was here: the same thing, where it is now.
const onward = oldLinkTarget(location.search, location.hash);
// At BitPortal's old address after the move's switch: handed over, or sent on, to the new (shared/moved.ts).
if (handOver()) {
  /* going */
} else if (onward) location.replace(onward);
else start();

function start(): void {
  const large = detectTier(navigator.userAgent, undefined) === "standalone";
  const told = noticeDue() ? tell(large) : Promise.resolve();
  // Into Cyberspace straight in the page that keeps the screen. Where the plain way is wanted, the link as written.
  const enter = $<HTMLAnchorElement>("walk-in");
  if (shellWanted()) enter.href = ENTER_CYBERSPACE;
  // Entered from here is always from the start, whatever door this tab last left by.
  enter.addEventListener("click", () => forgetBack());
  addLoop();
  // The room it opens brings BitLogin up by itself.
  noteSignInPress($("account-link"));
  // Once the page has loaded and is idle; or at once, should "Your doors" be pressed before then, which then opens.
  const jump = $<HTMLButtonElement>("jump-button");
  const load = askAgain(() => import("./later.js"), import.meta.url);
  let asking = false;
  // Pressed before the list was there, while it was on its way too: it opens as soon as it is.
  let wanted = false;
  let failedPresses = 0;
  const rest = (pressed: boolean): void => {
    wanted ||= pressed;
    if (asking) return;
    asking = true;
    // The notice on arriving first: what is counted is said once, and never over it.
    told.then(load).then(
      ({ later }) => {
        jump.removeEventListener("click", press);
        document.getElementById("doors-failed")?.remove();
        later(jump, $("account-link"), { large, pressed: wanted });
        if (!wanted) return;
        const notice = document.querySelector("dialog.notice[open]");
        if (notice) notice.addEventListener("close", () => jump.click(), { once: true });
        else jump.click();
      },
      () => {
        // Nobody pressed: nothing is said, and a press asks again.
        asking = false;
        if (!wanted) return;
        wanted = false;
        sayDoorsFailed(++failedPresses > 1);
      },
    );
  };
  const press = (): void => rest(true);
  jump.addEventListener("click", press);
  addEventListener(
    "load",
    () => {
      const w = window as Window & { requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => number };
      if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(() => rest(false), { timeout: 2500 });
      else setTimeout(() => rest(false), 1200);
    },
    { once: true },
  );
}

/** The notice on arriving, with what BitPulse counts in it: that code is fetched only for someone who is due the notice. */
async function tell(large: boolean): Promise<void> {
  const said = await Promise.race([
    import("../shared/usage.js").then(({ bindUsage, usageWords }) => ({ usage: usageWords("landing"), box: switchFor(bindUsage) })).catch(() => null),
    new Promise<null>((late) => setTimeout(() => late(null), WORDS_WITHIN)),
  ]);
  prototypeNotice({ large, ...said });
}

/** "Your doors" was pressed and its file didn't come. A second time, the way that always works: the page opened again. */
function sayDoorsFailed(again: boolean): void {
  const line = document.getElementById("doors-failed") ?? document.createElement("p");
  line.id = "doors-failed";
  line.className = "frame doors-failed";
  line.setAttribute("role", "status");
  line.textContent = again ? "Your doors still couldn’t load. " : "Your doors couldn’t load. Check your connection, then press Your doors again.";
  if (again) {
    const reload = document.createElement("button");
    reload.type = "button";
    reload.className = "button";
    reload.textContent = "Reload";
    reload.addEventListener("click", () => location.reload());
    line.append(reload);
  }
  document.querySelector("header.top")?.append(line);
}

/** The loop over the still, where it is welcome: not with motion turned down, not while saving data. */
function addLoop(): void {
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  if (saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const video = document.createElement("video");
  Object.assign(video, { muted: true, loop: true, autoplay: true, playsInline: true, preload: "auto" });
  video.className = "hero-loop";
  video.setAttribute("aria-hidden", "true");
  video.poster = "/landing/cyberspace.webp";
  video.src = "/landing/cyberspace.mp4";
  // Shown once a picture of it has been drawn; the still stays under it until then, and if it never is. Playing isn't
  // enough: a browser that couldn't decode it said it was playing, and drew plain white over the still.
  const show = (): void => video.classList.add("on");
  if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(show);
  else (video as HTMLVideoElement).addEventListener("playing", show, { once: true });
  // Failed at any point, its first moments or later: back to the still.
  video.addEventListener("error", () => video.remove());
  $("hero-stage").append(video);
  void video.play().catch(() => video.remove());
  // Turned down while here: back to the still.
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (e.matches) video.remove();
  });
}

// Already in BitBrowser: the line inviting them to get it isn't for them.
if (inBitBrowser()) {
  const line = document.getElementById("bitbrowser-line");
  if (line) line.hidden = true;
}
