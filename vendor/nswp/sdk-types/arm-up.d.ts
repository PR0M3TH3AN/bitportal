/** A point or a way in the room, in metres: `[x, y, z]`, y up. */
export type Vec3 = readonly [number, number, number];
/** A tracked hand, as this test needs it: where its grip is, the way its palm faces, and whether it is busy. */
export interface ArmHand {
    side: "left" | "right";
    at: Vec3;
    /** The way the palm faces, a unit vector. */
    palm: Vec3;
    /**
     * Pressing anything, or a moment after (`createHandsInUse`), pointing at the menu, or holding something of the
     * world's: such a hand doesn't bring the arch up, nor take it from the other hand.
     */
    busy: boolean;
}
/**
 * How near, how much in view and how far turned a hand must be: its palm up (`up`, of the palm's way, straight up being
 * 1), or the back of its wrist to the eyes (`back`, straight at them being 1: held thumb up with the back of the hand
 * seen, the owner's drawing, about 0.4 to 0.6; a watch checked, 0.8 or more), or the inside of it (`inside`: held
 * further, since a hand held naturally a little to the left of the eyes, palm in, is about 0.4 that way). A hand that
 * is the arm already is held on to more loosely (`keep`, either face), so the arch doesn't flicker at the edge, and the
 * menu stays as the forearm is turned from palm up to be read.
 */
export declare const ARM_UP: {
    readonly far: 0.7;
    readonly inView: 0.5;
    readonly up: 0.6;
    readonly back: 0.5;
    readonly inside: 0.75;
    readonly keep: {
        readonly far: 0.8;
        readonly inView: 0.35;
        readonly up: 0.35;
        readonly back: 0.35;
        readonly inside: 0.35;
    };
    /** Seconds a palm is up before the arch comes, and down before it goes. */
    readonly showAfter: 0.3;
    readonly hideAfter: 0.5;
    /**
     * Seconds a hand counts as busy after it pressed, or after its ray was last on the menu, the arch or the world's
     * tile: so a hand pressing the menu doesn't take it to its own arm (BitPortal, 2026-12-16: the right hand pressed a
     * row, its wrist turned to the eyes; the left palm turned down, and the menu went to the right wrist and stayed open).
     * Longer than `hideAfter`: the menu on the wrist goes with the forearm as it falls, so the ray leaves it at once, and
     * the arm must have gone before the hand counts as free (at 0.5 s the two raced, and the hand took it in the trial).
     */
    readonly heldAfter: 1;
    /** How far from a hand's grip a ray may start and still be that hand's, in metres. */
    readonly rayFrom: 0.2;
};
/**
 * The arch and the world's tile on the forearm: each 3.1 cm wide, 1 cm apart, as the owner set them by hand
 * (2026-12-21; 4.5 cm before). At the 45 cm or so a forearm turned up is from the eyes, that is 3.9° across. What a ray
 * can press is as large as it was, `press` wide about each one's middle and not drawn; where the two areas meet, the
 * tile whose middle is nearer has it.
 */
export declare const ARM_TILE: {
    readonly width: 0.031;
    readonly gap: 0.01;
    readonly press: 0.045;
};
/**
 * The menu opened on the arm: the same horizontal menu with its bar, at 0.26 of its floating size, so 0.26 m wide, about
 * the forearm's length (the owner's drawing, 2026-12-11; set by hand 2026-12-21, 0.3 before), lying flat beside the
 * forearm in its own plane, within 1.5° (`armPlace`). At the 40 to 50 cm a forearm turned to the eyes is from them,
 * that is 29° to 36° across: its words about six tenths the size of the floating menu's. `above` and `towardEyes` are what an engine script before version 30 placed
 * it by (12 cm above the forearm, a fifth of the way to the eyes); `hands()` now answers `armPlace` instead.
 *
 * Opened before a hand's pose is tracked (the first frames after a crossing, 2026-12-16: "The menus got very large"),
 * it is drawn at this size `ahead` of the eyes and `below` them, about where a forearm turned up holds it, until a
 * forearm is there to put it on. `waitS`: how long a session with no hand or controller at all is taken for one whose
 * hands haven't come yet; after that, nothing having come, the menu is a floating one (gaze and pinch).
 */
export declare const ARM_MENU: {
    readonly scale: 0.26;
    readonly above: 0.12;
    readonly towardEyes: 0.2;
    readonly ahead: 0.45;
    readonly below: 0.14;
    readonly waitS: 4;
};
/**
 * The menu stays with the arm (the owner, 2026-12-28: "i like when the large panel is open connected to the arm and not
 * floating in space"). Something that opens it while no wrist is up waits there for one: `line` says so once it has waited
 * `sayAfterS`, so never to somebody whose arm is just coming up, and after `forS` seconds nothing waits any more. On the
 * arm, the menu stands still from the pull of the other hand's trigger to its release, `stillS` at the most.
 */
export declare const ON_THE_WRIST: {
    readonly line: "It's on your wrist.";
    readonly sayAfterS: 0.6;
    readonly forS: 20;
    readonly stillS: 1;
};
/**
 * The forearm, from a hand's grip (docs/backlog/headset-menu-on-the-arm.md, "Where it sits, from the owner's Quest").
 * In WebXR's grip space, which the artist's hands are authored in (packages/sdk/assets/hands): x runs across the palm,
 * out of the left palm and into the right; the fingers close round z, and -z is the way the thumb points, as a sword
 * held in the fist would; the wrist is 5.6 cm along +y from the grip and 3.8 cm toward the back of the hand. The
 * forearm runs from the wrist back along the controller's ray, which Meta lines up with it: in a Quest's grip space
 * (its grip turned 45° down from its ray) that is 0.70 of +y and 0.70 of +z, a little toward the back of the hand.
 * Until 2026-12-11 the kit started from the grip and went 10 cm along +z: that put the arch below the knuckles, on the
 * controller's underside (the owner's Quest 3S, in BitBrowser), and pulled the menu toward the face.
 *
 * Everything on the arm lies in the forearm's own plane, on the face of it the eyes see (the back of the wrist, or
 * the inside of it turned up), and turns with the forearm's roll, like a screen strapped along the arm: never turned
 * to the eyes (the owner, 2026-12-11: "it should be aligned with the arm. Not angled to the face").
 */
export declare const FOREARM: {
    /** The wrist from the grip, in the grip's own space: toward the back of the hand (against `palm`), along y, along z. */
    readonly wrist: {
        readonly back: 0.021;
        readonly y: 0.0335;
        readonly z: 0.0335;
    };
    /** The way up the forearm from the wrist, in the grip's own space: against `palm`, along y, along z. */
    readonly elbow: {
        readonly back: 0.122;
        readonly y: 0.702;
        readonly z: 0.702;
    };
    /**
     * The arch, a watch face just behind the wrist: this far up the forearm from the wrist, and this far off its
     * middle, on the face seen.
     */
    readonly tiles: {
        readonly up: 0.0805;
        readonly off: 0.035;
    };
    /**
     * The menu, beside the forearm on its edge that is up as the eyes see it (the owner's drawing: up and away from the
     * arm), its bar along that edge and the sheet beyond it, so its words are upright: the middle of its lower edge this
     * far up the forearm from the wrist (`along`), this far from the forearm's middle toward that edge (`edge`, past
     * half a forearm's width), and this far off its middle on the face seen (`lift`: with the turns, about as high as the
     * arch, as the owner set it on 2026-12-22). Then two turns, in degrees, the same on both arms: `around`, the whole menu round the forearm as one piece, about the
     * line up it through the wrist, from the face seen (0) toward the edge the menu is on (90); and `tip`, about its own
     * right through the middle of its lower edge, its top edge toward the eyes.
     */
    readonly menu: {
        readonly along: 0.103;
        readonly edge: 0.031;
        readonly lift: 0.0265;
        readonly around: -13;
        readonly tip: -11.5;
    };
    /**
     * The open menu on the edge toward the hand that presses (the little finger's with the palm up, the thumb's with the
     * back up; docs/backlog/arch-covered-by-the-menu.md): its bar's keys stood before the arch and the world's tile, which
     * only the eyes saw free. There it is slid along the forearm toward the hand, until its bar ends this far up it from
     * the wrist (`end`), and stands this much farther out (`out`), so that the fingers don't cover the bar. Measured with
     * one to six keys: the least with both buttons free and every key seen. Not where the menu stands up over the arm
     * rather than beside it (its up more than `over` upward): slid there, it would be behind the hand.
     */
    readonly aside: {
        readonly end: 0.008;
        readonly out: 0.045;
        readonly over: 0.55;
    };
    /**
     * How far past edge-on the other face must be turned to the eyes before everything moves to it; and how far the
     * other edge must be seen above the one the menu is on before it moves there.
     */
    readonly turnOver: 0.2;
};
/** A grip, as `armPlace` needs it: where it is, the way its palm faces (unit), and its own z axis (unit). */
export interface ArmGrip {
    at: Vec3;
    palm: Vec3;
    z: Vec3;
}
/** Which face of the forearm the eyes see: the back of the wrist (a watch's side), or the inside of it. */
export type ArmFace = "back" | "inside";
/** Which edge of the forearm the menu is beside: its thumb's, or its little finger's. */
export type ArmEdge = "thumb" | "little";
/** What `armPlace` keeps from one frame to the next, so that neither the face nor the edge flickers. */
export interface ArmKept {
    seen: ArmFace;
    edge: ArmEdge;
    /** While the menu is open: how wide the bar is that it was slid aside for (`FOREARM.aside`), or 0 where it wasn't. */
    aside?: number | null;
    /** Of an arm that may use all four sides (`allRound`): whether it was on one of the two narrow ones. */
    sideways?: boolean;
}
/** Where the arch and the menu go on a forearm, in the room. Every way is a unit vector. */
export interface ArmPlace {
    /** The wrist, and the way up the forearm from it, toward the elbow. */
    wrist: Vec3;
    elbow: Vec3;
    /** The face of the forearm the eyes see (`seen`): the way out of it, square to the forearm. */
    top: Vec3;
    seen: ArmFace;
    /** Across the forearm, in its plane, toward the edge the menu is beside (`edge`): up, as the eyes see it. */
    out: Vec3;
    edge: ArmEdge;
    /** As in `ArmKept`: null while no menu is open. */
    aside: number | null;
    /** Given `allRound`: they are on a narrow side of the forearm, toward the thumb or the little finger (`top` says which way). */
    sideways?: boolean;
    /** Where the arch goes, and where the world's tile goes beside it, toward the elbow. */
    tiles: Vec3;
    world: Vec3;
    /**
     * The arch's own ways, and the world's tile's: flat on the face seen (`face` is `top`), its up `out`, as a watch
     * face is read.
     */
    arch: {
        right: Vec3;
        up: Vec3;
        face: Vec3;
    };
    /**
     * The menu lying beside the forearm in its plane (the owner's drawing, 2026-12-11): flat on the face seen, its
     * bar along the forearm's edge that is up as seen and its sheet beyond, its words upright. `foot` is the middle of
     * its lower edge: a world puts its own menu there, its lower edge along `right`. Then its right (along the
     * forearm), its up (`out`), and its face (`top`).
     */
    menu: {
        foot: Vec3;
        right: Vec3;
        up: Vec3;
        face: Vec3;
    };
}
/**
 * Where the arch and the menu go on the forearm of the hand whose grip this is, seen from `head`. The same in every
 * world: console.ts places by it, and `hands()` answers it to an engine. `was` is what it chose last frame (`seen`
 * and `edge`): the other face is taken only once it is turned `turnOver` past edge-on to the eyes, and the other edge
 * once it is seen that much higher, so nothing flickers between them; on the other face the edge is chosen
 * afresh. Which face and which edge are the only things the eyes choose: the plane and its turn are the forearm's.
 *
 * `bar`, while the menu is open, is how wide its bar is on the arm, in metres (0 without one). Whether the menu is slid
 * aside, and for how wide a bar, is settled as it opens or changes sides, and kept: it never slides under a press.
 *
 * `allRound`, for an arm the other hand reached for (`createPointedArm`): it may be held any way, so all four sides of the
 * forearm count and not only its two broad ones, which both stand edge-on to the eyes with the thumb up. What is on it lies
 * as flat on that side as it does on the broad ones.
 */
export declare function armPlace(grip: ArmGrip, side: "left" | "right", head: Vec3, before?: ArmKept, bar?: number, allRound?: boolean): ArmPlace;
/**
 * A bare hand's wrist, as WebXR's hand tracking gives it (the joint `wrist`): where it is, and its own y and z axes (unit).
 * Its z points up the forearm, away from the fingers; its y out of the back of the hand; its x toward the thumb on a left
 * hand, and away from it on a right one.
 */
export interface ArmWrist {
    at: Vec3;
    y: Vec3;
    z: Vec3;
}
/**
 * From a bare hand's wrist joint to the point on the forearm's middle that `armPlace` measures from: metres up the forearm,
 * toward the back of the hand, and toward the thumb. COMPUTED, NOT MEASURED, and to be set on a headset. The joint is the
 * middle of the wrist, so nothing to either side; and that point is 5.6 mm farther up the forearm than the wrist of the
 * artist's hand on a controller (`FOREARM`: both in the grip's own space, their distance along `elbow`).
 */
export declare const WRIST_JOINT: {
    readonly up: 0.0056;
    readonly back: 0;
    readonly thumb: 0;
};
/**
 * The grip a controller would have on the forearm of this bare hand, for `armPlace` and `palmUpNow`. A bare hand's own grip
 * won't do: a controller's is turned 45° from the forearm it is held by, and a bare hand's isn't (iwer's hands, recorded on
 * a Quest: placed by it, everything on the arm is 45° off the forearm, toward the little finger). The joint turns with the
 * hand, so a bent wrist turns what is on the arm a little too, as it does with a controller.
 */
export declare function armGripFromWrist(wrist: ArmWrist, side: "left" | "right"): ArmGrip;
/** The line said once, the first time a visitor is in a headset: how to find the menu. */
export declare const FIND_ARM_LINE = "Look at your wrist, as at a watch, or turn a hand palm up, to find your menu.";
/** Where it is kept that it was said, so it is said once. */
export declare const FOUND_ARM = "nswp.console.found-arm";
/**
 * The hand turned palm up, or with a face of its wrist to the eyes, this frame, or "": `arm` is the one the arch is
 * on now, held on to more loosely.
 */
export declare function palmUpNow(hands: readonly ArmHand[], head: Vec3, facing: Vec3, arm: "left" | "right" | ""): "left" | "right" | "";
/**
 * When a hand reaches for the other's wrist (the owner, 2026-12-30: "if one arm gets close enough to activate the pointer
 * for the other arms wrist arch, the arch should appear on the wrist. Regardless of if it was turned correctly"): this
 * near to where the arch would be, in metres, and pointing within so many degrees of its edge, the same as the way to an
 * open menu shows from (`MENU_AIM.near`). `keep`: held on to more loosely, so that nothing flickers at the edge. `afterS`:
 * long enough that a hand passing by brings nothing, too short to be felt. `stick`: a hand pushing its stick further than
 * this is walking or choosing where to step, and reaches for nothing.
 */
export declare const ARM_POINT: {
    readonly near: 0.45;
    readonly off: 15;
    readonly afterS: 0.1;
    readonly stick: 0.5;
    readonly keep: {
        readonly near: 0.6;
        readonly off: 25;
    };
};
/** A hand, as `createPointedArm` needs it. */
export interface PointingArmHand extends ArmHand {
    /** Its grip's own z axis, for `armPlace`; null where it isn't known: the grip stands for the wrist then. */
    z: Vec3 | null;
    /** Where its ray starts and the way it goes (unit), or null for a hand that points nowhere. */
    ray: {
        at: Vec3;
        toward: Vec3;
    } | null;
    /** It holds something: it never brings the arch, nor gets it this way. */
    holds: boolean;
    /** It is pressing, or pushing its stick, now: nothing begins with it, and what is there stays. */
    pressing: boolean;
}
/**
 * The arm the arch is on because the other hand reaches for it, however it is turned. Asked before `palmUpNow` each frame;
 * its answer goes to the arm's keeper with `atOnce`. `menu`: "away" also while it waits out of sight for an arm, "arm" on
 * the arm, "front" where it stands before the eyes or keeps its own arm: nothing comes to a wrist then.
 *
 * `round`: the arm that has it (this frame's `arm`, or the one given) got it like this, so
 * `armPlace` is asked with all four sides of the forearm for as long as that arm has it.
 *
 * It never takes the arch from an arm that has it. A menu opened on an arm that got the arch like this stays there while
 * that arm is near and in view, turned or not (`stays`); opened on a wrist turned up, it goes by that rule as ever.
 */
export declare function createPointedArm(): {
    frame(dt: number, hands: readonly PointingArmHand[], head: Vec3, facing: Vec3, arm: "left" | "right" | "", menu: "away" | "arm" | "front"): {
        arm: "left" | "right" | "";
        by: "left" | "right" | "";
        round: boolean;
    };
    reset(): void;
};
/**
 * Which hands count as busy, kept a moment (`ARM_UP.heldAfter`) after they last pressed or pointed at the menu: a hand
 * that is using the menu never takes it to its own arm, though the menu's own arm keeps it as before (`palmUpNow`).
 * `frame` moves its clock on; `use` says a hand is pressing or pointing at it now.
 */
export declare function createHandsInUse(): {
    frame(dt: number): void;
    use(side: "left" | "right"): void;
    busy(side: "left" | "right"): boolean;
    reset(): void;
};
/** The hand whose grip a ray starts nearest, within `ARM_UP.rayFrom`; or "" (a ray from the eyes: gaze and pinch). */
export declare function rayHand(from: Vec3, hands: readonly {
    side: "left" | "right";
    at: Vec3;
}[]): "left" | "right" | "";
/**
 * The arch's arm from frame to frame: up a moment and it comes, to the other hand if that one is turned up a moment,
 * down a moment and it goes. `dropped` is true the frame it went: a menu opened on that arm is put away with it.
 * `atOnce`: the arm is there without the moment's wait, where none is yet (`createPointedArm`, which has waited its own).
 */
export declare function createArmKeeper(): {
    frame(dt: number, nowUp: "left" | "right" | "", atOnce?: boolean): {
        arm: "left" | "right" | "";
        dropped: boolean;
    };
    readonly arm: "left" | "right" | "";
    take(side: "left" | "right"): void;
    drop(): void;
    reset(): void;
};
