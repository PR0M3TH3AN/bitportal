import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildArrivalUrl, parseAirlockFragment, type AirlockRequest, type World } from "@nswp/core";

// The Airlock's decision with no page (src/shared/airlock-core.ts; docs/plans/airlock-in-vr.md, step 1): what the flat
// Airlock draws, and the room's chamber will draw in VR. Relays and the site's manifest are stood in for; nothing here
// reaches the network.
const net = vi.hoisted(() => ({ relays: { events: [] as unknown[], relays: {} as Record<string, string> }, manifest: null as unknown }));
vi.mock("@nswp/core", async (original) => {
  const real = await original<typeof import("@nswp/core")>();
  return {
    ...real,
    queryRelays: vi.fn(async () => net.relays),
    fetchManifest: vi.fn(async (url: string) => ({ manifest: net.manifest, url: new URL("/.well-known/nswp.json", url).href })),
  };
});

// The page it runs on: the Airlock's own address, as on the live site.
vi.stubGlobal("location", new URL("https://portal.bitblocks.network/go/"));
const core = await import("../src/shared/airlock-core.js");
const { APPROVED, ASK_ALWAYS, PINS, approvalKeyOf, arrivalOf, assessDoor, carryOf, crossingOf, goingAs, keepCrossing, lookFor, starterCatalog, targetOf, ticksFor } = core;

/** A Storage held in memory. */
const memory = (seed: Record<string, unknown> = {}): Storage => {
  const m = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  return {
    get length() {
      return m.size;
    },
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
  };
};
const read = (s: Storage, k: string) => JSON.parse(s.getItem(k) ?? "null");

// A world on this copy's own list, announced as its own (not a curator's listing), from the starter set.
const starter = starterCatalog()!;
const listed = starter.entries.find((e) => starter.allowed.has(e.id) && !e.curatorListing)!;
const world = listed.world as World;
const origin = new URL(world.url).origin;
const d = world.d;
const pubkey = world.pubkey!;
const naddrReq = (extra = ""): AirlockRequest => {
  const fragment = new URLSearchParams({ to: world.url, url: world.url });
  return parseAirlockFragment(`#${fragment}${extra}`)!;
};
/** The site's own manifest, naming this world's publisher. */
const vouching = () => ({
  schema: "nswp/manifest/0.3",
  listing: "allow",
  publishers: { [pubkey]: { worlds: [d] } },
  worlds: { [d]: { entry: { url: world.url, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } },
  relays: [],
});

beforeEach(() => {
  net.relays = { events: [], relays: {} };
  net.manifest = null;
});

describe("the door, checked", () => {
  it("names the world by its own address when the link gives only that", async () => {
    const a = await assessDoor(naddrReq(), memory());
    expect("fatal" in a).toBe(false);
    if ("fatal" in a) return;
    expect(a.url).toBe(new URL(world.url).href);
    expect(a.origin).toBe(origin);
    expect(a.world).toBeNull();
    expect(a.warnings.map((w) => w.code)).toContain("unlisted");
  });

  it("refuses an address it can't go to", async () => {
    const a = await assessDoor(parseAirlockFragment(`#to=${encodeURIComponent("javascript:alert(1)")}`) ?? ({ to: "javascript:alert(1)", url: "javascript:alert(1)" } as AirlockRequest), memory());
    expect("fatal" in a).toBe(true);
  });

  describe("a listed world, by its announcement", () => {
    const byNaddr = async (store: Storage) => {
      const { encodeNaddr } = await import("@nswp/core");
      const naddr = encodeNaddr({ kind: 37300, pubkey, identifier: d, relays: [] });
      return assessDoor(parseAirlockFragment(`#${new URLSearchParams({ to: naddr, url: world.url })}`)!, store);
    };

    it("is verified by its site, on this copy's list, and new to the visitor", async () => {
      net.manifest = vouching();
      const a = await byNaddr(memory());
      if ("fatal" in a) throw new Error(a.fatal.code);
      expect(a.world?.d).toBe(world.d);
      expect(a.verification?.verified).toBe(true);
      expect(a.onList).toBe(true);
      expect(a.beenBefore).toBe(false);
      expect(a.publisherChanged).toBe(false);
      expect(a.operators.say).toBe("open");
    });

    it("is known once the visitor has been, with the same publisher", async () => {
      net.manifest = vouching();
      const a = await byNaddr(memory({ [PINS]: { [origin]: world.pubkey } }));
      if ("fatal" in a) throw new Error(a.fatal.code);
      expect(a.beenBefore).toBe(true);
      expect(a.publisherChanged).toBe(false);
    });

    it("says so when the site's verified publisher has changed", async () => {
      net.manifest = vouching();
      const a = await byNaddr(memory({ [PINS]: { [origin]: "f".repeat(64) } }));
      if ("fatal" in a) throw new Error(a.fatal.code);
      expect(a.publisherChanged).toBe(true);
      expect(a.beenBefore).toBe(false);
      expect(a.warnings.map((w) => w.code)).toContain("publisher_changed");
    });

    it("isn't verified where the site has no manifest", async () => {
      const a = await byNaddr(memory({ [PINS]: { [origin]: world.pubkey } }));
      if ("fatal" in a) throw new Error(a.fatal.code);
      expect(a.nswpAware).toBe(false);
      expect(a.verification).toBeNull();
      expect(a.beenBefore).toBe(false);
      expect(a.warnings.map((w) => w.code)).toContain("no_manifest");
    });
  });
});

describe("how much of the Airlock a crossing needs", () => {
  const known = { url: world.url, origin, world, verification: { verified: true }, onList: true, beenBefore: true, publisherChanged: false, warnings: [] } as unknown as Parameters<typeof crossingOf>[0];
  const visitor = { asking: 0, fit: "ok" as const, doors: { doors: "through" as const, doorsNoted: true as const }, held: false, unmet: false };

  it("is none for a place they know", () => {
    expect(crossingOf(known, { ...visitor, store: memory() })).toBe("straight");
  });
  it("is all of it where they said to always stop for this world", () => {
    expect(crossingOf(known, { ...visitor, store: memory({ [ASK_ALWAYS]: { [approvalKeyOf(known)!]: true } }) })).toBe("ask");
  });
  it("is a countdown for a world they ticked, when they ask at each door", () => {
    expect(crossingOf({ ...known, onList: false }, { ...visitor, doors: { doors: "ask" }, store: memory({ [APPROVED]: { [approvalKeyOf(known)!]: true } }) })).toBe("countdown");
  });
  it("is the card once, with the kit's note, at the first door that checks out", () => {
    expect(crossingOf(known, { ...visitor, doors: {}, store: memory() })).toBe("note");
  });
  it("is all of it with a question waiting, or Stop pressed", () => {
    expect(crossingOf(known, { ...visitor, asking: 1, store: memory() })).toBe("ask");
    expect(crossingOf(known, { ...visitor, held: true, store: memory() })).toBe("ask");
  });
});

describe("how the visitor goes", () => {
  const base = { signedIn: true, verified: true, signsThere: false, hasLook: true, once: null, asGuest: false, remembered: "look" as const };
  it("by name, signed in, to a site that proved itself", () => {
    expect(goingAs(base)).toEqual({ mode: "name", canName: true, unmet: false });
  });
  it("never by name where the sign-in is at the world itself", () => {
    expect(goingAs({ ...base, signsThere: true }).mode).toBe("look");
  });
  it("says so when they asked for by name and can't have it", () => {
    expect(goingAs({ ...base, verified: false, once: "name" })).toEqual({ mode: "look", canName: false, unmet: true });
  });
  it("as a guest for this trip when they pressed it", () => {
    expect(goingAs({ ...base, once: "guest" }).mode).toBe("look");
  });
  it("wears their key's look by name with none of their own", () => {
    expect(lookFor("name", null, "a".repeat(64))).toBe(JSON.stringify({ s: "a".repeat(64) }));
    expect(lookFor("plain", "mine", "a".repeat(64))).toBeUndefined();
    expect(lookFor("look", "mine", null)).toBe("mine");
  });
});

describe("what is kept once they go", () => {
  const a = { origin, world, verification: { verified: true } } as unknown as Parameters<typeof keepCrossing>[0];
  it("their ticks, and the publisher pinned", () => {
    const s = memory();
    keepCrossing(a, { remember: true, askAlways: false }, s);
    expect(read(s, APPROVED)).toEqual({ [approvalKeyOf(a)!]: true });
    expect(read(s, PINS)).toEqual({ [origin]: world.pubkey });
    expect(ticksFor(a, s)).toEqual({ approved: true, askAlways: false });
    keepCrossing(a, { remember: false, askAlways: true }, s);
    expect(ticksFor(a, s)).toEqual({ approved: false, askAlways: true });
  });
  it("no tick to skip, and no pin, for a site that didn't prove itself", () => {
    const s = memory();
    keepCrossing({ ...a, verification: null }, { remember: true, askAlways: true }, s);
    expect(read(s, APPROVED)).toBeNull();
    expect(read(s, PINS)).toBeNull();
    expect(read(s, ASK_ALWAYS)).toEqual({ [approvalKeyOf(a)!]: true });
  });
});

describe("the arrival address, as /go/ wrote it before the move", () => {
  // /go/'s own expression before this module (src/go/airlock.ts, `leave`), kept here word for word.
  const before = (target: string, o: { entry?: string; airlock: string; signer?: string; look?: string; pass?: object; immersive: boolean; carry: object }) =>
    buildArrivalUrl(target, {
      ...(o.entry ? { entry: o.entry } : {}),
      ...{ airlock: o.airlock, main: core.mainPlaceFor(o.airlock) },
      ...(o.signer ? { signer: o.signer } : {}),
      ...(o.look ? { look: o.look } : {}),
      ...(o.pass ?? {}),
      ...(o.immersive ? { immersive: true as const } : {}),
      ...o.carry,
    } as Parameters<typeof buildArrivalUrl>[1]);
  const airlock = "https://portal.bitblocks.network/go/";
  const req = (extra: string) => parseAirlockFragment(`#${new URLSearchParams({ to: world.url, url: world.url })}${extra}`)!;
  const cases: [string, AirlockRequest, Parameters<typeof carryOf>[2], Omit<Parameters<typeof arrivalOf>[1], "carry" | "airlock">][] = [
    ["plain, a first door, at a desk", req(""), { stay: false, mic: false, micRecorded: false, pressed: "desk", blocked: {} }, { immersive: false }],
    ["from a headset, joined with the microphone, wearing a look", req("&joined=1&mic=1&xr=1"), { stay: true, mic: true, micRecorded: true, pressed: undefined, blocked: {} }, { immersive: true, look: '{"s":"abc"}' }],
    ["joined but the microphone only on a link's word", req("&joined=1&mic=1"), { stay: true, mic: true, micRecorded: false, pressed: "touch", blocked: {} }, { immersive: false }],
    ["with an entry point, a sign-in address and blocks", req("&entry=plaza&moving=intense"), { stay: false, mic: false, micRecorded: false, pressed: undefined, blocked: { blocked: ["b".repeat(64)] } }, { immersive: false, entry: "plaza", signer: "https://bitlogin.network" }],
    ["by name, with a pass", req(""), { stay: false, mic: false, micRecorded: false, pressed: "desk", blocked: {} }, { immersive: false, pass: { pass: "c2lnbmVk" } }],
  ];
  for (const [name, r, chose, o] of cases)
    it(name, () => {
      const store = memory();
      const carry = carryOf(r, { nswpAware: true }, { ...chose, store });
      const target = targetOf({ url: world.url });
      expect(arrivalOf(target, { ...o, airlock, carry })).toBe(before(target, { ...o, airlock, carry }));
      // And what goes with them is what /go/ put together before.
      const was = { ...(r.joined && chose.stay ? { joined: true, ...(r.mic && chose.mic && chose.micRecorded ? { mic: true } : {}) } : {}), ...chose.blocked, ...(r.moving ? { moving: r.moving } : {}), ...(chose.pressed ?? r.form ? { form: chose.pressed ?? r.form } : {}), ...core.carriedSettings(r.settings, store) };
      expect(carry).toEqual(was);
    });

  it("asks a reference world to emulate a headset only when ticked", () => {
    expect(targetOf({ url: "https://world.example/a?b=1" }, true)).toBe("https://world.example/a?b=1&xr=emulate");
    expect(targetOf({ url: "https://world.example/a" })).toBe("https://world.example/a");
  });
  it("sends nothing of the visitor's blocks to a site that reads no arrival", () => {
    expect(carryOf(req(""), { nswpAware: false }, { stay: false, mic: false, micRecorded: false, pressed: undefined, blocked: { blocked: ["b".repeat(64)] }, store: memory() }).blocked).toBeUndefined();
  });
});
