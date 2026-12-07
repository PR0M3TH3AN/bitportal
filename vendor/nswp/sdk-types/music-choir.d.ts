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
 * Each part is its own part where a world has made it (`useSamples`), else a stand-in voice (`music-stand-in-voice.ts`).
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
import { type InstrumentDecl } from "./music-instruments.js";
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
    /** Where each instrument part's player stands, and which way it faces (radians about y, 0 toward the audience). */
    players?: Record<string, {
        x: number;
        z: number;
        facing: number;
    }>;
    /** The room: how far back a performer carries (`music-acoustics.ts`). Left out, open air. The echo is the world's. */
    acoustics?: Acoustics;
}
/** The usual layout of an SATB choir: sopranos and altos in front, tenors and basses behind on a riser. */
export declare const SATB_LAYOUT: StageLayout;
/** A performer's own look, by default: the robe and halo of a choir, its colours by its part, its mark by its seed. */
export declare function performerLook(part: Performance["parts"][number], performer: Performer): Look;
interface Performing {
    /** A singer, or a player at its instrument. `waits`: on the stage with nothing in this work. */
    kind: "singer" | "player";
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
    made: {
        buffer: AudioBuffer | null;
        samples: Float32Array;
        rate: number;
    } | null;
    playing: {
        source: AudioBufferSourceNode;
        panner: PannerNode;
    } | null;
    idle: IdleTemper;
    around: Around;
}
export declare class Choir {
    readonly performance: Performance;
    /** Put this in the scene where the stage is: its +z faces the audience. */
    readonly group: THREE.Group<THREE.Object3DEventMap>;
    readonly performers: Performing[];
    /** Its words on the visitor's screen, unless the world said not. */
    readonly captions: Captions | null;
    /** The room it performs in. */
    readonly room: Acoustics;
    private carry;
    private startAt;
    private level;
    private audio;
    private heardFrom;
    private rows;
    private readonly world;
    /** Where the world serves the kit's Docent files. */
    private readonly docentAt;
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
    });
    private add;
    /** Where the performance is now, in its seconds; null when it is not playing. */
    get at(): number | null;
    /**
     * Starts `from` seconds into the performance. `ctx` and `out` are the world's: on the kit, `ctx.audio.context` and
     * `ctx.audio.music`, so it is heard at the visitor's music level, rings with the place's echo, goes quiet at "All
     * sound off" and passes the kit's limiter (do not also `setLevel` it then). It brings no echo of its own. `echo`: the
     * world's echo is on here, and its voices carry twice as far, as the kit's echo follows each one's fall-off.
     */
    start(ctx: BaseAudioContext, out: AudioNode, from?: number, o?: {
        echo?: boolean;
    }): void;
    /** A performer's own part, made from the score (mono, from the performance's second 0), in place of its stand-in. */
    useSamples(performer: string, samples: Float32Array, rate: number): boolean;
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
    private playPart;
    stop(): void;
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
