import * as THREE from "three";

/** Capture only on a press. Scene coordinates are local to the current BitPortal room.
 * The ray goes through the centre of the head camera. It is neither eye tracking nor a hand ray. */
export function captureView(camera: THREE.Camera, room: "Room" | "Cyberspace", xr: boolean,
  targets: THREE.Object3D[], doorId: (hit: THREE.Intersection) => string | undefined) {
  const eye = camera.getWorldPosition(new THREE.Vector3());
  const rotation = camera.getWorldQuaternion(new THREE.Quaternion());
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(rotation).normalize();
  const ray = new THREE.Raycaster(eye, forward);
  ray.camera = camera;
  let candidate;
  for (const hit of ray.intersectObjects(targets, false)) {
    const id = doorId(hit);
    if (!id || !/^[0-9a-f]{64}$/.test(id)) continue;
    const object = hit.object;
    const local = object.worldToLocal(hit.point.clone());
    const normal = hit.face?.normal.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(object.matrixWorld));
    candidate = { event: id, worldPoint: hit.point.toArray(), objectPoint: local.toArray(),
      worldNormal: normal?.toArray(), objectToWorld: object.matrixWorld.toArray() };
    break;
  }
  const pose = (c: THREE.Camera) => ({
    position: c.getWorldPosition(new THREE.Vector3()).toArray(),
    xyzw: c.getWorldQuaternion(new THREE.Quaternion()).toArray(),
    projection: c.projectionMatrix.toArray(),
  });
  const stereo = camera instanceof THREE.ArrayCamera && xr ? camera.cameras.slice(0, 2).map(pose) : [];
  const data = {
    room, captured: new Date().toISOString(), space: "BitPortal room, metres, right-handed, +Y up, column-major matrices",
    xr, head: pose(camera), stereo, headForward: forward.toArray(), candidate,
  };
  const label = room + " · " + eye.toArray().map(x => x.toFixed(2)).join(", ") + " m" +
    (candidate ? " · door " + candidate.event.slice(0, 8) : "");
  return { room, label, text: [
    "My view when I pressed Pin in BitPortal. Head direction only. No hand ray or exact room build recorded.",
    candidate ? "A door intersects that direction. Check occlusion and confirm the intended target before editing." : "No specific target identified.",
    JSON.stringify(data),
  ].join("\n") };
}
