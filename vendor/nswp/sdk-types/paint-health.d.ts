/**
 * How someone is, drawn the way the rest of the kit's controls are: a dark glass pill with an edge of the world's
 * own colour, a small heart, and a block for each of what they have. The block that is coming back fills as it
 * comes. With nothing left it says so, in the colour of a warning.
 */
export declare const paintHealth: (g: CanvasRenderingContext2D, w: number, h: number, o: {
    value: number;
    full: number;
    accent: string;
    growing?: number;
    down?: boolean;
    heart?: boolean;
}) => void;
