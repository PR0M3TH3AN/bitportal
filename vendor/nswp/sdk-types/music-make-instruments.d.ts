export interface MakeInstrumentsFrom {
    library: string;
    engineBase: string;
    workBase: string;
}
/** Interleaved stereo to mono: the two sides averaged. */
export declare function toMono(stereo: Float32Array): Float32Array;
/**
 * Makes (or reads back) every instrument part of the work, one at a time (they are quick), handing each to `onPart`.
 * Resolves when all are ready; a work with no orchestra resolves at once. `skip`: parts already had (served made).
 */
export declare function makeInstrumentParts(from: MakeInstrumentsFrom, onPart: (part: string, samples: Float32Array, rate: number) => void, o?: {
    skip?: ReadonlySet<string>;
}): Promise<number>;
