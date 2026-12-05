/**
 * THE INSTRUMENTS, stand-ins made from code until the artist's models replace them by name (the owner: "code
 * stand-ins first"). Each is described as data (`instrument.json`'s shape, settled name): what it is, where its player
 * stands to it, and how its player's hands meet it. The model is built here from plain shapes.
 *
 * - **keys** (organ, piano): a console before the player; each hand over the keys by the notes sounding, the left on
 *   the lowest, the right on the highest, pressed as a note begins.
 * - any other: a music stand before the player, its hands held as a singer's, until its own model and motion come
 *   (strings' bows and fingers, a wind player's breath: the plan, section 10).
 */
import * as THREE from "three";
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
}
export declare const INSTRUMENTS: Record<string, InstrumentDecl>;
export declare const instrumentFor: (sound: string) => InstrumentDecl;
/**
 * Where a hand goes for a key, across the keyboard, in the player's own frame (+z the way it faces, so +x is its left):
 * the lowest key at its left, the highest at its right, as a keyboard is.
 */
export declare function keyX(d: InstrumentDecl, key: number): number;
/** The stand-in model, in the player's own frame (+z the way it faces): an organ console, or a music stand. */
export declare function instrumentModel(d: InstrumentDecl): THREE.Group;
