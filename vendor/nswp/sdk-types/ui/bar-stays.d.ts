export declare const BAR_STAYS: {
    readonly ms: 1500;
    readonly most: 8000;
    readonly frame: 250;
    readonly pressed: 1000;
};
/** Asked once a frame while the bar stays: whether the pointer has come nearer to the box since the frame before. */
export declare function createNearing(): (at: {
    x: number;
    y: number;
} | null, box: {
    left: number;
    right: number;
    top: number;
    bottom: number;
}) => boolean;
export interface BarStays {
    /** At each drawing: whether the world has the bar shown now, and how long since the visitor pressed anything. Returns whether to draw it. */
    drawn(shown: boolean, sincePress: number): boolean;
    /** Each frame while `staying`: whether it is over, and the bar is to be drawn again. */
    frame(ms: number, pointed: boolean): boolean;
    /** They pressed the world: it goes now. Whether it was staying. */
    pressedWorld(): boolean;
    readonly staying: boolean;
}
export declare function createBarStays(): BarStays;
