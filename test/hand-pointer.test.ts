import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { noteHit } from "nswp-sdk/three";
import { createHandPointer } from "../src/shared/hand-pointer";

// Read as the other tests read sources: node's fs, out of the browser's types.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the line and dot of a hand", () => {
  const camera = new THREE.PerspectiveCamera();
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial());
  board.position.z = -1;
  board.updateMatrixWorld(true);
  const ray = () => {
    const r = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, 0, -1));
    noteHit(r, r.intersectObject(board)[0]!);
    return r;
  };

  it("is drawn after the crossing's card while it is on the card, and in its usual place elsewhere", () => {
    const pointer = createHandPointer(new THREE.Scene());
    pointer.on(ray(), 1, true);
    pointer.draw(0.1, camera);
    expect(pointer.hand).toBe(1);
    // three.js sorts by a group's order before any mesh's: the kit's card is a mesh, in no group of its own.
    expect((pointer.group as THREE.Group).isGroup).toBe(true);
    expect(pointer.group.renderOrder).toBe(1);
    pointer.on(ray(), 0);
    pointer.draw(0.1, camera);
    expect(pointer.group.renderOrder).toBe(0);
  });

  it("is said to be on the card by both pages that show one", async () => {
    expect(await read("src/walk/main.ts")).toContain("handPointer.on(raycaster, i, !!thing.onCard)");
    expect(await read("src/go/vr.ts")).toContain("handPointer.on(raycaster, i, true)");
  });

  it("finds nothing in what is hidden by the group it is in", async () => {
    const src = await read("src/walk/main.ts");
    expect(src).toContain("if (m && inSight(m)) showing.push(m)");
    expect(src).toContain("for (let at: THREE.Object3D | null = o; at; at = at.parent) if (!at.visible) return false;");
  });
});
