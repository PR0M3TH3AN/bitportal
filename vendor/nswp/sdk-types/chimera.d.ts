/** A single local voice channel. A world supplies the kit's mix and draws its subtitles synchronously. */
import { type SpeechLine } from "./chimera-profile.js";
export { speechVoice, voiceRanges, type SpeechLine, type SpeechVoice } from "./chimera-profile.js";
export interface SpeechMix {
    context: BaseAudioContext;
    voices: AudioNode;
    audible(): boolean;
    holdMusicBack(reason: string): () => void;
}
export interface Speaker {
    output: AudioNode;
    speaking(seconds: number): void;
}
type Result = "played" | "silent" | "unavailable" | "cancelled";
export declare function createChimera(mix: SpeechMix, createWorker?: () => Worker): {
    speak: (line: SpeechLine, next?: SpeechLine, speaker?: Speaker) => Promise<Result>;
    stop: () => void;
    dispose: () => void;
    readonly speaking: boolean;
    readonly cachedBytes: number;
};
