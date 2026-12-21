import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { createDoorWalk } from "../src/walk/door-walk.js";
import type { Entry } from "../src/shared/catalog.js";

function setup() {
  const scene = new THREE.Scene(), rig = new THREE.Group();
  const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 100);
  camera.position.y = 1.6;
  scene.add(rig);
  rig.add(camera);
  const walk = createDoorWalk(scene, camera, rig, { xr: { isPresenting: false } } as THREE.WebGLRenderer);
  const gate = new THREE.Group();
  scene.add(gate);
  const frame = (z: number, pane?: THREE.Object3D) => {
    rig.position.z = z;
    walk.begin();
    walk.include(gate, pane);
    return walk.sample(camera.getWorldPosition(new THREE.Vector3()), 1/72);
  };
  return { scene, gate, walk, frame };
}

describe("Portal door binding", () => {
  it("P02 keeps the right instance and forced ask when a destination appears twice", () => {
    const { scene, gate, walk, frame } = setup();
    const entry = { id: "same" } as Entry;
    const saved = new THREE.Group();
    scene.add(saved);
    saved.position.x = 3;
    walk.add(saved, { entry, ask: false });
    walk.add(gate, { entry, ask: true });
    frame(0.6);
    const hit = frame(-0.6).commit!;
    expect(walk.match(hit)?.target).toEqual({ entry, ask: true });
    expect(hit.point.z).toBeCloseTo(.004);
    gate.visible = false;
    expect(walk.match(hit)).toBeNull();
    gate.visible = true;
    walk.drop(gate);
    walk.add(gate, { entry, ask: false });
    expect(walk.match(hit)).toBeNull();
    expect(gate.children).toHaveLength(1);
  });
  it.each([0, 0.004])("commits on the visible pane at inset %s from either side", (inset) => {
    for (const side of [-1, 1]) {
      const { gate, walk, frame } = setup();
      const pane = new THREE.Object3D();
      pane.position.z = inset;
      walk.add(gate, { entry: { id: "hall" } as Entry, ask: false });
      frame(0.6 * side, pane);
      const hit = frame(-0.6 * side, pane).commit!;
      expect(hit.point.z).toBeCloseTo(inset, 6);
    }
  });
  it("S01 and V02 cover both eyes at risk without early travel, then dispatch just once", () => {
    const { gate, walk, frame } = setup();
    walk.add(gate, "cyberspace", undefined, true);
    frame(.6);
    expect(frame(.12).commit).toBeUndefined();
    expect(frame(.04)).toMatchObject({ cover: true, commit: undefined });
    const hit = frame(-.6).commit!;
    expect(walk.match(hit)?.target).toBe("cyberspace");
    expect(frame(-.6).commit).toBeUndefined();
  });
  it("retains the actual departure plane when the Feed replaces the gate during approval", () => {
    const { gate, walk, frame } = setup();
    walk.add(gate, "cyberspace", undefined, true);
    frame(.3);
    const hit = frame(-.05).commit!;
    const plane = walk.departurePlane(hit)!;
    gate.position.z = 10;
    walk.drop(gate);
    expect(walk.match(hit)).toBeNull();
    expect(plane.getWorldPosition(new THREE.Vector3()).z).toBe(0);
  });
  it("V03 resets after teleport and omits hidden or detached doors", () => {
    const { gate, walk, frame } = setup();
    walk.add(gate, "cyberspace", undefined, true);
    frame(1);
    walk.reset();
    expect(frame(-1).commit).toBeUndefined();
    gate.visible = false;
    expect(frame(1).commit).toBeUndefined();
    gate.visible = true;
    gate.removeFromParent();
    expect(frame(-1).commit).toBeUndefined();
  });
});
