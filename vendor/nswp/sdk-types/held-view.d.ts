/**
 * Where a held thing sits in a flat screen's view, at a desk and on a phone alike (docs/plans/games-with-items.md,
 * step 6): placed by **shares of the view** (so far across, so far down), and set no nearer than keeps it within a
 * share of the view's width and height, so it is in the same corner and about the same size on every screen. The
 * playground's way (nswp-agents, `src/embed/held-view.ts`, D177), with its hold (D178): seen from behind, low to the
 * right and near, turned in only a little, its grip running off the foot of the view where the hand holding it would
 * be. What is on its near side (a clip) shows because it is placed off to the right and near, not because it is
 * turned: turned in far enough to show a clip, a thin grip showed flat on, like a card (D178).
 *
 * And clear of what the visitor presses: the kit's bar, and on a touch screen the thumb buttons. It moves the least it
 * can, across first, then up.
 *
 * Plain arithmetic: whoever draws hands in the camera's field of view, the view's shape and size, and what covers
 * it, and puts the thing where this says.
 */
/** How a thing is held in view: where its middle is, how it is turned, and how much of the view it may take. */
export interface ViewHold {
    /** Its middle, as shares of the view: 0 the left edge to 1 the right; 0 the top to 1 the foot. */
    across: number;
    down: number;
    /** Metres in front of the eye, at the least. */
    depth: number;
    /** The most of the view's width, and of its height, it may take: a narrow view sets it farther off. */
    widest: number;
    tallest: number;
    /** Its turn, radians about x, y and z: in toward the middle (y), a little tipped (x) and canted (z). */
    turn: [number, number, number];
    /**
     * How far its near end may run past the eye and out of the picture, in metres, for a long thing at the shoulder. Then
     * `widest` and `tallest` don't hold it off. Without it, all of its near end is kept in front of the eye.
     */
    past?: number;
}
/**
 * At the hip, from behind: low in the right-hand corner and near, turned in 0.07 of a radian so it points where the
 * sight in the middle does, its grip off the foot of the view (D178, measured in the playground's yard).
 */
export declare const HELD_HOLD: ViewHold;
/**
 * A long gun at the shoulder (the owner, 2026-12-29: far too small, not placed right; after S.T.A.L.K.E.R., F.E.A.R. and
 * Call of Duty 4). Its muzzle comes just below and right of the middle, its body is large beside it, and its stock runs
 * past the eye, out at the foot and the right of the picture, where a shoulder has it. `HELD_HOLD` keeps the whole of a
 * thing in front of the eye, which sets a rifle more than twice as far off as one is held.
 */
export declare const HELD_HOLD_SHOULDER: ViewHold;
/** From how long a thing with a sight or a muzzle is held at the shoulder, in metres: a rifle, not a pistol. */
export declare const SHOULDER_LONG = 0.6;
/** Whether a described thing is held at the shoulder: long, and something to aim. */
export declare const atShoulder: (described: {
    size?: readonly number[];
    aim?: unknown;
    muzzle?: unknown;
} | null | undefined) => boolean;
/**
 * The middle of its counter's card, in its own space. Over its top; of a gun at the shoulder that is right by the ring, so
 * there it is out to the right of the gun and low, on a narrow view as far as that reaches (`aspect`: wide over tall).
 */
export declare const heldCounter: (size: {
    tall: number;
}, aspect?: number | null) => [number, number, number];
/**
 * Held with a touch screen's stick and buttons up, the phone upright (docs/plans/intent-in-every-mode.md, section 5;
 * step 6's pictures, 2026-12-02): low and right of the middle, its grip off the foot of the view, no more than 0.38 of
 * the view's height, and across 0.59, not the plan's 0.6, the most that keeps 8 px clear of Fire on a phone 390 wide.
 * On its side a phone is held as at a desk (`HELD_HOLD`).
 */
export declare const HELD_HOLD_TOUCH: ViewHold;
/** A thing's size as it is held: metres across (its box's x), base to top (y), and front to back (z). */
export interface HeldSize {
    wide: number;
    tall: number;
    long: number;
}
/** An item's box, `[x, y, z]` in metres, as held. */
export declare const heldSize: (size: readonly number[]) => HeldSize;
/** How wide and tall a thing looks, turned as it is held (its box's shadow on the view), in metres. */
export declare function shownSize(size: HeldSize, turn: readonly number[]): {
    wide: number;
    tall: number;
};
/** The view: its field of view top to foot (degrees), and its width over its height. */
export interface HeldViewShape {
    fov: number;
    aspect: number;
}
/**
 * Where to put a held thing's middle in front of the eye, in the camera's own space (x to the right, y up, -z ahead),
 * and how far off that is.
 */
export declare function placeInView(view: HeldViewShape, hold: ViewHold, size: HeldSize): {
    x: number;
    y: number;
    z: number;
    depth: number;
};
/** Where a place in the camera's own space falls on the view, as shares of it (the other way round, for a check). */
export declare function shareOfView(view: HeldViewShape, p: {
    x: number;
    y: number;
    z: number;
}): {
    across: number;
    down: number;
};
/** The box a held thing takes on the view, in shares of it: its left, top, right and foot. */
export declare function heldBox(view: HeldViewShape, hold: ViewHold, size: HeldSize): {
    left: number;
    top: number;
    right: number;
    foot: number;
};
/** Something over the view a held thing keeps clear of, in the page's pixels. */
export interface HeldCover {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** The least room kept between a held thing and what is pressed, in pixels. */
export declare const HELD_CLEAR = 8;
/**
 * The hold moved the least it can so the thing is clear of each of `covers` (the bar, the thumb buttons), on a view
 * `width` by `height` pixels: first across, away from what it meets and no further than keeps it on the view, and
 * where that won't do (on a phone, the thumb buttons fill the corner and the bar the whole foot), up, above them.
 * What is below the foot of the view is never in the way: a grip running off it is meant.
 */
export declare function clearOf(view: HeldViewShape & {
    width: number;
    height: number;
}, hold: ViewHold, size: HeldSize, covers: readonly HeldCover[]): ViewHold;
/**
 * The most a held thing is moved up to keep what matters on it clear of what is pressed, as a share of the view's
 * height. It is never moved further towards the middle of the view than this: where that isn't enough (a small or
 * short view), it is drawn smaller instead, down to `HELD_SMALLEST` of its size (the owner chose the low place,
 * 2026-12-03: "like cyberspace for the gun position").
 */
export declare const HELD_NUDGE_MOST = 0.06;
/** The smallest a held thing is drawn to keep what matters on it clear: a share of its size where it is held. */
export declare const HELD_SMALLEST = 0.6;
/** A point of a held thing, in its own space as the kit draws it: stood on the middle of its base, pointing to -z. */
export type HeldPart = readonly [number, number, number];
/**
 * Where a point of a held thing falls on the view, as shares of it, held by `hold`: its base in the place
 * `placeInView` gives its middle, turned by the hold's turn (x, then y, then z, as three.js turns a thing).
 */
export declare function partOnView(view: HeldViewShape, hold: ViewHold, size: HeldSize, part: HeldPart): {
    across: number;
    down: number;
};
/**
 * The hold moved the least it can so the parts of a held thing that matter (its sight, its muzzle, its counter) are
 * clear of each of `covers` (the bar, the thumb buttons, a client's bar above the world), on a view `width` by
 * `height` pixels. The rest of it may run behind them: a grip off the foot of the view, behind the bar, is meant.
 *
 * Up first, by no more than `HELD_NUDGE_MOST` of the view's height; where that won't do, smaller, down to `HELD_SMALLEST`
 * of its size, its highest part kept where that most put it, so the rest draws in towards it. Nothing of it reaches
 * further towards the middle of the view than that.
 */
export declare function clearParts(view: HeldViewShape & {
    width: number;
    height: number;
}, hold: ViewHold, size: HeldSize, parts: readonly HeldPart[], covers: readonly HeldCover[]): ViewHold;
