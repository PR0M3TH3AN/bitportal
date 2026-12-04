/**
 * A filled screen that stays filled from world to world (NSWP-02, "A client that keeps the screen").
 *
 * A browser gives up a filled screen whenever the page changes. `/shell/` is one page of BitPortal's that fills the
 * screen once and never changes: the room, the Airlock and each world are shown in a frame inside it, so going
 * through a door changes what is in the frame and nothing else.
 *
 * It shows any world BitPortal shows a door to whose site lets BitPortal frame it (the owner, 2026-12-04: "Yes open it
 * so any supported announced world … Bitportal is 1 place"; docs/plans/full-screen-in-every-world.md): BitPortal's own
 * worlds (named here), and a world this tab's own Airlock has just let the visitor through to, which is the door's own
 * decision (the operators' lists, their blocks, a stranger's own site vouching). A site found refusing to be framed is
 * remembered on this device and gone to the ordinary way from then on. Anywhere else is gone to the ordinary way,
 * leaving this page; and the page that keeps the screen proves what is in its frame by the browser's word, clearing
 * anything else (src/shell/main.ts).
 */
import { MENU_VERSION } from "@nswp/core";
import worlds from "./shell-worlds.json";

/** The page that holds the screen. */
export const SHELL_PATH = "/shell/";
/** The sites that may be shown in it, each by its origin. */
export const SHELL_WORLDS: readonly string[] = worlds;

/** This tab's worlds its Airlock has let the visitor through to: shown in the frame for the rest of the tab's life. */
export const SHOWN_KEY = "bitportal:shell-shown";
/** Sites found refusing to be framed, on this device: gone to the ordinary way, and the Airlock says so first. */
export const REFUSES_KEY = "bitportal:shell-refuses";
const SHOWN_MOST = 200;
const originOf = (address: string, here: string): string | null => {
  try {
    return new URL(address, here).origin;
  } catch {
    return null;
  }
};
const listIn = (store: Storage | undefined, key: string): string[] => {
  try {
    const got = JSON.parse(store?.getItem(key) ?? "[]") as unknown;
    return Array.isArray(got) ? got.filter((o): o is string => typeof o === "string") : [];
  } catch {
    return [];
  }
};
const store = (kind: "session" | "local"): Storage | undefined => {
  try {
    return kind === "session" ? sessionStorage : localStorage;
  } catch {
    return undefined;
  }
};
/** The Airlock, letting the visitor through to a world: its site may be shown in the frame for this tab. */
export function markShown(address: string, here: string = location.origin): void {
  const o = originOf(address, here);
  if (!o || !o.startsWith("https:") || o === here || SHELL_WORLDS.includes(o)) return;
  const s = store("session");
  const had = listIn(s, SHOWN_KEY).filter((x) => x !== o);
  try {
    s?.setItem(SHOWN_KEY, JSON.stringify([...had, o].slice(-SHOWN_MOST)));
  } catch {
    /* gone to the ordinary way */
  }
}
/** A site that didn't come up in the frame: remembered, so it is gone to the ordinary way, and said beforehand. */
export function markRefuses(address: string, here: string = location.origin): void {
  const o = originOf(address, here);
  if (!o || o === here) return;
  const s = store("local");
  const had = listIn(s, REFUSES_KEY).filter((x) => x !== o);
  try {
    s?.setItem(REFUSES_KEY, JSON.stringify([...had, o].slice(-SHOWN_MOST)));
  } catch {
    /* found again next time */
  }
}
/** Whether a site is known, on this device, to refuse to be framed by BitPortal. */
export function refusesFrame(address: string, here: string = location.origin): boolean {
  const o = originOf(address, here);
  return !!o && listIn(store("local"), REFUSES_KEY).includes(o);
}
/** Whether a world is someone else's (not this site's own, nor one of BitPortal's named worlds). */
export function strangersSite(address: string, here: string = location.origin): boolean {
  const o = originOf(address, here);
  return !!o && o !== here && !SHELL_WORLDS.includes(o);
}

/** Whether this page is being shown inside that page: framed, by a page of this same site, at that address. */
export function inShell(self: Window = window): boolean {
  try {
    const top = self.top;
    return !!top && top !== self && top.location.origin === self.location.origin && top.location.pathname.startsWith(SHELL_PATH);
  } catch {
    // Framed by another site: its address can't be read, and it isn't ours.
    return false;
  }
}

/**
 * Whether an address may be shown in the frame: a page of this site that lets itself be framed, one of BitPortal's
 * named worlds, or a world this tab's Airlock let the visitor through to; never a site known to refuse it.
 */
export function showsInShell(address: string, here: string = location.origin): boolean {
  try {
    const to = new URL(address, here);
    if (to.protocol !== "https:" && to.origin !== here) return false;
    if (to.origin === here) return /^\/(walk|go)\//.test(to.pathname);
    if (refusesFrame(to.origin, here)) return false;
    return SHELL_WORLDS.includes(to.origin) || listIn(store("session"), SHOWN_KEY).includes(to.origin);
  } catch {
    return false;
  }
}

/**
 * Go to an address from a page that may be in the frame. `real` is where it really leads, which is what says
 * whether it can be shown there (on a development server `address` is a local copy of it). A place that can't be
 * framed is gone to by the whole page, the ordinary way.
 */
export function goFrom(address: string, o: { real?: string; replace?: boolean } = {}): void {
  const whole = inShell() && !showsInShell(o.real ?? address);
  // The whole tab, by asking the page that keeps the screen: a frame may be sandboxed with no way to move the tab itself.
  if (whole) return leaveWhole(address);
  // In the frame, the page that keeps the screen sends it: it sets what the frame is handed for where it is going (its
  // `allow`, and a sandbox for someone else's world) before it goes, which only the one who sends it can do; and if
  // the place doesn't come up there, it is gone to the ordinary way instead.
  if (inShell()) {
    try {
      window.parent.postMessage({ nswp: "send", to: new URL(address, location.href).href, real: new URL(o.real ?? address, location.href).href, replace: !!o.replace }, location.origin);
      return;
    } catch {
      /* the ordinary way */
    }
  }
  if (o.replace) location.replace(address);
  else location.assign(address);
}

/**
 * For a page that may be in the frame: a link on it to somewhere that can't be shown there (the front page, the
 * page a look is made on) opens in the whole page. Without this it would open in the frame, and show a blank.
 */
export function linksLeaveWhole(): void {
  if (!inShell()) return;
  document.addEventListener("click", (e) => {
    const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link || e.defaultPrevented || link.target === "_blank" || showsInShell(link.href)) return;
    e.preventDefault();
    leaveWhole(link.href);
  });
}

// ---------------------------------------------------------------- every way in goes through it

/** Go to an address by the whole tab, from a page in the frame: asked of the page that keeps the screen, which goes. */
export function leaveWhole(address: string): void {
  const to = new URL(address, location.href).href;
  // A page of its own goes itself. A page in a frame never moves the whole tab itself (its frame may be sandboxed, with
  // no right to): it asks the page above, which goes only where the frame is this site's own page.
  if (window.top === window) return void location.assign(to);
  window.parent.postMessage({ nswp: "whole", to }, location.origin);
}

/** Where this tab keeps that it is to go the ordinary way: the page that holds the screen didn't work here. */
export const PLAIN_KEY = "bitportal:plain";

/**
 * Whether a page of BitPortal opened by its own address should be shown inside the page that keeps the screen
 * instead (the owner, 2026-11-21: "should be our new default process and the old method should be our fall back").
 *
 * On every device (the owner, later that day, having tried it on a phone: "works well on mobile. Make it the
 * default for all modes. Including VR"). It began as a desk's alone, since a desk is where a filled screen is
 * lost at every door; but it is also what draws the sign-in address's panel over the world, so a phone and a
 * headset's browser want it as much. Where a screen can't be filled at all the page says so, and worlds offer no
 * control for it (`holds` in src/shell/main.ts).
 *
 * Not in a frame already, and not in a tab that has been told to go the ordinary way (`?plain=1`, or the page
 * that holds the screen having found that what it showed didn't come up). That stays: it is the way back for a
 * browser this turns out not to work in.
 */
export function shellWanted(w: Window = window): boolean {
  try {
    if (w.top !== w) return false;
    const asked = new URLSearchParams(w.location.search).get("plain");
    if (asked === "1") w.sessionStorage.setItem(PLAIN_KEY, "1");
    if (asked === "0") w.sessionStorage.removeItem(PLAIN_KEY);
    return w.sessionStorage.getItem(PLAIN_KEY) !== "1";
  } catch {
    return false;
  }
}

/**
 * Called first thing by the room and the Airlock: opened as a page of its own where the other way is wanted, it
 * is opened again inside the page that keeps the screen, at the same address, and this page does nothing more.
 * Returns whether it is going.
 */
export function enterShell(): boolean {
  if (!shellWanted()) return false;
  location.replace(`${SHELL_PATH}#to=${encodeURIComponent(`${location.pathname}${location.search}${location.hash}`)}`);
  return true;
}

const say = (words: Record<string, unknown>): void => {
  try {
    if (inShell()) window.parent.postMessage(words, location.origin);
  } catch {
    /* nobody to tell */
  }
};

/**
 * The room's page has moved between its two places (the room, and Cyberspace at `/walk/cyberspace/`) without loading:
 * say where it is now, in the kit's own word and as the kit says it (`here`, with the menu's words it speaks), so the
 * page that keeps the screen keeps the new place for a refresh. Only a page made with the kit that speaks the menu.
 */
export function hereAgain(at: string = `${location.pathname}${location.search}`): void {
  say({ nswp: "here", at: at.slice(0, 300), menu: MENU_VERSION });
}

/**
 * For a page of BitPortal's that isn't made with the kit (the Airlock): say it came up, as a world's page says
 * (the kit's client-frame.ts), and ask for the screen at the visitor's first press if they prefer it filled.
 */
export function helloShell(o: { saidByKit?: boolean } = {}): void {
  if (!inShell()) return;
  let isFilled = false;
  addEventListener("message", (e) => {
    if (e.source !== window.parent || e.origin !== location.origin) return;
    const said = e.data as { nswp?: unknown; filled?: unknown } | null;
    if (said && typeof said === "object" && said.nswp === "screen") isFilled = said.filled === true;
  });
  // Said here unless this page's own copy of the kit says it, which it does where the page speaks the menu's words
  // (the Airlock: go/menu.ts). A page says `here` once: the page above takes a second as the next page's, and one
  // that didn't say it speaks those words would undo one that did.
  if (!o.saidByKit) say({ nswp: "here", at: location.pathname });
  let prefers = false;
  try {
    prefers = localStorage.getItem("nswp:full") === "1";
  } catch {
    /* nothing kept */
  }
  if (!prefers) return;
  const onPress = (e: Event): void => {
    if ((e as KeyboardEvent).code === "Escape" || isFilled) return;
    say({ nswp: "screen", fill: true });
  };
  for (const type of ["keydown", "pointerup", "touchend"] as const) addEventListener(type, onPress, true);
}
