/**
 * The average colour of a picture's middle band (the far room: not its sky, not its floor), in linear light, 0 to 1 each
 * (docs/plans/door-glow-from-its-picture.md): drawn down to 32x16 and the middle eight rows read. Once, as a picture is
 * decoded, never each frame. Null where the page has no canvas to read it with.
 */
export declare function pictureAverage(image: CanvasImageSource): [number, number, number] | null;
