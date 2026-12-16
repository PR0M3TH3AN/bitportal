import { LOOKS, type VoiceLook } from "./speaker.js";
/** What `say` and `expect` need of a speaker: `chimeraSpeaker` is one. */
export interface LineSpeaker {
    line(text: string, look: VoiceLook, where?: {
        pan: number;
        gain: number;
    }, on?: {
        started?: () => void;
    }): Promise<boolean>;
    ahead(texts: readonly string[], look: VoiceLook): void;
    /** Stops what is being said, and the rest of its line. */
    stop?(): void;
}
/** A voice as a world may give it: one of the named ones, or the numbers that differ from the one its name would draw. */
export type VoiceSpec = keyof typeof LOOKS | Partial<Omit<VoiceLook, "name">>;
/**
 * A voice drawn from a name (D197): one of the named bodies, moved a
 * little in pitch, pace and roughness by the name itself, so that a
 * hundred agents are a hundred voices and not five. The same name, the
 * same voice, on every visit and every visitor's machine.
 */
export declare function voiceByName(name: string): VoiceLook;
/** The voice a spec means, for an agent of this name. */
export declare function voiceFrom(name: string, spec?: VoiceSpec): VoiceLook;
export interface VoiceStats {
    /** Lines said aloud, and lines handed to the fallback. */
    said: number;
    fellBack: number;
    /** Lines made before they were wanted. */
    foreseen: number;
    /** How long the last listeners waited for the first sound, milliseconds: the newest last, fifty at most. */
    waits: number[];
    /** The middle and the longest of those. */
    middle: number;
    longest: number;
}
export interface AgentVoice {
    /** Says a line as this agent, from where it is heard. True when it was said aloud. */
    say(who: string, text: string, where?: {
        pan: number;
        gain: number;
    }): Promise<boolean>;
    /** Lines this agent may say soon: made ahead. */
    expect(who: string, lines: readonly string[]): void;
    /** Gives an agent its voice; without one it has the voice its name draws. */
    give(who: string, voice: VoiceSpec): void;
    voiceOf(who: string): VoiceLook;
    /** Stops whatever is being said now. */
    hush(): void;
    stats(): VoiceStats;
}
export declare function agentVoice(speaker: LineSpeaker, o?: {
    voices?: Readonly<Record<string, VoiceSpec>>;
    /** Given a line that could not be said aloud. */
    fallback?: (who: string, text: string) => void;
    now?: () => number;
}): AgentVoice;
