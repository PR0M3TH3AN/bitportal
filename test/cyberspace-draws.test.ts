import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { mergeStillLines, toBand, stillPlanes } from "../src/walk/cyberspace";

describe("Cyberspace in fewer draws", () => {
  it("a place a ray can press, never drawn, is still hit by the ray (three's Mesh.raycast)", () => {
    const hit = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(new THREE.Vector3(0.2, 0.1, 2), new THREE.Vector3(0, 0, -1));
    expect(ray.intersectObject(hit)).toHaveLength(1);
  });

  it("its still lines, the floor's grid among them, become one draw: each where it was, coloured as it was, its opacity its alpha", () => {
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
    // The floor's grid: segments already in pairs, each end its own colour, at its own opacity.
    const grid = new THREE.GridHelper(2, 2, 0xff0000, 0x00ff00);
    (grid.material as THREE.LineBasicMaterial).transparent = true;
    (grid.material as THREE.LineBasicMaterial).opacity = 0.8;
    grid.userData.still = true;
    root.add(grid);
    const gridEnds = grid.geometry.getAttribute("position").count;
    // Someone else's line (a hall's), not still: left alone.
    const theirs = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 1, 1)]), new THREE.LineBasicMaterial());
    root.add(theirs);

    expect(mergeStillLines(root)).toBe(4);
    const merged = root.children.filter((o) => o.name === "cyberspace-lines") as THREE.LineSegments[];
    expect(merged).toHaveLength(1);
    expect(theirs.parent).toBe(root);
    const one = merged[0]!;
    const material = one.material as THREE.LineBasicMaterial;
    expect(material.vertexColors).toBe(true);
    expect(material.transparent).toBe(true);
    // Drawn before the other see-through things, as the opaque lines were.
    expect(one.renderOrder).toBe(-1);
    const pos = one.geometry.getAttribute("position");
    // Four segments of lines, two ends each, in the root's own frame, in the order they are met (the lifted one, its
    // group added first, is one up), then the grid's ends as they were.
    expect(pos.count).toBe(8 + gridEnds);
    const ends = Array.from({ length: 6 }, (_, i) => [pos.getX(i), pos.getY(i), pos.getZ(i)]);
    expect(ends).toEqual([[0, 1, 0], [0, 1, 1], [0, 0, 0], [1, 0, 0], [1, 0, 0], [1, 1, 0]]);
    const colour = one.geometry.getAttribute("color");
    expect(colour.itemSize).toBe(4);
    const rgba = (i: number) => [colour.getX(i), colour.getY(i), colour.getZ(i), colour.getW(i)].map((v) => Math.round(v * 100) / 100);
    expect(rgba(0)).toEqual([0, 1, 0, 1]);
    expect(rgba(2)).toEqual([1, 0, 0, 1]);
    expect(rgba(6)).toEqual([0, 0, 1, 0.85]);
    // The grid's ends keep its own colours (its middle lines red, the others green) at its opacity.
    const gridColours = new Set(Array.from({ length: gridEnds }, (_, i) => rgba(8 + i).join()));
    expect(gridColours).toEqual(new Set(["1,0,0,0.8", "0,1,0,0.8"]));
    // No still line is left on its own.
    let left = 0;
    root.traverse((o) => (o.userData.still ? left++ : 0));
    expect(left).toBe(0);
  });

  it("signs on one sheet: each plane shows its own band of the one picture, top to bottom", () => {
    const band = (i: number) => {
      const uv = toBand(new THREE.PlaneGeometry(1, 0.2), i, 3).getAttribute("uv");
      const v = Array.from({ length: uv.count }, (_, k) => uv.getY(k));
      return [Math.min(...v), Math.max(...v)].map((x) => Math.round(x * 1000) / 1000);
    };
    // A canvas is sent the right way up, so its top band is the top third of the picture (v from 2/3 to 1).
    expect(band(0)).toEqual([0.667, 1]);
    expect(band(1)).toEqual([0.333, 0.667]);
    expect(band(2)).toEqual([0, 0.333]);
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
