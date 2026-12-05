import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { createCyberspaceWalls, WALL_X } from "../src/walk/cyberspace-walls.js";

// Cyberspace's walls (the owner, 2026-12-04, "glowing transparent blue gradient … with some like animated digital
// traces"). trials/cyberspace-walls.mjs holds them in the built page at a desk, a phone and the made-up headset.
describe("Cyberspace's walls", () => {
  const make = (motion: () => boolean, hall = { at: 1.75 }) =>
    createCyberspaceWalls({
      arms: [
        { at: [0, -3.6], turn: 0, length: () => hall.at + 2.5, motes: 3 },
        { at: [3.6, 0], turn: -Math.PI / 2, length: () => 20, motes: 12 },
        { at: [-3.6, 0], turn: Math.PI / 2, length: () => 20, motes: 12 },
        { at: [0, 3.6], turn: Math.PI, length: () => 11.4, closed: true, motes: 10 },
      ],
      half: 3.6,
      motion,
    });

  it("stands where walking ends: each arm's two sides, the way in's far end, the crossing's corners; nothing to point at", () => {
    const w = make(() => true);
    expect(w.info().walls).toBe(17);
    expect(w.info().pointable).toBe(0);
    // Behind the kit's doors (2.2 m out) and past where a visitor walks (2.05 m).
    expect(WALL_X).toBeGreaterThan(2.2);
    const hit = new THREE.Raycaster(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0)).intersectObject(w.group, true);
    expect(hit).toHaveLength(0);
  });

  it("a hall's walls follow its end arch: short while empty, long once what is found has arrived", () => {
    const hall = { at: 1.75 };
    const w = make(() => true, hall);
    expect(w.info().lengths[0]).toBe(4.25);
    hall.at = 21.75;
    w.update(0.25);
    expect(w.info().lengths[0]).toBe(24.25);
  });

  it("with motion on the traces move; turned down they stand still", () => {
    let on = true;
    const w = make(() => on);
    w.update(0.05);
    const t = w.info().time;
    expect(t).toBeGreaterThan(0);
    on = false;
    w.update(0.05);
    expect(w.info().time).toBe(t);
    expect(w.info().moving).toBe(false);
  });
});
