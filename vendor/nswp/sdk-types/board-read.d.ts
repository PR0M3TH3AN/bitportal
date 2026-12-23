/**
 * Whether somebody in a headset is reading a board, and where a said line goes so that it is never over it.
 *
 * What the kit says comes up low ahead of the eyes (said-line.ts), which is where a lectern or a panel close by is read.
 * It covered a row of Cyberspace's search panel (BitPortal's session, 2026-12-22), and the room's notice covered it for ten
 * seconds. So while a board is read, every line comes at once as ever, but over the board's top edge, clear of any other
 * board there (a keyboard has its panel behind it); under a board too tall for that. Only the first-time hint for the
 * wrist's menu waits as well (arm-hint.ts).
 *
 * The console owns it (console.ts). A world names its own boards there (`createConsole`'s `reading`); the kit's panels,
 * keyboard, library, crossing card and a talk's panel name themselves (kit-boards.ts). Boards drawn together as one mesh
 * are named by a `readingPlace` each. Nothing is looked at while nothing is said.
 */
import * as THREE from "three";
/** First guesses, all of them. */
export declare const BOARD_READ: {
    /** A board whose nearest part is further than this, in metres, isn't being read. */
    readonly near: 2.5;
    /** Degrees: how near a board is to the way the eyes face, or to where a line would hang, to be read or in its way. */
    readonly gaze: 20;
    readonly line: 14;
    /** Seconds between two looks at the boards, and that a line stays by a board after the eyes have left it. */
    readonly lookS: 0.1;
    readonly keepS: 0.5;
    /** How far off the board's edge the line is, in metres; how far over level that may be, and how far under, in degrees. */
    readonly off: 0.03;
    readonly high: 20;
    readonly low: 40;
};
/**
 * Where a board stands, for one that is no object of its own: many drawn as one mesh, whose box would be the whole place.
 * `width` and `height` in metres. Put it where the board is, facing as it faces (+z toward the reader), in the scene or in
 * what the board moves with, and name it as any board. It is never drawn. Taken out of the scene, or hidden, it no longer
 * counts.
 */
export declare function readingPlace(width: number, height: number): THREE.Object3D;
type Board = THREE.Object3D;
type Boards = Iterable<Board | null | undefined>;
/**
 * The board somebody at `head`, facing `facing`, is reading, or that a line would hang over; null for none. Of several, the
 * one they look at most squarely, but `was` for as long as it still is one of them: no flicker between two.
 */
export declare function boardRead(boards: Boards, head: THREE.Vector3, facing: THREE.Vector3, was?: Board | null): Board | null;
/**
 * Where a line goes by `board`: its lower edge over the board's top (true), or its top under the board's lower edge
 * (false) where the top is too high to look up to. Where both are out of view, a wall of text close by, it is on the board,
 * as high as may be. Null once nothing of the board is drawn.
 */
export declare function byBoard(board: Board, head: THREE.Vector3, into: THREE.Vector3): boolean | null;
/** The board a line goes by so that it is over none: `board`, or the one it would land on there, and so on. */
export declare function clearBoard(boards: Boards, board: Board, head: THREE.Vector3): Board;
export {};
