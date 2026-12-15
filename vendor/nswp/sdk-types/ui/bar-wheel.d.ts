/** Reduce a trackpad gesture or a physical wheel notch to one direction. Never send raw input to a frame. */
export declare function barWheel(): (e: WheelEvent) => -1 | 0 | 1;
export declare const overWorld: (e: WheelEvent) => boolean;
