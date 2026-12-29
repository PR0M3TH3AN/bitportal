import { describe, expect, it } from "vitest";
import { BEFORE_DOOR, besideDoor, facingBeside, forgetBack, keepBack, parseBack, passBack, staysTheirs, takeBack, type Back } from "../src/shared/cyber-back.js";

const store = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), size: () => m.size };
};
const back: Back = { by: "door", arm: "feed", along: 25.5, id: "37300:a:b", x: 26, z: 600, yaw: -1.5, query: "forge", topic: "" };
const NOW = 1_800_000_000_000;
const ADA = "a".repeat(64);
const BO = "b".repeat(64);
const GUEST = `guest:${"c".repeat(64)}`;

describe("where they left Cyberspace", () => {
  it("is given back once, and then the next arrival is like any other", () => {
    const s = store();
    keepBack(back, ADA, s, NOW);
    expect(takeBack(ADA, s, NOW + 60_000)).toEqual(back);
    expect(takeBack(ADA, s, NOW + 60_000)).toBeNull();
    expect(s.size()).toBe(0);
  });

  it("goes with everything searched for when it is forgotten", () => {
    const s = store();
    keepBack(back, ADA, s, NOW);
    forgetBack(s);
    expect(s.size()).toBe(0);
  });

  it("is nothing where it is old, from ahead of time, or not a place", () => {
    const at = (o: object) => parseBack(JSON.stringify({ ...back, at: NOW, ...o }), NOW);
    expect(at({})).toEqual(back);
    expect(at({ at: NOW - 13 * 3600_000 })).toBeNull();
    expect(at({ at: NOW + 3600_000 })).toBeNull();
    expect(at({ at: undefined })).toBeNull();
    expect(at({ arm: "elsewhere" })).toBeNull();
    expect(at({ x: "0" })).toBeNull();
    expect(at({ along: null })).toBeNull();
    expect(at({ by: "wish" })).toBeNull();
    expect(at({ query: "x".repeat(500) })?.query).toHaveLength(80);
    expect(at({ query: 5 })?.query).toBe("");
    expect(parseBack("{", NOW)).toBeNull();
    expect(parseBack(null, NOW)).toBeNull();
  });

  it("costs nothing where the browser keeps nothing", () => {
    const shut = { getItem: () => { throw new Error("no"); }, setItem: () => { throw new Error("no"); }, removeItem: () => { throw new Error("no"); } };
    expect(() => keepBack(back, ADA, shut, NOW)).not.toThrow();
    expect(takeBack(ADA, shut, NOW)).toBeNull();
    expect(() => forgetBack(shut)).not.toThrow();
  });
});

describe("whose it is", () => {
  it("stays with the same person, and with a guest or nobody yet who signs in", () => {
    for (const [before, now] of [[ADA, ADA], [GUEST, GUEST], ["", ""], ["", GUEST], ["", ADA], [GUEST, ADA]] as const) expect(staysTheirs(before, now), `${before} ${now}`).toBe(true);
    for (const [before, now] of [[ADA, BO], [ADA, ""], [ADA, GUEST], [GUEST, "guest:other"], [GUEST, ""]] as const) expect(staysTheirs(before, now), `${before} ${now}`).toBe(false);
  });

  it("is given to nobody else, even where no page heard of the change", () => {
    const s = store();
    keepBack(back, ADA, s, NOW);
    expect(takeBack(BO, s, NOW)).toBeNull();
    expect(s.size()).toBe(0);
  });

  it("is forgotten at once as somebody else signs in, and as they sign out or their sign-in ends", () => {
    for (const next of [BO, "", GUEST]) {
      const s = store();
      keepBack(back, ADA, s, NOW);
      passBack(next, s);
      expect(s.size()).toBe(0);
    }
  });

  it("goes with a guest into their account, and from there to nobody else", () => {
    const s = store();
    keepBack(back, GUEST, s, NOW);
    passBack(ADA, s);
    expect(s.size()).toBe(1);
    passBack(BO, s);
    expect(s.size()).toBe(0);
    keepBack(back, GUEST, s, NOW);
    passBack(ADA, s);
    expect(takeBack(ADA, s, NOW)).toEqual(back);
  });

  it("is nobody's where it doesn't say whose", () => {
    const s = store();
    s.setItem("bitportal:cyber-back", JSON.stringify({ ...back, at: NOW }));
    expect(takeBack("", s, NOW)).toBeNull();
  });
});

describe("standing by the door they left through", () => {
  const PHONE = 24.8;
  /** Degrees to the right of where they look, of a spot in the hall. */
  const seen = (p: ReturnType<typeof besideDoor>, x: number, along: number) => (Math.atan2(x - p.x, along - p.along) * 180) / Math.PI - p.turn;

  it("has the whole door at the side of the picture and the next on that side in it too, on a phone", () => {
    for (const side of [-1, 1]) {
      const p = besideDoor(side * 2.2, 25.5, PHONE);
      for (const edge of [-0.95, 0.95]) {
        expect(Math.abs(seen(p, side * 2.2, 25.5 + edge))).toBeLessThan(PHONE);
        expect(Math.abs(seen(p, side * 2.2, 28 + edge))).toBeLessThan(PHONE);
      }
      expect(Math.sign(seen(p, side * 2.2, 25.5))).toBe(side);
    }
  });

  it("faces that door as it stands in the Feed, and is told so in a turn that can be kept for a page loaded again", () => {
    // The Feed runs along +x: a door to the left of its middle is at a smaller z.
    const feed = -Math.PI / 2;
    for (const side of [-1, 1]) {
      const p = besideDoor(side * 2.2, 3, PHONE);
      const yaw = facingBeside(feed, p.turn);
      for (const edge of [-0.95, 0.95]) {
        const [dx, dz] = [3 + edge - p.along, side * 2.2 - p.x];
        // Degrees between the way they face and the door's edge.
        const off = Math.acos((dx * -Math.sin(yaw) + dz * -Math.cos(yaw)) / Math.hypot(dx, dz)) * (180 / Math.PI);
        expect(off).toBeLessThan(PHONE);
      }
      const s = store();
      keepBack({ ...back, by: "here", yaw }, ADA, s, NOW);
      expect(takeBack(ADA, s, NOW)?.yaw).toBeCloseTo(yaw);
    }
    expect(facingBeside(feed, 0)).toBe(feed);
  });

  it("looks down the hall where the picture is wide enough, and stands inside it at the first door", () => {
    expect(besideDoor(2.2, 25.5, 70).turn).toBe(0);
    const first = besideDoor(-2.2, 3, PHONE);
    expect(first.along).toBeCloseTo(3 - BEFORE_DOOR);
    expect(first.along).toBeGreaterThan(0);
    expect(Math.abs(first.x)).toBeLessThan(2.05);
  });

  it("stands too far off for the door to take them again", () => {
    const p = besideDoor(2.2, 25.5, PHONE);
    expect(Math.hypot(2.2 - p.x, 25.5 - p.along)).toBeGreaterThan(3.05);
  });
});
