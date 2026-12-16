/**
 * The pointer rays of the visitor's hands in a headset, drawn as one: a LineSegments with a segment for each hand, in
 * the frame of the rig the controllers stand in, set from each controller's pose every frame. A Line on each controller
 * was one draw an eye for each hand (4 a frame with both hands up: the runner's budget, 2026-12-16); this is one draw an
 * eye whatever the hands. A hand not tracked (its controller hidden) has no ray: its segment is a point where it was.
 */
import * as THREE from "three";

export const RAY_LENGTH = 6;

export interface Rays {
  /** Add this to the object the controllers stand in (the rig). */
  readonly object: THREE.LineSegments;
  /** Set each hand's ray from where its controller is now. */
  update(): void;
}

export function createRays(controllers: readonly THREE.Object3D[], length = RAY_LENGTH): Rays {
  const at = new Float32Array(controllers.length * 6);
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(at, 3);
  position.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", position);
  const object = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
  object.name = "pointer-rays";
  // Culled as any mesh is, by bounds worked out again each frame from where its segments are now (`update`): drawn only
  // where a ray is in view (job 42: never culled, it was a draw behind the visitor too).
  const end = new THREE.Vector3();
  return {
    object,
    update() {
      controllers.forEach((c, i) => {
        const o = i * 6;
        at[o] = c.position.x;
        at[o + 1] = c.position.y;
        at[o + 2] = c.position.z;
        if (c.visible) end.set(0, 0, -length).applyQuaternion(c.quaternion).add(c.position);
        else end.copy(c.position);
        at[o + 3] = end.x;
        at[o + 4] = end.y;
        at[o + 5] = end.z;
      });
      position.needsUpdate = true;
      geometry.computeBoundingSphere();
    },
  };
}
