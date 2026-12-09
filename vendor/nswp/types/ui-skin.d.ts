/**
 * A world's skin for the visitor's console (protocol/11-the-visitors-console.md, "A world's skin";
 * docs/plans/worlds-skin-their-ui.md). A world says how much of the client's HUD is drawn and how it looks, as plain
 * data, in its world.json as `ui` and from its page (`controls.setSkin`). The kit draws it at a desk, on a phone and in
 * a headset, and a client that keeps the screen draws its own bar and menu over the world in it (NSWP-02, "A client
 * that keeps the screen").
 *
 *   "ui": {
 *     "hud": "restyled",
 *     "skin": { "accent": "#7cf0c8", "corners": "square", "type": "mono", "bar": "top",
 *               "pieces": { "meters": { "accent": "#ff5a36" } } },
 *     "mark": { "corner": "top-right", "dim": 0.6 }
 *   }
 *
 * Nothing in it is run or fetched: the types are system font stacks (`UI_TYPE_STACKS`), and the icons the kit's own
 * sets. The visitor's own size, motion and contrast still apply on top of it, and the way back to the client (the
 * mark, the summons) is never the world's to take.
 */
/** How much of the client's HUD is drawn, and in what. */
export type UiHud = "full" | "restyled" | "own";
export type UiCorners = "round" | "soft" | "square";
export type UiType = "sans" | "mono" | "narrow" | "serif";
/** The kit's icons drawn as they are, or with a heavier line: one set of drawings, two weights. */
export type UiIcons = "line" | "bold";
export type UiBarSide = "bottom" | "top";
/** The client's pieces a skin may style one by one. */
export type UiPiece = "bar" | "console" | "panels" | "prompts" | "meters";
export type UiMarkCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
/** What may be said of the whole HUD or of one piece of it. Each is left out where the world said nothing of it. */
export interface UiLook {
    accent?: string;
    ink?: string;
    glass?: string;
    warn?: string;
    corners?: UiCorners;
    type?: UiType;
    icons?: UiIcons;
    /** Multiplied by the visitor's own size, never in place of it. */
    size?: number;
}
export interface UiSkin extends UiLook {
    /** Where the bar sits at a desk and on a phone. In a headset it is on the wrist either way. */
    bar?: UiBarSide;
    /** Any of the look's fields for one piece only, over the skin's own. */
    pieces?: Partial<Record<UiPiece, UiLook>>;
}
/** A world's `ui`, as the kit takes it. */
export interface UiSpec {
    hud: UiHud;
    skin: UiSkin;
    /** The mark that always opens the client's console: where it sits while the HUD is the world's own, and how faint. */
    mark: {
        corner: UiMarkCorner;
        dim: number;
    };
}
/** Every word and bound a world's `ui` is held to. */
export declare const UI_SKIN: {
    readonly huds: readonly UiHud[];
    readonly corners: readonly UiCorners[];
    readonly types: readonly UiType[];
    readonly icons: readonly UiIcons[];
    readonly bars: readonly UiBarSide[];
    readonly pieces: readonly UiPiece[];
    readonly markCorners: readonly UiMarkCorner[];
    readonly colours: readonly ["accent", "ink", "glass", "warn"];
    readonly size: {
        readonly least: 0.85;
        readonly most: 1.25;
    };
    /** The mark is never fainter than this, and never gone: 0 would be a world taking the way back. */
    readonly dim: {
        readonly least: 0.4;
        readonly most: 1;
    };
    /** What a client keeps each colour to against the glass, moving it only as far as it needs (NSWP-02). */
    readonly contrast: {
        readonly ink: 4.5;
        readonly accent: 3;
        readonly warn: 3;
    };
};
/** Each type, as the font stack the kit draws it in: the visitor's own system fonts, nothing fetched. */
export declare const UI_TYPE_STACKS: Readonly<Record<UiType, string>>;
/** The `ui` of a world that says nothing: the client's HUD as it always was. */
export declare const UI_PLAIN: UiSpec;
/**
 * A world's `ui` as the kit takes it, from its world.json, its page or the word it says to a client above it. Each
 * field is kept by itself where it is right and left out where it isn't, so one wrong field never costs the rest:
 * an unknown `hud` is "full", a size or a dim is held to its bounds, a colour that isn't six-digit hex is left out,
 * and an unknown piece or field is dropped. The mark is never gone: its dim is at least `UI_SKIN.dim.least`. Never
 * throws.
 */
export declare function cleanUi(input: unknown): UiSpec;
/**
 * The HUD drawn now: a world whose HUD is its own (`"own"`) keeps the client's bar, drawn in its skin, while it means
 * no action at all (`controls.means`), since the bar is then the only place a visitor finds its keys
 * (docs/plans/worlds-skin-their-ui.md, D1). The kit's movement stick is the kit's at every level, whatever this says.
 */
export declare function uiHudNow(ui: Pick<UiSpec, "hud">, actionsMeant: number): UiHud;
/**
 * A piece's look: the skin's own fields with that piece's over them. At the "full" level only the colours are the
 * world's; the shapes, type, icons and size are the client's own.
 */
export declare function uiLookOf(ui: UiSpec, piece: UiPiece): UiLook;
/** WCAG's contrast ratio between two six-digit hex colours, 1 to 21. */
export declare function contrastOf(a: string, b: string): number;
/**
 * What a world's `ui` gets wrong, in plain words, for a builder's check: `errors` for what the kit leaves out or holds
 * to its bounds (said rather than quietly fixed), `warnings` for what it draws but changes (a colour too faint on the
 * glass is moved until it reads). Both empty where `ui` is right or left out.
 */
export declare function uiProblems(input: unknown): {
    errors: string[];
    warnings: string[];
};
