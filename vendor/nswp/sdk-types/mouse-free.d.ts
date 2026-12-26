/** Leave the mouse free on this page while a tool of the kit's points with it, and give it back after. */
export declare function freeMouseForTool(free: boolean): void;
/** Whether the mouse is to be left free just now: the client above asks for it, or a tool of the kit's points with it. */
export declare const clientFreesMouse: () => boolean;
/** Be told when that changes. Returns how to stop. */
export declare function onClientFreesMouse(fn: (free: boolean) => void): () => void;
