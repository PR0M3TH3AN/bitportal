import { afterEach, describe, expect, it, vi } from "vitest";
import { readOutcome, refusedEnd, tellArrival, tellCrossing } from "../src/shared/tell-outcome.js";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};
const portal = "https://portal.bitblocks.network";
/** This page in a frame of `path` on `origin`, and what it told that page. */
const framed = (origin: string, path: string) => {
  const post = vi.fn();
  const top = { location: { origin, pathname: path }, postMessage: post };
  vi.stubGlobal("window", { top, parent: top, location: { origin: portal } });
  vi.stubGlobal("location", { origin: portal });
  return post;
};
afterEach(() => vi.unstubAllGlobals());

describe("what the pages in the frame tell the page above, for the daily totals", () => {
  it("goes to this site's own page that keeps the screen, and to no other", () => {
    const own = framed(portal, "/shell/");
    tellCrossing("headset", "went");
    tellArrival("room", true);
    expect(own.mock.calls[0]).toEqual([{ nswp: "outcome", name: "crossing", a: "headset", b: "went" }, portal]);
    expect(own.mock.calls[1]![0]).toMatchObject({ name: "arrive", a: "room", b: "drawn", ms: expect.any(Number) });
    for (const post of [framed("https://other.test", "/shell/"), framed(portal, "/")]) {
      tellCrossing("page", "went");
      expect(post).not.toHaveBeenCalled();
    }
  });
  it("is read as listed words and a time, and nothing else gets through", () => {
    expect(readOutcome({ nswp: "outcome", name: "crossing", a: "page", b: "not-here", to: "https://x.test", ms: 5 })).toEqual({ name: "crossing", a: "page", b: "not-here" });
    expect(readOutcome({ name: "arrive", a: "cyberspace", b: "drawn", ms: 1200 })).toEqual({ name: "arrive", a: "cyberspace", b: "drawn", ms: 1200 });
    for (const bad of [null, "arrive", { name: "place", a: "room", b: "came-up" }, { name: "crossing", a: "page", b: "https://x.test" }, { name: "arrive", a: "The Grove", b: "drawn" }]) expect(readOutcome(bad)).toBeNull();
  });
  it("says why a door couldn't be opened only as one of four kinds", () => {
    expect(["destination_unresolved", "block_list_unread", "adult_not_allowed", "operator_blocked_maker", "anything_else"].map(refusedEnd)).toEqual(["not-found", "unreachable", "not-here", "not-here", "failed"]);
  });
  it("uses only words BitPulse's script takes", async () => {
    const script = await read("src/shared/usage-client.js");
    expect(script).toContain('"browser headset page",\n        "went stayed failed unreachable not-here not-found"');
    expect(script).toContain('arrive: ["bitportal", 1, "room cyberspace", "drawn no-graphics"]');
  });
  it("is heard only from this site's own page in the frame", async () => {
    expect(await read("src/shell/main.ts")).toContain('said.nswp === "outcome" && e.origin === location.origin');
  });
});
