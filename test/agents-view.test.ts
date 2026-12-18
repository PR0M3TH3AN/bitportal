import { expect, it } from "vitest";
import * as THREE from "three";
import { captureView } from "../src/walk/agent-view.js";

it("records a head ray, identifies the door revision and reconstructs a point under rotation and nonuniform scale", () => {
  const camera = new THREE.PerspectiveCamera(60, 1, .05, 50);
  camera.position.set(.2, 1.6, 0);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(3, 3));
  door.rotation.y = .25;
  door.position.set(0, 1.6, -3);
  door.scale.set(2, .5, 1);
  door.updateMatrixWorld();
  const note = captureView(camera, "Room", false, [door], () => "a".repeat(64));
  const data = JSON.parse(note.text.split("\n").at(-1)!);
  expect(data.head.position).toEqual([.2, 1.6, 0]);
  expect(data.candidate.event).toBe("a".repeat(64));
  const p = new THREE.Vector3().fromArray(data.candidate.objectPoint).applyMatrix4(new THREE.Matrix4().fromArray(data.candidate.objectToWorld));
  expect(p.distanceTo(new THREE.Vector3().fromArray(data.candidate.worldPoint))).toBeLessThan(1e-9);
  expect(p.z).toBeLessThan(-3);
  expect(captureView(camera, "Room", false, [door], () => "private title").text).not.toContain("private title");
});
