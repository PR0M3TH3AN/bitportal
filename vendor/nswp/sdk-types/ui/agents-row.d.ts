import { type Leaving } from "./identity.js";
import type { Controls, UiAction } from "./model.js";
/**
 * What the row says: where pressing it leads, in the words the owner chose (2026-12-15; the product's one name,
 * 2026-12-23). `short` alone where it opens over the world, and `opening` is said at that press: true of
 * a window over the world in a headset, and of a tab outside VR.
 */
export declare const AGENTS_ROW: {
    readonly label: "BitAgents · opens in your room";
    readonly short: "BitAgents";
    readonly opening: "BitAgents is opening.";
};
/**
 * The row's own words and place, for a page's menu and an engine's alike. `leave` is the way to the room (3): the press
 * opens the window instead wherever the browser shows one.
 */
export declare function agentsRowOf(controls: Controls, leave: () => void | Promise<void>): UiAction;
/** The row. `leaving` is the visitor's state as they go (in a room, moving the intense way, in a headset), so they come back as they left. */
export declare function agentsAction(controls: Controls, leaving?: Leaving): UiAction;
