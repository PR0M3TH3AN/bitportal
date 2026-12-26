/** How long a way out waits, at most, for what is still to be sent (a save): the scene is covered by then. */
export declare const LAST_WORDS_MS = 1000;
/** Something to send before the page is left: called as a way out is taken. Returns how to stop. */
export declare function beforeLeaving(send: () => Promise<unknown>): () => void;
/** A way out was taken: have it all sent. Null where there is nothing, so nothing is waited for. */
export declare function sendLastWords(): Promise<void> | null;
/** The kit is sending the visitor on by a way they chose: the page's going is not asked about. Called just before. */
export declare function leavingOnPurpose(): void;
/** Whether the page is being left by one of the kit's own ways out just now. */
export declare const leftOnPurpose: () => boolean;
