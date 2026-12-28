/** How much of the view's top and bottom the menu's marks take, in pixels. */
export interface Covered {
  top: number;
  bottom: number;
}

/**
 * What the picture makes way for: what the menu says it covers, or `last` while it can't say yet. A bar that is there
 * and not laid out yet measures nothing, and is told as covering the view from its very top: followed, the picture
 * leapt up by a third of a phone's height and down again (2026-12-28).
 */
export const clearOf = (told: Covered, height: number, last: Covered): Covered => (told.bottom < height ? { top: told.top, bottom: told.bottom } : last);

/** How far up the picture goes, so that eye level is in the middle of what the menu leaves free. */
export const shiftFor = (clear: Covered, height: number): number => Math.max(0, Math.min(Math.round((clear.bottom - clear.top) / 2), Math.round(height * 0.3)));

/** So small a change that the picture stays where it is: a label on a phone's bar takes a second line, and the bar grows by 12. */
export const staysPut = (was: number, now: number): boolean => Math.abs(now - was) <= 6;
