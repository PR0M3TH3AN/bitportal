import { type SpeechLine } from "./chimera-profile.js";
export declare const SAMPLE_RATE = 24000;
export declare function synthesizer(bytes: ArrayBuffer, dictionary: string): Promise<(request: SpeechLine) => Float32Array<ArrayBuffer>>;
