/**
 * A world's details as a panel in the world: its store page, opened from a door without going through it
 * (docs/plans/door-title-and-world-details.md, "A world's details"). The same panel at a desk, on a phone and in a
 * headset: it hangs in the world (`createPanels`, a `custom` panel), so a mouse, a tap, a ray or a pinch all press it
 * the one way the page already presses panels. Never a flat page or another tab ("stay in the 3D world").
 *
 * Three parts, apart, as the crossing card's are: the layout (`layDetails`), which says where everything is from what
 * is shown and a way to measure words; the hit-test (`detailsAt`); and the drawing (`drawDetails`), in the menu's own
 * look (ui/sheet-look.ts). `createDetailsPanel` puts the drawing on a panel and loads what it shows.
 *
 * What it promises:
 *  - It shows what core's `worldDetails` says, and nothing else: one model, the same as BitPortal's store page.
 *  - Every picture and clip is fetched only when the panel is opened, from the address its signed announcement gives,
 *    and shown only once its bytes have the announced hash and are within NSWP-01's ceilings (`checkWorldFileBytes`).
 *    One that fails is said to have failed, and never shown.
 *  - A content-warned world's gallery waits behind a press, as its door's picture does.
 *  - Its description is Markdown, shown as plain text (`markdownToText`): nothing in it is run, linked or fetched.
 *  - A clip is checked whole, then plays in the kit's own video panel, which has its own sound button.
 */
import * as THREE from "three";
import { type WorldDetails, type DetailsPrice } from "@nswp/core";
import type { Measure } from "./menu-drawing.js";
import type { Panel, Panels } from "./panels.js";
/** The panel's size in the menu's CSS pixels, and its parts. */
export declare const DETAILS: {
    readonly width: 640;
    readonly height: 860;
    readonly pad: 22;
    readonly gap: 12;
    /** The gallery, 16:9 across the panel. */
    readonly galleryH: 334;
    readonly logo: {
        readonly w: 96;
        readonly h: 48;
    };
    readonly button: 50;
    /** Drawn at this many canvas pixels to a CSS pixel: sharp at reading distance in a headset. */
    readonly scale: 2;
    /** The most of the description a page holds before it is paged. */
    readonly summaryLines: 4;
};
export declare const detailsFont: (part: "title" | "text" | "label" | "button" | "fact") => string;
/**
 * Markdown as plain text: what it says, with none of its marks, and nothing in it to follow. Headings, emphasis, code
 * marks, quotes and list marks are dropped; a link or picture keeps only its words; raw HTML is dropped whole.
 * Paragraphs stay apart, lines within one join.
 */
export declare function markdownToText(md: string): string;
/** What a price says: "500 sats for a day", "5,000 sats, yours to keep". */
export declare function priceWords(p: Pick<DetailsPrice, "sats" | "term">): string;
/** The line that says what a world costs. */
export declare function costWords(d: Pick<WorldDetails, "cost">): string;
/** The facts under the summary, each a short line: where it plays, its input and comfort, who it's for, its rooms. */
export declare function detailsFacts(d: WorldDetails): string[];
/** What one of the gallery's things is doing. */
export type ShotState = "loading" | "ready" | "failed" | "refused";
/** What the panel shows, as its layout reads it. */
export interface DetailsView {
    details: WorldDetails;
    /** Which page: the details, or the description on its own. */
    page: "main" | "about";
    /** Which of the gallery is up. */
    shot: number;
    /** Each of the gallery's state, by index. */
    shots: readonly ShotState[];
    /** Whether a content-warned gallery was let out. */
    revealed: boolean;
    /** The description's page, from 0. */
    aboutPage: number;
    /** Whether the logo has loaded. */
    logo: boolean;
}
export type DetailsTarget = "enter" | "buy" | "close" | "prev" | "next" | "play" | "reveal" | "about" | "back" | "page-prev" | "page-next";
export interface DetailsBox {
    id: DetailsTarget | "title" | "whose" | "summary" | "fact" | "cost" | "gallery" | "caption" | "logo" | "about-text" | "page";
    x: number;
    y: number;
    w: number;
    h: number;
    lines: string[];
    lead?: boolean;
}
export interface DetailsLayout {
    width: number;
    height: number;
    boxes: DetailsBox[];
    /** The description's pages, each its lines: for paging. */
    aboutPages: string[][];
}
/** Where everything is, for what is shown. */
export declare function layDetails(v: DetailsView, measure: Measure): DetailsLayout;
/** What is pressed at `x`, `y` (the panel's CSS pixels), or null. */
export declare function detailsAt(L: DetailsLayout, x: number, y: number): DetailsTarget | null;
type G2 = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Drawable = CanvasImageSource;
export interface DetailsDrawOptions {
    accent: string;
    ink: string;
    glass: string;
    hot?: DetailsTarget | null;
    /** The gallery's thing that is up, decoded, where it is ready. */
    shot?: Drawable | null;
    shotState?: ShotState;
    logo?: Drawable | null;
}
/** Paint a laid-out panel onto `g`, at `DETAILS.scale`, in the menu's look. */
export declare function drawDetails(g: G2, L: DetailsLayout, o: DetailsDrawOptions): void;
/** Loads one of a world's files: its bytes, checked, or why not. A page's own may stand in (a test, a cache). */
export type DetailsFetch = (file: {
    url: string;
    sha256: string;
    type: string;
}, use: "logo" | "media") => Promise<{
    bytes: Uint8Array;
} | {
    bytes: null;
    why: "failed" | "refused";
}>;
/** The kit's own: an address someone else wrote is fetched only where this page may fetch it unasked; then its hash and ceilings. */
export declare const fetchWorldFile: DetailsFetch;
export interface DetailsPanelOptions {
    panels: Panels;
    /**
     * The visitor's camera, and whether they are on a flat screen now (not in a headset). On a flat screen the panel
     * opens a metre ahead, as wide as the screen lets all of it be seen: full width on a phone, full height at a desk.
     * In a headset it opens 1.1 m ahead, 0.75 m wide, just below the eyes: its words about 0.9° high, as the crossing
     * card's. With no camera it opens where panels open.
     */
    camera?: THREE.PerspectiveCamera;
    flat?: () => boolean;
    accent?: string;
    ink?: string;
    glass?: string;
    /** How a file is loaded and checked. The kit's own (`fetchWorldFile`) unless a page hands one. */
    fetch?: DetailsFetch;
    /** Turns checked picture bytes into something to draw. The browser's own (`createImageBitmap`) unless handed one. */
    decode?: (bytes: Uint8Array, mime: string) => Promise<Drawable | null>;
    /** Measures words. A canvas's own unless handed one. */
    measure?: Measure;
}
export interface DetailsOpen {
    /** Going through: the same as through the door. */
    onEnter(d: WorldDetails): void;
    /** Buying one of its listings (the cheapest, as shown). */
    onBuy?(price: DetailsPrice, d: WorldDetails): void;
    onClose?(): void;
}
export interface DetailsHandle {
    readonly panel: Panel;
    /** What is drawn, for a test to read: the layout and the gallery's states. */
    readonly view: () => {
        layout: DetailsLayout;
        view: DetailsView;
    };
    /** New details for the same world: a price read late, say. */
    update(d: WorldDetails): void;
    /** Press a target, as a visitor would: for a test, and for a page's own keys. */
    press(t: DetailsTarget): void;
    close(): void;
}
export interface DetailsPanel {
    /** Open a world's details, in front of the visitor. One at a time: opening another puts the last away. */
    open(d: WorldDetails, on: DetailsOpen): DetailsHandle;
    readonly current: DetailsHandle | null;
}
type DetailsPlace = {
    position: [number, number, number];
    yaw: number;
    pitch: number;
    width: number;
};
/** Where the panel goes in a headset: 1.1 m ahead, 0.75 m wide, its middle just below the eyes. */
export declare function detailsHeadsetPlace(camera: THREE.PerspectiveCamera): DetailsPlace;
/** Where the panel goes on a flat screen: a metre ahead at eye height, facing the visitor, all of it in view. */
export declare function detailsFlatPlace(camera: THREE.PerspectiveCamera, distance?: number): DetailsPlace;
/** The details panel, hung through the page's panels. */
export declare function createDetailsPanel(o: DetailsPanelOptions): DetailsPanel;
export {};
