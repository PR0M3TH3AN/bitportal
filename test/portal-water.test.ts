import * as THREE from "three";
import { describe, expect, it } from "vitest";

/**
 * The owner, 2026-11-30: "a water like shader over the 360 photo ... almost like a stargate", with "a ripple from
 * where a person walks through it". The water is the kit's (`createPortalWindow`, `ripplePortal`); the room puts it
 * over every door and ripples it where the visitor goes through.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the water over a door", () => {
  it("is over every door, its 360, its flat picture or its own art, and still where Motion is off", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('createPortalWindow(doorGeo, map, { mask: archMask, picture, surface: DOOR_SURFACE, motion: () => controls.theme.motion });');
    expect(room).toContain('const water = waterOver((view.material as THREE.MeshBasicMaterial).map!, "flat");');
    // The face behind it isn't drawn: 4 mm behind, it flickered through the picture in a headset (2026-12-30).
    expect(room).toContain("(view.material as THREE.Material).visible = false;");
    expect(room).toContain('if (decision.preview.type === "pano") setWater(door, panoramaTexture(image), "pano");');
    expect(room).toContain('setWater(door, material.map, "flat");');
  });
  it("a face that isn't drawn is still pressed, and its window still drawn", () => {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.1), new THREE.MeshBasicMaterial({ visible: false }));
    const pane = new THREE.Mesh(face.geometry, new THREE.MeshBasicMaterial());
    pane.position.z = 0.004;
    face.add(pane);
    face.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(new THREE.Vector3(0.3, 0.2, 2), new THREE.Vector3(0, 0, -1));
    expect(ray.intersectObject(face, false).map((h) => h.object)).toEqual([face]);
    const seen: THREE.Object3D[] = [];
    face.traverseVisible((o) => void seen.push(o));
    expect(seen).toContain(pane);
  });
  it("ripples from the visitor's own point as they go through, and a walker sees it go out first", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("ripplePortal(door.water, camera.getWorldPosition(new THREE.Vector3()));");
    expect(room).toContain("else if (rippled && controls.theme.motion) await new Promise((done) => setTimeout(done, WALKED_RIPPLE_MS));");
  });
  it("is the kit's, vendored", async () => {
    const types = await read("vendor/nswp/sdk-types/three.d.ts");
    expect(types).toContain("export declare function ripplePortal(window: THREE.Object3D, at: THREE.Vector3, strength?: number): void;");
    expect(types).toContain('surface?: "water" | "glass";');
  });
  it("ripples where someone else went through, within 1.5 m of a door's water", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("presence.onGone((_who, at) => {");
    expect(room).toContain("if (nearest.distanceTo(at) <= 1.5) ripplePortal(w, at);");
  });
});
