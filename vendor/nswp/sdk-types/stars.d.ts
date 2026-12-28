export { HYPERSPACE, hyperspaceClock as starsClock, hyperspaceTime as starsTime } from "./hyperspace.js";
/** One eye: its part of the target in pixels, WebXR's own two matrices, and where it is from the pattern's middle, in metres. */
export interface StarsView {
    x: number;
    y: number;
    width: number;
    height: number;
    proj: Float32Array | readonly number[];
    /** World to eye: `view.transform.inverse.matrix`. */
    view: Float32Array | readonly number[];
    eye?: readonly [number, number, number];
}
export interface StarsFrame {
    /** The pattern's time (`starsClock`). */
    time: number;
    /** The level way the streaks come from, a unit vector as [x, z]. Ahead (-Z) unless said. */
    front?: readonly [number, number];
    /**
     * How far the far end is open, 0 to 1: from its middle outwards the stars give way to what is behind the canvas, which
     * has to have alpha, premultiplied as a canvas has it unless told otherwise.
     */
    open?: number;
}
export interface Stars {
    /**
     * Draw one frame, all of it, into the framebuffer bound now. "ground": its program is still being made, and the plain
     * ground stands there meanwhile. "lost": nothing was drawn, and nothing will be: the context is gone, or can't draw it.
     * Make another on a context that came back.
     */
    draw(views: readonly StarsView[], frame: StarsFrame): "stars" | "ground" | "lost";
    /** Let go of what it made. The context is the caller's. */
    dispose(): void;
}
/**
 * The drawing, in a WebGL 2 context of the caller's; null where there is none, or it is lost. Making it doesn't wait for
 * its program where the browser makes one on a thread of its own. `layers`: walls of streaks, 2 (a headset, a phone) or 3.
 */
export declare function createStars(gl: WebGL2RenderingContext | null | undefined, o?: {
    layers?: 2 | 3;
}): Stars | null;
/** A screen's one view, looking straight ahead: `fov` is its height in degrees, a world's own unless said. */
export declare function flatView(width: number, height: number, fov?: number): StarsView;
