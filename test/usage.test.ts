import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { countUsage, permitsTotals, publicWorld } from "../src/shared/usage.js";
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
