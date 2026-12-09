/**
 * The look of the controls kit: a handful of values every part of it draws
 * from, on a flat screen and in a headset alike.
 *
 * Three sources, weakest first: the kit's defaults, what a world asks for
 * (its own accent, say), and what the visitor chose. The visitor wins, because
 * the controls are theirs to read. Their choice is kept in this browser, for
 * this site. The size of their text, whether things move and which wrist
 * also go with them to the next world (settings.ts); the colours don't,
 * since those belong to each place.
 */
export interface UiTheme {
    /** The light the controls are drawn in. */
    accent: string;
    /** Text. */
    ink: string;
    /** What panels are made of. Drawn part see-through. */
    glass: string;
    /** For things that end or leave. */
    warn: string;
    /** Whether things move when they open and close. */
    motion: boolean;
    /** Size of text and controls, 1 being normal. */
    scale: number;
    /** Which wrist carries the console in a headset, where a hand is tracked. */
    wrist: "left" | "right" | "off";
}
export declare const DEFAULT_THEME: UiTheme;
/** Ready-made accents a visitor can pick from. The first is the default. */
export declare const UI_PRESETS: {
    id: string;
    label: string;
    accent: string;
}[];
/** Keep only values that are what they claim to be: this is read back from storage, and from a world's own settings. */
export declare function cleanTheme(input: unknown): Partial<UiTheme>;
export declare function loadVisitorTheme(): Partial<UiTheme>;
export declare function saveVisitorTheme(theme: Partial<UiTheme>): void;
export declare function resolveTheme(world?: Partial<UiTheme>, visitor?: Partial<UiTheme>): UiTheme;
/** "#rrggbb" as "r, g, b", for building see-through colours. */
export declare function rgb(hex: string): string;
/** The four colours a world asks of the kit: what it says to a client above it (`{ nswp: "look" }`). */
export type WorldColours = Pick<UiTheme, "accent" | "ink" | "glass" | "warn">;
/** How far apart text and the glass behind it must be (WCAG's contrast ratio): ink 4.5, the accent and warn 3. */
export declare const LOOK_CONTRAST: {
    readonly ink: 4.5;
    readonly accent: 3;
    readonly warn: 3;
};
/** WCAG's contrast ratio between two six-digit hex colours, 1 to 21. */
export declare function contrastRatio(a: string, b: string): number;
/** `a` mixed `t` of the way to `b`, as six-digit hex. */
export declare function mixHex(a: string, b: string, t: number): string;
/** `colour` moved toward white or black, whichever the glass is farther from, until it reads on the glass. */
export declare function readableOn(colour: string, glass: string, floor: number): string;
/**
 * A world's `{ nswp: "look", accent, ink, glass, warn }` (protocol/02-doors.md, "A client that keeps the screen")
 * as the colours a client draws its own bar, menu and panels in while that world is shown: each six-digit hex or
 * the word is refused whole (null), and each is kept readable on the glass (`LOOK_CONTRAST`: too dark an accent on
 * dark glass is lightened). Only those four: nothing else of the world's is taken. Hand them to the client's
 * controls as the world's ask (`controls.setTheme(colours)`, not kept), under which the visitor's own choice of
 * colours still wins.
 */
export declare function coloursFromLook(word: unknown): WorldColours | null;
