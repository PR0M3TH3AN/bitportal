export type SpeechVoice = {
    engine: "chimera-60ae9f9";
    language: "en";
    pitch: number;
    pace: number;
    shape: number;
    breath: number;
    roughness: number;
};
export type SpeechLine = {
    text: string;
    voice: SpeechVoice;
    mood: "neutral" | "urgent";
};
export declare const voiceRanges: {
    readonly pitch: readonly [85, 240];
    readonly pace: readonly [80, 125];
    readonly shape: readonly [0, 100];
    readonly breath: readonly [0, 35];
    readonly roughness: readonly [0, 25];
};
export declare function speechVoice(value: unknown): SpeechVoice;
export declare function checkLine(line: SpeechLine): SpeechLine;
