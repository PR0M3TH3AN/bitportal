import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { countUsage, permitsTotals, publicWorld, usageWords } from "../src/shared/usage.js";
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
  for (const raw of ["{", "null", '{"ranking":false}', '{"relays":[]}', '{"relays":["wss://other.test"]}']) {
    prefs.set("bitportal:settings", raw);
    expect(options.eligible()).toBe(false);
  }
  prefs.set("bitportal:settings", JSON.stringify(DEFAULTS));
  expect(options.eligible()).toBe(true);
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

it("the words are given only to someone counted here who hasn't been shown them, and a closed sheet says so", () => {
  const noticeShown = vi.fn();
  let needs = true;
  (window as unknown as { BitPulseUsage: object }).BitPulseUsage = { install, words: "What is counted.", needsNotice: () => needs, noticeShown };
  const given = usageWords("lobby");
  expect(given?.text).toBe("What is counted.");
  expect(noticeShown).not.toHaveBeenCalled();
  given!.shown();
  expect(noticeShown).toHaveBeenCalledTimes(1);
  needs = false;
  expect(usageWords("lobby")).toBeNull();
  needs = true;
  prefs.set("bitportal:settings", '{"relays":["wss://other.test"]}');
  expect(usageWords("lobby")).toBeNull();
  prefs.clear();
  // Its script didn't come, or is the older one without the words.
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = { install };
  expect(usageWords("lobby")).toBeNull();
  (window as unknown as { BitPulseUsage?: object }).BitPulseUsage = undefined;
  expect(usageWords("lobby")).toBeNull();
});
