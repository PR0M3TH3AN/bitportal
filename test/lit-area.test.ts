import * as THREE from "three";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LIT, light, litAs } from "../src/walk/lit-area";

const area = () => new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ visible: false }));

describe("a button painted on a board of Cyberspace's", () => {
  afterEach(() => void vi.unstubAllGlobals());

  it("lights its own place while it is pointed at, keeps its size, and isn't drawn otherwise", () => {
    const x = { beginPath: vi.fn(), roundRect: vi.fn(), fill: vi.fn(), fillStyle: "" };
    const made = vi.fn(() => ({ width: 0, height: 0, getContext: () => x }));
    vi.stubGlobal("document", { createElement: made });
    const mesh = litAs(area(), 280, 110, 55);
    expect(light(mesh, false)).toBe(true);
    expect(mesh.material.visible).toBe(false);
    expect(made).not.toHaveBeenCalled(); // Nothing is made for a button nobody has pointed at.
    expect(light(mesh, true)).toBe(true);
    expect([mesh.material.visible, mesh.material.opacity, mesh.scale.x]).toEqual([true, LIT, 1]);
    expect(x.roundRect).toHaveBeenCalledWith(0, 0, 140, 55, 27.5);
    light(litAs(area(), 280, 110, 55), true);
    expect(made).toHaveBeenCalledTimes(1); // Two of one shape share a picture.
    light(mesh, false);
    expect(mesh.material.visible).toBe(false);
  });

  it("leaves a thing that is drawn itself to grow, as before", () => {
    expect(light(area(), true)).toBe(false);
  });

  it("every place a ray meets on the boards has a button's shape", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const src = readFileSync(new URL("../src/walk/cyberspace.ts", import.meta.url), "utf8");
    const bare = src.split("\n").filter((l) => l.includes("hitArea()") && !l.includes("litAs(")).map((l) => l.trim().split(" ")[1]);
    // The arms' names on the floor and the lectern's face: neither is pressed.
    expect(bare).toEqual(["title", "board"]);
  });
});
