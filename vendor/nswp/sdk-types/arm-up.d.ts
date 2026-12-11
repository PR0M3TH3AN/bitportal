/** A point or a way in the room, in metres: `[x, y, z]`, y up. */
export type Vec3 = readonly [number, number, number];
/** A tracked hand, as this test needs it: where its grip is, the way its palm faces, and whether it is busy. */
export interface ArmHand {
    side: "left" | "right";
    at: Vec3;
    /** The way the palm faces, a unit vector. */
    palm: Vec3;
    /** Pressing anything, or holding something of the world's: such a hand doesn't bring the arch up. */
    busy: boolean;
}
/**
 * How near, how much in view and how far turned up a hand must be. A hand that is the arm already is held on to a
 * little less up and a little further (`keep`), so the arch doesn't flicker at the edge.
 */
export declare const ARM_UP: {
    readonly far: 0.7;
    readonly inView: 0.5;
    readonly up: 0.6;
    readonly keep: {
        readonly far: 0.8;
        readonly inView: 0.35;
        readonly up: 0.35;
    };
    /** Seconds a palm is up before the arch comes, and down before it goes. */
    readonly showAfter: 0.3;
    readonly hideAfter: 0.5;
};
/**
 * The arch and the world's tile on the forearm: each 4.5 cm wide, 1 cm apart. At the 45 cm or so a forearm turned up
 * is from the eyes, that is 5.7° across: the floating arch's 15 cm at 75 cm was 11.4°, a pointing target of the same
 * order as the bar's keys.
 */
export declare const ARM_TILE: {
    readonly width: 0.045;
    readonly gap: 0.01;
};
/**
 * The menu opened on the arm: the same horizontal menu with its bar, at 0.5 of its floating size, 12 cm above the
 * forearm and a fifth of the way to the eyes. Floating, it is 1.0 m wide at about 1.05 m: 51° across. On the arm it is
 * 0.5 m wide at about 0.45 m: 58° across, so its text is a little larger in view than the floating menu's, which was
 * sized to be read on a Quest 3S (SHEET_LOOK; docs/plans/headset-menu.md).
 */
export declare const ARM_MENU: {
    readonly scale: 0.5;
    readonly above: 0.12;
    readonly towardEyes: 0.2;
};
/** The line said once, the first time a visitor is in a headset: how to find the menu. */
export declare const FIND_ARM_LINE = "Turn a hand palm up to find your menu.";
/** Where it is kept that it was said, so it is said once. */
export declare const FOUND_ARM = "nswp.console.found-arm";
/** The hand turned palm up this frame, or "": `arm` is the one the arch is on now, held on to more loosely. */
export declare function palmUpNow(hands: readonly ArmHand[], head: Vec3, facing: Vec3, arm: "left" | "right" | ""): "left" | "right" | "";
/**
 * The arch's arm from frame to frame: up a moment and it comes, to the other hand if that one is turned up a moment,
 * down a moment and it goes. `dropped` is true the frame it went: a menu opened on that arm is put away with it.
 */
export declare function createArmKeeper(): {
    frame(dt: number, nowUp: "left" | "right" | ""): {
        arm: "left" | "right" | "";
        dropped: boolean;
    };
    readonly arm: "left" | "right" | "";
    drop(): void;
    reset(): void;
};
