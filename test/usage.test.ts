import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { countOutcome, countUsage, deviceWord, permitsTotals, publicWorld, usageWords } from "../src/shared/usage.js";
import { DEFAULTS } from "../src/shared/settings.js";

vi.mock("../src/shared/usage-client.js", () => ({}));
const install = vi.fn();
const prefs = new Map<string, string>();
const portal = "https://portal.bitblocks.network";
beforeEach(() => {
  prefs.clear();
  install.mockClear();
  const host = { top: {}, BitPulseUsage: { install } };
  host.top = host;
  vi.stubGlobal("window", host);
  vi.stubGlobal("localStorage", { getItem: (key: string) => prefs.get(key) ?? null });
  vi.stubGlobal("sessionStorage", { getItem: (key: string) => prefs.get(key) ?? null });
  vi.stubGlobal("location", { href: portal + "/doors/", search: "" });
});
afterEach(() => { vi.unstubAllGlobals(); });
it("only counts the public lobby and rechecks saved choices at dispatch", () => {
  let dialog = false;
  countUsage("lobby", () => !dialog);
  const options = install.mock.calls[0][0];
  expect(Object.keys(options).sort()).toEqual(["app", "eligible", "surface"]);
  expect(options.eligible()).toBe(true);
  dialog = true;
  expect(options.eligible()).toBe(false);
  dialog = false;
  for (const key of ["nswp:unseen", "bitportal:go-plain", "bitportal:plain"]) {
    prefs.set(key, "1");
    expect(options.eligible()).toBe(false);
    prefs.delete(key);
  }
  for (const raw of ["{", "null", '{"ranking":false}', '{"relays":[]}', '{"relays":"wss://other.test"}', '{"relays":[1]}']) {
    prefs.set("bitportal:settings", raw);
    expect(options.eligible()).toBe(false);
  }
  // Relays of their own are no "no": a visitor is invited to add them.
  for (const settings of [DEFAULTS, { relays: ["wss://other.test"] }, { relays: [...DEFAULTS.relays, "wss://other.test"] }]) {
    prefs.set("bitportal:settings", JSON.stringify(settings));
    expect(options.eligible()).toBe(true);
  }
  for (const path of ["/doors/?plain=1", "/doors/#private", "/publish/", "/account/", "/go/", "/walk/"]) {
    location.href = portal + path;
    expect(options.eligible()).toBe(false);
  }
  location.href = portal + "/shell/";
  expect(permitsTotals("world")).toBe(true);
  vi.stubGlobal("sessionStorage", { getItem() { throw Error(); } });
  expect(permitsTotals("world")).toBe(false);
});
it("closes the public list even for approved third-party frames, homes, and editors", () => {
  const gallery = "https://gallery.bitblocks.network";
  expect(publicWorld(gallery, "/")).toBe(true);
  for (const at of ["/?plain=1", "/editor", undefined, { at: "/" }]) expect(publicWorld(gallery, at)).toBe(false);
  for (const host of ["other.test", "gallery.bitblocks.network.other.test", "forge.bitblocks.network", "starter.bitblocks.network"])
    expect(publicWorld("https://" + host, "/")).toBe(false);
});

it("counts only the exact public homepage, respects private choices and pauses behind dialogs", () => {
  location.href = portal + "/";
  let covered = false;
  countUsage("landing", () => !covered);
  const options = install.mock.calls[0][0];
  expect(options.surface).toBe("landing");
  expect(options.eligible()).toBe(true);
  covered = true;
  expect(options.eligible()).toBe(false);
  covered = false;
  prefs.set("nswp:unseen", "1");
  expect(options.eligible()).toBe(false);
  prefs.clear();
  for (const path of ["/#private", "/?plain=1", "/doors/", "/account/", "/shell/"]) {
    location.href = portal + path;
    expect(options.eligible()).toBe(false);
  }
});

it("lets a top-level visitor adjust the local preference without starting any counter", async () => {
  const { bindUsage } = await import("../src/shared/usage.js");
  const bind = vi.fn(() => () => {});
  const host: { top?: unknown; BitPulseUsage: object } = { BitPulseUsage: { bind, install } };
  host.top = host;
  vi.stubGlobal("window", host);
  vi.stubGlobal("location", { origin: portal, href: portal + "/doors/#privacy" });
  const input = {} as HTMLInputElement;
  expect(bindUsage(input)).toBeTypeOf("function");
  expect(bind).toHaveBeenCalledWith(input, { app: "bitportal" });
  expect(install).not.toHaveBeenCalled();
  host.top = {};
  expect(bindUsage(input)).toBeUndefined();
  expect(bind).toHaveBeenCalledTimes(1);
});

it("gives the switch's own line to the script, where the page has one", async () => {
  const { bindUsage } = await import("../src/shared/usage.js");
  const bind = vi.fn(() => () => {});
  const host: { top?: unknown; BitPulseUsage: object } = { BitPulseUsage: { bind, install } };
  host.top = host;
  vi.stubGlobal("window", host);
  vi.stubGlobal("location", { origin: portal, href: portal + "/doors/" });
  const [input, note] = [{} as HTMLInputElement, {} as HTMLElement];
  bindUsage(input, note);
  expect(bind).toHaveBeenCalledWith(input, { app: "bitportal", note });
});

it("the real script: a browser that asks sites not to count stops it, until a press of the visitor's own", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  const sent: Record<string, unknown>[] = [];
  const store = new Map<string, string>();
  const jar = new Map<string, string>();
  const page = { get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join("; "); }, set cookie(c: string) { const [k, v] = c.split(";")[0]!.split("="); if (/Max-Age=0\b/i.test(c)) jar.delete(k!); else jar.set(k!, v!); } };
  type Script = { bind(i: HTMLInputElement, o: { app: string; note: HTMLElement }): () => void; count(n: string, a: string, b?: string): void; noticeShown(): void; needsNotice(): boolean };
  const win: { top?: unknown; BitPulseUsage?: Script; addEventListener(): void; removeEventListener(): void } = { addEventListener() {}, removeEventListener() {} };
  win.top = win;
  const hand = { isActive: false };
  new Function("window", "location", "localStorage", "document", "navigator", "fetch", readFileSync(new URL("../src/shared/usage-client.js", import.meta.url), "utf8"))(
    win, { origin: portal }, { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }, page,
    { globalPrivacyControl: true, userActivation: hand }, (_: string, o: { body: string }) => { sent.push(JSON.parse(o.body)); return Promise.resolve(); });
  const c = win.BitPulseUsage!;
  const box = Object.assign(new EventTarget(), { type: "checkbox", checked: false, disabled: false });
  const note = { textContent: "", hidden: true };
  c.bind(box as unknown as HTMLInputElement, { app: "bitportal", note: note as unknown as HTMLElement });
  const change = (on: boolean) => { box.checked = on; box.dispatchEvent(new Event("change")); };
  expect(box).toMatchObject({ checked: false, disabled: false });
  expect(note).toMatchObject({ hidden: false, textContent: expect.stringContaining("counting is off here") });
  change(true); // by code: nothing
  expect(box.checked).toBe(false);
  hand.isActive = true;
  change(true);
  expect(box.checked).toBe(true);
  expect(note.textContent).toContain("You turned counting on for this site.");
  expect(c.needsNotice()).toBe(true);
  c.count("place", "room", "came-up");
  expect(sent).toEqual([]);
  c.noticeShown();
  expect(sent).toHaveLength(1);
  change(false);
  c.count("menu", "ready", "desktop");
  expect(box.checked).toBe(false);
  expect(sent).toHaveLength(1);
});

it("the words are given only to someone counted here who hasn't been shown them, and a closed sheet says so", () => {
  const noticeShown = vi.fn();
  let needs = true;
  (window as unknown as { BitPulseUsage: object }).BitPulseUsage = { install, words: "What is counted.", needsNotice: () => needs, noticeShown };
  const given = usageWords("lobby");
  expect(given?.text).toBe("What is counted.");
  expect(given).not.toHaveProperty("short");
  expect(noticeShown).not.toHaveBeenCalled();
  given!.shown();
  expect(noticeShown).toHaveBeenCalledTimes(1);
  Object.assign((window as unknown as { BitPulseUsage: object }).BitPulseUsage, { shortWords: "Counted, in short." });
  expect(usageWords("lobby")).toMatchObject({ text: "What is counted.", short: "Counted, in short." });
  needs = false;
  expect(usageWords("lobby")).toBeNull();
  needs = true;
  prefs.set("bitportal:settings", '{"relays":["wss://other.test"]}');
  expect(usageWords("lobby")?.text).toBe("What is counted.");
  prefs.set("bitportal:settings", '{"ranking":false}');
  expect(usageWords("lobby")).toBeNull();
  prefs.clear();
  // Its script didn't come, or is the older one without the words.
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = { install };
  expect(usageWords("lobby")).toBeNull();
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = undefined;
  expect(usageWords("lobby")).toBeNull();
});

it("an outcome is counted only behind the same choices as the views, and never gets in the way", () => {
  const count = vi.fn();
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = { install, count };
  location.href = portal + "/shell/";
  countOutcome("world", "place", "room", "came-up");
  expect(count).toHaveBeenCalledWith("place", "room", "came-up");
  count.mockClear();
  countOutcome("world", "place-time", undefined, "desktop");
  for (const [key, value] of [["nswp:unseen", "1"], ["bitportal:go-plain", "1"], ["bitportal:settings", '{"ranking":false}'], ["bitportal:settings", '{"relays":[]}']]) {
    prefs.set(key, value);
    countOutcome("world", "place", "room", "came-up");
    prefs.delete(key);
  }
  location.href = portal + "/walk/";
  countOutcome("world", "place", "room", "came-up");
  location.href = portal + "/shell/";
  (window as unknown as { top: object }).top = {};
  countOutcome("world", "place", "room", "came-up");
  expect(count).not.toHaveBeenCalled();
  (window as unknown as { top: object }).top = window;
  count.mockImplementation(() => { throw Error(); });
  expect(() => countOutcome("world", "place", "room", "came-up")).not.toThrow();
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = undefined;
  expect(() => countOutcome("world", "place", "room", "came-up")).not.toThrow();
});

it("the real script takes every word the shell gives it, and sends none before the words were shown", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  const sent: unknown[] = [];
  const kept: unknown[] = [];
  const page = { cookie: "" };
  const store = new Map<string, string>();
  const win: { top?: unknown; BitPulseUsage?: { count(n: string, a: string, b?: string): void; noticeShown(): void; time(ms: number): string; waited(ms: number): string | undefined } } = {};
  win.top = win;
  const run = new Function("window", "location", "localStorage", "document", "navigator", "fetch", readFileSync(new URL("../src/shared/usage-client.js", import.meta.url), "utf8"));
  run(win, { origin: portal }, { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }, page, {}, (_: string, o: { body: string; keepalive?: boolean }) => { sent.push(JSON.parse(o.body)); kept.push(o.keepalive); return Promise.resolve(); });
  const c = win.BitPulseUsage!;
  c.count("place", "room", "came-up");
  c.count("place-time", c.time(2500), deviceWord("quest_3"));
  c.count("menu", "ready", deviceWord("quest_3s"));
  c.count("door-time", c.waited(420)!, deviceWord("quest_3s"));
  expect(c.waited(NaN)).toBeUndefined();
  expect(sent).toEqual([]);
  c.noticeShown();
  // Remembered here, and for every other page on bitblocks.network.
  expect(store.get("bitpulse.usage.words")).toBe("3");
  expect(page.cookie).toContain("__Secure-bpTold=3; Path=/; Domain=bitblocks.network");
  // Finished although the page is leaving, as it is just when a place never came up.
  expect(kept).toEqual([true, true, true, true]);
  expect(sent).toEqual([
    { v: 2, app: "bitportal", count: "place", a: "room", b: "came-up" },
    { v: 2, app: "bitportal", count: "place-time", a: "2-4s", b: "unknown" },
    { v: 2, app: "bitportal", count: "menu", a: "ready", b: "quest-3s" },
    { v: 2, app: "bitportal", count: "door-time", a: "300ms-1s", b: "quest-3s" },
  ]);
});

it("the real script holds a page view too until the words were shown, and sends it then if they are still here", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  vi.useFakeTimers();
  try {
    const sent: unknown[] = [];
    const store = new Map<string, string>();
    type Script = { install(o: object): { stop(): void }; noticeShown(): void; needsNotice(): boolean; words: string };
    const win: { top?: unknown; BitPulseUsage?: Script; addEventListener(): void; removeEventListener(): void } = { addEventListener() {}, removeEventListener() {} };
    win.top = win;
    const page = { cookie: "", body: {}, visibilityState: "visible", prerendering: false, addEventListener() {}, removeEventListener() {} };
    const run = new Function("window", "location", "localStorage", "document", "navigator", "fetch", readFileSync(new URL("../src/shared/usage-client.js", import.meta.url), "utf8"));
    run(win, { origin: portal }, { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }, page, {}, (_: string, o: { body: string }) => { sent.push(JSON.parse(o.body)); return Promise.resolve(); });
    const c = win.BitPulseUsage!;
    expect(c.words).toMatch(/These counts are saved only as daily totals\.$/);
    const counter = c.install({ app: "bitportal", surface: "lobby", eligible: () => true });
    vi.advanceTimersByTime(15_000);
    expect(c.needsNotice()).toBe(true);
    expect(sent).toEqual([]);
    c.noticeShown();
    vi.advanceTimersByTime(1000);
    expect(sent).toEqual([{ v: 1, app: "bitportal", surface: "lobby", metric: "view" }]);
    counter.stop();
  } finally {
    vi.useRealTimers();
  }
});

it("counts outcomes on the Agents page alone, at its exact address, and never its views", () => {
  const count = vi.fn();
  (window as unknown as { BitPulseUsage: unknown }).BitPulseUsage = { install, count };
  location.href = portal + "/agents/";
  countOutcome("agents", "message", "answered", "claude");
  expect(count).toHaveBeenCalledWith("message", "answered", "claude");
  for (const at of ["/agents/?a=1", "/agents/#host=x", "/agents/add/", "/shell/", "/doors/"]) {
    location.href = portal + at;
    countOutcome("agents", "message", "answered", "claude");
  }
  location.href = portal + "/agents/";
  prefs.set("bitportal:settings", '{"ranking":false}');
  countOutcome("agents", "message", "answered", "claude");
  expect(count).toHaveBeenCalledTimes(1);
  expect(install).not.toHaveBeenCalled();
});
