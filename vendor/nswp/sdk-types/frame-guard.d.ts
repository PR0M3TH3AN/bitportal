/**
 * What a visitor is told, once a visit, when a part of a world's frame fails and is left out (the rest goes on): the
 * same words in every world, the kit's own and the template's. It is where a visitor who never opens Help learns of the
 * fault log (world-log.ts), which has noted what stopped.
 */
export declare const WORLD_PART_STOPPED = "Part of this world stopped working. The menu and the way out still work. Help has a fault log you can copy.";
/** How many distinct errors one guard says, at most: a part failing a new way each frame is not a flood. */
export declare const FRAME_GUARD_SAYS = 20;
export declare const partWord: (part: string) => "crossing" | "doors" | "drawing" | "hands" | "menu" | "other" | "panels" | "people" | "place" | "seats" | "walking" | "world-code";
export type FrameGuard = (part: string, fn: () => void) => void;
/** A guard for one keeper of a frame's work (`what`): each part run by it, its errors said once. */
export declare function createFrameGuard(what: string, say?: (words: string, error: unknown) => void): FrameGuard;
