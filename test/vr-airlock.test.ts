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
// The visitor's door settings, where settings.ts keeps them ("Ask at each door", and whether the note was seen).
const doorsAre = (v: object | null) => (v ? localStorage.setItem("bitportal:settings", JSON.stringify(v)) : localStorage.removeItem("bitportal:settings"));

const core = await import("../src/shared/airlock-core.js");
const { DOORS_NOTE } = await import("@nswp/core");
const { BUTTONS, MORE_PAGE, cardFor, cardSwitches, crossInVr, onThisDevice, ownDoor } = await import("../src/walk/vr-airlock.js");
type Chosen = import("../src/walk/vr-airlock.js").Chosen;
type Offer = import("../src/walk/vr-airlock.js").Offer;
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
let visitor: Visitor;
const guest: Visitor = { who: null, look: null, signsThere: true, signInHost: "bitlogin.network", asGuest: false, remembered: "plain", micMayTravel: false, micRecorded: false };
const airlock = buildAirlockUrl("https://portal.bitblocks.network/go/", { naddr: undefined as unknown as string, url: world.url }, { immersive: true });

/**
 * The kit's card, stood in: what was asked of it and updated on it, and the visitor's presses in turn. A press is a
 * button (which answers the ask), or a change of switches and choices (which the kit says back through `onChange`).
 */
type Press = { button: string } | { switches?: Record<string, boolean>; choices?: Record<string, string> };
const card = (presses: Press[] = [], stopPressed = false) => {
  type Card = Parameters<import("../src/walk/vr-airlock.js").CardCrossing["ask"]>[0];
  const asked: Card[] = [];
  const updates: Partial<Card>[] = [];
  const said = { stops: 0, dismissed: 0 };
  let up: Card | null = null;
  const now = () => ({
    switches: Object.fromEntries((up?.switches ?? []).map((x) => [x.id, x.on])),
    choices: Object.fromEntries((up?.choices ?? []).map((x) => [x.id, x.chosen])),
  });
  return {
    asked,
    updates,
    said,
    crossing: {
      stop: () => {
        said.stops++;
        return stopPressed ? Promise.resolve() : new Promise<void>(() => {});
      },
      ask: async (c: Card) => {
        asked.push(c);
        up = { ...c, onChange: c.onChange ?? up?.onChange };
        for (;;) {
          const p = presses.shift();
          if (!p) return { button: "never", ...now() };
          if ("button" in p) return { button: p.button, ...now() };
          // A switch or a choice pressed: the kit changes it on the card, and says what they all are now.
          up = {
            ...up,
            switches: (up.switches ?? []).map((x) => (p.switches && x.id in p.switches && x.enabled !== false ? { ...x, on: p.switches[x.id]! } : x)),
            choices: (up.choices ?? []).map((x) => (p.choices && x.id in p.choices ? { ...x, chosen: p.choices[x.id]! } : x)),
          };
          up.onChange?.(now());
        }
      },
      update: (part: Partial<Card>) => {
        updates.push(part);
        if (up) up = { ...up, ...part };
      },
      dismiss: () => void said.dismissed++,
    },
  };
};
const moves: { arrival: string; real: string }[] = [];
const run = (c: ReturnType<typeof card>, a: DoorAssessment | { fatal: { code: string; path: string; message: string } }, store: Storage, req = airlock) =>
  crossInVr({
    crossing: c.crossing,
    airlock: req,
    self: "https://portal.bitblocks.network/go/",
    move: (arrival, real) => void moves.push({ arrival, real }),
    assess: async () => a as DoorAssessment,
    visitor,
    store,
  });
const approved = (a: DoorAssessment) => memory({ [core.APPROVED]: { [core.approvalKeyOf(a)!]: true } });
/** What the arrival address tells the world. */
const arrivalSays = (arrival: string) => {
  const b64 = new URLSearchParams(new URL(arrival).hash.slice(1)).get("nswp")!.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))));
};
const first = () => door({ beenBefore: false, onList: false });

beforeEach(() => {
  moves.length = 0;
  visitor = { ...guest };
  // Nothing kept: the first door that checks out shows the card once, with the kit's note.
  doorsAre(null);
});

describe("a door that checks out goes straight through, with only Stop", () => {
  it("shows Stop while it checks, asks nothing, and moves to the world's arrival address", async () => {
    doorsAre({ doors: "through", doorsNoted: true });
    const a = door();
    const c = card();
    expect(await run(c, a, approved(a))).toEqual({ went: true, straightAt: expect.any(Number) });
    expect(c.said.stops).toBe(1);
    expect(c.asked).toEqual([]);
    expect(moves).toHaveLength(1);
    expect(new URL(moves[0]!.arrival).origin).toBe(origin);
    expect(moves[0]!.real).toBe(a.url);
    const said = arrivalSays(moves[0]!.arrival);
    expect(said.immersive).toBe(true);
    expect(said.airlock).toBe("https://portal.bitblocks.network/go/");
  });

  it("shows the card instead when Stop was pressed during the check, with no countdown", async () => {
    const a = door();
    const c = card([{ button: BUTTONS.go }], true);
    await Promise.resolve();
    expect(await run(c, a, approved(a))).toEqual({ went: true });
    expect(c.asked).toHaveLength(1);
    expect(c.asked[0]!.countdown).toBeUndefined();
    expect(moves).toHaveLength(1);
  });
});

describe("a door that needs the card", () => {
  it("draws where it leads, the address whole, the line on what goes with them, Back and Go, and its page", async () => {
    const a = first();
    const c = card([{ button: BUTTONS.back }]);
    expect(await run(c, a, memory())).toEqual({ back: true });
    const drawn = c.asked[0]!;
    expect(drawn.title).toBe(world.title);
    expect(drawn.address).toBe(a.url);
    expect(drawn.buttons.map((b) => b.id)).toEqual(["back", "go"]);
    expect(drawn.lead).toBe("go");
    expect(drawn.lines!.map((l) => l.text)).toContain("Verified for this site");
    expect(drawn.lines!.at(-1)!.text).toMatch(/^Going with no look and no name\. Signing in is done there, with bitlogin\.network\./);
    expect(drawn.pages!.map((p) => p.id)).toEqual([MORE_PAGE]);
    expect(c.said.dismissed).toBe(1);
    expect(moves).toEqual([]);
  });

  it("says each warning, and an unverified site, as warnings", async () => {
    const a = door({ verification: null, warnings: [{ code: "x", path: "", message: "Its publisher changed since you were last here." }] });
    const c = card([{ button: BUTTONS.back }]);
    await run(c, a, memory());
    expect(c.asked[0]!.lines!.filter((l) => l.warn).map((l) => l.text)).toEqual(["Listed, not verified", "Its publisher changed since you were last here."]);
  });

  it("goes on Go, keeping only what they ticked", async () => {
    const a = first();
    const store = memory();
    const c = card([{ button: BUTTONS.go }]);
    expect(await run(c, a, store)).toEqual({ went: true });
    expect(moves).toHaveLength(1);
    expect(JSON.parse(store.getItem(core.APPROVED) ?? "{}")).toEqual({});
    expect(JSON.parse(store.getItem(core.PINS) ?? "{}")).toEqual({ [origin]: world.pubkey });
  });

  it("shows the kit's note on the first one that checks out, once", async () => {
    const c = card([{ button: BUTTONS.go }]);
    expect(await run(c, first(), memory())).toEqual({ went: true });
    expect(c.asked[0]!.lines![0]!.text).toBe(DOORS_NOTE);
    expect(JSON.parse(localStorage.getItem("bitportal:settings")!)).toMatchObject({ doorsNoted: true });
    const again = card();
    expect(await run(again, first(), memory())).toEqual({ went: true, straightAt: expect.any(Number) });
    expect(again.asked).toEqual([]);
  });

  it("shows the whole card at a door someone else chose (a link's ask=1), however they go through doors", async () => {
    doorsAre({ doors: "through", doorsNoted: true });
    const chosen = buildAirlockUrl("https://portal.bitblocks.network/go/", { naddr: undefined as unknown as string, url: world.url }, { immersive: true, ask: true });
    const c = card([{ button: BUTTONS.back }]);
    expect(await run(c, door(), memory(), chosen)).toEqual({ back: true });
    expect(c.asked).toHaveLength(1);
    expect(c.asked[0]!.countdown).toBeUndefined();
  });

  it("counts down to a world they ticked, goes at the end, and Cancel leaves the card as they left it", async () => {
    // With Ask at each door on: otherwise a door that checks out goes straight through.
    doorsAre({ doors: "ask", doorsNoted: true });
    const a = door({ onList: false });
    const timed = card([{ button: "timeout" }]);
    expect(await run(timed, a, approved(a))).toEqual({ went: true });
    expect(timed.asked[0]!.countdown).toBe(3);
    const cancelled = card([{ switches: { askAlways: true } }, { button: "cancel" }, { button: BUTTONS.back }]);
    expect(await run(cancelled, a, approved(a))).toEqual({ back: true });
    expect(cancelled.asked).toHaveLength(2);
    expect(cancelled.asked[1]!.countdown).toBeUndefined();
    expect(cancelled.asked[1]!.switches!.find((x) => x.id === "askAlways")!.on).toBe(true);
    expect(moves).toHaveLength(1);
  });
});

describe("More about this place, on the card's page", () => {
  it("holds the full address, what the world says of itself, what it is, and how long the check took", async () => {
    const a = first();
    const c = card([{ button: BUTTONS.back }]);
    await run(c, a, memory());
    const page = c.asked[0]!.pages![0]!;
    expect(page.label).toBe("More about this place");
    const texts = page.lines.map((l) => l.text);
    expect(texts[0]).toBe(a.url);
    if (world.summary) expect(texts).toContain(world.summary);
    expect(texts).toContain("Not made for kids");
    expect(texts.at(-1)).toMatch(/^Checked in \d+ ms\.$/);
  });
});

describe("Change, on the card", () => {
  it("offers what /go/ offers: skip next time (only verified), always stop, as /go/ starts them", async () => {
    const a = first();
    const c = card([{ button: BUTTONS.back }]);
    await run(c, a, memory());
    expect(c.asked[0]!.switches).toEqual([
      { id: "remember", label: "Skip this screen next time for this world", on: false, enabled: true },
      { id: "askAlways", label: "Always stop here for this world (it won't be gone straight through to)", on: false, enabled: true },
    ]);
    const unverified = card([{ button: BUTTONS.back }]);
    await run(unverified, door({ verification: null }), memory());
    expect(unverified.asked[0]!.switches!.find((x) => x.id === "remember")).toEqual({ id: "remember", label: "Skip this screen next time for this world (only for verified worlds)", on: false, enabled: false });
  });

  it("keeps what they ticked: skip next time, and always stop", async () => {
    const a = first();
    const store = memory();
    const c = card([{ switches: { remember: true, askAlways: true } }, { button: BUTTONS.go }]);
    expect(await run(c, a, store)).toEqual({ went: true });
    expect(JSON.parse(store.getItem(core.APPROVED) ?? "{}")).toEqual({ [core.approvalKeyOf(a)!]: true });
    expect(JSON.parse(store.getItem(core.ASK_ALWAYS) ?? "{}")).toEqual({ [core.approvalKeyOf(a)!]: true });
  });

  it("says each change back on the card, and holds the countdown while they change things", async () => {
    const a = door({ onList: false });
    const c = card([{ switches: { askAlways: true } }, { button: BUTTONS.back }]);
    await run(c, a, approved(a));
    expect(c.updates).toHaveLength(1);
    expect("countdown" in c.updates[0]!).toBe(true);
    expect(c.updates[0]!.countdown).toBeUndefined();
    expect(c.updates[0]!.switches!.find((x) => x.id === "askAlways")!.on).toBe(true);
  });

  it("staying in the room, and the microphone only with it, go as they leave them", async () => {
    // The card at both doors: Ask at each door on.
    doorsAre({ doors: "ask", doorsNoted: true });
    visitor = { ...guest, micRecorded: true, micMayTravel: true };
    const joined = buildAirlockUrl("https://portal.bitblocks.network/go/", { naddr: undefined as unknown as string, url: world.url }, { immersive: true, joined: true, mic: true });
    const stays = card([{ button: BUTTONS.go }]);
    await run(stays, first(), memory(), joined);
    expect(stays.asked[0]!.switches!.filter((x) => x.id === "stay" || x.id === "mic").map((x) => [x.id, x.on, x.enabled !== false])).toEqual([["stay", true, true], ["mic", true, true]]);
    expect(stays.asked[0]!.lines!.some((l) => l.text.includes("staying in the room with your microphone on"))).toBe(true);
    expect(arrivalSays(moves[0]!.arrival)).toMatchObject({ joined: true, mic: true });
    const leaves = card([{ switches: { stay: false } }, { button: BUTTONS.go }]);
    await run(leaves, first(), memory(), joined);
    // Leaving the room, the microphone's switch can't be changed, and neither goes along.
    expect(leaves.updates[0]!.switches!.find((x) => x.id === "mic")!.enabled).toBe(false);
    expect(leaves.updates[0]!.lines!.some((l) => l.text.includes("leaving the room you were in"))).toBe(true);
    const said = arrivalSays(moves[1]!.arrival);
    expect(said.joined).toBeUndefined();
    expect(said.mic).toBeUndefined();
  });
});

describe("Go as, on the card", () => {
  const look: Visitor["look"] = { seed: "f".repeat(32), choices: {} };

  it("offers a look and plain to a guest with a look, and goes as chosen", async () => {
    visitor = { ...guest, look, remembered: "look" };
    const c = card([{ choices: { as: "plain" } }, { button: BUTTONS.go }]);
    await run(c, first(), memory());
    expect(c.asked[0]!.choices).toEqual([{ id: "as", label: "Go as", options: [{ id: "look", label: "Wearing your look" }, { id: "plain", label: "Plain: a different figure every visit" }], chosen: "look" }]);
    expect(c.updates[0]!.lines!.some((l) => l.text === core.GO_AS_NOTES.plain)).toBe(true);
    expect(arrivalSays(moves[0]!.arrival).look).toBeUndefined();
  });

  it("offers no choice where there is only one way to go", async () => {
    const c = card([{ button: BUTTONS.back }]);
    await run(c, first(), memory());
    expect(c.asked[0]!.choices).toEqual([]);
  });

  it("by name, where this host signs the pass here, is /go/'s to do", async () => {
    visitor = { ...guest, who: { pubkey: "a".repeat(64), name: "Ada" }, signsThere: false, remembered: "name" };
    const c = card([{ choices: { as: "name" } }, { button: BUTTONS.go }]);
    expect(await run(c, first(), memory())).toEqual({ flat: "pass" });
    expect(c.asked[0]!.choices![0]!.options[0]).toEqual({ id: "name", label: "Yourself, by name: Ada", enabled: true });
    expect(moves).toEqual([]);
  });
});

describe("a door that goes nowhere: said on the card, with Back, never a flat dead end", () => {
  const refused = async (a: Parameters<typeof run>[1]) => {
    const c = card([{ button: BUTTONS.back }]);
    const result = await run(c, a, memory());
    return { result, drawn: c.asked[0]!, dismissed: c.said.dismissed };
  };

  it("one that can't be gone through: its own words, and why", async () => {
    const { result, drawn, dismissed } = await refused({ fatal: { code: "bad_url", path: "", message: "That address isn't a web address." } });
    expect(result).toEqual({ back: true, refused: "bad_url" });
    expect(drawn.title).toBe("This door is blocked");
    expect(drawn.lines!.map((l) => l.text)).toEqual(["That address isn't a web address.", "Reason: bad_url"]);
    expect(drawn.buttons.map((b) => b.id)).toEqual(["back"]);
    expect(dismissed).toBe(1);
  });

  it("one this copy blocks, and one waiting for its list, as /go/ says them", async () => {
    const blocked = await refused(door({ operators: { say: "blocked", reason: "operator_blocked_world" } }));
    expect(blocked.result).toEqual({ back: true, refused: "operator_blocked_world" });
    expect(blocked.drawn.title).toBe(core.DEAD_END_WORDS.blocked.title);
    expect(blocked.drawn.address).toBe(door().url);
    expect(blocked.drawn.lines!.map((l) => l.text)).toEqual([core.DEAD_END_WORDS.blocked.line, "Reason: operator_blocked_world"]);
    const held = await refused(door({ operators: { say: "held", reason: "block_list_unread" } }));
    expect(held.drawn.title).toBe(core.DEAD_END_WORDS.held.title);
    expect(held.drawn.lines!.map((l) => l.text)).toEqual([core.DEAD_END_WORDS.held.line, "Go back, and try this door again in a little while.", "Reason: block_list_unread"]);
    expect(moves).toEqual([]);
  });

  it("a world for adults on a copy that won't open one", () => {
    const adult = door({ world: { ...world, audience: "adult" } });
    expect(core.deadEndOf(adult, { allowAdult: false })).toEqual({ title: core.DEAD_END_WORDS.adult.title, lines: [core.DEAD_END_WORDS.adult.says, core.DEAD_END_WORDS.adult.why], reason: "adult_not_allowed" });
    expect(core.deadEndOf(adult, { allowAdult: true })).toBeNull();
    expect(core.deadEndOf(door(), { allowAdult: false })).toBeNull();
  });
});

describe("a site that hasn't adopted the protocol", () => {
  it("says it opens as a page, out of the headset, and Go goes there plainly, by the whole page", async () => {
    const a = door({ nswpAware: false });
    const c = card([{ button: BUTTONS.go }]);
    expect(await run(c, a, memory())).toEqual({ went: true });
    expect(c.asked[0]!.lines!.at(-1)!.text).toBe(core.NOT_ADOPTED_WORDS);
    expect(c.asked[0]!.buttons.map((b) => b.id)).toEqual(["back", "go"]);
    // Nothing added to its address, and nothing BitPortal shows as where it is.
    expect(moves).toEqual([{ arrival: a.url, real: "about:blank" }]);
  });

  it("is always asked, even where it is known", async () => {
    const a = door({ nswpAware: false });
    const c = card([{ button: BUTTONS.back }]);
    expect(await run(c, a, approved(a))).toEqual({ back: true });
    expect(c.asked).toHaveLength(1);
    expect(moves).toEqual([]);
  });
});

describe("the card's question", () => {
  const chosen: Chosen = { how: "plain", remember: false, askAlways: false, stay: null, mic: false, block: false };
  const offer: Offer = { name: { shown: false, can: false }, look: false, verified: true, askable: true, mic: false };

  it("asks whether to block people everywhere, unticked, and says who blocked them where", () => {
    expect(cardSwitches({ chosen, offer, asking: [{ key: "a".repeat(64), where: "the grove" }] })[0]).toEqual({ id: "block", label: "Block this person everywhere you go (you blocked them in the grove)", on: false });
    expect(cardSwitches({ chosen, offer, asking: [{ key: "a".repeat(64) }, { key: "b".repeat(64) }] })[0]!.label).toBe("Block these 2 people everywhere you go (you blocked them where you came from)");
  });

  it("says a world that won't suit a headset, as a warning", () => {
    const drawn = cardFor(door(), { fit: { tone: "warn", text: "Its maker says it isn't made for a headset.", short: "" }, visitor: guest, chosen, offer, asking: [], countdown: false, checkedMs: 5 });
    expect(drawn.lines!.filter((l) => l.warn).map((l) => l.text)).toEqual(["Its maker says it isn't made for a headset."]);
  });
});

describe("the Go button names where they land", () => {
  it("the whole host, never only the registrable domain", () => {
    expect(core.hostOf({ url: "https://starter.bitblocks.network/tour/", hostPrefix: "starter.", domain: "bitblocks.network" })).toBe("starter.bitblocks.network");
    const a = door();
    const drawn = cardFor(a, { fit: { tone: "ok", text: "", short: "" }, visitor: guest, chosen: { how: "plain", remember: false, askAlways: false, stay: null, mic: false, block: false }, offer: { name: { shown: false, can: false }, look: false, verified: true, askable: true, mic: false }, asking: [], countdown: false, checkedMs: 1 });
    expect(drawn.buttons.find((b) => b.id === "go")!.label).toBe(`Go to ${new URL(a.url).host}`);
  });
});

describe("shut in the crossing's room", () => {
  it("every way the room moves a visitor stops at its wall: the headset's steps, a walk to a pointed spot, and the keys", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const room = readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8");
    const stands = [...room.matchAll(/canStand: \(x, z\) => (.+),$/gm)].map((m) => m[1]);
    expect(stands.length).toBe(3);
    for (const said of stands) expect(said).toMatch(/^crossing\.allows\(x, z\) && /);
  });
});

describe("a world the visitor is building, from a headset", () => {
  const own = { title: "Glasshouse", lines: [{ text: "A world you are building." }] };
  const cross = (c: ReturnType<typeof card>, a: DoorAssessment | { fatal: { code: string; path: string; message: string } }, more = own as typeof own & { careful?: boolean }) =>
    crossInVr({ crossing: c.crossing, airlock, self: "https://portal.bitblocks.network/go/", move: (arrival, real) => void moves.push({ arrival, real }), assess: async () => a as DoorAssessment, visitor: guest, store: memory(), own: more });

  it("on this device: its card has its name and whole address, and doesn't say that nothing goes with them", async () => {
    moves.length = 0;
    const c = card([{ button: BUTTONS.go }]);
    expect(await cross(c, onThisDevice("http://127.0.0.1:5173/"))).toEqual({ went: true });
    expect(c.asked[0]).toMatchObject({ title: "Glasshouse", address: "http://127.0.0.1:5173/", lines: own.lines, lead: BUTTONS.go });
    expect(moves[0]!.arrival).toBe("http://127.0.0.1:5173/");
  });

  it("takes no other address without the check", () => {
    for (const no of ["http://192.168.1.4:5173/", "http://127.0.0.1.example/", "https://my-world.example/"]) expect(onThisDevice(no)).toHaveProperty("fatal");
  });

  it("where it leads nowhere from here, Back stands out", async () => {
    const c = card([{ button: BUTTONS.back }]);
    expect(await cross(c, onThisDevice("http://localhost:5173/"), { ...own, careful: true })).toEqual({ back: true });
    expect(c.asked[0]!.lead).toBe(BUTTONS.back);
  });

  it("isn't held back while the block lists are unread, and is while it is on one", async () => {
    const said = async (say: "held" | "blocked") => {
      const a = await ownDoor({ to: world.url } as never, async () => door({ operators: { say } }));
      return "fatal" in a ? "fatal" : a.operators.say;
    };
    expect([await said("held"), await said("blocked")]).toEqual(["open", "blocked"]);
  });
});

describe("moving on in BitBrowser, the headset session still held", () => {
  it("from the Airlock's own page the world takes its place in the tab's history; from the room it is a step of its own", async () => {
    const { moveWhileHeld } = await import("../src/walk/vr-airlock.js");
    const went: string[] = [], ended = vi.fn();
    const w = { nswp: { navigate: vi.fn() }, location: { assign: (to: string) => void went.push(`assign ${to}`), replace: (to: string) => void went.push(`replace ${to}`) } };
    vi.stubGlobal("window", Object.assign(w, { top: w, parent: w }));
    const session = () => ({ end: ended }) as unknown as XRSession;
    const known = { onList: true, verification: { verified: true } };
    try {
      await moveWhileHeld("https://world.example/", "https://world.example/", known, session, undefined, undefined, true);
      await moveWhileHeld("https://world.example/", "https://world.example/", known, session);
    } finally {
      vi.stubGlobal("window", undefined);
    }
    expect(went).toEqual(["replace https://world.example/", "assign https://world.example/"]);
    expect(ended, "the session is carried, never ended").not.toHaveBeenCalled();
    expect(w.nswp.navigate).not.toHaveBeenCalled();
  });
});
