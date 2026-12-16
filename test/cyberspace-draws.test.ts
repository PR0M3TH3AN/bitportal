import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { mergeStillLines, stillPlanes } from "../src/walk/cyberspace";

describe("Cyberspace in fewer draws", () => {
  it("a place a ray can press, never drawn, is still hit by the ray (three's Mesh.raycast)", () => {
    const hit = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(new THREE.Vector3(0.2, 0.1, 2), new THREE.Vector3(0, 0, -1));
    expect(ray.intersectObject(hit)).toHaveLength(1);
  });

  it("its still lines become one draw for each opacity, each where it was and coloured as it was", () => {
    const root = new THREE.Group();
    root.position.set(10, 0, 0);
    const still = (points: number[][], color: string, opacity = 1, parent: THREE.Object3D = root) => {
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
      line.userData.still = true;
      parent.add(line);
      return line;
    };
    const turned = new THREE.Group();
    turned.position.set(0, 1, 0);
    root.add(turned);
    still([[0, 0, 0], [1, 0, 0], [1, 1, 0]], "#ff0000"); // two segments
    still([[0, 0, 0], [0, 0, 1]], "#00ff00", 1, turned); // one, lifted by its parent
    still([[0, 0, 0], [0, 2, 0]], "#0000ff", 0.85); // one, at its own opacity
    // Someone else's line (a hall's), not still: left alone.
    const theirs = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 1, 1)]), new THREE.LineBasicMaterial());
    root.add(theirs);

    expect(mergeStillLines(root)).toBe(3);
    const merged = root.children.filter((o) => o.name === "cyberspace-lines") as THREE.LineSegments[];
    expect(merged).toHaveLength(2);
    expect(theirs.parent).toBe(root);
    const opaque = merged.find((m) => (m.material as THREE.LineBasicMaterial).opacity === 1)!;
    const pos = opaque.geometry.getAttribute("position");
    // Three segments, two ends each, in the root's own frame, in the order they are met: the lifted one (its group was
    // added first) is one up.
    expect(pos.count).toBe(6);
    const ends = Array.from({ length: pos.count }, (_, i) => [pos.getX(i), pos.getY(i), pos.getZ(i)]);
    expect(ends).toEqual([[0, 1, 0], [0, 1, 1], [0, 0, 0], [1, 0, 0], [1, 0, 0], [1, 1, 0]]);
    expect((opaque.material as THREE.LineBasicMaterial).vertexColors).toBe(true);
    const colour = opaque.geometry.getAttribute("color");
    expect([colour.getX(0), colour.getY(0), colour.getZ(0)]).toEqual([0, 1, 0]);
    expect([colour.getX(2), colour.getY(2), colour.getZ(2)]).toEqual([1, 0, 0]);
    // No still line is left on its own.
    let left = 0;
    root.traverse((o) => (o.userData.still ? left++ : 0));
    expect(left).toBe(0);
  });

  it("the lectern's two faces, one picture, become one mesh: each face where it was, facing its own way, its picture whole", () => {
    const root = new THREE.Group();
    root.position.set(5, 0, 0);
    const faceAt = (turn: number, name: string) => {
      const side = new THREE.Group();
      side.rotation.y = turn;
      const lean = new THREE.Group();
      lean.position.set(0, 1.15, 0);
      lean.rotation.x = -0.6;
      side.add(lean);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.125), new THREE.MeshBasicMaterial({ visible: false }));
      board.position.set(0, -0.5625, 0.005);
      board.name = name;
      lean.add(board);
      root.add(side);
      return board;
    };
    const front = faceAt(0, "cyberspace-panel");
    const back = faceAt(Math.PI, "cyberspace-panel-back");
    const merged = stillPlanes(root, ["cyberspace-panel", "cyberspace-panel-back", "not-there"]);
    expect(merged.getAttribute("position").count).toBe(8);
    expect(merged.getIndex()!.count).toBe(12);
    root.add(new THREE.Mesh(merged, new THREE.MeshBasicMaterial()));
    root.updateMatrixWorld(true);
    // Where a ray meets each face, it meets the one mesh at the same point, the same corner of the picture.
    for (const board of [front, back]) {
      const centre = board.getWorldPosition(new THREE.Vector3());
      const facing = new THREE.Vector3(0, 0, 1).applyQuaternion(board.getWorldQuaternion(new THREE.Quaternion()));
      const from = centre.clone().addScaledVector(facing, 2).add(new THREE.Vector3(0.3, 0, 0));
      const ray = new THREE.Raycaster(from, facing.clone().negate());
      const one = ray.intersectObject(root.children.at(-1)!)[0]!;
      const wanted = ray.intersectObject(board, false)[0]!;
      expect(one.point.distanceTo(wanted.point)).toBeLessThan(1e-6);
      expect(one.uv!.distanceTo(wanted.uv!)).toBeLessThan(1e-6);
      expect(one.face!.normal.clone().transformDirection(root.matrixWorld).dot(facing)).toBeGreaterThan(0.999);
    }
  });
});
