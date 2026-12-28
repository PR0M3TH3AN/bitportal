/**
 * How a hand in a headset finds and presses what is in front of it, on every page of BitPortal's that a headset draws:
 * the kit's `createMenuAim` (kit 0.179.0), as in its own worlds. What is lit is what a press presses; a short line and a
 * dot say so; a press just beside a button of a menu is that button's, never one that leaves, allows, deletes or pays;
 * near an open menu they show the way to it. The owner, 2026-12-21: "they should be there when the user needs them and
 * gone when they are not needed or might get in the way".
 *
 * Here is only what a page has to add: which hands there are, and the pointer drawn over the crossing's card.
 */
import * as THREE from "three";
import { createMenuAim, MENU_AIM } from "nswp-sdk/three";

export type AimedMenus = Parameters<typeof createMenuAim>[1];
type MenuAim = ReturnType<typeof createMenuAim>;
export type MenuSeen = ReturnType<MenuAim["update"]>;
export type MenuOn = NonNullable<MenuSeen["on"]>;
type Frame = Parameters<MenuAim["update"]>[3];

/** What a trial reads: the hand whose line is drawn, or null; whether any of it shows and what it says; where the dot is, and whether the line does. */
export interface PointerSeen {
  hand: number | null;
  shown: boolean;
  says: MenuSeen["says"];
  dot: number[];
  line: boolean;
}

export interface HandAim {
  /** Kept in sight where a crossing hides the rest of the scene: its card is pressed too. */
  readonly group: THREE.Group;
  /** What this ray is on of the kit's, or the button just beside it: asked where a trigger is let go, before the world. */
  pick(raycaster: THREE.Raycaster): MenuOn | null;
  press(on: MenuOn): void;
  /** This hand's trigger went down. True where it is on a key: typed now, and this press is nobody else's (kit 0.182.0). */
  down(raycaster: THREE.Raycaster, hand: number): boolean;
  /** Let go, as a press. True where it began on the keyboard: asked before `pick`. */
  up(raycaster: THREE.Raycaster, hand: number): boolean;
  /** It ended, whatever came of it. */
  drop(hand: number): void;
  /** Once a frame, in a headset. */
  update(dt: number, camera: THREE.Camera, frame: Frame): MenuSeen;
  /** No headset: gone at once. */
  hide(): void;
  seen(): PointerSeen;
}

/**
 * How long a hand keeps the line on an empty place of the menu while the other is on a button, in seconds. The kit's own
 * figure, 0.4, is shorter than an arm's sway off a button and back: with both hands at the menu the line went from one to
 * the other 32 times in 20 seconds (trials/hand-pointer.mjs, 2026-12-24). A press or a clear movement of the other hand
 * still takes it at once. Set in the kit's own figures until a kit has it: then this goes.
 */
export const KEEPS_S = 1.5;
(MENU_AIM as { keepsS: number }).keepsS = KEEPS_S;

type Hand = THREE.Object3D<{ selectstart: object; selectend: object; connected: { data?: { handedness?: XRHandedness } }; disconnected: object } & THREE.Object3DEventMap>;

export function createHandAim(scene: THREE.Object3D, hands: readonly THREE.Object3D[], menus: AimedMenus): HandAim {
  const aim = createMenuAim(scene, menus);
  const known = hands.map((hand, i) => {
    const at = { hand: i, down: false, side: "" as XRHandedness | "" };
    const on = hand as Hand;
    on.addEventListener("selectstart", () => void (at.down = true));
    on.addEventListener("selectend", () => void (at.down = false));
    on.addEventListener("connected", (e) => void (at.side = e.data?.handedness ?? ""));
    on.addEventListener("disconnected", () => void Object.assign(at, { down: false, side: "" }));
    return at;
  });
  const part = (name: string) => aim.pointer.group.getObjectByName(name)!;
  let last: MenuSeen | null = null;
  return {
    group: aim.pointer.group,
    pick: aim.pick,
    press: aim.press,
    down: aim.down,
    up: aim.up,
    drop: aim.drop,
    update(dt, camera, frame) {
      // The kit draws its card after everything it keeps in sight, over the dot: a group's order comes before its
      // meshes', so while the card is up the pointer is drawn last.
      aim.pointer.group.renderOrder = menus.crossing?.boards().length ? 1 : 0;
      // A hand that isn't tracked or shown points at nothing. The rest from where they are this frame, not the last one drawn.
      const there = known.filter((h) => hands[h.hand]!.visible);
      for (const h of there) hands[h.hand]!.updateWorldMatrix(true, false);
      return (last = aim.update(dt, camera, there, frame));
    },
    hide() {
      last = null;
      aim.hide();
    },
    seen() {
      const shown = aim.pointer.group.visible;
      return { hand: last?.says ? last.hand : null, shown, says: last?.says ?? null, dot: part("nswp-press-dot").getWorldPosition(new THREE.Vector3()).toArray(), line: shown && part("nswp-press-line").visible };
    },
  };
}

/** The light tick as a hand arrives on a button, by the kit's own figures. */
export const tickBy = (pulse: (hand: number, strength: number, ms: number) => void) => (hand: number): void => pulse(hand, MENU_AIM.tick[0], MENU_AIM.tick[1]);
/** And the firmer one as a key of the keyboard goes down. */
export const pressedBy = (pulse: (hand: number, strength: number, ms: number) => void) => (hand: number): void => pulse(hand, MENU_AIM.pressed[0], MENU_AIM.pressed[1]);
