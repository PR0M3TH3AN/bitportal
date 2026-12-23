import { describe, expect, it } from "vitest";
import { inBitBrowser, inShell, markRefuses, markShown, PLAIN_KEY, refusesFrame, SHELL_WORLDS, shellWanted, showsInShell, strangersSite } from "../src/shared/shell.js";
import { isPanelMode, placePanel, readMenuPlace } from "../src/shell/panel.js";

const HERE = "https://portal.example";
const page = (path: string, top?: { origin: string; pathname: string } | "elsewhere" | "self") => {
  const self = { location: { origin: HERE, pathname: path } } as unknown as Window & { top: unknown };
  if (top === "self" || top === undefined) (self as { top: unknown }).top = self;
  else if (top === "elsewhere")
    (self as { top: unknown }).top = {
      get location(): never {
        throw new Error("another site's address can't be read");
      },
    };
  else (self as { top: unknown }).top = { location: top };
  return self as Window;
};

describe("the page that keeps the screen filled", () => {
  it("knows when a page of BitPortal's is being shown inside it, and only then", () => {
    expect(inShell(page("/walk/", { origin: HERE, pathname: "/shell/" }))).toBe(true);
    // Opened as a page of its own; framed by some other page of this site; framed by another site altogether.
    expect(inShell(page("/walk/", "self"))).toBe(false);
    expect(inShell(page("/walk/", { origin: HERE, pathname: "/publish/" }))).toBe(false);
    expect(inShell(page("/walk/", { origin: "https://elsewhere.example", pathname: "/shell/" }))).toBe(false);
    expect(inShell(page("/walk/", "elsewhere"))).toBe(false);
  });

  it("shows in its frame only this site's own room and Airlock, and the worlds it names", () => {
    expect(showsInShell("/walk/", HERE)).toBe(true);
    expect(showsInShell(`${HERE}/go/#nswp-go=abc`, HERE)).toBe(true);
    for (const world of SHELL_WORLDS) expect(showsInShell(`${world}/#nswp=abc`, HERE), world).toBe(true);
    // Each of our worlds by both its names while BitPortal moves (docs/plans/move-to-bitportal-network.md).
    for (const world of SHELL_WORLDS.filter((w) => w.endsWith(".bitblocks.network"))) expect(SHELL_WORLDS, world).toContain(world.replace(".bitblocks.network", ".bitportal.network"));
    // The front page and the rest of this site are framed by nobody, so they are gone to by the whole page.
    for (const other of ["/", "/look/", "/publish/", "/account/"]) expect(showsInShell(other, HERE), other).toBe(false);
    // And so is anywhere that hasn't said BitPortal may frame it: a look-alike of a world named, a plain site, nonsense.
    for (const other of [`${SHELL_WORLDS[0]}.evil.example/`, SHELL_WORLDS[0]!.replace("https:", "http:") + "/", "https://threejs.org/examples/", "about:blank", "not an address at all ://"]) expect(showsInShell(other, HERE), other).toBe(false);
  });

  it("is the way in on every device, and not where it has been turned down", () => {
    const DESK = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36";
    const tab = (o: { search?: string; agent?: string; canFill?: boolean; mouse?: boolean; framed?: boolean; kept?: Record<string, string>; nswp?: unknown } = {}) => {
      const kept = new Map(Object.entries(o.kept ?? {}));
      const w = {
        location: { search: o.search ?? "" },
        sessionStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) },
        document: { fullscreenEnabled: o.canFill ?? true },
        navigator: { userAgent: o.agent ?? DESK },
        matchMedia: () => ({ matches: o.mouse ?? true }),
        ...(o.nswp === undefined ? {} : { nswp: o.nswp }),
      } as unknown as Window & { top: unknown };
      (w as { top: unknown }).top = o.framed ? {} : w;
      return { w: w as Window, kept };
    };
    expect(shellWanted(tab().w)).toBe(true);
    // A phone, a headset's browser, a browser that can't fill a screen: all of them, since the owner tried it on
    // a phone and asked for it everywhere ("Make it the default for all modes. Including VR").
    expect(shellWanted(tab({ mouse: false }).w)).toBe(true);
    expect(shellWanted(tab({ canFill: false }).w)).toBe(true);
    for (const agent of ["Mozilla/5.0 (X11; Linux x86_64; Quest 3S) AppleWebKit/537.36 OculusBrowser/40.0 Chrome/138.0.0.0 VR Safari/537.36", "Mozilla/5.0 (Linux; Android 12; Pico 4) Chrome/120 Safari/537.36", "Mozilla/5.0 (Android 12; Mobile VR; rv:121.0) Gecko/121.0 Firefox/121.0 Wolvic/1.6", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"]) expect(shellWanted(tab({ agent, mouse: false }).w), agent).toBe(true);
    // Already in a frame (the page that keeps the screen, or anyone's): never a frame inside a frame.
    expect(shellWanted(tab({ framed: true }).w)).toBe(false);
    // Told to go the ordinary way: that tab stays so, until it is told otherwise. On any device.
    const told = tab({ search: "?plain=1" });
    expect(shellWanted(told.w)).toBe(false);
    expect(told.kept.get(PLAIN_KEY)).toBe("1");
    expect(shellWanted(tab({ kept: { [PLAIN_KEY]: "1" } }).w)).toBe(false);
    expect(shellWanted(tab({ kept: { [PLAIN_KEY]: "1" }, mouse: false }).w)).toBe(false);
    const back = tab({ search: "?plain=0", kept: { [PLAIN_KEY]: "1" } });
    expect(shellWanted(back.w)).toBe(true);
    expect(back.kept.has(PLAIN_KEY)).toBe(false);
    // Storage that can't be read (a private window that refuses it): the ordinary way, rather than a guess.
    const refused = tab();
    (refused.w as unknown as { sessionStorage: unknown }).sessionStorage = { getItem: () => { throw new Error("refused"); } };
    expect(shellWanted(refused.w)).toBe(false);

    // BitBrowser (`window.nswp`, with its `navigate`): never the shell, since it carries a headset only through a door
    // that moves the whole tab and draws its own sign-in panel; the room stays the page of its own it arrived as. Its
    // headset agent is no part of it: the same agent without the bridge is the shell, as above.
    const BITBROWSER = { can: (n: string) => n === "navigate", navigate: () => {}, home: () => {} };
    const QUEST = "Mozilla/5.0 (Linux; Android 14; Quest 3) AppleWebKit/537.36 Chrome/138.0.0.0 VR Safari/537.36";
    expect(inBitBrowser(tab({ nswp: BITBROWSER }).w)).toBe(true);
    expect(shellWanted(tab({ nswp: BITBROWSER }).w)).toBe(false);
    expect(shellWanted(tab({ nswp: BITBROWSER, agent: QUEST, mouse: false }).w)).toBe(false);
    // The control: the same tab without it, and with something called nswp that can't go through a door.
    expect(inBitBrowser(tab().w)).toBe(false);
    expect(shellWanted(tab({ agent: QUEST, mouse: false }).w)).toBe(true);
    for (const other of [{}, { navigate: "no" }, null, 1]) {
      expect(inBitBrowser(tab({ nswp: other }).w), JSON.stringify(other)).toBe(false);
      expect(shellWanted(tab({ nswp: other }).w), JSON.stringify(other)).toBe(true);
    }
    // `?plain=0` still asks for the shell in BitBrowser, to try it; `?plain=1` is the ordinary way there as anywhere.
    const tried = tab({ nswp: BITBROWSER, search: "?plain=0", kept: { [PLAIN_KEY]: "1" } });
    expect(shellWanted(tried.w)).toBe(true);
    expect(tried.kept.has(PLAIN_KEY)).toBe(false);
    expect(shellWanted(tab({ nswp: BITBROWSER, search: "?plain=1" }).w)).toBe(false);
    // Framed, BitBrowser or not: never a frame inside a frame (and BitBrowser puts no bridge in a frame anyway).
    expect(shellWanted(tab({ nswp: BITBROWSER, framed: true, search: "?plain=0" }).w)).toBe(false);
  });

  it("draws the sign-in panel where the menu is, and never off the screen or too small to read", () => {
    const desk = { width: 1440, height: 900 };
    const phone = { width: 390, height: 844 };
    // Where the world said its menu is.
    expect(placePanel("menu", desk, { left: 330, width: 780, bottom: 132 })).toEqual({ left: 330, width: 780, bottom: 132, height: 640 });
    expect(placePanel("tall", desk, { left: 330, width: 780, bottom: 132 })).toEqual({ left: 330, width: 780, bottom: 132, height: 758 });
    expect(placePanel("menu", phone, { left: 10, width: 370, bottom: 118 })).toEqual({ left: 10, width: 370, bottom: 118, height: 640 });
    // The tall one takes a phone's whole screen, less a margin.
    expect(placePanel("tall", phone, { left: 10, width: 370, bottom: 118 })).toEqual({ left: 10, width: 370, bottom: 10, height: 824 });
    // A world that said nothing: where a menu would be.
    expect(placePanel("menu", desk, null)).toEqual({ left: 330, width: 780, bottom: 132, height: 640 });
    expect(placePanel("menu", phone, null)).toEqual({ left: 10, width: 370, bottom: 118, height: 640 });
    // A world that said something absurd doesn't get to hide the question, shrink it, or push it off the screen.
    for (const absurd of [{ left: -5000, width: 1, bottom: -900 }, { left: 99999, width: 99999, bottom: 99999 }, { left: 700, width: 4, bottom: 0 }]) {
      for (const screen of [desk, phone]) {
        const p = placePanel("menu", screen, absurd);
        expect(p.width, JSON.stringify(absurd)).toBeGreaterThanOrEqual(320);
        expect(p.left).toBeGreaterThanOrEqual(0);
        expect(p.left + p.width).toBeLessThanOrEqual(screen.width);
        expect(p.bottom).toBeGreaterThanOrEqual(10);
        expect(p.bottom + p.height).toBeLessThanOrEqual(screen.height);
        expect(p.height).toBeGreaterThanOrEqual(400);
      }
    }
  });

  it("draws the panel as tall as its content where it says, within what can be read and what the screen has", () => {
    const desk = { width: 1440, height: 900 };
    const phone = { width: 390, height: 844 };
    const menu = { left: 330, width: 780, bottom: 132 };
    // As tall as its content, whichever size it also asked for.
    expect(placePanel("tall", desk, menu, 540)).toEqual({ left: 330, width: 780, bottom: 132, height: 540 });
    expect(placePanel("menu", desk, menu, 700)).toEqual({ left: 330, width: 780, bottom: 132, height: 700 });
    // Never more than the screen has above where it stands, and never too short to read.
    expect(placePanel("tall", desk, menu, 4000).height).toBe(758);
    expect(placePanel("menu", desk, menu, 5).height).toBe(240);
    expect(placePanel("menu", desk, menu, -300).height).toBe(240);
    // On a phone the tall one still stands at the foot of the screen, and is only as tall as it needs.
    expect(placePanel("tall", phone, { left: 10, width: 370, bottom: 118 }, 600)).toEqual({ left: 10, width: 370, bottom: 10, height: 600 });
    expect(placePanel("tall", phone, null, 2000).height).toBe(824);
    // Nothing said, or nonsense: as before.
    expect(placePanel("menu", desk, menu, null).height).toBe(640);
    expect(placePanel("tall", desk, menu, NaN).height).toBe(758);
    expect(placePanel("tall", desk, menu, Infinity).height).toBe(758);
  });

  it("leaves BitLogin's frame its 200 pixels on a phone on its side, over the menu's place if it must", () => {
    // 667 by 331, 740 by 340 and 568 by 270: phones on their side, in a browser with its bar.
    for (const screen of [{ width: 667, height: 331 }, { width: 740, height: 340 }, { width: 568, height: 270 }])
      for (const menu of [null, { left: 10, width: 540, bottom: 132 }, { left: 10, width: 540, bottom: 9999 }])
        for (const size of ["menu", "tall"] as const) for (const wished of [null, 5, 600]) {
          const p = placePanel(size, screen, menu, wished);
          // The box has an edge of one pixel above and below the frame.
          expect(p.height - 2, JSON.stringify({ screen, menu, size, wished })).toBeGreaterThanOrEqual(200);
          expect(p.bottom).toBeGreaterThanOrEqual(10);
          expect(p.bottom + p.height).toBeLessThanOrEqual(screen.height - 10);
        }
    // Where there is room it stands where the menu is, as before.
    expect(placePanel("menu", { width: 844, height: 390 }, null).bottom).toBe(132);
  });

  it("takes from a world only a mode it knows and three numbers", () => {
    expect(["ask", "switch", "account", "files", "wallet", "library"].every(isPanelMode)).toBe(true);
    for (const not of ["", "ASK", "everything", 1, null, undefined, {}]) expect(isPanelMode(not), String(not)).toBe(false);
    expect(readMenuPlace({ left: 1, width: 2, bottom: 3, more: "ignored" })).toEqual({ left: 1, width: 2, bottom: 3 });
    for (const not of [null, "menu", {}, { left: 1, width: 2 }, { left: "1", width: 2, bottom: 3 }, { left: NaN, width: 2, bottom: 3 }, { left: Infinity, width: 2, bottom: 3 }]) expect(readMenuPlace(not), JSON.stringify(not)).toBeNull();
  });
});

// The owner, 2026-12-04: "Yes open it so any supported announced world … Bitportal is 1 place"
// (docs/plans/full-screen-in-every-world.md): the frame shows a world the Airlock let the visitor through to.
describe("someone else's world in the page that keeps the screen", () => {
  const stub = (): Storage => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear(), key: () => null, length: 0 } as Storage;
  };
  const g = globalThis as { sessionStorage?: Storage; localStorage?: Storage };
  it("is shown once this tab's Airlock let the visitor through to it, and not before", () => {
    g.sessionStorage = stub();
    g.localStorage = stub();
    try {
      expect(showsInShell("https://tide-world.example/#nswp=x", HERE)).toBe(false);
      markShown("https://tide-world.example/somewhere", HERE);
      expect(showsInShell("https://tide-world.example/#nswp=x", HERE)).toBe(true);
      // Its origin only: another site, or the same name over http, isn't.
      expect(showsInShell("https://tide-world.example.evil.example/", HERE)).toBe(false);
      expect(showsInShell("http://tide-world.example/", HERE)).toBe(false);
      // This site's own pages and the named worlds are never written down: they are shown already.
      markShown(`${HERE}/look/`, HERE);
      expect(showsInShell("/look/", HERE)).toBe(false);
    } finally {
      delete g.sessionStorage;
      delete g.localStorage;
    }
  });
  it("is gone to the ordinary way once found refusing to be framed, on this device", () => {
    g.sessionStorage = stub();
    g.localStorage = stub();
    try {
      markShown("https://closed.example/", HERE);
      expect(showsInShell("https://closed.example/", HERE)).toBe(true);
      markRefuses("https://closed.example/a", HERE);
      expect(refusesFrame("https://closed.example/b", HERE)).toBe(true);
      expect(showsInShell("https://closed.example/", HERE)).toBe(false);
    } finally {
      delete g.sessionStorage;
      delete g.localStorage;
    }
  });
  it("tells someone else's world from BitPortal's own", () => {
    expect(strangersSite("https://tide-world.example/", HERE)).toBe(true);
    expect(strangersSite(`${SHELL_WORLDS[0]}/`, HERE)).toBe(false);
    expect(strangersSite("/walk/", HERE)).toBe(false);
  });
});
