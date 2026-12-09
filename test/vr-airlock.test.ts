import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildAirlockUrl, type World } from "@nswp/core";

// The Airlock drawn in the crossing chamber, from a door in the room while presenting (src/walk/vr-airlock.ts;
// docs/plans/airlock-in-vr.md, step 2). The door's check is stood in for (a DoorAssessment made here), and so is the
// kit's card (`crossing`): what is asked of it, and what the visitor presses on it. Nothing reaches the network.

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
vi.stubGlobal("location", new URL("https://portal.bitblocks.network/walk/"));
vi.stubGlobal("localStorage", memory());
vi.stubGlobal("sessionStorage", memory());

const core = await import("../src/shared/airlock-core.js");
const { BUTTONS, cardFor, crossInVr, flatBecause } = await import("../src/walk/vr-airlock.js");
type Visitor = import("../src/walk/vr-airlock.js").Visitor;
type DoorAssessment = import("../src/shared/airlock-core.js").DoorAssessment;

const starter = core.starterCatalog()!;
const listed = starter.entries.find((e) => starter.allowed.has(e.id) && !e.curatorListing)!;
// Made for a headset too, so it suits the visitor's form and nothing is said of fit.
const world = { ...(listed.world as World), modes: ["inline-3d", "immersive-vr"], audience: "general" } as World;
const origin = new URL(world.url).origin;

const door = (more: Partial<DoorAssessment> = {}): DoorAssessment => ({
  nswpAware: true,
  listedBy: null,
  url: new URL("/a/long/way/in/?to=the-east-wing", world.url).href,
  origin,
  hostPrefix: "",
  domain: new URL(world.url).host,
  world,
  manifest: null,
  verification: { verified: true } as DoorAssessment["verification"],
  warnings: [],
  blockers: [],
  relayStatus: {},
  publisherChanged: false,
  onList: true,
  beenBefore: true,
  operators: { say: "open" },
  ...more,
});
const visitor: Visitor = { who: null, look: null, signsThere: true, signInHost: "bitlogin.network", asGuest: false, remembered: "plain", micMayTravel: false, micRecorded: false };
const airlock = buildAirlockUrl("https://portal.bitblocks.network/go/", { naddr: undefined as unknown as string, url: world.url }, { immersive: true });

/** The kit's card, stood in: what was asked of it, and the presses to answer with, in turn. */
const card = (presses: { button: string; switches?: Record<string, boolean> }[] = [], stopPressed = false) => {
  const asked: Parameters<import("../src/walk/vr-airlock.js").CardCrossing["ask"]>[0][] = [];
  const said = { stops: 0, dismissed: 0 };
  return {
    asked,
    said,
    crossing: {
      stop: () => {
        said.stops++;
        return stopPressed ? Promise.resolve() : new Promise<void>(() => {});
      },
      ask: async (c: (typeof asked)[number]) => {
        asked.push(c);
        const p = presses.shift();
        return { button: p?.button ?? "never", switches: p?.switches ?? {}, choices: {} };
      },
      update: () => {},
      dismiss: () => void said.dismissed++,
    },
  };
};
const moves: { arrival: string; real: string }[] = [];
const run = (c: ReturnType<typeof card>, a: DoorAssessment | { fatal: { code: string; path: string; message: string } }, store: Storage) =>
  crossInVr({
    crossing: c.crossing,
    airlock,
    self: "https://portal.bitblocks.network/go/",
    move: (arrival, real) => void moves.push({ arrival, real }),
    assess: async () => a as DoorAssessment,
    visitor,
    store,
  });
const approved = (a: DoorAssessment) => memory({ [core.APPROVED]: { [core.approvalKeyOf(a)!]: true } });

beforeEach(() => {
  moves.length = 0;
});

describe("a known world goes straight through, with only Stop", () => {
  it("shows Stop while it checks, asks nothing, and moves to the world's arrival address", async () => {
    const a = door();
    const c = card();
    expect(await run(c, a, approved(a))).toEqual({ went: true });
    expect(c.said.stops).toBe(1);
    expect(c.asked).toEqual([]);
    expect(moves).toHaveLength(1);
    const there = new URL(moves[0]!.arrival);
    expect(there.origin).toBe(origin);
    expect(moves[0]!.real).toBe(a.url);
    // Told it comes from a headset, and the way back is the Airlock's own address.
    const b64 = new URLSearchParams(there.hash.slice(1)).get("nswp")!.replace(/-/g, "+").replace(/_/g, "/");
    const said = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))));
    expect(said.immersive).toBe(true);
    expect(said.airlock).toBe("https://portal.bitblocks.network/go/");
  });

  it("shows the card instead when Stop was pressed during the check, with no countdown", async () => {
    const a = door();
    const c = card([{ button: BUTTONS.go }], true);
    // Stop's press is heard before the check comes back.
    await Promise.resolve();
    expect(await run(c, a, approved(a))).toEqual({ went: true });
    expect(c.asked).toHaveLength(1);
    expect(c.asked[0]!.countdown).toBeUndefined();
    expect(moves).toHaveLength(1);
  });
});

describe("a door that needs the card", () => {
  it("draws where it leads, the address whole, the line on what goes with them, and Back, More, Go", async () => {
    const a = door({ beenBefore: false, onList: false });
    const c = card([{ button: BUTTONS.back }]);
    expect(await run(c, a, memory())).toEqual({ back: true });
    const drawn = c.asked[0]!;
    expect(drawn.title).toBe(world.title);
    expect(drawn.address).toBe(a.url);
    expect(drawn.buttons.map((b) => b.id)).toEqual(["back", "flat", "go"]);
    expect(drawn.lead).toBe("go");
    expect(drawn.lines!.map((l) => l.text)).toContain("Verified for this site");
    expect(drawn.lines!.at(-1)!.text).toMatch(/^Going with no look and no name\. Signing in is done there, with bitlogin\.network\./);
    // Back: the card goes and the room opens again; nothing is moved.
    expect(c.said.dismissed).toBe(1);
    expect(moves).toEqual([]);
  });

  it("says each warning, and an unverified site, as warnings", async () => {
    const a = door({ verification: null, warnings: [{ code: "x", path: "", message: "Its publisher changed since you were last here." }] });
    const c = card([{ button: BUTTONS.back }]);
    await run(c, a, memory());
    const warned = c.asked[0]!.lines!.filter((l) => l.warn).map((l) => l.text);
    expect(warned).toEqual(["Listed, not verified", "Its publisher changed since you were last here."]);
  });

  it("goes on Go, and keeps nothing it wasn't told", async () => {
    const a = door({ beenBefore: false, onList: false });
    const store = memory();
    const c = card([{ button: BUTTONS.go }]);
    expect(await run(c, a, store)).toEqual({ went: true });
    expect(moves).toHaveLength(1);
    // Not ticked to skip next time: nothing approved. The publisher it went to is pinned, as /go/ pins it.
    expect(JSON.parse(store.getItem(core.APPROVED) ?? "{}")).toEqual({});
    expect(JSON.parse(store.getItem(core.PINS) ?? "{}")).toEqual({ [origin]: world.pubkey });
  });

  it("counts down to a world they ticked, goes at the end, and Cancel leaves the card to choose on", async () => {
    const a = door({ onList: false });
    const timed = card([{ button: "timeout" }]);
    expect(await run(timed, a, approved(a))).toEqual({ went: true });
    expect(timed.asked[0]!.countdown).toBe(3);
    const cancelled = card([{ button: "cancel" }, { button: BUTTONS.back }]);
    expect(await run(cancelled, a, approved(a))).toEqual({ back: true });
    expect(cancelled.asked).toHaveLength(2);
    expect(cancelled.asked[1]!.countdown).toBeUndefined();
    expect(moves).toHaveLength(1);
  });

  it("leaves More, or Change to /go/ as a page", async () => {
    const c = card([{ button: BUTTONS.flat }]);
    expect(await run(c, door({ beenBefore: false }), memory())).toEqual({ flat: "asked" });
    expect(moves).toEqual([]);
    expect(c.said.dismissed).toBe(0);
  });
});

describe("what the card doesn't draw goes to /go/", () => {
  it("a door that can't be gone through, a blocked or held one, and a site that hasn't adopted the protocol", async () => {
    expect(await run(card(), { fatal: { code: "bad", path: "", message: "" } }, memory())).toEqual({ flat: "fatal" });
    expect(await run(card(), door({ operators: { say: "blocked" } }), memory())).toEqual({ flat: "blocked" });
    expect(await run(card(), door({ operators: { say: "held" } }), memory())).toEqual({ flat: "held" });
    expect(await run(card(), door({ nswpAware: false }), memory())).toEqual({ flat: "not-nswp" });
    expect(moves).toEqual([]);
  });

  it("a world for adults on a copy that won't open one, and a pass to sign here", () => {
    expect(flatBecause(door(), { allowAdult: false, adult: true, passHere: false })).toBe("adult");
    expect(flatBecause(door(), { allowAdult: true, adult: true, passHere: false })).toBeNull();
    expect(flatBecause(door(), { allowAdult: false, adult: false, passHere: true })).toBe("pass");
  });
});

describe("the card's question", () => {
  it("asks whether to block people everywhere, unticked, and says who blocked them where", () => {
    const fit = { tone: "plain" as const, text: "", short: "" };
    const drawn = cardFor(door(), { fit, how: "plain", visitor, asking: [{ key: "a".repeat(64), where: "the grove" }], stay: null, mic: false, countdown: false });
    expect(drawn.switches).toEqual([{ id: "block", label: "Block this person everywhere you go (you blocked them in the grove)", on: false }]);
    const two = cardFor(door(), { fit, how: "plain", visitor, asking: [{ key: "a".repeat(64) }, { key: "b".repeat(64) }], stay: true, mic: true, countdown: false });
    expect(two.switches![0]!.label).toBe("Block these 2 people everywhere you go (you blocked them where you came from)");
    expect(two.lines!.at(-1)!.text).toContain("staying in the room with your microphone on");
  });

  it("says a world that won't suit a headset, as a warning", () => {
    const drawn = cardFor(door(), { fit: { tone: "warn", text: "Its maker says it isn't made for a headset.", short: "" }, how: "plain", visitor, asking: [], stay: null, mic: false, countdown: false });
    expect(drawn.lines!.filter((l) => l.warn).map((l) => l.text)).toEqual(["Its maker says it isn't made for a headset."]);
  });
});
