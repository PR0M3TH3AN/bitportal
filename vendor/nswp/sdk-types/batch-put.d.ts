/**
 * Writing a shared draw's instances only where they changed.
 *
 * The kit's shared draws (the doors', their offer tiles', the portal windows', the labels') put every instance in
 * their buffers each frame, and three sends a buffer to the graphics card whenever it is marked. Most frames nothing
 * in them moved: each frame's buffers were sent again all the same (the performance session, 2026-12-16). Each
 * number is compared as the buffer keeps it (32-bit), written only if it differs, and a buffer is marked only if any
 * of its numbers did. A buffer then always holds what the graphics card holds, so leaving one unmarked changes nothing
 * drawn.
 */
/** Put `v` at `a[o]`, as a 32-bit buffer keeps it. Whether it differed. */
export declare function batchPut(a: Float32Array, o: number, v: number): boolean;
/** Put three numbers at instance `i` of a buffer of three a instance. Whether any differed. */
export declare function batchPut3(a: Float32Array, i: number, x: number, y: number, z: number): boolean;
/** Put four numbers at instance `i` of a buffer of four an instance. Whether any differed. */
export declare function batchPut4(a: Float32Array, i: number, x: number, y: number, z: number, w: number): boolean;
/** Put a matrix's sixteen numbers at instance `i` of an instanced mesh's matrices. Whether any differed. */
export declare function batchPutMatrix(a: Float32Array, i: number, e: ArrayLike<number>): boolean;
