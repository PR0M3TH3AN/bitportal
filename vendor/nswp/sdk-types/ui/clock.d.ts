/**
 * The clock above the open menu (the owner, 2026-12-30: "Can we add a clock for the time somewhere in the bitportal
 * menu? Maybe above the entire menu floating on the top left or right?", and of two drawings "A, above the menu"): the
 * date, small and dim, and the time, on a small plate over the menu's top right corner.
 *
 * It is read and never pressed. It says the time of the device the menu is drawn on, as that browser writes a date and
 * an hour (12 or 24) in its own language, and comes from the page that draws the menu: a world has no say in it.
 *
 * Drawn three times, from this and the measures in `SHEET_LOOK.clock`: on a flat screen (hud.ts), in a headset
 * (console-sheet.ts) and in the picture handed to an engine (engine-console.ts).
 */
export interface ClockSays {
    /** "Wed, Dec 30". */
    day: string;
    /** "9:41 PM", or "21:41". */
    time: string;
}
/** What the clock says at a moment. `locale` is for tests: left out, it is the browser's own. */
export declare function clockSays(now?: Date, locale?: string): ClockSays;
/**
 * What the clock says, worked out once a minute however often it is asked: for a menu that is looked over anyway a few
 * times a second. The same object for as long as the minute lasts.
 */
export declare function createClock(now?: () => number): () => ClockSays;
/** Calls back just after each minute begins, until stopped: one timer a minute, and none in between. */
export declare function onTheMinute(tell: () => void): () => void;
