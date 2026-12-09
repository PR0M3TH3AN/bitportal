/** This source's pinch took something: its select is not a press, until it ends. */
export declare function takePinch(source: object): void;
/** This source's pinch is over (its `selectend`). */
export declare function letPinchGo(source: object): void;
/** Whether this source's pinch, still down, took something. */
export declare function pinchTaken(source: object | null | undefined): boolean;
