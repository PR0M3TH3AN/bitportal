/**
 * Whether a hand holds something, for whoever has to leave it alone: the arch comes to a wrist a hand points at
 * (arm-up.ts `createPointedArm`), but never from a hand that holds something, nor to one. What is held is known in two
 * places (presence.ts: a Bag item, a world's own thing; input.ts: what a grip picked up), and asked for in a third
 * (console.ts). Each says so here, by the rig the hands hang on, so a page wires nothing.
 */
type HandSide = "left" | "right";
/** Say which hands on this rig hold something. Returns how to stop. */
export declare function tellHolds(rig: object, holds: (side: HandSide) => boolean): () => void;
/** Whether anything on this rig is in that hand. */
export declare function handHolds(rig: object, side: HandSide): boolean;
export {};
