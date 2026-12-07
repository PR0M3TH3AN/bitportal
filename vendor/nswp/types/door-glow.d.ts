/**
 * A door's light from its own picture (docs/plans/door-glow-from-its-picture.md; the owner, 2026-12-05: "can the glow
 * of light from the doors be colored by the average sample of the 360 image?"): the average colour of the far room in
 * a door's picture, lifted to a light colour, so the room's light seems to fall round the door. Pure, so every engine
 * that draws a door can take the same colour from the same numbers.
 */
/** The lift: never dark, a dim colour never muddy, and a near-grey picture a soft white. */
export declare const DOOR_GLOW: {
    /** Lightness becomes `base + share × its own`. */
    readonly lightness: {
        readonly base: 0.55;
        readonly share: 0.25;
    };
    /** Saturation becomes its own × `times`, at least `least` and at most `most`… */
    readonly saturation: {
        readonly times: 1.4;
        readonly least: 0.35;
        readonly most: 0.9;
    };
    /** …except under `grey`: a near-grey picture keeps its own, and glows a soft white. */
    readonly grey: 0.08;
};
/**
 * The light colour a door takes from its picture's average, given in linear light (0 to 1 each): `"#rrggbb"`. Null for
 * anything that isn't three numbers.
 */
export declare function doorGlowOf(average: readonly number[]): string | null;
