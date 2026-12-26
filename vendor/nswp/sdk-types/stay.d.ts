/**
 * Staying put through a refresh.
 *
 * Someone building a world refreshes it all day. Being sent back to the
 * entrance each time, facing the wrong way, makes every change feel like
 * starting again. This remembers where a visitor stood and which way they
 * faced, for this tab only, and gives it back when the page comes up again
 * because it was refreshed. Arriving any other way is an arrival: through a
 * door, by a link, in a new tab.
 *
 *   const stay = createStay();
 *   const stood = arrivedThroughADoor ? null : stay.before;
 *   if (stood) { rig.position.set(stood.x, stood.y ?? 0, stood.z); rig.rotation.y = stood.yaw * Math.PI / 180; }
 *   // now and then, and as the page goes:  stay.keep({ x, y: floor, z, yaw, headset })
 *
 * `y` is the height of the floor they stood on: the rig's, without a jump, a crouch or a seat on top. Their head is
 * that floor and their own height above it (in a headset, as it reads them), so keeping the floor keeps the head.
 * An entrance may be higher or lower than the main one, and a reload must not drop them to its height.
 *
 * A refresh always ends a headset session: that is the browser's rule, not
 * ours. `headset` says they were in one, so the way back in can be offered
 * first and alone.
 *
 * Coming back from their own room is the other time they are put back where they stood: the menu's BitAgents row
 * (ui/agents-row.ts), "Who you are" and "Change how you look" (ui/identity.ts) mark this tab before they leave (`markComingBack`), and the arrival that brings them back finds
 * the mark (`cameBack`). The page puts them back even though they arrived: `context && !stay.cameBack ? null :
 * stay.before`. The mark is the world's own, in this tab, and lasts `STAY_BACK_SEC`: a link can't write it.
 */
import type { StayedWhy } from "./why-stayed.js";
export interface Stood {
    x: number;
    /** The height of the floor they stood on, in metres. Left out by a page that doesn't say: the world's own then. */
    y?: number;
    z: number;
    /** Which way they faced, in degrees round the vertical. */
    yaw: number;
    /** Whether they were in a headset session when the page went. */
    headset: boolean;
    /** Seconds since 1970. */
    at: number;
}
/** Read what was kept, or null for anything that isn't a place someone could have stood. */
export declare function cleanStood(input: unknown, now: number, maxAgeSec?: number): Stood | null;
/** How long a mark to come back where they stood lasts: their agents may keep them a while. */
export declare const STAY_BACK_SEC: number;
type Kept = Pick<Storage, "getItem" | "setItem" | "removeItem">;
/**
 * Mark this tab: the visitor is leaving for their own room and coming back, so the next arrival here puts them where
 * they stood (`Stay.cameBack`). Called just before they go; what `keep` last kept is where they stood.
 */
export declare function markComingBack(o?: {
    name?: string;
    storage?: Kept | null;
    now?: () => number;
}): void;
/**
 * Whether the visitor is leaving for their own room just now, to come back here (`markComingBack`): for a page that keeps
 * more than where they stood, asked as it goes (`pagehide`). False when they leave any other way.
 */
export declare function goingToComeBack(o?: {
    name?: string;
    storage?: Kept | null;
    now?: () => number;
}): boolean;
/**
 * They stayed after all: the mark goes, so arriving here some other way later is an arrival. Not where the page they
 * leave for only hasn't answered yet: it may still come. The kit's own.
 */
export declare function stayedAfterAll(why: StayedWhy): void;
/** Whether this page came up because it was refreshed: itself, or the page around it (`markReloaded`, reloaded.ts). */
export declare function wasRefreshed(): boolean;
export interface Stay {
    /** Where they stood before a refresh brought this page up, or before they left for their own room and came back; null on any other kind of arrival. */
    readonly before: Stood | null;
    /** They are coming back from their own room (`markComingBack`, within `STAY_BACK_SEC`): put them where they stood, though they arrived. Read once. */
    readonly cameBack: boolean;
    keep(now: {
        x: number;
        y?: number;
        z: number;
        yaw: number;
        headset: boolean;
    }): void;
    /** Forget it: they left on purpose. */
    clear(): void;
}
export declare function createStay(o?: {
    name?: string;
    refreshed?: boolean;
    storage?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
    now?: () => number;
}): Stay;
export {};
