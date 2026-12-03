export declare function showsBought(): boolean;
/** Show what they bought, or stop: said to the room again at once by whoever listens (`onBoughtChange`). */
export declare function setShowsBought(on: boolean): void;
export declare function onBoughtChange(fn: () => void): () => void;
/** For tests: forget what was read, so the next look reads it afresh. */
export declare function forgetShowsBought(): void;
