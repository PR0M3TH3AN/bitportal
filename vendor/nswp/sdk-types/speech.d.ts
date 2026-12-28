import { type Listener } from "./listen.js";
export { cleanSpoken } from "./listen.js";
/** Samples as a microphone gives them, turned into 16-bit at the rate a recogniser wants. Each new sample is the average of the old ones it covers. */
export declare function toPcm16(samples: Float32Array, fromRate: number, toRate?: number): Int16Array;
export interface Hearing {
    /** They have finished: work out the words. */
    stop(): void;
    /** Never mind. Nothing is typed. */
    cancel(): void;
}
export interface VoiceSource {
    /** Who turns the speech into words, as the visitor is told it. */
    name: string;
    /** Whether what is said stays on the visitor's own devices. */
    private: boolean;
    hear(o: {
        lang: string;
        onText(text: string): void;
        onEnd(why: string | null): void;
    }): Hearing;
}
/** Record from the microphone until told to stop. What comes back is ready for a recogniser. */
export declare function recordVoice(maxSeconds?: number): Promise<{
    stop(): Promise<Int16Array>;
    cancel(): void;
}>;
/**
 * The microphone, open: 16,000 samples a second as they come. `track` is one that is open already (a room's), and is
 * copied, so that the room's can be hushed without silencing this. `lost` is told where the microphone goes away.
 */
export declare function openSpeakMic(o: {
    track: MediaStreamTrack | null;
    onSound(sound: Int16Array): void;
    lost(): void;
}): Promise<{
    close(): void;
}>;
/** The visitor's own computer, through a connection that will turn sound into words. */
export declare function computerVoice(name: string, transcribe: (pcm: Int16Array, lang: string) => Promise<string>): VoiceSource;
/**
 * The browser's own speech recognition, or null where it has none. It is
 * `private` only where the browser says it can do the work on the device, and
 * is then told it must.
 */
export declare function browserVoice(lang: string, scope?: unknown): Promise<VoiceSource | null>;
/** "kept": nothing could make words of it, and the recording waits for another try. */
export type VoiceState = "idle" | "asking" | "listening" | "working" | "kept";
/** The room a visitor is in, as Speak needs it: they are not heard there while they speak to the keyboard. */
export interface SpeakRoom {
    /** The microphone the room hears them through now, or null where it is off. */
    track(): MediaStreamTrack | null;
    /** True while they speak to the keyboard. False puts it back as it was. */
    hush(on: boolean): void;
}
export interface Voice {
    /** Offer another way to turn speech into words. Returns how to take it back. */
    add(source: VoiceSource | Listener): () => void;
    /** The one that would be used now: the visitor's own devices first. Null when there is none. */
    readonly source: {
        readonly name: string;
        readonly private: boolean;
    } | null;
    readonly state: VoiceState;
    /** The room they are in, to be hushed while they speak here, and its microphone used: the page's own unless another is said. */
    room: SpeakRoom | null;
    /** The world's own few names ("Bellwater"), for listeners that can be told what to expect. */
    names: readonly string[];
    /**
     * The one button: start listening, or finish. `onText` gets the words, a
     * stretch at a time as each is settled; `onWords` the ones that may still
     * change. `say` gets a line to show the visitor about what is happening. The
     * first time a source that sends sound away would be used, it asks, and a
     * second press goes ahead.
     */
    toggle(o: {
        onText(text: string): void;
        onWords?(text: string): void;
        say(message: string): void;
    }): void;
    cancel(): void;
    /** The keyboard has opened: whoever has to get ready to listen can begin to. Nothing is recorded or asked. */
    warm?(): void;
    /** Be told when the state or the sources change. Returns how to stop being told. */
    subscribe(fn: () => void): () => void;
}
export declare function createVoice(o?: {
    lang?: string;
    storage?: Pick<Storage, "getItem" | "setItem"> | null;
    browser?: Promise<VoiceSource | null>; /** For tests: how the microphone is opened. */
    mic?: typeof openSpeakMic; /** False: BitBrowser isn't asked. */
    headset?: boolean;
    /** The headset's session, where there is one: taken off while they speak, it is as if they had pressed again. At a desk they may look at another page meanwhile. */
    session?: (() => XRSession | null | undefined) | undefined;
}): Voice;
