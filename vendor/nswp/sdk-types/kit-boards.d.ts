/**
 * The kit's own boards that a visitor reads: its panels, keyboard, library, crossing card and a talk's. They name themselves here,
 * hung or put away, so that nothing said comes up over one (board-read.ts).
 * Nothing but this list, so that a part with a board brings nothing else into a page.
 */
import type { Object3D, Raycaster } from "three";
/** Count this among what a visitor reads, while it is drawn. Returns how to stop. */
export declare function kitBoard(board: Object3D): () => void;
export declare const kitBoardsNow: () => Iterable<Object3D>;
/** The visitor's menu with its arch, and a crossing's card: what a trigger reaches whatever tool of the kit's is out. */
type KitFront = {
    pick(raycaster: Raycaster): string | null;
};
/** Count this among them. Returns how to stop. */
export declare function kitFront(front: KitFront): () => void;
/** Whether this ray is on one of them: the press is theirs, and no tool takes it (comment-tool.ts). */
export declare function onKitFront(raycaster: Raycaster): boolean;
export {};
