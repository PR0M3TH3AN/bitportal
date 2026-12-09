/** Whether this visitor draws every world's console in their client's own look. */
export declare function ownLookOn(): boolean;
/** Draw every world's console in the client's own look, or in each world's skin again. */
export declare function setOwnLook(yes: boolean): void;
/** Be told when it changes. Returns how to stop. */
export declare function onOwnLookChange(fn: () => void): () => void;
/** For tests: forget it. */
export declare function resetOwnLook(): void;
