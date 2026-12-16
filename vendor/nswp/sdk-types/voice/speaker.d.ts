/**
 * A character's voice, made in the page by CHIMERA (docs/backlog/dialogue-into-the-kit.md, PR 4): a model of a body
 * speaking, about two megabytes whatever a world says, costing nothing and sending nothing. Moved from nswp-agents'
 * playground (`src/embed/bark-voices.ts`, its arena's bark kinds left there); the "D" numbers are its decisions.
 *
 * - **Lines are made, then played.** CHIMERA makes a second of speech in most of a second on a desk machine, too slow
 *   to speak live beside a 3D world. So a line is made off the clock, a sentence at a time (`partsOf`), and played
 *   once its first part is ready; each part is kept in the browser for the next time (`linesInBrowser`).
 * - **A voice is data** (`VoiceLook`): how high, how fast, how far toward a woman's or a child's body, how rough, how
 *   breathy. Nothing is recorded for a new one.
 * - **Its files** (`chimera.wasm`, `cmudict.txt.gz`, `processor.js`) are served by the world itself, at `/voice/kit/`
 *   in our worlds, and only in a world that switches the voice on (packages/sdk/assets/voice/PROVENANCE.md).
 *
 * It runs WebAssembly, so a world's content rules must allow `'wasm-unsafe-eval'`; where they don't, or the browser
 * has no AudioWorklet, nothing is heard and the line is shown as ever.
 */
import { type ChimeraPlanner } from "./chimera-engine.js";
/** How a line is said: whose voice, and from where. */
export interface Said {
    /** Hertz. */
    pitch: number;
    /** 1 is a plain pace. */
    rate: number;
    /** -1 full left to 1 full right. */
    pan: number;
    /** 0 to 1. */
    gain: number;
    /** Which of the speaker's voices says it (D183), counted from 0; left out, its first. */
    voice?: number;
}
export interface Speaker {
    /** Begins whatever can be made ready before a press (its lines), if anything. */
    warm?(): void;
    /** Makes ready; called from a press. */
    prepare(): Promise<void>;
    /** Says a line; done when it has been said, or was stopped. */
    say(text: string, how: Said): Promise<void>;
    stop(): void;
    dispose(): void | Promise<void>;
}
export declare const VOICE: {
    /** Lowest and highest voice, hertz; slowest and fastest pace. */
    readonly pitch: readonly [104, 186];
    readonly rate: readonly [1.08, 1.3];
    /** Full loudness within `near` metres, down to `least` at `far` and beyond. */
    readonly near: 4;
    readonly far: 26;
    readonly least: 0.18;
    /** One behind the listener is this much quieter. */
    readonly behind: 0.8;
    /** A line that has waited this long is not said, seconds. */
    readonly stale: 1.5;
};
/**
 * A fighter's own voice, from its name: the same every time. Names that
 * end in a number (a squad's first, second, third) are spread well apart,
 * so squad-mates do not sound alike.
 */
export declare function voiceOf(id: string): {
    pitch: number;
    rate: number;
    voice: number;
};
/**
 * Where a voice is heard from: `listener.heading` in radians, 0 facing +z
 * and turning toward +x positive (the arena's own way). Facing +z, +x is
 * on the listener's left.
 */
export declare function heardFrom(listener: {
    at: {
        x: number;
        z: number;
    };
    heading: number;
}, from: {
    x: number;
    z: number;
}): {
    pan: number;
    gain: number;
};
/** How a line made once is played for each voice: the lowest voice this much slower and deeper, the highest this much quicker and higher. */
export declare const TONE: readonly [0.88, 1.14];
/** The playback rate for a voice's pitch (D170): one recording, many voices. */
export declare function toneOf(pitch: number): number;
/**
 * A voice (D183). The owner: "we need a way to make the voices sound more
 * varied when using Chimera." One recording played faster or slower is
 * one voice at different speeds. The engine is a model of a body speaking,
 * and a different body is a different voice: how high it speaks, how fast,
 * how far toward a woman's body or a child's (which shortens what the
 * sound passes through, and so changes its colour, not only its pitch),
 * how rough and how breathy.
 */
export interface VoiceLook {
    name: string;
    /** Hertz. */
    pitch: number;
    /** 0.85 to 1.35. */
    rate: number;
    /** 0 to 1: toward a woman's body, and toward a child's. */
    female: number;
    child: number;
    /** 0 to 1 each. */
    roughness: number;
    breathiness: number;
}
/** Voices to hand: five bodies, from low and rough to small and bright. */
export declare const LOOKS: Record<"low" | "mid" | "high" | "woman" | "small", VoiceLook>;
/** A voice for a name, the same every time: one of those given, by the name. */
export declare function lookFor(name: string, from?: readonly VoiceLook[]): VoiceLook;
/** A line that has waited this long behind the same voice's earlier lines is not said, seconds (D183). */
export declare const LINE_STALE = 6;
/**
 * A line in parts short enough to be made quickly (D183): its sentences;
 * a long sentence at its commas; never a part over `most` letters, and
 * none of a few letters left alone at an end.
 */
export declare function partsOf(text: string, most?: number): string[];
/** A first part longer than `over` letters is begun at its first clause, with at least `least` letters either side of the cut. */
export declare const QUICK: {
    readonly over: 44;
    readonly least: 12;
};
/** Where a world serves the voice's files: the engine, its dictionary and its audio thread's script. */
export declare const VOICE_FILES = "/voice/kit/";
/**
 * A line made by CHIMERA, off the clock: as fast or slow as the machine
 * manages, never heard while it is made. Trimmed of the quiet at each end
 * and brought to one loudness, so near and far mean what they should.
 */
export declare function makeLine(planner: ChimeraPlanner, text: string, o: VoiceLook, 
/** Where the voice's files are served (`VOICE_FILES` unless said). */
base?: string): Promise<Float32Array>;
/**
 * Made lines kept between visits (D173). The owner, a day's reloads after
 * the voices came: "where did the voice barks go?" Every reload threw the
 * made lines away and made all of them again, minutes of work on a busy
 * machine, and a line not made yet is not said. Kept, a reload has them
 * at once, and the engine is not even fetched.
 */
export interface LineStore {
    get(key: string): Promise<Int16Array | undefined>;
    set(key: string, samples: Int16Array): Promise<void>;
}
/** What a made line is kept under: the making's own version, the voice it was made in, and its words. */
export declare function lineKey(text: string, voice: VoiceLook): string;
/** The rate the made lines are in, hertz. */
export declare const MADE_HZ: number;
/** A made line as it is kept (half the size), and back. */
export declare function toKept(samples: Float32Array): Int16Array;
export declare function fromKept(kept: Int16Array): Float32Array;
/** The browser's own store for this site (IndexedDB): nothing leaves the machine. Where there is none, nothing is kept. */
/** The most made lines kept in a browser, bytes (D197): about twenty minutes of speech. The longest unused go first. */
export declare const KEPT_MOST: number;
export declare function linesInBrowser(name?: string, most?: number): LineStore;
/** How the made lines stand: how many of them are made, what was played, and why it stopped if it did. */
export interface MadeStatus {
    made: number;
    of: number;
    played: number;
    /** Seconds of speech made, and seconds it took to make. */
    seconds: number;
    took: number;
    /** How many of the made lines were kept from an earlier visit (D173). */
    kept: number;
    /**
     * Whether the browser is letting sound out (D175): "running" when it
     * is; "suspended" while it waits for a press; "none" before any.
     */
    sound: "none" | "running" | "suspended" | "closed";
    /**
     * The loudest the last line was where it leaves for the speakers, 0 to
     * 1 (D175): above nothing, a line really went out. Listened to on the
     * way out, so a check need not take "it was started" for "it sounded".
     */
    out: number;
    failed?: string;
}
/** How long a line waits for the browser to let sound out, ms, before it is shown and not heard. */
export declare const LET_OUT_MS = 400;
/**
 * CHIMERA as the speaker (D170): the voice engine, in the page, its files
 * served at `base` (`VOICE_FILES`, `/voice/kit/`, unless said).
 *
 * The engine makes a second of speech in most of a second on a desk
 * machine: spoken live beside a 3D world it ran over its time in up to half
 * of its readings (measured, D170), which is heard as breaks in the
 * sound. So every line a fight can call out (`lines`) is made once, off
 * the clock, from when the visitor comes near (`warm`), in the order
 * given, and played back when it is called: at once, and never over its
 * time. One recording serves every fighter: played a little slower and
 * deeper for one, quicker and higher for another (`toneOf`). A line not
 * made yet is not said.
 */
export declare function chimeraSpeaker(lines: readonly string[], o?: {
    /**
     * The voices its lines are made in (D183): each line in each. A line
     * is said in the voice asked for (`Said.voice`), or until that is
     * made, in another. Left out, one middling voice.
     */
    looks?: readonly VoiceLook[];
    /** Where made lines are kept between visits (D173); left out, they are made again each visit. */
    keep?: LineStore;
    /** Where its files are served: `VOICE_FILES` unless said. */
    base?: string;
    /**
     * Where it is heard (the kit's): a sound context the page already has, and the node its lines go into. In a kit
     * world that is the world's own sounds (`sounds.context`, `sounds.input("effects")`): heard at the visitor's own
     * volume, in the room's echo, through the one limiter, and let out by the press that lets the world's sound out.
     * Left out, a context of its own, straight to the speakers, as the playground's.
     */
    out?: {
        context: AudioContext;
        destination: AudioNode;
    };
}): Speaker & {
    status(): MadeStatus;
    /** The lines that are made and can be said now. */
    ready(): string[];
    /**
     * Any line, in any voice (D183): what an agent says that no one could
     * list ahead (a bartender's answer, a mind's own words). Made a part at
     * a time just before it is said (a sentence, or a clause of a long one),
     * each part kept for the next time, the next being made while one is
     * said. Done when it has been said; false if it could not be.
     */
    line(text: string, look: VoiceLook, where?: {
        pan: number;
        gain: number;
    }, 
    /** `started` is told when its first sound begins (D197): how long a listener waited is that moment less when it was asked. */
    on?: {
        started?: () => void;
    }): Promise<boolean>;
    /**
     * Lines an agent is likely to say, made ahead in its voice (D183), one
     * after another behind whatever is being said now: its greeting, its
     * stock answers. Then they are said the moment they are wanted. Needs no
     * press on the page. Those kept from an earlier visit are not made again.
     */
    ahead(texts: readonly string[], look: VoiceLook): void;
    /** One line as it is made in a voice, at `MADE_HZ`: for a check, or a look at a voice before it is used. */
    sample(text: string, look: VoiceLook): Promise<Float32Array>;
};
