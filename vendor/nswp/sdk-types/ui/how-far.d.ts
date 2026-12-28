/**
 * How far something is, on a row that is only read (`UiAction.progress`): one rule for the flat menu, the headset's, a
 * client drawing a world's rows, and a world that draws rows itself.
 */
/** 0 to 1 in whole hundredths, never rounded up to done; null where how far isn't known. */
export declare function cleanProgress(at: unknown): number | null;
/**
 * Which part of the bar is lit, as fractions of its width, and how strongly. `progress` as a row has it: null goes along.
 * For someone who asked for less motion it stands still, and is `dashed`: short dashes along the whole bar
 * (`SHEET_LOOK.far.dash`), since a whole bar, however faint, reads as done.
 */
export declare function litProgress(progress: number | null, motion: boolean, now?: number): {
    from: number;
    to: number;
    strength: number;
    dashed?: true;
};
