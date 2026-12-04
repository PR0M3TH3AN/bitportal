import { describe, expect, it } from "vitest";
import { armAt, doorToSay, drawnAt, HALL_FROM, PLACE_LIMITS, placeOf, readPlace, type Arm, type Place } from "../src/shared/cyberspace-place.js";

const LISTED = `37300:${"a".repeat(64)}:grove`;
const OTHER = `37300:${"b".repeat(64)}:tide`;
const walkable = (search: number, feed: number, saved: number): Record<Arm, number> => ({ search, feed, saved });

describe("a place in Cyberspace, said by where it is and not by what is there", () => {
  it("the crossing is the crossing, wherever in it they stand", () => {
    expect(placeOf(0, 0)).toEqual({ where: "crossing" });
    expect(placeOf(2, -3)).toEqual({ where: "crossing" });
    expect(armAt(0, -HALL_FROM)).toBeNull();
  });

  it("an arm, and how far down it from where its hall begins, to half a metre", () => {
    expect(placeOf(0, -(HALL_FROM + 20.2))).toEqual({ where: "arm", arm: "search", along: 20 });
    expect(placeOf(HALL_FROM + 60.3, 0.8)).toEqual({ where: "arm", arm: "feed", along: 60.5 });
    expect(placeOf(-(HALL_FROM + 7.74), -1)).toEqual({ where: "arm", arm: "saved", along: 7.5 });
  });

  it("says the door only where it is the same for anyone: a listed world, not a stranger's, never in the search arm", () => {
    const listed = { id: LISTED, listed: true, stranger: false };
    expect(placeOf(HALL_FROM + 10, 0, listed)).toEqual({ where: "arm", arm: "feed", along: 10, door: LISTED });
    expect(placeOf(-(HALL_FROM + 10), 0, listed)).toMatchObject({ door: LISTED });
    // In the search arm the door would say what they searched for.
    expect(placeOf(0, -(HALL_FROM + 10), listed)).not.toHaveProperty("door");
    // A stranger's world, or one on no list: which world they look at is theirs.
    expect(placeOf(HALL_FROM + 10, 0, { id: LISTED, listed: true, stranger: true })).not.toHaveProperty("door");
    expect(placeOf(HALL_FROM + 10, 0, { id: LISTED, listed: false, stranger: false })).not.toHaveProperty("door");
    expect(placeOf(HALL_FROM + 10, 0, { id: "not a coordinate", listed: true, stranger: false })).not.toHaveProperty("door");
  });
});

describe("a place someone else said, read as untrusted", () => {
  it("keeps what a place may say, and nothing else", () => {
    expect(readPlace({ where: "crossing", x: 3, secret: "y" })).toEqual({ where: "crossing" });
    expect(readPlace({ where: "arm", arm: "feed", along: 12.26, door: LISTED, extra: 1 })).toEqual({ where: "arm", arm: "feed", along: 12.5, door: LISTED });
  });

  it("refuses what isn't a place", () => {
    for (const bad of [null, 7, "crossing", {}, { where: "hall" }, { where: "arm", arm: "kitchen", along: 1 }, { where: "arm", arm: "feed" }, { where: "arm", arm: "feed", along: -1 }, { where: "arm", arm: "feed", along: Number.NaN }, { where: "arm", arm: "feed", along: PLACE_LIMITS.along + 1 }])
      expect(readPlace(bad)).toBeNull();
  });

  it("drops a door said in the search arm, or one that isn't a world's coordinate", () => {
    expect(readPlace({ where: "arm", arm: "search", along: 4, door: LISTED })).toEqual({ where: "arm", arm: "search", along: 4 });
    expect(readPlace({ where: "arm", arm: "feed", along: 4, door: "https://somewhere.example/" })).toEqual({ where: "arm", arm: "feed", along: 4 });
    expect(readPlace({ where: "arm", arm: "feed", along: 4, door: `${LISTED}${"x".repeat(300)}` })).toEqual({ where: "arm", arm: "feed", along: 4 });
  });
});

describe("drawn in a viewer's own halls, which may be shorter or longer than theirs", () => {
  it("at the same distance down the same arm where the viewer's hall goes that far", () => {
    expect(drawnAt({ where: "arm", arm: "feed", along: 20 }, walkable(30, 100, 30))).toEqual({ x: HALL_FROM + 20, z: 0, beyond: false });
    expect(drawnAt({ where: "arm", arm: "search", along: 5 }, walkable(30, 30, 30))).toEqual({ x: 0, z: -(HALL_FROM + 5), beyond: false });
    expect(drawnAt({ where: "arm", arm: "saved", along: 5 }, walkable(30, 30, 30))).toEqual({ x: -(HALL_FROM + 5), z: 0, beyond: false });
  });

  it("a friend 60 m down their Feed, with the viewer's Feed 24 m long: at its far end, marked further on, never past where anyone can walk", () => {
    const d = drawnAt({ where: "arm", arm: "feed", along: 60 }, walkable(30, 24, 30));
    expect(d).toEqual({ x: HALL_FROM + 24, z: 0, beyond: true });
    // Walking on, the viewer's hall grows a page at a time: once it is long enough they are in place.
    expect(drawnAt({ where: "arm", arm: "feed", along: 60 }, walkable(30, 72, 30))).toEqual({ x: HALL_FROM + 60, z: 0, beyond: false });
  });

  it("a hall with nothing in it yet: at its mouth, further on", () => {
    expect(drawnAt({ where: "arm", arm: "saved", along: 9 }, walkable(0, 0, 0))).toEqual({ x: -HALL_FROM, z: 0, beyond: true });
  });

  it("the crossing is the crossing's middle", () => {
    expect(drawnAt({ where: "crossing" }, walkable(0, 0, 0))).toEqual({ x: 0, z: 0, beyond: false });
  });
});

describe("\"at a door\" told only where the door is the same for both", () => {
  const at = (arm: Arm, along: number, door?: string): Place => ({ where: "arm", arm, along, ...(door ? { door } : {}) });
  it("said where the viewer's own hall has that same door there", () => {
    expect(doorToSay(at("feed", 10, LISTED), () => LISTED)).toBe(LISTED);
  });
  it("not where the viewer's hall has another door there, or none", () => {
    expect(doorToSay(at("feed", 10, LISTED), () => OTHER)).toBeNull();
    expect(doorToSay(at("feed", 10, LISTED), () => null)).toBeNull();
  });
  it("never in the search arm, and never where no door was said", () => {
    expect(doorToSay(at("search", 10, LISTED), () => LISTED)).toBeNull();
    expect(doorToSay(at("feed", 10), () => LISTED)).toBeNull();
    expect(doorToSay({ where: "crossing" }, () => LISTED)).toBeNull();
  });
  it("asks the viewer's hall at the place they were said to be", () => {
    const asked: [Arm, number][] = [];
    doorToSay(at("saved", 7.5, LISTED), (arm, along) => (asked.push([arm, along]), null));
    expect(asked).toEqual([["saved", 7.5]]);
  });
});
