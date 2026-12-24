import { describe, expect, it } from "vitest";
import { AHEAD_AFTER_MS, AHEAD_GOOD_MS, createDoorsAhead, mayAskAhead, type DoorAhead } from "../src/shared/door-ahead.js";

// A door checked before it is pressed (src/shared/door-ahead.ts). Nothing here reaches the network.
const picture = { type: "pano", url: "https://moss.example/pano.webp", sha256: "a".repeat(64) };
const world = (over: object = {}) => ({ url: "https://moss.example/", previews: [picture], modes: ["inline-3d"], ...over }) as unknown as DoorAhead["world"];
const door = (id = "moss", event = "e1", over: object = {}) => ({ id, event: { id: event }, world: world(over) }) as unknown as DoorAhead;
type Found = Awaited<ReturnType<Parameters<typeof createDoorsAhead>[0]["assess"]>>;
const open = (from: string) => ({ from, manifest: {}, operators: { say: "open" } }) as unknown as Found;
const HERE = { x: 0, z: 0 };
const setUp = (found: () => Promise<Found> = async () => open("ahead"), still = async () => true) => {
  let t = 1000;
  const asked: string[] = [];
  const ahead = createDoorsAhead<DoorAhead>({ still, now: () => t, assess: (d) => (asked.push(d.id), found()) });
  const stand = (d: DoorAhead | null) => {
    ahead.near(d, HERE);
    t += AHEAD_AFTER_MS;
    ahead.near(d, HERE);
  };
  /** Past it at so many metres a second, for so long, sixty frames a second. */
  const walk = (d: DoorAhead, speed: number, ms: number) => {
    for (let went = 0; went <= ms; went += 1000 / 60, t += 1000 / 60) ahead.near(d, { x: (speed * went) / 1000, z: 0 });
  };
  const press = async (d: DoorAhead) => (await ahead.take(d, async () => open("press"))) as unknown as { from: string };
  return { ahead, asked, stand, walk, press, later: (ms: number) => void (t += ms), settle: () => new Promise((r) => setTimeout(r, 0)) };
};

describe("which doors are checked ahead", () => {
  it("are those whose picture shows unasked, at a public name", () => {
    expect(mayAskAhead(world())).toBe(true);
    expect(mayAskAhead(world({ contentWarning: "loud" }))).toBe(false);
    expect(mayAskAhead(world({ previews: [] }))).toBe(false);
    expect(mayAskAhead(world({ url: "https://192.168.1.4/" }))).toBe(false);
  });
  it("aren't those whose picture isn't really shown: at an address that isn't public, or not a 360° one", () => {
    expect(mayAskAhead(world({ previews: [{ ...picture, url: "https://192.168.1.4/pano.webp" }] }))).toBe(false);
    expect(mayAskAhead(world({ previews: [{ ...picture, type: "flat" }] }))).toBe(false);
  });
  it("aren't those walked past, however long the walk takes, until they stop", () => {
    const s = setUp();
    s.walk(door(), 1, 4000);
    expect(s.asked).toEqual([]);
    s.stand(door());
    expect(s.asked).toEqual(["moss"]);
  });
  it("are asked about though a head sways as they stand", () => {
    const s = setUp();
    for (let n = 0; n < 30; n++, s.later(1000 / 60)) s.ahead.near(door(), { x: 0.08 * Math.sin(n / 5), z: 0.05 * Math.cos(n / 7) });
    expect(s.asked).toEqual(["moss"]);
  });
  it("isn't one only walked past, and is asked once however long they stand there", async () => {
    const s = setUp();
    s.ahead.near(door("one"), HERE);
    s.later(100);
    s.ahead.near(door("two"), HERE);
    s.later(100);
    s.ahead.near(null, HERE);
    expect(s.asked).toEqual([]);
    s.stand(door("two"));
    for (let i = 0; i < 100; i++) s.ahead.near(door("two"), HERE);
    expect(s.asked).toEqual(["two"]);
  });
});

describe("a door already asked about", () => {
  it("isn't asked again for 60 seconds, among many doors, after a press, or whatever came of it", async () => {
    for (const found of [undefined, () => Promise.reject(new Error("gone"))]) {
      const s = setUp(found);
      const doors = ["a", "b", "c", "d", "e", "f"].map((id) => door(id));
      for (const d of [...doors, ...doors]) s.stand(d);
      await s.press(doors[5]!);
      s.stand(doors[5]!);
      expect(s.asked).toEqual(["a", "b", "c", "d", "e", "f"]);
      s.later(AHEAD_GOOD_MS);
      s.stand(doors[0]!);
      expect(s.asked).toHaveLength(7);
    }
  });
  it("is never asked about with a content warning", () => {
    const s = setUp();
    s.stand(door("loud", "e1", { contentWarning: "loud" }));
    expect(s.asked).toEqual([]);
  });
});

describe("the press", () => {
  it("asks again where the lists kept since then have closed the door", async () => {
    const s = setUp(undefined, async () => false);
    s.stand(door());
    await s.settle();
    expect((await s.press(door())).from).toBe("press");
  });
  it("takes what was found ahead, once", async () => {
    const s = setUp();
    s.stand(door());
    await s.settle();
    expect((await s.press(door())).from).toBe("ahead");
    expect((await s.press(door())).from).toBe("press");
  });
  it("asks again after 60 seconds, for another door, and where the door's announcement is another now", async () => {
    const s = setUp();
    s.stand(door());
    await s.settle();
    expect((await s.press(door("other"))).from).toBe("press");
    expect((await s.press(door("moss", "e2"))).from).toBe("press");
    s.stand(door());
    await s.settle();
    s.later(AHEAD_GOOD_MS);
    expect((await s.press(door())).from).toBe("press");
  });
  it("asks again where what was found isn't an open door with its site's manifest", async () => {
    const said = (over: object) => async () => ({ ...open("ahead"), ...over }) as Found;
    for (const found of [said({ operators: { say: "held" } }), said({ operators: { say: "blocked" } }), said({ manifest: null }), said({ fatal: {} }), () => Promise.reject(new Error("gone"))]) {
      const s = setUp(found);
      s.stand(door());
      await s.settle();
      expect((await s.press(door())).from).toBe("press");
    }
  });
  it("waits for a check still under way, and doesn't start another", async () => {
    let done = (_: Found) => {};
    const s = setUp(() => new Promise((r) => (done = r)));
    s.stand(door());
    const pressed = s.press(door());
    done({ ...open("ahead"), manifest: null } as Found);
    expect((await pressed).from).toBe("ahead");
  });
});
