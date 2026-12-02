/**
 * A part of a frame that throws takes only itself: the frame's other parts go on (walking, the menu button, drawing,
 * and above all the way out of a headset), and what went wrong is said in the console once, with its stack.
 *
 * Found by a trial (intent in every mode, step 4): an error in one part of the headset's input each frame stopped the
 * rest of that frame, every frame, and showed nowhere a page error would. In a headset that is a world that stops
 * drawing and can't be left by its menu.
 *
 *   const guard = createFrameGuard("headset input");
 *   guard("moving", () => …);   // throws: said once, and the next part still runs
 *   guard("held", () => …);
 */
/**
 * What a visitor is told, once a visit, when a part of a world's frame fails and is left out (the rest goes on): the
 * same words in every world, the kit's own and the template's.
 */
export declare const WORLD_PART_STOPPED = "Part of this world stopped working. The menu and the way out still work.";
/** How many distinct errors one guard says, at most: a part failing a new way each frame is not a flood. */
export declare const FRAME_GUARD_SAYS = 20;
export type FrameGuard = (part: string, fn: () => void) => void;
/** A guard for one keeper of a frame's work (`what`): each part run by it, its errors said once. */
export declare function createFrameGuard(what: string, say?: (words: string, error: unknown) => void): FrameGuard;
