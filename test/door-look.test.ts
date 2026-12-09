import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { PREVIEW_LIMITS } from "@nswp/core";
import { createPortalWindow, portalPictureShown, setPortalPicture } from "nswp-sdk/three";
import { DOOR_LOOK, DOOR_SOFT_DRAWN, keepDoorLook, windowsOf, type DrawnSmall } from "../src/walk/door-look.js";

/**
 * Every door alike (the owner, 2026-12-08; NSWP docs/plans/door-title-and-world-details.md §1): whichever picture a door
 * has, it is drawn through the same water and blur. The kit's window draws its deeper water only over a soft picture
 * with nothing in its full layer, so a full picture that comes to a window is drawn small into its soft layer and the
 * full layer let go. trials/every-door-alike.mjs tries it in a browser.
 */
const picture = () => new THREE.DataTexture(new Uint8Array(4 * 8 * 4), 8, 4);
const drawnBy = (): DrawnSmall & { made: THREE.Texture[] } => {
  const made: THREE.Texture[] = [];
  return {
    made,
    of: () => {
      const t = picture();
      t.userData.drawnSmall = true;
      made.push(t);
      return t;
    },
    get size() {
      return made.length;
    },
    dispose: () => {},
  };
};
const uniforms = (w: THREE.Mesh) => (w.material as THREE.ShaderMaterial).uniforms;
const geometry = new THREE.PlaneGeometry(1, 2);

describe("every door alike", () => {
  it("is one setting, water today, and draws as small as a soft picture is", () => {
    expect(DOOR_LOOK).toBe("water");
    expect(DOOR_SOFT_DRAWN).toEqual({ width: PREVIEW_LIMITS["pano-soft"].width, height: PREVIEW_LIMITS["pano-soft"].height });
  });

  it("a door with only a full picture: drawn small into its soft layer, under the deeper water, its full layer let go", () => {
    const w = createPortalWindow(geometry, null);
    const full = picture();
    setPortalPicture(w, full, { fade: 0 });
    expect(portalPictureShown(w)).toBe(1);
    const drawn = drawnBy();
    expect(keepDoorLook(w, drawn)).toBe(true);
    expect(drawn.made).toHaveLength(1);
    expect(uniforms(w).soft!.value).toBe(drawn.made[0]);
    expect(portalPictureShown(w)).toBe(0);
    expect((uniforms(w).pano!.value as THREE.Texture).userData.shared).toBe(true);
    // The full picture stays its owner's: not disposed, not changed.
    expect(full.version).toBe(0);
    // Asked again (every frame): nothing more to do.
    expect(keepDoorLook(w, drawn)).toBe(false);
    expect(drawn.made).toHaveLength(1);
  });

  it("(control) left as the kit draws it, the same door shows its full picture plainly, with nothing in its soft layer", () => {
    const w = createPortalWindow(geometry, null);
    setPortalPicture(w, picture(), { fade: 0 });
    expect(portalPictureShown(w)).toBe(1);
    expect(portalPictureShown(w, "soft")).toBe(0);
  });

  it("a door with a soft picture of its own: that stays, and a full one come over it is let go", () => {
    const w = createPortalWindow(geometry, null);
    const own = picture();
    setPortalPicture(w, own, { layer: "soft", fade: 0 });
    setPortalPicture(w, picture(), { fade: 0 });
    const drawn = drawnBy();
    expect(keepDoorLook(w, drawn)).toBe(true);
    expect(drawn.made).toHaveLength(0);
    expect(uniforms(w).soft!.value).toBe(own);
    expect(portalPictureShown(w, "soft")).toBe(1);
    expect(portalPictureShown(w)).toBe(0);
  });

  it("a door with no picture stays water over its colour, and a mesh that isn't a window is left alone", () => {
    const w = createPortalWindow(geometry, null);
    const drawn = drawnBy();
    expect(keepDoorLook(w, drawn)).toBe(false);
    expect(portalPictureShown(w)).toBe(0);
    expect(portalPictureShown(w, "soft")).toBe(0);
    expect(keepDoorLook(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial()), drawn)).toBe(false);
    expect(drawn.made).toHaveLength(0);
  });

  it("finds a door's windows inside its group, and nothing else", () => {
    const group = new THREE.Group();
    const w = createPortalWindow(geometry, null);
    const inner = new THREE.Group();
    inner.add(w);
    group.add(inner, new THREE.Mesh(geometry, new THREE.MeshBasicMaterial()));
    expect(windowsOf(group)).toEqual([w]);
  });

  it("is kept on every door BitPortal draws: Cyberspace's halls each frame, and the room's walls as a picture comes", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const cyber = readFileSync(new URL("../src/walk/cyberspace.ts", import.meta.url), "utf8");
    expect(cyber).toContain("for (const arm of ARM_LIST) for (const g of halls[arm]?.hall.gates() ?? []) for (const w of windowsHere(g)) keepDoorLook(w, drawn);");
    const main = readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8");
    expect(main).toContain('if (keepDoorLook(door.water, roomDrawn) && picture === "pano") map.dispose();');
  });
});
