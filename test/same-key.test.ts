import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { barKeyAt, barMeaning } from "../src/shared/bar-meaning";
import { keyPress, sameKeyOnly, type PressedOn } from "../src/shell/same-key";

const on = (key: string, means = key): PressedOn => ({ key, means });

describe("a press on the bar goes down and comes up on the same key, meaning the same", () => {
  it("does nothing where another key has come under it", () => {
    const p = keyPress();
    p.began(on("main"));
    p.ended(5000);
    expect(p.meant(on("home"), 5005)).toBe(false);
  });
  it("does nothing where the key has come to mean something else", () => {
    const p = keyPress();
    p.began(on("room-join", "Leave the room"));
    p.ended(5000);
    expect(p.meant(on("room-join", "Join the room"), 5005)).toBe(false);
  });
  it("counts on the key it began on, and the next press is a new one", () => {
    const p = keyPress();
    p.began(on("chat"));
    p.ended(5000);
    expect(p.meant(on("chat"), 5005)).toBe(true);
    p.began(on("home"));
    p.ended(6000);
    expect(p.meant(on("home"), 6005)).toBe(true);
  });
  it("doesn't pass from the bar to what is beside it, nor the other way", () => {
    const p = keyPress();
    p.began(on("main"));
    expect(p.meant(null, 10)).toBe(false);
    p.began(null);
    expect(p.meant(on("home"), 20)).toBe(false);
    p.began(null);
    expect(p.meant(null, 30)).toBe(true);
  });
  it("lets a click through that no press came before", () => {
    const p = keyPress();
    expect(p.meant(on("home"), 10)).toBe(true);
    // Slid off a key and lifted: no click came of it, and a later one isn't its.
    p.began(on("main"));
    p.ended(1000);
    expect(p.meant(on("home"), 9000)).toBe(true);
    p.began(on("main"));
    p.dropped();
    expect(p.meant(on("home"), 9100)).toBe(true);
  });
  it("takes a count for no change of meaning", () => {
    expect(barMeaning("Chat: 2 new")).toBe(barMeaning("Chat"));
    expect(barMeaning("Fire 12")).toBe(barMeaning("Fire 11"));
    expect(barMeaning("Leave the room")).not.toBe(barMeaning("Join the room"));
    expect(barMeaning("Turn microphone on")).not.toBe(barMeaning("Turn microphone off"));
    expect(barMeaning("3D")).toBe("3D");
  });
});

describe("in a headset", () => {
  it("knows the bar's key by the name the kit's menu gives it there, and nothing else", () => {
    const bar = [{ id: "room-join", label: "Leave the room" }, { id: "room-chat", label: "Chat: 2 new" }];
    expect(barKeyAt({ of: "menu", id: "bar:act:room-join" }, bar)).toEqual({ id: "room-join", means: "Leave the room" });
    expect(barKeyAt({ of: "menu", id: "bar:act:room-chat" }, bar)).toEqual({ id: "room-chat", means: "Chat" });
    for (const on of [null, { of: "menu", id: "sheet:act:room-join" }, { of: "menu", id: "bar:tab:room" }, { of: "panel", id: "bar:act:room-join" }]) expect(barKeyAt(on, bar)).toBeNull();
  });
  it("and that is the name", async () => {
    const { readFile } = await import(/* @vite-ignore */ ["node", "fs/promises"].join(":")) as { readFile(p: string, how: string): Promise<string> };
    const { readdir } = await import(/* @vite-ignore */ ["node", "fs/promises"].join(":")) as { readdir(p: string): Promise<string[]> };
    const files = (await readdir("vendor/nswp/sdk")).filter((f) => f.endsWith(".js"));
    const all = await Promise.all(files.map((f) => readFile(`vendor/nswp/sdk/${f}`, "utf8")));
    expect(all.some((x) => x.includes('return id ? `bar:${id}` : "pane"'))).toBe(true);
    expect(all.some((x) => x.includes("view.hotbar.map((h) => ({ id: `act:${h.id}`"))).toBe(true);
  });
});

describe("on the page", () => {
  class Node_ extends EventTarget {}
  class Key extends Node_ {
    constructor(readonly label: string) { super(); }
    matches = (what: string): boolean => what === ".hotbar button";
    getAttribute = (): string => this.label;
  }
  let win: EventTarget, root: EventTarget, pressed: string[];
  const fire = (at: EventTarget, type: string, on: Key | null, more: object = {}): Event => {
    const e = Object.assign(new Event(type, { cancelable: true }), more);
    Object.defineProperty(e, "composedPath", { value: () => (on ? [on] : []) });
    at.dispatchEvent(e);
    return e;
  };
  const click = (on: Key, more: object): void => void fire(root, "click", on, more);
  beforeEach(() => {
    win = new EventTarget();
    root = new EventTarget();
    pressed = [];
    vi.stubGlobal("window", win);
    vi.stubGlobal("Element", Key);
    vi.stubGlobal("HTMLElement", Key);
    sameKeyOnly(root as unknown as HTMLElement);
    root.addEventListener("click", (e) => pressed.push((e.composedPath()[0] as Key).label));
  });
  afterEach(() => void vi.unstubAllGlobals());
  const home = new Key("Home"), main = new Key("Go to Cyberspace");

  it("Space off the bar (a jump) is no press on it: a key chosen by the wheel right after is pressed", () => {
    fire(win, "keydown", null, { key: " " });
    click(home, { detail: 0 });
    fire(win, "keyup", null, { key: " " });
    click(home, { detail: 0 });
    expect(pressed).toEqual(["Home", "Home"]);
  });
  it("Space held on a key until another has come presses nothing", () => {
    fire(win, "keydown", main, { key: " " });
    fire(win, "keyup", home, { key: " " });
    click(home, { detail: 0 });
    expect(pressed).toEqual([]);
  });
  it("a finger resting beside the bar doesn't keep another's tap from its key", () => {
    fire(win, "pointerdown", null, { pointerId: 2, isPrimary: true });
    fire(win, "pointerdown", home, { pointerId: 3, isPrimary: false });
    fire(win, "pointerup", home, { pointerId: 3, isPrimary: false });
    click(home, { detail: 1, pointerId: 3 });
    // The other way round in time: the one on the page came down last, and isn't the one that clicks.
    fire(win, "pointerdown", home, { pointerId: 4, isPrimary: true });
    fire(win, "pointerdown", null, { pointerId: 5, isPrimary: false });
    click(home, { detail: 1, pointerId: 4 });
    expect(pressed).toEqual(["Home", "Home"]);
  });
  it("a finger held until another key has come presses nothing, also where a click doesn't say whose it is", () => {
    for (const whose of [{ pointerId: 2 }, {}]) {
      fire(win, "pointerdown", main, { pointerId: 2, isPrimary: true });
      fire(win, "pointerup", home, { pointerId: 2, isPrimary: true });
      click(home, { detail: 1, ...whose });
    }
    expect(pressed).toEqual([]);
  });
  it("a number or Enter held down presses once", () => {
    const heard: string[] = [];
    win.addEventListener("keydown", (e) => heard.push((e as KeyboardEvent).key));
    for (const repeat of [false, true, true]) fire(win, "keydown", null, { key: "1", repeat });
    for (const repeat of [false, true]) fire(win, "keydown", home, { key: "Enter", repeat });
    expect(heard).toEqual(["1", "Enter"]);
  });
});
