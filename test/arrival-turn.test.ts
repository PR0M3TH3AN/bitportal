import { describe, expect, it } from "vitest";
import { arrivalTurn, BEFORE_TAPPED, DOOR_CLEAR, DOOR_HALF, doorEdges, hidesDoor, nearestViewFirst, ownTurn, phoneLanding, TURN_MOST, turnToShow, turnTowards } from "../src/walk/arrival-turn.js";
import { wallPlace } from "../src/shared/wall.js";
import { FIRST_DOORS } from "../src/walk/cyberspace.js";

/** The Cyberspace door where the room stands it: the first of the frames, a step left of straight ahead. */
const place = wallPlace(0);
const DOOR = doorEdges(place, -place.theta);
const HALF = 26;
const leftEdge = (eye: readonly [number, number], turn: number) => Math.min(...DOOR.map(([x, z]) => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI)) - turn;

describe("the turn an upright phone arrives with", () => {
  it("goes by the door as it stands, square to the middle of the room", () => {
    expect(Math.hypot(DOOR[0]![0] - DOOR[1]![0], DOOR[0]![1] - DOOR[1]![1])).toBeCloseTo(DOOR_HALF * 2);
    expect(Math.hypot(...DOOR[0]!)).toBeCloseTo(Math.hypot(...DOOR[1]!));
  });

  it("is about ten degrees from the middle of the room, and the owner's fifteen from in front of the door", () => {
    expect(arrivalTurn([0, 0], DOOR, HALF)).toBeGreaterThan(10);
    expect(arrivalTurn([0, 0], DOOR, HALF)).toBeLessThan(12);
    expect(arrivalTurn([place.x, 0], DOOR, HALF)).toBe(TURN_MOST);
  });

  it("keeps the whole door in the picture from every step off the middle", () => {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const eye = [Math.cos(a) * 1.3, Math.sin(a) * 1.3] as const;
      const turn = arrivalTurn(eye, DOOR, HALF);
      expect(turn).toBeGreaterThan(0);
      expect(turn).toBeLessThanOrEqual(TURN_MOST);
      expect(leftEdge(eye, turn)).toBeGreaterThanOrEqual(-HALF + DOOR_CLEAR - 1e-9);
    }
  });

  it("lands in front of the door, with the owner's fifteen on a real phone's shape too", () => {
    const at = phoneLanding(place);
    expect(at).toEqual({ x: place.x, z: 0 });
    // 390 by 844: 90 degrees high, about 24.8 to each side.
    expect(arrivalTurn([at.x, at.z], DOOR, 24.8)).toBe(TURN_MOST);
  });

  /** The landing and eight places round it, as the kit makes them. */
  const ringed = () => {
    const at = phoneLanding(place);
    return [{ position: [at.x, 0, at.z] }, ...Array.from({ length: 8 }, (_, i) => ({ position: [at.x + Math.cos((i * Math.PI) / 4) * 1.3, 0, at.z + Math.sin((i * Math.PI) / 4) * 1.3] }))];
  };
  const spot = (p: { position: number[] }): [number, number] => [p.position[0]!, p.position[2]!];

  it("offers the landing first, then every other place once, each with the whole door in its picture", () => {
    const ring = ringed();
    const order = nearestViewFirst(ring, DOOR, 24.8);
    expect(order[0]).toBe(ring[0]);
    expect(new Set(order).size).toBe(9);
    for (const p of order) expect(leftEdge(spot(p), arrivalTurn(spot(p), DOOR, 24.8))).toBeGreaterThanOrEqual(-24.8 + DOOR_CLEAR - 1e-9);
  });

  it("the first three to arrive don't hide the door from one another, and the second has the owner's turn", () => {
    const first = nearestViewFirst(ringed(), DOOR, 24.8).slice(0, 3).map(spot);
    for (const eye of first) for (const other of first) if (eye !== other) expect(hidesDoor(other, eye, DOOR)).toBe(false);
    expect(arrivalTurn(first[1]!, DOOR, 24.8)).toBe(TURN_MOST);
  });

  it("knows who stands before the door: straight ahead, not behind, beside or past it", () => {
    const { x, z } = phoneLanding(place);
    expect(hidesDoor([x, z - 1.3], [x, z], DOOR)).toBe(true);
    expect(hidesDoor([x, z + 1.3], [x, z], DOOR)).toBe(false);
    expect(hidesDoor([x - 1.3, z], [x, z], DOOR)).toBe(false);
    expect(hidesDoor([x, z - 30], [x, z], DOOR)).toBe(false);
  });

  it("is none where the door is already at the picture's edge, or where it stands isn't known", () => {
    expect(arrivalTurn([6, 0], DOOR, HALF)).toBe(0);
    expect(arrivalTurn([0, 0], [[Number.NaN, 0]], HALF)).toBe(0);
  });
});

describe("the turn on arriving in Cyberspace", () => {
  // As the page sees them: src/walk/main.ts `fit` opens the view up to 90 degrees on a tall screen.
  const half = (w: number, h: number): number => {
    const rad = Math.PI / 180;
    const fov = Math.min(90, Math.max(62, (2 * Math.atan(Math.tan(26 * rad) / (w / h))) / rad));
    return Math.atan(Math.tan((fov / 2) * rad) * (w / h)) / rad;
  };
  const eye = [0, 609] as const;
  const at = (x: number, z: number): number => (Math.atan2(x - eye[0], eye[1] - z) * 180) / Math.PI;

  it("shows the first two doors whole on every flat screen, and the search box with them", () => {
    for (const [w, h] of [[375, 812], [390, 844], [414, 896], [360, 640], [320, 568], [768, 1024], [812, 375], [1280, 800]] as const) {
      const sees = half(w, h);
      const turn = turnToShow(eye, FIRST_DOORS, sees);
      for (const [x, z] of FIRST_DOORS) expect(at(x, z), `${w}x${h}`).toBeLessThanOrEqual(turn + sees - DOOR_CLEAR + 1e-9);
      for (const [x, z] of FIRST_DOORS) expect(at(x, z), `${w}x${h}`).toBeGreaterThan(turn - sees);
      // The box is 1.8 m wide, in the middle of the crossing.
      expect(at(-0.9, 600), `${w}x${h}: the search box`).toBeGreaterThan(turn - sees);
    }
  });

  it("is no turn at all where the picture takes the doors in already, and none a phone saw before", () => {
    expect(turnToShow(eye, FIRST_DOORS, half(1280, 800))).toBe(0);
    expect(turnToShow(eye, FIRST_DOORS, half(812, 375))).toBe(0);
    expect(Math.min(...FIRST_DOORS.map(([x, z]) => at(x, z)))).toBeGreaterThan(half(375, 812));
    expect(turnToShow(eye, FIRST_DOORS, half(375, 812))).toBeCloseTo(18.1, 0);
  });
});

describe("facing the door at the end of a walk", () => {
  it("comes round the short way, never faster than the rate, and stops there", () => {
    let yaw = 3;
    let was = yaw;
    let frames = 0;
    for (let done = false; !done && frames < 300; frames++) {
      ({ yaw, done } = turnTowards(yaw, [0, 0], [1, 1], 1 / 60, 2.8, true));
      if (!done) expect(Math.abs(yaw - was)).toBeLessThanOrEqual(2.8 / 60 + 1e-9);
      was = yaw;
    }
    expect(frames).toBeLessThan(120);
    // Facing (sin, cos) of the yaw backwards, as a camera does.
    expect([-Math.sin(yaw), -Math.cos(yaw)].map((n) => Math.round(n * 100) / 100)).toEqual([0.71, 0.71]);
  });

  it("is there at once where motion is reduced", () => {
    const turned = turnTowards(0, [0, 0], [-1, 0], 1 / 60, 2.8, false);
    expect(turned.done).toBe(true);
    expect(turned.yaw).toBeCloseTo(Math.PI / 2);
  });
});

describe("where a tap on a door from afar leads", () => {
  // The kit's DOOR_REACH and its sign over a doorway (gate-size.ts, `createPortalGate`): 2.2 m wide, four lines at most.
  const REACH = 3.05, SIGN_HALF = 1.1, SIGN_TOP = 3.2;
  it("shows an upright phone the whole door and its whole sign", () => {
    for (const [w, h] of [[375, 812], [390, 844], [360, 800], [412, 915], [360, 640], [320, 568]] as const) {
      // An upright phone's picture is 90 degrees tall (`fit`, main.ts), eye level in the middle of what the bar leaves free.
      expect((BEFORE_TAPPED * w) / h, `${w}x${h}`).toBeGreaterThan(SIGN_HALF);
      expect((BEFORE_TAPPED * (h - 120)) / h, `${w}x${h}`).toBeGreaterThan(SIGN_TOP - 1.6);
    }
  });
  it("is within reach, and never nothing: a press under 0.3 m off is no walk", () => {
    expect(BEFORE_TAPPED).toBeLessThan(REACH - 0.3);
  });
});

describe("which way round a headset says the head is", () => {
  const rad = (d: number) => (d * Math.PI) / 180;
  /** Turned `yaw` to the left, then looking `pitch` up: as a head does. */
  const head = (yaw: number, pitch: number) => {
    const [sy, cy, sp, cp] = [Math.sin(rad(yaw) / 2), Math.cos(rad(yaw) / 2), Math.sin(rad(pitch) / 2), Math.cos(rad(pitch) / 2)];
    return { x: cy * sp, y: sy * cp, z: -sy * sp, w: cy * cp };
  };
  it("the turn alone, however far they look up or down", () => {
    for (const yaw of [-170, -100, -30, 0, 45, 100, 179]) for (const pitch of [-60, 0, 30, 60]) expect(ownTurn(head(yaw, pitch))).toBeCloseTo(rad(yaw), 6);
  });
  it("straight up or down there is none: they are asked again", () => {
    for (const pitch of [90, -90, 80, -80]) expect(ownTurn(head(100, pitch))).toBeNull();
    expect(ownTurn(head(100, 65))).not.toBeNull();
  });
});
