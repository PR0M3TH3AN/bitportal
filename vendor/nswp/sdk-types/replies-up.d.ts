/** @internal A talk's replies came up, with whether a click says one just now; or went (null). */
export declare function tellReplies(talk: object, byClick: (() => boolean) | null): void;
/** Whether replies are up that a click says. A press of your own listener's does nothing while they are. */
export declare const repliesUp: () => boolean;
