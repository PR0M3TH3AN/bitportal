/**
 * A CHOIR of the kit's Docents (NSWP-18, protocol/18-performances.md): the performers of a performance, each a
 * `DocentFigure` standing where a stage puts it, each moving by its own line and heard from where it stands.
 *
 *   const choir = new Choir(performance, layout);          // a stage: SATB_LAYOUT, or a world's own
 *   scene.add(choir.group);                                // +z toward the audience
 *   choir.start(ctx.audio.context, ctx.audio.music);       // the world's own sound: the visitor's level, its echo
 *   choir.update(dt, { at: eyes, forward, immersive });    // every frame
 *
 * How each performer moves is the kit's own Docent driven as a world drives it:
 * - **where it looks** is its head's turn: out over the audience while it sings, a little up for a high note; about
 *   the room and to its neighbours while it waits (`music-idle.ts`), its body turning to follow as a person's does;
 * - **its face** is the vowel it holds, a face of the artist's set (`showFace`), and its own while it waits;
 * - **its body** is the breath before a phrase, the sway on the beat, a nod, the music's lean (`perform`);
 * - **its hands** are places its arms reach for (its tracked hands, as a headset's are): each singer's own way of
 *   holding them, from its body's own shape and never through it (`music-hands.ts`); a player's over its keys.
 *
 * Every performer of a programme can stand on the stage for every work (`waiting`): one with nothing in this work
 * waits through it, quiet. Its words are on the visitor's screen while it sings, by default (`music-captions.ts`).
 * Each part is its own part where a world has one (`usePart`, as `makeParts` hands each; or `useSamples`), else a stand-in
 * voice (`music-stand-in-voice.ts`). A part is held as small as it came and decoded a window at a time shortly before it
 * is due (`music-windows.ts`): what a choir holds decoded is a few seconds a performer, whatever the work's length.
 */
import * as THREE from "three";
import { type Look } from "@nswp/core";
import { type DocentFigure } from "./docent.js";
import { type Performance, type Performer } from "./music-performance.js";
import { type Around, type IdleTemper } from "./music-idle.js";
import { type HandPlace } from "./music-hands.js";
import { StandInVoice } from "./music-stand-in-voice.js";
import { Captions } from "./music-captions.js";
import { type Acoustics } from "./music-acoustics.js";
import { LoudnessMeter } from "./music-loudness.js";
import { PartPlayer, type HeldPart, type PartTaker } from "./music-windows.js";
import { type InstrumentDecl } from "./music-instruments.js";
import { type HeldBody, type HeldPose } from "./music-held.js";
/** A rest within a work longer than this (seconds to its next note) and a singer waits at ease, looking about. */
export declare const LONG_REST = 6;
/**
 * A STAGE (`stage.json`, NSWP-18): where each part stands, in the stage's own metres (x across, +z toward the audience,
 * 0 at the middle of its front edge). A world places the stage's group where its venue is.
 */
export interface StageLayout {
    /** For each part, its row and the span across it fills (its performers spread evenly from `from` to `to`). */
    parts: Record<string, {
        row: number;
        from: number;
        to: number;
    }>;
    /** Each row's distance back from the front (metres) and its riser's height. */
    rows: readonly {
        back: number;
        up: number;
    }[];
    /** Where the conductor stands, facing the performers (−z). */
    conductor?: {
        x: number;
        z: number;
    };
    /** Where the audience's ears are, for a world placing seats: a middle and a depth. */
    audience?: {
        x: number;
        z: number;
        depth: number;
    };
    /**
     * Where each instrument part's player is, and which way it faces (radians about y, 0 toward the audience): by its
     * part's id. An organ's console is best on the audience's left at 2π/3, across the stage and a little toward the
     * choir, so its hands are seen from the audience and its console is not between them.
     */
    players?: Record<string, {
        x: number;
        z: number;
        facing: number;
    }>;
    /** The room: how far back a performer carries (`music-acoustics.ts`). Left out, open air. The echo is the world's. */
    acoustics?: Acoustics;
    /**
     * A part's own level, in dB, by its id: on top of the kit's (players brought up to `PLAYER_LOUDNESS` from their own
     * parts, singers as made). `{ organ: -3 }` a little under the kit's; left out, 0 for each.
     */
    levels?: Record<string, number>;
}
/** The usual layout of an SATB choir: sopranos and altos in front, tenors and basses behind on a riser. */
export declare const SATB_LAYOUT: StageLayout;
/** A performer's own look, by default: the robe and halo of a choir, its colours by its part, its mark by its seed. */
export declare function performerLook(part: Performance["parts"][number], performer: Performer): Look;
interface Performing {
    /** A singer, or a player at its instrument. `waits`: on the stage with nothing in this work. */
    kind: "singer" | "player";
    /** A seated player: the top of its seat, in the stage's frame. */
    seat?: number;
    instrument: InstrumentDecl | null;
    waits?: boolean;
    part: string;
    performer: Performer;
    figure: DocentFigure;
    /** Where its feet are on the stage, and which way it faces (radians about y, 0 toward the audience). */
    place: THREE.Vector3;
    facing: number;
    dynamics: readonly (readonly [number, number])[] | undefined;
    temper: {
        scale: number;
        phase: number;
    };
    now: {
        lift: number;
        lean: number;
        raise: number;
        open: number;
    };
    /** Where its hands are going, in its body's own space: what its arms reach for. */
    hands: {
        right: HandPlace;
        left: HandPlace;
    };
    face: string | null;
    side: number;
    voice: StandInVoice | null;
    /** Its own part, as held (`usePart`), and how to stop hearing that more of it has come. Null: a stand-in sings. */
    made: HeldPart | null;
    unlisten: (() => void) | null;
    /** Its own part playing (a window at a time), into its place in the room. */
    playing: PartPlayer | null;
    panner: PannerNode | null;
    /** Its own level: the kit's (a player's, from its part as measured so far) and the world's, in dB; and its gain. */
    loud: {
        kit: number;
        world: number;
        /** The part it measures, how many of its windows it has measured, and whether enough to be heard at its level. */
        of: HeldPart | null;
        meter: LoudnessMeter | null;
        measured: number;
        ready: boolean;
        gain: GainNode | null;
        /** The measuring under way, if any: one at a time. */
        measuring: object | null;
    };
    idle: IdleTemper;
    around: Around;
    /** An instrument in its hands (`InstrumentDecl.held`): its model and bow, in its body's space, and where they are now. */
    held?: {
        instrument: THREE.Object3D;
        bow: THREE.Object3D | null;
        pose: HeldPose | null;
        body?: HeldBody;
    };
    /** Its instrument and bow, made with the choir and drawn with every other player's in one call, until they are in its hands. */
    heldModels?: {
        instrument: THREE.Object3D;
        bow: THREE.Object3D | null;
    };
    /** Its body's joints by name, found once for the body it has (a search of its every part, each frame, otherwise). */
    joints?: {
        body: THREE.Object3D;
        byName: Map<string, THREE.Object3D | null>;
    };
}
export declare class Choir implements PartTaker {
    /** Put this in the scene where the stage is: its +z faces the audience. */
    readonly group: THREE.Group;
    readonly performers: Performing[];
    /** Its words on the visitor's screen, unless the world said not; null while its work has none. */
    get captions(): Captions | null;
    private words;
    /** How its words are shown (the world's `captions`), for a work it changes to; null where the world said not. */
    private readonly wordsAs;
    /** The work it performs now (`perform` changes it). */
    get performance(): Performance;
    private work;
    /** Whether it was seen last frame: a hidden choir's figures are posed by nothing (and three.js walks none: `Stage`). */
    private seen;
    /** The room it performs in. */
    readonly room: Acoustics;
    private carry;
    private startAt;
    private level;
    private audio;
    private looking;
    /** The timeline it is kept to, while it plays (`start(…, { keep })`), and how it has kept to it. */
    private keeping;
    /** Disposed: a part handed on later (a fetch still on its way) is not held. */
    private disposed;
    private heardFrom;
    private rows;
    private readonly world;
    /** Where the world serves the kit's Docent files. */
    private readonly docentAt;
    /** What its players' seats are drawn in: the world's, or its own alloy (made at its first seat). */
    private readonly furniture;
    private ownFurniture;
    /** Every held instrument and bow, in one draw (`music-held-batch.ts`). */
    private heldBatch;
    private readonly levels;
    constructor(performance: Performance, layout?: StageLayout, o?: {
        /** Where the world serves the kit's Docent files. Left out, "/docent/kit/". */
        at?: string;
        /** Each performer's look. Left out, `performerLook`. */
        look?: (part: Performance["parts"][number], performer: Performer) => Look;
        /** The words on the visitor's screen while it sings: on unless `false`; a part to follow, and distances. */
        captions?: boolean | {
            part?: string;
            near?: number;
            far?: number;
        };
        /** The rest of a programme's performers, with nothing in this work: each stands in its place and waits. */
        waiting?: readonly Performance["parts"][number][];
        /**
         * What its players' seats are drawn in: a world's own alloy (`createAlloy`), so they match its benches. Left out,
         * an alloy of the choir's own, in the players' gold.
         */
        furniture?: THREE.Material;
    });
    /**
     * Its singers at the kit's level for a choir of their number (`singerLevel`): so many voices summed sit over the
     * place's own sounds, not into the one limiter. Those waiting through the work are not counted.
     */
    private singersLeveled;
    /**
     * Changes works in place: the figures stay where they stand, and each takes the new work's notes, words and dynamics
     * by its part and its place in it (the first soprano the first soprano's). It stops, and lets every part go first
     * (`forget`): give it the new work's parts (`makeSingerParts(from, choir)`), then `start`, as for the first. A
     * performer with nothing in the new work stands and waits through it, as one the choir was built waiting does
     * (`o.waiting`). A part the new work has that this choir has no place for (a part it wasn't built with, more singers
     * in a part than it has, or another instrument in a player's place) is refused, by its name, and nothing is changed:
     * build a choir with every work's cast (`o.waiting`) to change between them.
     */
    perform(next: Performance): void;
    private add;
    /** Its players' parts, by their performers' ids, as `makeParts` takes them (`instruments`): the instruments of this work. */
    get players(): string[];
    /** Where the performance is now, in its seconds; null when it is not playing. */
    get at(): number | null;
    /**
     * Where the performance is as the visitor hears it: `at` less the time a sound takes to reach their ears
     * (`heardLatency`: about 50 ms on a desk's speakers, 150 to 250 ms more over Bluetooth). Each frame's figures (mouths,
     * hands, keys, bows) and the words on screen go by this, so they are seen with the sound, not before it. Null when it
     * is not playing.
     */
    get heardAt(): number | null;
    /**
     * Starts `from` seconds into the performance. `ctx` and `out` are the world's: on the kit, `ctx.audio.context` and
     * `ctx.audio.music`, so it is heard at the visitor's music level, rings with the place's echo, goes quiet at "All
     * sound off" and passes the kit's limiter (do not also `setLevel` it then). It brings no echo of its own. `echo`: the
     * world's echo is on here, and its voices carry twice as far, as the kit's echo follows each one's fall-off.
     */
    start(ctx: BaseAudioContext, out: AudioNode, from?: number, o?: {
        echo?: boolean;
        keep?: () => number | null;
    }): void;
    /**
     * How it has kept to the timeline it was started on (`start(…, { keep })`): its last reading (its position less the
     * timeline's, in seconds), and the moves it made and their sum. Null when it keeps to none.
     */
    get inStep(): {
        gap: number | null;
        moves: number;
        moved: number;
    } | null;
    /**
     * Moved `by` seconds on the audio clock (its position less the timeline's): its second 0 that much later, every part
     * placed again from a moment a little ahead (`PartPlayer.moveTo`), every stand-in's notes again from where it is now.
     */
    private moveBy;
    /**
     * A performer's own part (mono, from the performance's second 0), in place of its stand-in: as `makeParts` and
     * `fetchServedParts` hand each (pass the choir itself), held as it came and decoded a window at a time as it is due.
     * As more of it comes (a served part's opening, then the rest) it plays on. Another part given in its place (made here
     * after a served one failed) takes over at one moment, at the same sample. Once the choir is disposed, nothing is held
     * (false).
     */
    usePart(performer: string, part: HeldPart): boolean;
    /**
     * A performer's own part as samples (mono, from the performance's second 0): held as given (the caller's own copy, not
     * copied again) and played a window at a time. Given again, longer, it carries on from the same sample.
     */
    useSamples(performer: string, samples: Float32Array, rate: number): boolean;
    /**
     * A part's own level, in dB, on top of the kit's: every performer of the part (its id) is brought to it over about a
     * second. As `StageLayout.levels`, while it plays.
     */
    setPartLevel(part: string, db: number): void;
    /** The level a performer is played at now, in dB (the kit's and the world's): 0 for a singer the world left as made. */
    levelOf(performer: string): number | null;
    /**
     * A player's part measured (`LoudnessMeter`) a window at a time, each decoded, measured and let go: its first
     * `MEASURE_AT_ONCE_S` before it is first heard, so it is heard at its level from its first note; the rest as it comes.
     * Each time more is measured, its level follows (`leveled`), over about a second.
     */
    private measure;
    /** A performer's own gain, at its level, into the choir's output: made the first time it is heard in a start. */
    private gainOf;
    /** Its gain to its level now: at once (before it is heard), or over about a second. */
    private leveled;
    /** How loud the loudest of its performers is at `from` (a gain, 1 near them), by the room's fall-off for its voices. */
    heardLevel(from: THREE.Vector3): number;
    /**
     * How far a performer stands from `from` (a point in the world), in metres: for `makeSingerParts`' `distance`, so the
     * nearest singers' parts are fetched first. Infinity for one this choir hasn't.
     */
    distanceTo(performer: string, from: THREE.Vector3): number;
    /** Its level, 0 to 1, for a world playing it on its own output. On the kit's `ctx.audio.music` leave it at 1. */
    setLevel(v: number): void;
    /** How many perform their own part (the rest stand-ins), and how many have a part in this work. */
    get partsReady(): number;
    get partsTotal(): number;
    /** Where a performer's voice comes from: its head, in the world. */
    private voiceAt;
    /**
     * A performer's own part, sounding from where the music is (`PartPlayer`): its windows placed on the audio clock from
     * now on. A part in another's place (made here after a served one failed) takes over at one moment a little ahead, at
     * the same sample, so the bar is the one everyone hears.
     */
    private playPart;
    /**
     * Every playing part's next windows decoded and placed on the clock. Asked every `PLAY_LOOK_S` while it plays; an
     * offline render asks for it itself (at each `suspend`), and awaits it.
     */
    look(): Promise<void>;
    stop(): void;
    /**
     * Lets every performer's own part go (what it holds, as it came, and any window decoded), after stopping: the figures
     * stay where they stand. Each is a stand-in again until it is given its part once more (`usePart`).
     */
    forget(): void;
    /**
     * Each frame: every performer from the music (or waiting), and the listener where the visitor's head is. `head` is
     * the visitor's eyes and the way they face, in the world; `immersive` in a headset (the words are then drawn in the
     * scene).
     */
    update(dt: number, head?: {
        at: THREE.Vector3;
        forward: THREE.Vector3;
        immersive?: boolean;
    }): void;
    /** The listener where the visitor's head is, while it plays. */
    private heard;
    /**
     * Its hands' places, in its body's own space, given to its arms as tracked hands (the kit's Docent reaches for a
     * hand made visible; its fingers along the grip's -Y, its palm along ±X), in its figure's group's space.
     */
    private reachFor;
    /** Who stands beside whom: the singers row by row, and each one's neighbours as a turn of its head. */
    private neighbours;
    /** Which waiting singers are turned to a neighbour and talking now: both of a pair at once, never both ways. */
    private talking;
    dispose(): void;
}
export {};
