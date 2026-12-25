/**
 * The way round a corner, for a walk a tap begins on a flat screen.
 *
 * The kit's walk (its stroll) goes in a straight line and gives up at the first place one may not stand. Cyberspace's
 * floor is a cross, so the straight line from the arrival to the first doors crosses a corner that isn't floor: people
 * on a phone stopped there, at an edge that isn't drawn as a wall, and every tap after that did nothing (the audit of
 * 2026-12-24: 4 of 4 tries). Here a tap is given its way first: straight where that is clear, otherwise by the inner
 * corners, whichever is shortest. The kit then walks it, stretch by stretch.
 */
import { createStroll, DOUBLE_TAP, PATH_MOST, reachOf, TAP_REACH, type Stroll } from "nswp-sdk/three";

export { reachOf };
export type Spot = readonly [number, number];
type MayStand = (x: number, z: number) => boolean;

const apart = (a: Spot, b: Spot): number => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** How close together a straight line is looked at, in metres: well under the step of a slow frame. */
const LOOK_EVERY = 0.1;
/** A tap this soon after the last (ms), no further from it than a finger is wide (px), on the way to a door: the same wish. */
export const SAME_WISH_MS = 1000;
const FINGER_PX = 28;

/** Whether one may stand all along the straight line from `a` to `b`. Not asked of `a` itself: they are there. */
export function clearLine(a: Spot, b: Spot, may: MayStand): boolean {
  const steps = Math.max(1, Math.ceil(apart(a, b) / LOOK_EVERY));
  for (let i = steps; i >= 1; i--) if (!may(a[0] + ((b[0] - a[0]) * i) / steps, a[1] + ((b[1] - a[1]) * i) / steps)) return false;
  return true;
}

/**
 * The spots to walk to in turn, the last of them `to`. `corners` are the places a way may turn at, each in sight of all
 * the others. Null where no way is found: the caller then walks as it always has.
 */
export function wayRound(from: Spot, to: Spot, corners: readonly Spot[], may: MayStand): Spot[] | null {
  if (clearLine(from, to, may)) return [to];
  const near = corners.filter((c) => clearLine(from, c, may));
  const last = corners.filter((c) => clearLine(c, to, may));
  let best: Spot[] | null = null;
  let least = Infinity;
  for (const a of near) for (const b of last) {
    const far = apart(from, a) + apart(a, b) + apart(b, to);
    if (far < least) [least, best] = [far, a === b ? [a, to] : [a, b, to]];
  }
  return best;
}

/** The same way, no longer than `most` metres along it. */
export function noFurther(from: Spot, way: readonly Spot[], most: number): Spot[] {
  const out: Spot[] = [];
  let at = from;
  let left = most;
  for (const next of way) {
    const far = apart(at, next);
    if (far >= left) return [...out, reachOf(at[0], at[1], next[0], next[1], left)];
    out.push(next);
    left -= far;
    at = next;
  }
  return out;
}

export interface CornerWalk extends Pick<Stroll, "stop" | "update" | "face" | "going"> {
  /** The way to where a press at `to` leads: to a door (`whole`) from their feet, else from the end of the way they are walking. */
  led(to: Spot, whole?: boolean): Spot[];
  /**
   * Walk it. A spot on the floor is added to the way they are walking; pressed twice quickly, it is a run from where
   * they are. A door (`whole`) takes the way's place, at the pace they had: somebody who sees a better door goes to
   * that one, and not by the first. The door they are walking to already changes nothing, but twice quickly is a run.
   * `finger`: where on the screen, in pixels, for `sameWish`.
   */
  press(to: Spot, whole?: boolean, finger?: Spot): void;
  /**
   * Whether a tap at `finger` is the last one again, on the way to a door: soon after it (`SAME_WISH_MS`), at the same
   * spot of the screen. The view turns as they walk, so an impatient tap meets the floor beside the door, or another
   * door: it is to do nothing else then. A quick one makes it a run.
   */
  sameWish(finger: Spot): boolean;
  /** Every spot still to be walked to, in order. */
  readonly path: readonly Spot[];
}

export function createCornerWalk(o: Omit<Parameters<typeof createStroll>[0], "now" | "reach"> & { now?: () => number;
  /** The places a way may turn at here, now. */
  corners(): readonly Spot[];
}): CornerWalk {
  const now = o.now ?? (() => performance.now());
  let rest: Spot[] = [];
  let running = false;
  let asked = -Infinity;
  let toDoor = false;
  let under: Spot | null = null;
  // The kit takes two walks begun within a moment for a double tap. Here a stretch often begins right after another, so
  // the double tap is told here, and to the kit each stretch comes long after the last.
  let kits = 0;
  const stroll = createStroll({ ...o, now: () => (kits += DOUBLE_TAP * 10), onBlocked: () => { rest = []; o.onBlocked?.(); } });
  const path = (): Spot[] => [...stroll.path, ...rest];
  const next = () => {
    const to = rest.shift();
    if (to) stroll.to(to[0], to[1], running);
  };
  const wayFrom = (from: Spot, to: Spot, whole: boolean): Spot[] => {
    // No way found: straight there, as far as it goes.
    const way = wayRound(from, to, o.corners(), o.canStand) ?? [to];
    return whole ? way : noFurther(from, way, TAP_REACH);
  };
  return {
    led: (to, whole = false) => wayFrom((whole ? null : path().at(-1)) ?? o.where(), to, whole),
    press(to, whole = false, finger) {
      const t = now();
      const again = t - asked <= DOUBLE_TAP;
      asked = t;
      under = finger ?? null;
      if (!Number.isFinite(to[0]) || !Number.isFinite(to[1])) return;
      const walking = path();
      const sameDoor = whole && toDoor && walking.length > 0 && apart(walking.at(-1)!, to) <= 0.3;
      if (sameDoor && (!again || running)) return;
      if (again || whole || !walking.length) {
        const way = wayFrom(o.where(), to, whole);
        // Another door tapped soon after the first is a change of mind, not a double tap.
        const twice = again && (sameDoor || !whole || !toDoor || !walking.length);
        running = twice || (walking.length > 0 && running);
        toDoor = whole;
        stroll.stop();
        rest = way;
        return next();
      }
      const way = wayFrom(walking.at(-1)!, to, false);
      if (walking.length + way.length <= PATH_MOST && apart(walking.at(-1)!, way.at(-1)!) > 0.3) {
        rest.push(...way);
        toDoor = false;
      }
    },
    sameWish(finger) {
      const t = now();
      const since = t - asked;
      if (!toDoor || !under || apart(finger, under) > FINGER_PX || since > SAME_WISH_MS || !path().length) return false;
      asked = t;
      if (since <= DOUBLE_TAP && !running) {
        rest = path();
        running = true;
        stroll.stop();
        next();
      }
      return true;
    },
    stop() {
      rest = [];
      running = false;
      stroll.stop();
    },
    update(dt) {
      stroll.update(dt);
      // Crouched, a run is over for the stretches after this one too (the kit's crouch.ts).
      if (stroll.going && !stroll.running) running = false;
      if (!stroll.going) next();
    },
    face: (yaw, dt) => stroll.face(yaw, dt),
    get going() { return stroll.going || rest.length > 0; },
    get path() { return path(); },
  };
}
