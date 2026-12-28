/**
 * Where the lines a menu says over the view stand: above an item's thumb buttons, where they don't fit beside them
 * (ui/hud.ts, `keepSaysClear`). Those buttons can be a framed world's (core `MenuWorld.buttons`), and a stranger's world
 * is framed with nobody asked: so how high the lines may go is bounded, for every page, and a world's word can never
 * put the client's own lines out of the visitor's sight.
 */
/**
 * The most of the view's height the foot of the lines may be lifted, standing above the buttons: half. Where standing
 * above them would take more, the lines stay where they were: over a button is the lesser harm than a line nobody can
 * read (the orchestrator's ruling, 2026-12-04, sending back NSWP PR 1077).
 */
export declare const SAYS_LIFT_MOST = 0.5;
/**
 * Whether the lines, as they stand, lie over something of the page's own (a `page` in view-covers.ts: an editor's panel on
 * a phone). There one shows at a time, the newest, as in the menu's own strip: three over a panel hide what somebody is
 * working on. Asked of all the lines together, so that hiding the older ones doesn't answer it the other way.
 */
export declare function saysOverPage(lines: {
    x: number;
    y: number;
    w: number;
    h: number;
}, covers: readonly {
    x: number;
    y: number;
    w: number;
    h: number;
}[]): boolean;
/** And above a card of this page's own (a `card` in view-covers.ts), which no framed world can say: on a small phone it is most of it. */
export declare const SAYS_LIFT_CARD = 0.8;
/**
 * How far above the foot of the view the lines' foot stands, in pixels, or null for where they always stand: beside
 * the buttons where the lines fit as they are (`wide`, from the lines' left edge `from`); else just above the highest
 * button; and never higher than `most` of the view.
 */
export declare function saysLift(buttons: readonly {
    x: number;
    y: number;
    w: number;
    h: number;
}[], view: {
    w: number;
    h: number;
}, from: number, most?: number): number | null;
