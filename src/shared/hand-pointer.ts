/**
 * What shows that a hand in a headset points at something it can press: the kit's short line and dot
 * (`createPressPointer`, kit 0.177.0), on every page of BitPortal's that a headset draws, as in the kit's own worlds.
 * The owner, 2026-12-21: "they should be there when the user needs them and gone when they are not needed or might get
 * in the way".
 *
 * One line, the lead hand's (`createLeadHand`): the page tells what that hand's ray found straight after its pick, which
 * is when the kit's `lastHit` is about it, and draws once a frame. A page that says nothing in a frame has no line in it.
 */
import * as THREE from "three";
import { createPressPointer, lastHit } from "nswp-sdk/three";

export interface HandPointer {
  /** Kept in sight where a crossing hides the rest of the scene: its card is pressed too. */
  readonly group: THREE.Group;
  /** Know when this hand's trigger is down. */
  watch(hand: THREE.Object3D, i: number): void;
  /** What a press of hand `i` would act on now: read from the raycaster that just picked it. `card`: it is on the crossing's card. */
  on(raycaster: THREE.Raycaster, i: number, card?: boolean): void;
  /** Once a frame, in a headset. */
  draw(dt: number, camera: THREE.Camera): void;
  /** No headset: gone at once. */
  hide(): void;
  /** The hand whose line is drawn, or null: for a trial. */
  readonly hand: number | null;
}

export function createHandPointer(scene: THREE.Object3D): HandPointer {
  const pointer = createPressPointer(scene);
  const down = [false, false];
  const from = new THREE.Vector3();
  const hit = { point: new THREE.Vector3(), facing: new THREE.Vector3() };
  let said: number | null = null;
  let drawn: number | null = null;
  let onCard = false;
  return {
    group: pointer.group,
    watch(hand, i) {
      const at = hand as THREE.Object3D<{ selectstart: object; selectend: object; disconnected: object } & THREE.Object3DEventMap>;
      at.addEventListener("selectstart", () => void (down[i] = true));
      at.addEventListener("selectend", () => void (down[i] = false));
      at.addEventListener("disconnected", () => void (down[i] = false));
    },
    on(raycaster, i, card = false) {
      const met = lastHit(raycaster);
      if (!met) return;
      from.copy(raycaster.ray.origin);
      hit.point.copy(met.point);
      hit.facing.copy(met.facing);
      said = i;
      onCard = card;
    },
    draw(dt, camera) {
      drawn = said;
      said = null;
      // The kit draws its card after everything it keeps in sight, over the dot (first run of trials/hand-pointer.mjs):
      // a group's order comes before its meshes', so on the card the pointer is drawn last.
      if (drawn !== null) pointer.group.renderOrder = onCard ? 1 : 0;
      pointer.update(dt, camera, drawn === null ? null : { from, hit, down: down[drawn]! });
    },
    hide() {
      said = drawn = null;
      pointer.hide();
    },
    get hand() {
      return drawn;
    },
  };
}
