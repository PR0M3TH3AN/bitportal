import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { createRays, RAY_LENGTH } from "../src/walk/rays";

describe("both hands' pointer rays, one draw", () => {
  it("one LineSegments: a segment from each tracked controller, along where it points, as long as a ray", () => {
    const rig = new THREE.Group();
    const left = new THREE.Group();
    const right = new THREE.Group();
    rig.add(left, right);
    left.position.set(-0.2, 1.2, -0.3);
    right.position.set(0.2, 1.1, -0.3);
    right.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2); // pointing to the visitor's left (-x)
    const rays = createRays([left, right]);
    rig.add(rays.object);
    rays.update();
    expect(rays.object.isLineSegments).toBe(true);
    const at = rays.object.geometry.getAttribute("position");
    const point = (i: number) => new THREE.Vector3().fromBufferAttribute(at, i);
    expect(point(0).distanceTo(left.position)).toBeLessThan(1e-6);
    expect(point(1).distanceTo(new THREE.Vector3(-0.2, 1.2, -0.3 - RAY_LENGTH))).toBeLessThan(1e-6);
    expect(point(2).distanceTo(right.position)).toBeLessThan(1e-6);
    expect(point(3).distanceTo(new THREE.Vector3(0.2 - RAY_LENGTH, 1.1, -0.3))).toBeLessThan(1e-6);
  });

  it("a hand not tracked has no ray, and its ray comes back as it is tracked again", () => {
    const hand = new THREE.Group();
    hand.position.set(0, 1, 0);
    hand.visible = false;
    const rays = createRays([hand]);
    rays.update();
    const at = rays.object.geometry.getAttribute("position");
    expect(new THREE.Vector3().fromBufferAttribute(at, 1).distanceTo(hand.position)).toBe(0);
    hand.visible = true;
    rays.update();
    expect(new THREE.Vector3().fromBufferAttribute(at, 1).distanceTo(hand.position)).toBeCloseTo(RAY_LENGTH);
  });

  it("culled by where its rays are now: drawn looking along them, not looking away", () => {
    const rig = new THREE.Group();
    const hand = new THREE.Group();
    hand.position.set(0.15, 1.3, -0.3);
    rig.add(hand);
    const rays = createRays([hand]);
    rig.add(rays.object);
    rays.update();
    rig.updateMatrixWorld(true);
    expect(rays.object.frustumCulled).toBe(true);
    const seen = (yaw: number) => {
      const camera = new THREE.PerspectiveCamera(90, 1, 0.1, 100);
      camera.position.set(0, 1.6, 0);
      camera.rotation.y = yaw;
      camera.updateMatrixWorld(true);
      const frustum = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      return frustum.intersectsObject(rays.object);
    };
    expect(seen(0)).toBe(true); // ahead, along the ray
    expect(seen(Math.PI)).toBe(false); // behind
    // The hand goes behind the head and points that way: its ray, and its bounds, go with it.
    hand.position.set(0.15, 1.3, 0.3);
    hand.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
    rays.update();
    expect(seen(Math.PI)).toBe(true);
    expect(seen(0)).toBe(false);
  });
});
