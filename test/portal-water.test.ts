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
    expect(room).toContain('if (decision.preview.type === "pano") setWater(door, panoramaTexture(image), "pano");');
    expect(room).toContain('setWater(door, material.map, "flat");');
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
