import { type Leaving } from "./identity.js";
import type { Controls, UiAction } from "./model.js";
/**
 * What the button says, and under it where pressing it leads (the orchestrator, 2026-12-25): `open` and `here` where it
 * opens over the world, `go` and `room` where it leaves for their room. `short` is the product's one name, for the bar.
 * `opening` is said at a press that opens a window: true in a headset, and of a tab outside VR.
 *
 * A button, and not the tab itself: tabs are also gone through with the keys and the sticks, and a browser that refuses a
 * window tells this page nothing, which would leave an empty tab.
 */
export declare const AGENTS_ROW: {
    readonly open: "Open BitAgents";
    readonly here: "Opens here. You stay in this world.";
    readonly go: "Go to your agents";
    readonly room: "They open in your room. Its way back brings you here, where you stand.";
    readonly short: "BitAgents";
    readonly opening: "BitAgents is opening.";
};
/**
 * The button's own words and place, for a page's menu and an engine's alike. `leave` is the way to the room (3): the press
 * opens the window instead wherever the browser shows one.
 */
export declare function agentsRowOf(controls: Controls, leave: () => void | Promise<void>): UiAction;
/** The button. `leaving` is the visitor's state as they go (in a room, moving the intense way, in a headset), so they come back as they left. */
export declare function agentsAction(controls: Controls, leaving?: Leaving): UiAction;
