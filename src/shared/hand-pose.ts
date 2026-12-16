/**
 * Where a headset hand points, for the kit's lead hand (`createLeadHand`, kit 0.164.0; NSWP docs/backlog/two-hands-one-aim.md):
 * its ray's start and the way it points, in the world, or null for a hand that isn't tracked or shown. The room, the
 * Airlock's chamber and the computers' page aim with the lead hand first and light one target, the first found: with
 * both hands pointing, what is lit is what the pressing hand points at.
 */
import * as THREE from "three";
import type { HandPose } from "nswp-sdk/three";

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
