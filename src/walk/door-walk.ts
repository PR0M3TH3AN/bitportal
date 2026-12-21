import * as THREE from "three";
import { createPortalProbe, createPortalThreshold, MAIN_DOOR_HEIGHT, MAIN_DOOR_SPRING, type DoorSurface, type Contact } from "nswp-sdk/three";
import type { Entry } from "../shared/catalog.js";

export type WalkTarget = { entry: Entry; ask: boolean } | "cyberspace";
type Binding = DoorSurface & { target: WalkTarget };
const arch = { width: 1.5, height: 2.1, spring: 1.35 };
const main = { ...arch, height: MAIN_DOOR_HEIGHT, spring: MAIN_DOOR_SPRING };

/** Bind to a standing object, never to a URL. Removing and reusing a gate gives it a fresh revision. */
export function createDoorWalk(scene: THREE.Scene, camera: THREE.Camera, rig: THREE.Object3D, renderer: THREE.WebGLRenderer) {
  const threshold = createPortalThreshold();
  const probe = createPortalProbe();
  const bindings = new Map<string, Binding>();
  const surfaces: Binding[] = [];
  const anchor = new THREE.Vector3();
  const previous = new THREE.Vector3();
  let revision = 0;
  const reset = () => {
    threshold.reset("new location");
    probe.reset();
    previous.copy(rig.position);
  };
  const add = (frame: THREE.Object3D, target: WalkTarget, pane?: THREE.Object3D, large = false) => {
    const key = frame.uuid;
    // Use the original Room inset until the first visible pane is supplied.
    const plane = large ? frame : new THREE.Object3D();
    if (plane !== frame) {
      plane.position.z = 0.004;
      frame.add(plane);
    }
    const binding: Binding = { key, revision: ++revision, frame: plane, pane, target, eligible: true, sides: "both", profile: large ? main : arch };
    bindings.set(key, binding);
    return binding;
  };
  const visible = (frame: THREE.Object3D) => {
    let at: THREE.Object3D | null = frame;
    while (at && at !== scene && at.visible) at = at.parent;
    return at === scene;
  };
  return {
    reset,
    surfaces,
    add,
    drop(frame: THREE.Object3D) {
      const plane = bindings.get(frame.uuid)?.frame;
      if (plane && plane !== frame) plane.removeFromParent();
      bindings.delete(frame.uuid);
    },
    begin() { surfaces.length = 0; },
    include(frame: THREE.Object3D, pane?: THREE.Object3D) {
      const b = bindings.get(frame.uuid);
      if (!b || !visible(frame)) return;
      // The Room glass has a small inset. A hall window can sit exactly
      // on its target now. Both hang from floor-aligned, unturned targets.
      if (pane && b.frame !== frame) b.frame.position.z = pane.position.z;
      b.pane = pane;
      surfaces.push(b);
    },
    sample(head: THREE.Vector3, dt: number) {
      const moved = Math.hypot(rig.position.x - previous.x, rig.position.z - previous.z) > 1e-5;
      previous.copy(rig.position);
      anchor.copy(head);
      anchor.y = Math.max(0.45, Math.min(1.2, head.y * 0.7));
      const input = probe.read(camera, renderer, anchor, moved ? "move" : "auto", dt);
      return threshold.sample(surfaces, input);
    },
    match(contact: Contact) {
      const binding = bindings.get(contact.key);
      return binding?.revision === contact.revision && visible(binding.frame) ? binding : null;
    },
    // A feed refresh may remove, move or recycle the selected gate while an Airlock asks.
    departurePlane(contact: Contact) {
      const b = bindings.get(contact.key);
      if (!b || b.revision !== contact.revision || !visible(b.frame)) return null;
      b.frame.updateWorldMatrix(true, false);
      const plane = new THREE.Object3D();
      plane.matrixAutoUpdate = false;
      plane.matrix.copy(b.frame.matrixWorld);
      return plane;
    },
    disarm(contact: Contact) { threshold.disarm(contact); probe.reset(); previous.copy(rig.position); },
  };
}
