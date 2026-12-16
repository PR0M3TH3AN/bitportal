import { type Leaving } from "./identity.js";
import type { Controls, UiAction } from "./model.js";
/** What the row says: where pressing it leads, in the words the owner chose (2026-12-15). */
export declare const AGENTS_ROW: {
    readonly label: "Agents · opens in your room";
    readonly short: "Agents";
};
/** The row. `leaving` is the visitor's state as they go (in a room, moving the intense way, in a headset), so they come back as they left. */
export declare function agentsAction(controls: Controls, leaving?: Leaving): UiAction;
