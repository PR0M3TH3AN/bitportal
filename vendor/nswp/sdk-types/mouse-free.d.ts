/** Whether the client above asks for the mouse to be left free just now. */
export declare const clientFreesMouse: () => boolean;
/** Be told when that changes. Returns how to stop. */
export declare function onClientFreesMouse(fn: (free: boolean) => void): () => void;
