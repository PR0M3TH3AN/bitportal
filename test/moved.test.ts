import { afterEach, describe, expect, it } from "vitest";
import { carried, CARRIED_KEY, chainFrom, CHAIN_WORLDS, handOver, HOPS, LATER_KEY, MOVED_FROM, movedTo, nextHop, OWN_HOPS, whereNow, worldAt } from "../src/shared/moved.js";

// BitPortal's move to bitportal.network (docs/plans/move-to-bitportal-network.md): the old address hands a visitor over
// once, then sends them on. trials/carry.mjs holds the whole hand-over in two browsers' worth of addresses.
const g = globalThis as { MOVED_TO?: string };
afterEach(() => void delete g.MOVED_TO);

/** A page at `href`, top or framed, with its own storage. */
const pageAt = (href: string, { top = true, kept = {} as Record<string, string>, later = false } = {}) => {
  const url = new URL(href);
  const local = new Map(Object.entries(kept));
  const session = new Map(later ? [[LATER_KEY, "1"]] : []);
  const went: string[] = [];
  const w = {
    location: { origin: url.origin, pathname: url.pathname, search: url.search, hash: url.hash, replace: (to: string) => went.push(to) },
    localStorage: { getItem: (k: string) => local.get(k) ?? null },
    sessionStorage: { getItem: (k: string) => session.get(k) ?? null },
  } as unknown as Window & { top: unknown };
  (w as { top: unknown }).top = top ? w : {};
  return { w, went };
};

describe("the move's hand-over at the old address", () => {
  it("does nothing until the switch: no address is set when the site is built", () => {
    expect(movedTo()).toBe("");
    const { w, went } = pageAt(`${MOVED_FROM}/walk/cyberspace/`);
    expect(handOver(w)).toBe(false);
    expect(went).toEqual([]);
  });

  it("after the switch, hands a browser over the first time, to the same place, and sends it on every time after", () => {
    g.MOVED_TO = "https://bitportal.network";
    const first = pageAt(`${MOVED_FROM}/walk/cyberspace/?x=1#y`);
    expect(handOver(first.w)).toBe(true);
    expect(first.went).toEqual([`https://bitportal.network/carry/#${new URLSearchParams({ to: "/walk/cyberspace/?x=1#y" })}`]);
    const after = pageAt(`${MOVED_FROM}/shell/#to=%2Fwalk%2F`, { kept: { [CARRIED_KEY]: "1" } });
    expect(handOver(after.w)).toBe(true);
    expect(after.went).toEqual(["https://bitportal.network/shell/#to=%2Fwalk%2F"]);
  });

  it("never at the new address, in a frame, on the hand-over's own page, or in a tab staying at the old address for now", () => {
    g.MOVED_TO = "https://bitportal.network";
    for (const [href, o] of [
      ["https://bitportal.network/walk/", {}],
      [`${MOVED_FROM}/walk/`, { top: false }],
      [`${MOVED_FROM}/carry/#k=abc`, {}],
      [`${MOVED_FROM}/walk/`, { later: true }],
    ] as const) {
      const { w, went } = pageAt(href, o);
      expect(handOver(w), href).toBe(false);
      expect(went).toEqual([]);
    }
  });

  it("refuses a moved-to address that isn't an https origin", () => {
    for (const bad of ["http://bitportal.network", "https://bitportal.network/", "javascript:alert(1)", "https://bit portal.network"]) {
      g.MOVED_TO = bad;
      expect(movedTo(), bad).toBe("");
    }
  });

  it("says where a visitor was going: path, ? and #", () => {
    expect(whereNow({ pathname: "/go/", search: "?a=1", hash: "#to=naddr1" })).toBe("/go/?a=1#to=naddr1");
  });
});

describe("what is carried", () => {
  it("every key BitPortal and the kit keep: saved doors, settings, look, the kit's comfort and the rest", () => {
    for (const k of ["bitportal:saved", "bitportal:settings", "bitportal:look", "bitportal:follows", "bitportal:home", "nswp:comfort", "nswp:desk", "nswp:items", "nswp:ui", "nswp:unseen"]) expect(carried(k), k).toBe(true);
  });
  it("but not what fills itself again, nor who is signed in where (BitLogin's), nor anything not BitPortal's or the kit's", () => {
    for (const k of ["bitportal:profiles", "bitportal:operator-lists", "bitportal:verified:abc", "bitportal:signed-in", "bitportal:guest", "bitportal:as-guest", "bitportal:test-sync-key", CARRIED_KEY, LATER_KEY, "nswp:profiles", "nswp:owner-lists", "nswp:relays:found", "nswp:signer", "nswp:pass", "nswp:guest", "theme", "bitlogin:x"]) expect(carried(k), k).toBe(false);
  });
});

describe("the chain through our worlds' own carries (the kit's chain)", () => {
  it("goes to the first world's new /carry/, names the rest, and asks to come back to where they were going", () => {
    const to = "/walk/cyberspace/?a=1#b";
    const got = new URL(chainFrom(to)!);
    expect(got.origin).toBe(worldAt(CHAIN_WORLDS[0]!));
    expect(got.pathname).toBe("/carry/");
    const said = new URLSearchParams(got.hash.slice(1));
    expect(said.get("start")).toBe("1");
    expect(said.get("then")).toBe(CHAIN_WORLDS.slice(1).join(","));
    expect(said.get("back")).toBe(to);
  });
  it("is our worlds that moved, each at its new name, no more than the kit takes in one chain", () => {
    expect(CHAIN_WORLDS.length).toBeGreaterThan(0);
    expect(CHAIN_WORLDS.length).toBeLessThanOrEqual(16);
    for (const name of CHAIN_WORLDS) expect(worldAt(name)).toMatch(/^https:\/\/[a-z]+\.bitportal\.network$/);
  });
  it("one world: no others named; none: straight back", () => {
    expect(new URLSearchParams(new URL(chainFrom("/", ["grove"])!).hash.slice(1)).has("then")).toBe(false);
    expect(chainFrom("/", [])).toBeNull();
  });
});

describe("the hops after BitPortal's own carry: each world on its own, then the chain", () => {
  const to = "/walk/cyberspace/?a=1#b";
  it("goes first to the playground on its own, asking to come back here for the next", () => {
    const got = new URL(nextHop(HOPS, to));
    expect(got.origin).toBe(worldAt(OWN_HOPS[0]!));
    const said = new URLSearchParams(got.hash.slice(1));
    expect(said.get("start")).toBe("1");
    expect(said.has("then")).toBe(false);
    const back = new URL(said.get("back")!, "https://bitportal.network");
    expect(back.pathname).toBe("/carry/");
    expect(back.searchParams.get("hops")).toBe([...OWN_HOPS.slice(1), "chain"].join(","));
    expect(back.searchParams.get("to")).toBe(to);
  });
  it("then the Starter Home, then the chain of our worlds last, which comes back to where they were going", () => {
    const starter = new URL(nextHop(["starter", "chain"], to));
    expect(starter.origin).toBe(worldAt("starter"));
    const chain = new URL(nextHop(["chain"], to));
    expect(chain.origin).toBe(worldAt(CHAIN_WORLDS[0]!));
    expect(new URLSearchParams(chain.hash.slice(1)).get("back")).toBe(to);
    expect(nextHop(["chain"], to)).toBe(chainFrom(to));
  });
  it("never follows a name not its own, and with none left goes where they were going", () => {
    expect(nextHop(["evil.example", "javascript:x"], to)).toBe(to);
    expect(new URL(nextHop(["nope", "starter"], to)).origin).toBe(worldAt("starter"));
    expect(nextHop([], to)).toBe(to);
  });
});
