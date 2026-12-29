/**
 * The first moment of the room, Cyberspace and the page that keeps the screen (scripts/opening.mjs has what they show, in
 * the page itself): a file of its own of a few lines, run before any of the page's code is there. It says which place is
 * opening, lets the seconds run on from the page before, and says so where the page's code really didn't come.
 *
 * Without it the page still shows its sign and its lines: they are the page's own and its style's.
 */
import { enterShellEarly } from "../shared/enter-shell.js";
import { failedWords, openingOf, openingWords, pageBegan, takeSince, type Failed, type Opening, type OpeningWindow, type Since } from "./words.js";

const box = document.getElementById("opening");
if (box) begin(box);

function begin(box: HTMLElement): void {
  const top = window.top === window;
  const keeper = top && location.pathname.startsWith("/shell/");
  const above = ((): OpeningWindow | null => {
    try {
      return !top && window.parent.location.origin === location.origin ? (window.parent as OpeningWindow) : null;
    } catch {
      return null;
    }
  })();
  const since: Since = (top ? takeSince() : above?.__bitportalOpening) ?? { at: pageBegan(), said: false };
  if (top) (window as OpeningWindow).__bitportalOpening = since;
  box.style.setProperty("--since", `${Math.min(0, Math.round(since.at - Date.now()))}ms`);

  const opening = keeper ? asked() : openingOf(location.href, location.href);
  const put = (part: string, words: string): void => {
    const at = part.startsWith("#") ? document.querySelector(part) : box.querySelector(part);
    if (at && at.textContent !== words) at.textContent = words;
  };
  put(".opening-name", openingWords(opening));
  box.querySelector(".opening-name")?.classList.remove("unsure");
  put(".opening-at", opening.address);
  box.classList.toggle("theirs", !opening.own);
  if (/OculusBrowser|PicoBrowser/i.test(navigator.userAgent)) box.classList.add("in-headset");
  else if (casual()) box.classList.add("casual");

  // Pass the clock on before scheduling speech. The shell will announce the place once it arrives.
  if (enterShellEarly()) return;

  // Heard once: the first page says it, and those after it don't say it again.
  if (!since.shellOnly && !since.said && opening.name) {
    const aloud = document.getElementById("opening-aloud");
    const owner = top ? window as OpeningWindow : above;
    if (aloud) setTimeout(() => {
      // The frame and shell share this clock. A replacement can also win the race with this timer.
      if (since.said || owner?.__bitportalEntering || box.classList.contains("failed")) return;
      if (owner?.__bitportalOpening && owner.__bitportalOpening !== since) return;
      aloud.textContent = openingWords(opening).replace("…", "");
      since.said = true;
    }, 100);
  }

  const failed = (how: Failed): void => {
    if (!box.isConnected || box.classList.contains("gone") || box.classList.contains("failed")) return;
    put(".opening-failed", failedWords(opening, how));
    put("#opening-aloud", failedWords(opening, how));
    box.classList.add("failed");
    above?.postMessage({ nswp: "opening", failed: how }, location.origin);
  };
  const isCode = (at: EventTarget | null): boolean => at instanceof HTMLScriptElement && at.type === "module";
  // The page's own code has run once its tag says so: a fault before that is one it met as it started.
  let ran = false;
  addEventListener("load", (e) => { if (isCode(e.target)) ran = true; }, true);
  addEventListener("error", (e) => {
    // Only the page's own code: a file asked for ahead of time that fails is asked for again by it.
    if (isCode(e.target)) failed("load");
    else if (!ran && e instanceof ErrorEvent && e.filename.startsWith(location.origin)) failed("fault");
  }, true);
  // And what the place says itself, met while it was being built (src/opening/done.ts).
  box.addEventListener("opening-fault", () => failed("fault"));
  box.querySelector(".opening-again")?.addEventListener("click", (e) => {
    e.preventDefault();
    // The page that keeps the screen has a place to ask for again, once its code is there.
    if (!box.dispatchEvent(new CustomEvent("opening-again", { cancelable: true }))) return;
    if (above) above.__bitportalOpening = null;
    location.reload();
  });
}

/** What the page that keeps the screen was asked to open, or had open. Only to say its name: that page decides itself. */
function asked(): Opening {
  const to = new URLSearchParams(location.hash.replace(/^#/, "")).get("to");
  let kept: string | null = null;
  try {
    kept = sessionStorage.getItem("bitportal:shell-at");
  } catch {
    /* the room, then */
  }
  return openingOf(to ?? kept ?? "/walk/", location.href);
}

/** The casual way of moving at a desk, chosen earlier on this device (`INTENSE_KEY`, src/shared/prefs.ts). */
function casual(): boolean {
  try {
    return localStorage.getItem("bitportal:fps") === "0";
  } catch {
    return false;
  }
}
