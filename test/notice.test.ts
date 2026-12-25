import { afterEach, describe, expect, it, vi } from "vitest";
import { MANAGE_IN_MENU, NOTICE, prototypeNotice, rememberTold, TOLD_FOR, toldLately, usageNotice, WHOLE } from "../src/shared/notice.js";

const shelf = (start: Record<string, string> = {}) => {
  const kept = new Map(Object.entries(start));
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), kept };
};
const DAY = 24 * 60 * 60 * 1000;
const now = Date.UTC(2026, 10, 21);

describe("the notice that this is an early prototype", () => {
  it("someone never told is told, and a browser that keeps nothing was never told", () => {
    expect(toldLately(now, shelf())).toBe(false);
    expect(toldLately(now, null)).toBe(false);
    expect(toldLately(now, { getItem: () => { throw new Error("no storage"); }, setItem: () => {} })).toBe(false);
  });

  it("someone told is not told again for a good while, and then is", () => {
    const s = shelf();
    rememberTold(now, s);
    expect(toldLately(now, s)).toBe(true);
    expect(toldLately(now + 60 * DAY, s)).toBe(true);
    expect(toldLately(now + TOLD_FOR + DAY, s)).toBe(false);
    expect(TOLD_FOR).toBeGreaterThanOrEqual(30 * DAY);
  });

  it("what it remembers is a time under one name, and nothing about the visitor", () => {
    const s = shelf();
    rememberTold(now, s);
    expect([...s.kept.entries()]).toEqual([["bitportal:told-prototype", String(now)]]);
  });

  it("a time that hasn't come, or isn't a time, is not believed", () => {
    for (const said of [String(now + DAY), "yes", "", "-5", "NaN"]) expect(toldLately(now, shelf({ "bitportal:told-prototype": said })), said).toBe(false);
  });

  it("says what the owner asked it to say, in plain words, with one thing to press", () => {
    const all = `${NOTICE.title} ${NOTICE.words.join(" ")}`;
    for (const said of [/early/i, /prototype/i, /isn't ready for a lot of people/i, /aren't fully built/i, /proven at scale/i]) expect(all).toMatch(said);
    expect(typeof NOTICE.go).toBe("string");
  });

  it("is shown where someone arrives, and nowhere in the middle of a visit: never by the Airlock or the page that keeps the screen", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const uses = (file: string) => /prototypeNotice\(/.test(readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8"));
    expect(uses("lobby/main.ts")).toBe(true);
    expect(uses("walk/main.ts")).toBe(true);
    for (const file of ["go/airlock.ts", "shell/main.ts", "shell/panel.ts", "account/main.ts", "publish/main.ts"]) expect(uses(file), file).toBe(false);
    // And it is not kept with a profile, or anywhere but this browser.
    expect(readFileSync(new URL("../src/shared/sync.ts", import.meta.url), "utf8")).not.toMatch(/told-prototype/);
  });
});

/** As much of a page as the sheet uses. */
class El {
  children: (El | string)[] = [];
  textContent = ""; className = ""; id = ""; type = ""; open = false; scrollTop = 0; into = 0;
  heard = new Map<string, () => void>();
  constructor(readonly tag: string) {}
  append(...els: (El | string)[]) { for (const el of els) if (typeof el !== "string") el.parent = this; this.children.push(...els); }
  setAttribute() {}
  addEventListener(name: string, then: () => void) { this.heard.set(name, then); }
  showModal() { this.open = true; }
  close() { this.open = false; }
  parent: El | null = null;
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); }
  replaceWith(...els: El[]) { const all = this.parent!.children; all.splice(all.indexOf(this), 1, ...els); for (const el of els) el.parent = this.parent; }
  after(...els: El[]) {
    for (const el of els) el.remove();
    const all = this.parent!.children;
    all.splice(all.indexOf(this) + 1, 0, ...els);
    for (const el of els) el.parent = this.parent;
  }
  classList = { remove: (name: string) => { this.className = this.className.split(" ").filter((c) => c !== name).join(" "); } };
  /** A screen as high as `room` above the sheet's foot; the press for the whole text ends at 300, and 40 lower for each paragraph more over it. */
  static room = 400;
  getBoundingClientRect() {
    if (this.tag !== "details") return { top: El.room, bottom: El.room + 150 };
    const all = this.parent!.children, lower = 40 * (all.slice(0, all.indexOf(this)).filter((c) => (c as El).tag === "p").length - 1);
    return { top: 252 + lower, bottom: 300 + lower };
  }
  focus() {}
  scrollIntoView() { this.into++; }
  /** What stands in it, a line each, as somebody reads it down. */
  get lines(): string[] { return [...(this.textContent ? [`${this.tag}: ${this.textContent}`] : []), ...this.children.flatMap((c) => typeof c === "string" ? [c] : c.lines)]; }
}

describe("what may be counted, said in a sheet of its own", () => {
  afterEach(() => vi.unstubAllGlobals());
  const shown = vi.fn();
  const say = (usage: { text: string; short?: string }, short?: boolean, large = false) => {
    const body = new El("body");
    vi.stubGlobal("navigator", { webdriver: false });
    vi.stubGlobal("document", { body, createElement: (tag: string) => new El(tag), querySelector: () => null });
    shown.mockClear();
    expect(usageNotice({ ...usage, shown }, { large, manage: "Later under Computers.", box: new El("input") as never, ...(short === undefined ? {} : { short }) })).toBe(true);
    return body.children[0] as El;
  };
  const SHARE_LINE = "Share usage totals across bitblocks.network";
  const WHOLE_SHEET = ["h2: What may be counted here", "p: All of it.", "p: Later under Computers.", SHARE_LINE, "button: Go on"];

  it("says the whole text where nobody asks for the short words, as before", () => {
    const sheet = say({ text: "All of it.", short: "In short." });
    expect(sheet.lines).toEqual(WHOLE_SHEET);
    expect(sheet.className).toBe("sheet notice");
    expect(say({ text: "All of it.", short: "In short." }, undefined, true).className).toBe("sheet notice large");
  });

  it("and where the script has no short words", () => {
    const sheet = say({ text: "All of it." }, true);
    expect(sheet.lines).toEqual(WHOLE_SHEET);
    expect(sheet.className).toBe("sheet notice");
  });

  it("and where the press for the rest would be out of sight: small screens with large text", () => {
    try {
      El.room = 299;
      const sheet = say({ text: "All of it.", short: "In short." }, true);
      expect(sheet.lines).toEqual(WHOLE_SHEET);
      expect(sheet.className).toBe("sheet notice");
      El.room = 300;
      expect(say({ text: "All of it.", short: "In short." }, true).className).toBe("sheet notice brief");
    } finally { El.room = 400; }
  });

  it("says the short words first, the whole text closed under a press of its own, and opening it answers nothing", () => {
    const sheet = say({ text: "All of it.", short: "In short." }, true);
    expect(sheet.lines).toEqual(["h2: What may be counted here", "p: In short.", `summary: ${WHOLE}`, "p: All of it.", "p: Later under Computers.", SHARE_LINE, "button: Go on"]);
    const whole = sheet.children.find((c) => (c as El).tag === "details") as El;
    expect(whole.open).toBe(false);
    whole.open = true;
    whole.heard.get("toggle")!();
    expect(whole.into).toBe(1);
    expect(shown).not.toHaveBeenCalled();
    ((sheet.children.at(-1) as El).children.at(-1) as El).heard.get("click")!();
    expect(shown).toHaveBeenCalledTimes(1);
  });
});

describe("the prototype's sheet in the room, inside our own page", () => {
  afterEach(() => vi.unstubAllGlobals());
  const shown = vi.fn();
  const arrive = (usage: { text: string; short?: string } | null, top = false) => {
    const body = new El("body"), win = { localStorage: shelf() } as Record<string, unknown>;
    win.top = top ? win : {};
    vi.stubGlobal("window", win);
    vi.stubGlobal("navigator", { webdriver: false });
    vi.stubGlobal("location", { origin: "https://portal.bitblocks.network", pathname: "/walk/", search: "", hash: "" });
    vi.stubGlobal("document", { body, createElement: (tag: string) => new El(tag), querySelector: () => null });
    shown.mockClear();
    expect(prototypeNotice({ usage: usage && { ...usage, shown }, ...(usage ? { box: new El("input") as never } : {}) })).toBe(true);
    return body.children[0] as El;
  };
  const OWN = [`h2: ${NOTICE.title}`, ...NOTICE.words.map((w) => `p: ${w}`)];

  it("says in short what may be counted, with the switch, and one press has told them both", () => {
    const sheet = arrive({ text: "All of it.", short: "In short." });
    expect(sheet.lines).toEqual([...OWN, "p: In short.", `summary: ${WHOLE}`, "p: All of it.", `p: ${MANAGE_IN_MENU}`, "Share usage totals across bitblocks.network", "button: Go on"]);
    expect(shown).not.toHaveBeenCalled();
    ((sheet.children.at(-1) as El).children.at(-1) as El).heard.get("click")!();
    expect(shown).toHaveBeenCalledTimes(1);
    expect(toldLately()).toBe(true);
  });

  it("puts the words on counting first where the prototype's leave no room for them, and never out of sight", () => {
    const was = El.room, own = NOTICE.words.map((w) => `p: ${w}`), foot = ["Share usage totals across bitblocks.network", "button: Go on"];
    try {
      El.room = 350;
      const low = arrive({ text: "All of it.", short: "In short." });
      expect(low.lines).toEqual([OWN[0], "p: In short.", `summary: ${WHOLE}`, "p: All of it.", `p: ${MANAGE_IN_MENU}`, ...own, ...foot]);
      expect(low.className).toBe("sheet notice brief");
      El.room = 250;
      const lowest = arrive({ text: "All of it.", short: "In short." });
      expect(lowest.lines).toEqual([OWN[0], "p: All of it.", `p: ${MANAGE_IN_MENU}`, ...own, ...foot]);
      expect(lowest.className).toBe("sheet notice");
    } finally {
      El.room = was;
    }
  });

  it("says nothing of counting where there is nothing to tell, or the room stands by itself", () => {
    expect(arrive(null).lines).toEqual([...OWN, "button: Go on"]);
    const alone = arrive({ text: "All of it.", short: "In short." }, true);
    expect(alone.lines).toEqual([...OWN, "button: Go on"]);
    ((alone.children.at(-1) as El).children.at(-1) as El).heard.get("click")!();
    expect(shown).not.toHaveBeenCalled();
  });
});
