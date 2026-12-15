/**
 * THE INSTRUMENTS, stand-ins made from code until the artist's models replace them by name (the owner: "code
 * stand-ins first"). Each is described as data (`instrument.json`'s shape, settled name): what it is, where its player
 * stands to it, and how its player's hands meet it. The model is built here from plain shapes.
 *
 * - **keys** (organ, piano): a console before the player; each hand over the keys by the notes sounding, the left on
 *   the lowest, the right on the highest, pressed as a note begins.
 * - **held** (strings, winds): the instrument in its player's hands, as `held` says where it rests (under the chin, on
 *   the floor between the knees, at the lips); a bowed string's left hand stopping each note on the string its pitch
 *   picks, its bow drawn across that string, turned at each note; a wind's hands on its keys, a breath before each
 *   phrase (`music-held.ts`). Its music stand before it.
 * - any other: a music stand before the player, its hands held as a singer's.
 *
 * Each stand-in is built in the instrument's own frame (`held`): its origin where it rests on its player, +y along it,
 * +z out of its front. The artist's model of an instrument, made in the same frame, replaces the stand-in by its name
 * (`held-<id>`, its bow `bow-<id>`).
 */
import * as THREE from "three";
import { MeshBuilder } from "./mesh.js";
export interface InstrumentDecl {
    /** Its id, as the archive names its sound ("church-organ", "violin"). */
    id: string;
    kind: "keys" | "stand";
    /** The lowest and highest key its keyboard spans (MIDI), for where a hand goes. */
    keys?: [number, number];
    /** The keyboard's width (metres), height and how far before the player. */
    keyboard?: {
        width: number;
        y: number;
        z: number;
    };
    /**
     * What its player sits on, as an orchestra's do, each the kit's own piece (models.ts): a `"bench"` this long across,
     * backless (an organ's); a `"chair"`, a kit bench one place wide with its back; a `"stool"` this tall (a double
     * bass player's). Left out, its player stands.
     */
    seat?: {
        kind: "bench";
        length: number;
    } | {
        kind: "chair";
    } | {
        kind: "stool";
        height: number;
    };
    /** How its player holds it, where it is held (strings, winds): `music-held.ts` places it and its player's hands. */
    held?: HeldDecl;
}
/**
 * An instrument held in its player's hands, in its own frame: its origin where it rests on its player (a violin's end
 * under the chin, a cello's spike on the floor, an oboe's reed at the lips), +y along it to its far end, +z out of its
 * front (its strings' side; a wind's keys).
 */
export interface HeldDecl {
    /**
     * Where it rests: `"chin"` on the left collarbone under the chin, its neck out to the left and forward (violin,
     * viola); `"floor"` on its spike on the floor between the knees, leaning back to the left shoulder (cello, double
     * bass); `"mouth"` its reed at the lips, pointing forward and down (oboe).
     */
    on: "chin" | "floor" | "mouth";
    /** End to end, metres, its spike included. */
    length: number;
    /** A floor instrument's spike, metres: its body begins this far along. */
    spike?: number;
    /** A bowed string's open strings, MIDI, lowest first: a note is stopped on the highest at or below it. */
    strings?: number[];
    /** A bowed string's bow, metres. */
    bow?: number;
    /** A wind's lowest and highest notes, MIDI. */
    range?: [number, number];
}
/** The top of a kit bench's seat, where a player's hips go (models.ts, `addBench`). */
export declare const BENCH_TOP = 0.485;
/** The top of its player's seat: where its hips go. Null where its player stands. */
export declare const seatTop: (d: InstrumentDecl) => number | null;
export declare const INSTRUMENTS: Record<string, InstrumentDecl>;
export declare const instrumentFor: (sound: string) => InstrumentDecl;
/**
 * Where a hand goes for a key, across the keyboard, in the player's own frame (+z the way it faces, so +x is its left):
 * the lowest key at its left, the highest at its right, as a keyboard is.
 */
export declare function keyX(d: InstrumentDecl, key: number): number;
/**
 * An orchestra player's chair, plain: `addBench`'s seat (0.6 m), back and legs as unbevelled boxes, with its line of
 * light under the seat's front. A band's chairs are seen from the nave under their players, where a bench's bevels,
 * slats and rails don't show, and seven of those were 4,382 triangles a view, as much as the hall's next mesh (the
 * Messiah's band in a headset, 2026-12-14). This is 74 a chair; the top of its seat is the bench's (`BENCH_TOP`).
 */
export declare function addOrchestraChair(b: MeshBuilder, soft: THREE.ColorRepresentation): void;
/**
 * What its player sits on, in the player's own frame (+z the way it faces): a kit bench or stool, solid and in the
 * kit's own style, or an orchestra's plain chair (`addOrchestraChair`), drawn in `material` (a world's own alloy, so it
 * matches its other benches), or null where its player stands.
 */
export declare function instrumentSeat(d: InstrumentDecl, material: THREE.Material): THREE.Mesh | null;
/**
 * The stand-in model, in the player's own frame (+z the way it faces): an organ console, or a music stand. `front`:
 * which way an organ's pipes face, turned from the player's +z (radians about y): a console turned across a stage keeps
 * its pipes' front to the audience (`-facing`), never seen edge-on. Left out, the way its player faces.
 */
export declare function instrumentModel(d: InstrumentDecl, o?: {
    front?: number;
}): THREE.Group;
/** Where along a bowed string's length (its body's, from where its spike ends) each of its parts is, as a share. */
export declare const BOWED: {
    readonly bridge: 0.27;
    readonly nut: 0.8;
    readonly tail: 0.08;
    readonly lowerBout: 0.17;
    readonly upperBout: 0.43;
    readonly board: 0.45;
};
/** The top of a bowed string's body (+z), where its bridge stands, in its own frame. */
export declare const bowedTop: (h: HeldDecl) => number;
/** How far over its top its strings run. */
export declare const stringsOver: (h: HeldDecl) => number;
/** Where string `k` of a bowed string's crosses its bridge, across (x), in its own frame: the lowest on its -x side. */
export declare const stringX: (h: HeldDecl, k: number) => number;
/**
 * The stand-in of an instrument held in its player's hands, in its own frame (`HeldDecl`), named `held-<id>`: a bowed
 * string's body, spike, fingerboard, scroll, bridge and strings, or a wind's reed, bore and bell. Null for any other.
 */
export declare function heldModel(d: InstrumentDecl): THREE.Group | null;
/** A bowed string's bow, in its own frame: its origin at the frog where the hand holds it, +y along its stick to the tip, its hair on its -z side. */
export declare function bowModel(d: InstrumentDecl): THREE.Group | null;
/**
 * The one material every stand-in is drawn in: each piece's colour, roughness and metalness read from a texel of a
 * small palette (`STAND_IN_SLOTS` wide), so a whole instrument, bow or console is one draw and looks as it did in a
 * material of its own for each part. Shared by every choir; never let go.
 */
export declare const STAND_IN_SLOTS = 64;
/** Whether `m` is the stand-ins' shared material (not to be let go with one choir). */
export declare const isStandInMaterial: (m: THREE.Material) => boolean;
/**
 * Everything under `g` that is drawn in one material (and doesn't move apart from the rest) put into one mesh for that
 * material, each piece where it was in `g`'s frame, keeping every attribute the pieces share: so a stage of stands and
 * consoles is one draw, and its seats another. `g` keeps its name and place; the pieces' geometries are let go, and the
 * names of those merged are kept in the new mesh's `userData.names`. Pieces in several materials are left as they are.
 */
export declare function onePerMaterial<T extends THREE.Object3D>(g: T): T;
