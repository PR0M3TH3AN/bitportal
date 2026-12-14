/**
 * THE WORDS BEING SUNG, ON THE VISITOR'S SCREEN (NSWP-18, "The words on screen"; the owner of the archive the first works came from: "when the player is near the music being sung, can we
 * have the lyrics being sung shown and followed along on the players screen. Have it fade in and out based on how far
 * they are from the music. Like dynamic captions.").
 *
 * Read from the performance, nothing else: a singer's syllables (their words, when each is sung, where a word and a
 * phrase end) make lines of words, a line a phrase. At a moment the line being sung is shown, each word as it is: sung
 * already, being sung (filled as its syllables go by), or to come. A line comes up a moment before it is sung and stays
 * a moment after. How strongly it shows goes by how far the visitor is from the singers: fully near, fading out
 * further off, gone where they would hardly hear them.
 *
 * In a headset no page is seen over the world, and every flat function works there too, so there
 * the same line is drawn in the scene: a panel low in the view, a little way ahead, following the head gently and
 * fading with distance as on the screen (`InSceneCaption`).
 *
 * The visitor's own switch, "Words of what is sung" (`sound.words`), turns them off: `Captions.setOff(true)` hides them
 * at once and keeps them hidden until it is turned on again. A world may not show them where the visitor turned them off.
 *
 * Any world with a performance and a place for its singers can show them. The pure part (`captionLines`, `captionAt`,
 * `captionStrength`) is tested; `Captions` only draws it, in the page over the world or in the scene.
 */
import * as THREE from "three";
import type { Performance, Performer } from "./music-performance.js";
export interface CaptionWord {
    text: string;
    /** When each of its syllables is sung (seconds into the performance). */
    syllables: {
        start: number;
        end: number;
    }[];
    start: number;
    end: number;
}
export interface CaptionLine {
    words: CaptionWord[];
    start: number;
    end: number;
}
/** Seconds a line comes up before it is sung, and stays after. */
export declare const LEAD_IN = 0.8;
export declare const LINGER = 1.2;
/**
 * Which singer's words to show: the part a world names, else the first singing part with words (in a hymn every part
 * sings the same words; where they differ, the melody's are the ones to follow).
 */
export declare function captionedPerformer(p: Performance, part?: string): Performer | null;
/**
 * A syllable that only holds the one before it on a further note: the archive's works write one for each held note of
 * a melisma, `~`. It adds no letters; the syllable it holds lasts until it ends ("Emman~~uel" was on screen).
 */
export declare const HELD_SYLLABLE = "~";
/** A performer's words, line by line: syllables joined into words, words into lines at each phrase's end. */
export declare function captionLines(f: Performer): CaptionLine[];
export type WordState = "sung" | "now" | "coming";
export interface CaptionNow {
    line: CaptionLine;
    /** Each word as it is now, and how far through it the singing is (0 to 1). */
    words: {
        text: string;
        state: WordState;
        through: number;
    }[];
}
/** The line to show at `t`, and each word's state; null between lines (outside a line's lead-in and linger). */
export declare function captionAt(lines: readonly CaptionLine[], t: number): CaptionNow | null;
/**
 * How strongly the words show at a distance from the singers (metres): fully within `near`, fading to nothing at
 * `far`, eased at both ends so walking in or out is a fade, not a step.
 */
export declare function captionStrength(distance: number, near?: number, far?: number): number;
/**
 * The words follow the sound (the owner, 2026-12-07: "lets make sure the lyrics that play along with the music are
 * visible anywhere the music is heard and fade out with the sound"): full wherever the singers are heard well, that is
 * within the room's `heardTo` (their level −12 dB or more, `music-acoustics.ts`), and fading on the same decibel scale
 * as their voices fall to nothing at `CAPTION_GONE_DB`, where they are hardly heard at all. A choir gives its captions
 * its voices' own level where the visitor is (`Choir.update`), so the words are seen as far as the voices carry, the
 * echo's longer reach included, and never a shorter range.
 */
export declare const CAPTION_FULL_DB = -12;
/** Where the words are gone: the voices 36 dB below their level near, under any room's own sound. */
export declare const CAPTION_GONE_DB = -36;
/** How strongly the words show where the voices are heard at `level` (a gain, 1 near them), eased at both ends. */
export declare function captionStrengthOfLevel(level: number): number;
/**
 * When the words let go of a place that has stopped telling them. They used to let go after half a second untold,
 * for "the place stopped, or the visitor went too far for it to be asked". But a place far off may be told only on
 * its turn, every dozen frames or so: past half a second on a device drawing under about 24 frames a second, and on
 * any world that tells its choir less often. There the words blinked on and off about once a second while the singers
 * were still heard well. Now: after a second, or twice the longest of the last eight gaps between tells (each counted
 * up to 3 s), whichever is longer. A place told every frame still lets go after a second; one told every 0.75 s keeps
 * its words. The same rule as nswp-agents' (its D312, 2026-12-11).
 */
export declare class ToldEvery {
    private at;
    private readonly gaps;
    /** Told at `ms` (the page's clock). */
    tell(ms: number): void;
    /** Untold long enough, at `ms`, to let go (and never told). */
    stale(ms: number): boolean;
}
/**
 * The captions drawn in the page, over the world: one line at a time, at the foot of the screen above the controls,
 * words sung already bright, the word being sung filling as it goes, words to come dimmer. For a screen reader, each
 * line is said once as it comes up (not every syllable), in a polite live region.
 */
/** How a line of words looks on the visitor's screen: the captions, and a programme's host's lines too. */
export declare const CAPTION_BOX: {
    position: string;
    left: string;
    bottom: string;
    transform: string;
    maxWidth: string;
    padding: string;
    borderRadius: string;
    background: string;
    color: string;
    font: string;
    textAlign: string;
    letterSpacing: string;
    textShadow: string;
    pointerEvents: string;
    opacity: string;
    zIndex: string;
};
export declare class Captions {
    private readonly o;
    private readonly box;
    private readonly said;
    private lines;
    private shown;
    private spans;
    private strength;
    /** What it is fading toward, and when it was last told (a place far off is told less often, or not at all). */
    private want;
    private readonly told;
    private frame;
    constructor(performer: Performer, parent?: HTMLElement, o?: {
        near?: number;
        far?: number;
        /**
         * The place's sounds, whose levels hold the visitor's "Words of what is sung" (`words`): given, the words follow it,
         * hidden while it is off and back when it is on, as the visitor sets it here or in their client's menu.
         */
        sounds?: {
            levels: {
                words: boolean;
            };
            onChange(fn: (levels: {
                words: boolean;
            }) => void): () => void;
        };
    });
    private unfollow;
    /**
     * Each frame: the performance's time (null when it is not playing) and how far the visitor is from the singers. In a
     * headset, `xr`: where their head is and which way it faces, and the scene to draw the line in. `level`: how loud the
     * singers are where the visitor is (a gain, 1 near them), as a choir says it; given, the words follow it
     * (`captionStrengthOfLevel`), and `near` and `far`, where a world set them, only ever show the words further.
     */
    update(t: number | null, distance: number, xr?: {
        at: THREE.Vector3;
        forward: THREE.Vector3;
        root: THREE.Object3D;
    } | null, level?: number): void;
    /**
     * Its own fade, each frame of the page while it shows (told only now and then by a place far off, it was once left
     * at a tenth): toward what it was last told, a quarter-second ease, and toward nothing once the place has stopped
     * telling it (`ToldEvery`: not half a second, which a far place's turns outlast on a slow device).
     */
    private last;
    private xr;
    private scene;
    private now;
    private fade;
    /**
     * Another work's words, from its performer (`captionedPerformer`), or none: what is shown is hidden at once, and the
     * visitor's switch (`setOff`) and the world's distances stay as they were. A choir calls it as it changes works
     * (`Choir.perform`).
     */
    follow(performer: Performer | null): void;
    /** The visitor's switch (`sound.words`): off hides the words at once and keeps them hidden until it is on again. */
    setOff(off: boolean): void;
    private off;
    /** Hidden at once (the visitor left the place, or the world took the singers away). */
    hide(): void;
    dispose(): void;
}
/** How far ahead of the eyes the line hangs in a headset (metres), how far below them, and how wide it is. */
export declare const IN_SCENE: {
    ahead: number;
    below: number;
    width: number;
};
/**
 * The line drawn in the scene, for a visitor in a headset: a panel low in the view, IN_SCENE.ahead metres ahead and
 * IN_SCENE.below under the eyes, turned to face them. It follows the head gently (half a second to catch up) so
 * looking about does not drag the words across the eyes, behind anything nearer (the kit's menu held up), and
 * as strong as on the screen. Its words are drawn as on the screen: sung bright, the one being sung filling, to come dim.
 */
export declare class InSceneCaption {
    private readonly step;
    private readonly canvas;
    private readonly g;
    private readonly texture;
    private readonly material;
    readonly mesh: THREE.Mesh;
    private drawn;
    private placed;
    private lastMs;
    private lastFrame;
    private readonly head;
    private readonly forward;
    /** `step`: the fade stepped to now, and the line to show; asked once each frame it is drawn. */
    constructor(step: () => {
        strength: number;
        now: CaptionNow | null;
    });
    /** In the scene (a headset), drawn each frame while it is: or, given null, out of it. */
    into(root: THREE.Object3D | null): void;
    /** Placed and drawn for this frame, at this strength (0: drawn at nothing, and placed afresh when it comes up). */
    private show;
    private draw;
    dispose(): void;
}
