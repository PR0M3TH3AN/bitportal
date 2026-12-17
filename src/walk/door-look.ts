import * as THREE from "three";
import { PORTAL_PICTURE_FADE_S, portalPictureShown, setPortalPicture } from "nswp-sdk/three";

/**
 * Every door alike (the owner, 2026-12-08: "on all our doors, we still have some that use the old door style without our
 * blur and water effect? … i do want to make sure all doors are consistent"; NSWP docs/plans/door-title-and-world-details.md
 * §1). Two doors in Cyberspace's Feed, A-Frame's "Hello, World!" and the Immersive Web VR sample, showed their picture
 * plainly: they give no soft picture (`pano-soft`), so their full one was drawn as it is, while every other door showed
 * its soft one under the kit's deeper water.
 *
 * The door's look, for every door BitPortal draws (Cyberspace's halls and the room's walls): `"water"`, every picture
 * drawn through the same water and blur, whichever picture it has; `"plain"`, each drawn as the kit draws it. The owner
 * said the effect may not stay, so it is one line. It is BitPortal's until the kit has its own (`DOOR_LOOK`, the NSWP
 * builder's: halls, worlds' own doors, the engine script, Godot), when this reads the kit's.
 *
 * Plain again (the owner, 2026-12-16: "Can we go back to our original doors 360 images? I decided that i no longer
 * like that shader over the door images. This applies to all bitportal doors (accept the cyberspace door. That one is
 * perfect.)"; NSWP docs/backlog/doors-clear-again.md). Plain: the room's doors are glass, still and clear, each full
 * picture drawn as it is and never drawn small; Cyberspace's halls bring each door's full picture near, its soft one
 * only a stand-in until then. The halls' surface is the kit's, glass from its next release. The Cyberspace door is
 * the kit's own and unchanged.
 */
export const DOOR_LOOK: "water" | "plain" = "plain";

/** The surface of a door's window BitPortal makes itself (the room's walls), for the look. */
export const DOOR_SURFACE: "water" | "glass" = DOOR_LOOK === "plain" ? "glass" : "water";

/** Whether Cyberspace's halls bring each door's full picture near, for the look: plain, yes; water, never. */
export const DOOR_SHARPEN: "near" | "never" = DOOR_LOOK === "plain" ? "near" : "never";

/**
 * How small a full picture is drawn to be seen as a soft one is: a soft picture's own ceiling (NSWP-04, `pano-soft`,
 * 256 × 128), so a door with no soft picture looks as one with it does. A flat picture keeps its shape within it.
 */
export const DOOR_SOFT_DRAWN = { width: 256, height: 128 } as const;

/**
 * The look, kept on a door's window: where its full picture has come to show, it is drawn small into the window's soft
 * layer, under the kit's deeper water, and its full layer let go. A drawing of the signed picture, made in memory as it
 * is shown: nothing is stored, and nothing is named as the world's (NSWP-04: a client never names its own copy as the
 * world's). Where the door has a soft picture of its own showing, that stays and the full one is only let go.
 *
 * Asked each frame of every door's window; only a full picture newly put there does anything. Returns whether it did.
 */
export function keepDoorLook(window: THREE.Object3D, drawn: DrawnSmall): boolean {
  if (DOOR_LOOK !== "water") return false;
  const uniforms = ((window as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms;
  const full = uniforms?.pano?.value as THREE.Texture | undefined;
  // Nothing in the full layer: the kit's one shared stand-in, never read.
  if (!full || full.userData.shared || portalPictureShown(window) === null) return false;
  const ownSoft = (portalPictureShown(window, "soft") ?? 0) > 0.001 && !(uniforms?.soft?.value as THREE.Texture | undefined)?.userData.drawnSmall;
  if (!ownSoft) {
    const small = drawn.of(full);
    if (!small) return false;
    setPortalPicture(window, small, { layer: "soft", fade: PORTAL_PICTURE_FADE_S });
  }
  // The full layer let go at once: it was never drawn (it had only just come), and its texture stays its owner's.
  setPortalPicture(window, null, { fade: 0 });
  return true;
}

/** Full pictures drawn small, one for each, kept for the doors that show them; the oldest let go past `most`. */
export interface DrawnSmall {
  of(full: THREE.Texture): THREE.Texture | null;
  /** How many are kept: for tests and trials. */
  readonly size: number;
  dispose(): void;
}

export function drawnSmall(most = 48): DrawnSmall {
  const kept = new Map<string, THREE.Texture>();
  return {
    of(full) {
      const had = kept.get(full.uuid);
      if (had) {
        kept.delete(full.uuid);
        kept.set(full.uuid, had);
        return had;
      }
      const image = full.image as (CanvasImageSource & { width: number; height: number }) | undefined;
      if (!image || !image.width || !image.height || typeof document === "undefined") return null;
      const canvas = document.createElement("canvas");
      const wide = image.width / image.height;
      canvas.width = DOOR_SOFT_DRAWN.width;
      canvas.height = Math.max(1, Math.round(Math.min(DOOR_SOFT_DRAWN.height, DOOR_SOFT_DRAWN.width / wide)));
      const g = canvas.getContext("2d");
      if (!g) return null;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.drawImage(image, 0, 0, canvas.width, canvas.height);
      const small = new THREE.CanvasTexture(canvas);
      small.colorSpace = full.colorSpace;
      // The way up its picture is drawn: a picture decoded flipped already (the kit's, `flipY` false) is copied as it
      // lies; one the upload flips (an image's own) is flipped as it is.
      small.flipY = full.flipY;
      small.wrapS = full.wrapS;
      small.wrapT = full.wrapT;
      small.minFilter = THREE.LinearFilter;
      small.magFilter = THREE.LinearFilter;
      small.generateMipmaps = false;
      small.userData.drawnSmall = true;
      kept.set(full.uuid, small);
      // A window still showing one let go draws it again from its canvas (three uploads a disposed texture anew).
      while (kept.size > most) {
        const [oldest, texture] = kept.entries().next().value as [string, THREE.Texture];
        kept.delete(oldest);
        texture.dispose();
      }
      return small;
    },
    get size() {
      return kept.size;
    },
    dispose() {
      for (const texture of kept.values()) texture.dispose();
      kept.clear();
    },
  };
}

/** The windows of a door's group (a hall's doorway, or a door on the room's wall): every mesh the kit made a window. */
export function windowsOf(group: THREE.Object3D): THREE.Object3D[] {
  const found: THREE.Object3D[] = [];
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && portalPictureShown(o) !== null) found.push(o);
  });
  return found;
}
