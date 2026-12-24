/**
 * Where a headset hand points, for the kit's lead hand (`createLeadHand`, kit 0.164.0; NSWP docs/backlog/two-hands-one-aim.md):
 * its ray's start and the way it points, in the world, or null for a hand that isn't tracked or shown. The room, the
 * Airlock's chamber and the computers' page aim with the lead hand first and light one target, the first found: with
 * both hands pointing, what is lit is what the pressing hand points at.
 */
import * as THREE from "three";
import { createLeadHand, type HandPose } from "nswp-sdk/three";

const at = new THREE.Vector3();
const turn = new THREE.Quaternion();
const size = new THREE.Vector3();
const toward = new THREE.Vector3();

/** A controller's pose as the lead hand takes it: its ray runs along its own −z. */
export function poseOf(hand: THREE.Object3D): HandPose | null {
  if (!hand.visible) return null;
  hand.updateWorldMatrix(true, false);
  hand.matrixWorld.decompose(at, turn, size);
  toward.set(0, 0, -1).applyQuaternion(turn);
  return { at: [at.x, at.y, at.z], toward: [toward.x, toward.y, toward.z] };
}

/** A clear movement, within half a second, and how long the line then stays before a movement can take it again. */
export const STEADY = { degrees: 10, metres: 0.08, restS: 1 };

/**
 * The kit's lead hand, not taken over by an arm that only sways. Its own two degrees are less than a hand held up moves
 * by itself: with both hands on a menu, the line changed hands 50 times in 20 seconds. Here it goes to the other hand by
 * a press, at once, or by a clear movement, at most once a second.
 */
export function createSteadyLead(): ReturnType<typeof createLeadHand> {
  const kit = createLeadHand({ degrees: STEADY.degrees, metres: STEADY.metres });
  let held: number | null = null;
  let since = -Infinity;
  let press = false;
  return {
    pressed(hand) {
      kit.pressed(hand);
      held = hand;
      press = true;
    },
    order(hands, now) {
      if (press) since = now;
      press = false;
      const order = kit.order(hands, now);
      const first = order[0] ?? null;
      if (first === held) return order;
      if (held !== null && hands[held] && now - since < STEADY.restS) {
        kit.pressed(held);
        return [held, ...order.filter((i) => i !== held)];
      }
      held = first;
      since = now;
      return order;
    },
    get lead() {
      return held;
    },
  };
}
