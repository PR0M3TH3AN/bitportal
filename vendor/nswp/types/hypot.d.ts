/**
 * `Math.hypot` for two and for three sizes, the very same number to the last bit, without what V8's own allocates on
 * every call.
 *
 * V8's `Math.hypot` takes any number of arguments, and so puts their sizes in a new array on each call: garbage the
 * young collector must clear, and each collection is a pause in a frame. A world measures distances many times a
 * frame (each body, each figure, each hand), so it adds up: in nswp-agents, at 200 agents, it was 42 MB in 300 frames,
 * a sixth of all they made (D290, where `hypot` was first written).
 *
 * These are V8's own steps (`src/builtins/math.tq`, `MathHypot`), written out for two and three: the largest size;
 * Infinity before NaN; then each size over the largest, squared, summed with Kahan's compensation, and the root times
 * the largest. Every step is one IEEE operation in the same order, so the answer is the same bits:
 * `test/hypot.test.ts` holds both to `Math.hypot` on millions of numbers, the edges and every special value.
 */
export declare function hypot(a: number, b: number): number;
/** `Math.hypot(a, b, c)`, the same bits, without its allocation: as `hypot`, for three sizes. */
export declare function hypot3(a: number, b: number, c: number): number;
