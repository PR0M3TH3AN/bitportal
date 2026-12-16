/**
 * The engine's binary gesture records (layout version 1, crates/chimera-wasm/src/lib.rs): how
 * gestures cross into the wasm engine on the audio thread, where JSON and TextEncoder are out of
 * reach. 272 little-endian bytes per gesture; NaN marks an absent value.
 */
import type { Gesture } from "./types.ts";
export declare const LAYOUT_VERSION = 1;
export declare const GESTURE_RECORD = 272;
/** Control keys in the engine's order: the 17 articulators, then the source channels. */
export declare const CONTROL_KEYS: readonly ["jaw", "tbX", "tbY", "ttX", "ttY", "ttCurl", "root", "lipAp", "lipProt", "lipWidth", "labiodental", "velum", "larynx", "epilarynx", "ventricular", "lateral", "dorsum", "abduction", "closure", "breath", "f0", "vibrato"];
/** UTF-8 encode (no TextEncoder in the AudioWorkletGlobalScope). */
export declare function utf8(s: string): number[];
/** UTF-8 decode (no TextDecoder in the AudioWorkletGlobalScope). */
export declare function fromUtf8(b: Uint8Array): string;
/** Write gestures as records at byte offset `at` of `buf` (as many as fit in `max`). Returns the count written. */
export declare function writeGestures(buf: ArrayBuffer, at: number, gestures: readonly Gesture[], max: number): number;
export declare const STEP_RECORD = 48;
/** A beatbox pattern step as the engine takes it. */
export interface BeatStepRecord {
    id: string;
    note?: number;
    accent?: number;
}
/** The longest beat pattern the engine plays (`MAX_BEAT_STEPS` in `phonetics/beatbox.rs`). */
export declare const MAX_BEAT_STEPS = 256;
/** Write beat steps (null: rest) as 48-byte records at byte offset `at`. Returns the count written. */
export declare function writeSteps(buf: ArrayBuffer, at: number, steps: readonly (BeatStepRecord | null)[], max?: number): number;
