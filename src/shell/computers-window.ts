/**
 * Your computers, over every world (NSWP docs/backlog/your-computers-in-every-world.md; the owner: "And what ever
 * happened to the "Your Computers" tab where i could see and use my terminal from inside bitportal worlds?").
 *
 * The visitor's own: the list, the signer and the terminal are this site's page `/computers/`, in a frame of this
 * page's own beside the world's, as BitLogin's panel is. So a world is told nothing and can reach none of it (a
 * sibling frame, in a page it can't script), and when a door changes the world in the other frame, this one stays as
 * it is, with its terminals open.
 *
 * It is only ever opened by the visitor's press, and put away or closed by theirs. Put away, its frame is kept as it
 * was, hidden, so the terminals in it stay open; closed, it is gone, and the terminals with it.
 *
 * Not in a headset: the world in the other frame has the headset session, and this page can't draw into it. There it
 * is BitBrowser (which opens `/computers/` in a tab of its own) and the room.
 */
export interface ComputersWindow {
  /** Whether it is on the screen now. */
  readonly open: boolean;
  /** Whether a frame is kept, on the screen or put away. */
  readonly kept: boolean;
  /** Whether a terminal is open in it, whose program would end with this page. */
  readonly running: boolean;
  /** Bring it up, with a terminal on the computer `pubkey` opened in it if one is named. */
  show(pubkey?: string): void;
  /** Put it away, keeping its terminals. */
  hide(): void;
  /** Close it, and the terminals in it. */
  close(): void;
  /** Called with whether it is on the screen, as that changes. */
  onChange(fn: () => void): void;
  /** What the menu covers of the screen, in pixels (the kit's `controls.cover()`): the window keeps clear of it. */
  clear(cover: { top: number; bottom: number; left: number; right: number }): void;
}

/** Where it is, on this site: with `?in=shell`, so the page knows it is in a frame of this page's. */
export const COMPUTERS_PAGE = "/computers/?in=shell";
const HEX64 = /^[0-9a-f]{64}$/;
/** How far down the window starts at least: clear of the menu's mark in the top corner (44 by 48, 12 from the top). */
const MARK_CLEAR = 70;

export function createComputersWindow(): ComputersWindow {
  let box: HTMLElement | null = null;
  let frame: HTMLIFrameElement | null = null;
  let shown = false;
  let cover = { top: 0, bottom: 0, left: 0, right: 0 };
  const place = (): void => {
    if (!box) return;
    // Below the menu's Menu mark, which stands in the top corner and isn't counted in what the menu covers.
    box.style.setProperty("--computers-top", `${Math.max(Math.round(cover.top) + 10, MARK_CLEAR)}px`);
    box.style.setProperty("--computers-bottom", `${Math.round(cover.bottom) + 10}px`);
    box.style.setProperty("--computers-right", `${Math.round(cover.right) + 10}px`);
  };
  const fns: (() => void)[] = [];
  const changed = (): void => {
    for (const fn of fns) fn();
  };
  const set = (on: boolean): void => {
    shown = on;
    if (box) box.toggleAttribute("data-kept", !on);
    changed();
  };
  const build = (pubkey?: string): void => {
    box = document.createElement("div");
    box.className = "shell-computers";
    const bar = document.createElement("div");
    bar.className = "shell-computers-bar";
    const title = document.createElement("span");
    title.textContent = "Your computers";
    const away = document.createElement("button");
    away.type = "button";
    away.textContent = "Put away";
    away.title = "Put away: its terminals stay open";
    away.addEventListener("click", () => set(false));
    const shut = document.createElement("button");
    shut.type = "button";
    shut.textContent = "Close";
    shut.title = "Close, and the terminals in it";
    shut.addEventListener("click", () => close());
    bar.append(title, away, shut);
    frame = document.createElement("iframe");
    frame.title = "Your computers";
    frame.referrerPolicy = "no-referrer";
    // Nothing is handed on to it: no headset, no microphone, no camera. It is this site's own page, and asks for none.
    frame.allow = "";
    frame.src = `${COMPUTERS_PAGE}${pubkey ? `#open=${pubkey}` : ""}`;
    box.append(bar, frame);
    place();
    document.body.append(box);
  };
  const close = (): void => {
    box?.remove();
    box = null;
    frame = null;
    set(false);
  };
  // The frame goes with this page: nothing of it is left behind.
  addEventListener("pagehide", () => close());
  return {
    get open() {
      return shown;
    },
    get kept() {
      return !!box;
    },
    get running() {
      try {
        return (frame?.contentWindow as { terminalOpen?: () => boolean } | null | undefined)?.terminalOpen?.() === true;
      } catch {
        return false;
      }
    },
    show(pubkey) {
      const named = pubkey && HEX64.test(pubkey) ? pubkey : undefined;
      if (!box) build(named);
      else if (named) {
        // The same page, told to open another: an address of this site's own, said to a frame of this site's own.
        try {
          frame!.contentWindow!.location.hash = `open=${named}`;
        } catch {
          /* it hasn't loaded yet: the next press says it again */
        }
      }
      set(true);
      frame?.focus();
    },
    hide: () => set(false),
    close,
    onChange(fn) {
      fns.push(fn);
    },
    clear(c) {
      cover = c;
      place();
    },
  };
}
