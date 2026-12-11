/**
 * How a visitor moves in a headset: what they chose, kept in this browser and carried from world to world, and the
 * rows in Moving that change it. Casual or intense, the turn, which hand moves them, narrowing, the fade; and the
 * note, shown the first time they are in a headset with no choice said or kept: they move the intense way, and one
 * press puts them in steps.
 *
 * It draws nothing and touches no headset, so that every world has the same rows and the same choices whatever it
 * is made with: a Three.js world's hands (input.ts) and the engine script (engine-hands.ts) both keep it here.
 * Moved out of input.ts word for word, with the two things it asked of the renderer (whether a session is running,
 * and to be told when one starts) handed in.
 */
import { type Comfort } from "./actions.js";
import type { Controls } from "./ui/model.js";
/**
 * The note shown once, the first time a visitor is in a headset with no choice said or kept (the owner, 2026-12-11):
 * the menu comes up at it, and goes by itself after `stays` seconds, or with either press.
 */
export declare const MOVE_NOTE: {
    readonly says: "You walk and turn smoothly with the sticks. If that makes you feel unwell, move in steps: point at the floor to step there, and turn a notch at a time. Moving, in this menu, changes it whenever you like.";
    readonly steps: "Move in steps instead";
    readonly smooth: "Keep moving smoothly";
    readonly stays: 15;
};
/** The words of the question once asked here, before intense was the default. Kept for anything that shows them. */
export declare const MOVE_QUESTION: {
    readonly casual: "Casual: point to step, turn in notches";
    readonly intense: "Intense: walk and turn smoothly with the sticks";
};
export interface ComfortOptions {
    /** The world's controls: the rows in Moving are added to them, and the one question. Left out, there are no rows. */
    controls?: Controls;
    /** They were moving the intense way in a headset where they came from (their own client says so). */
    arrivedIntense?: boolean;
    /** Whether a headset session is running now. */
    presenting(): boolean;
    /** Be told when a headset session starts. Returns how to stop. */
    onSessionStart?(fn: () => void): () => void;
}
export interface ComfortKeeper {
    /** How they move, as it is now. */
    readonly comfort: Comfort;
    /** Change it. `keep` remembers it as their own choice, for this site and the next. */
    setComfort(patch: Partial<Comfort>, keep?: boolean): void;
    dispose(): void;
}
export declare function keepComfort(o: ComfortOptions): ComfortKeeper;
