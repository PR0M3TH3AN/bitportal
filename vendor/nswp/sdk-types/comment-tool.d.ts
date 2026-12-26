/**
 * "Comment to an agent", in every world of the kit (`addViewControls` adds it): point at a spot or draw on what is
 * there, say or type a few words, and lay it ready for one's own agents (spatial-comment.ts). It never goes to an
 * agent by itself: it waits in BitAgents until the visitor sends it from there.
 *
 * - **At a desk and by touch:** a press on the place is a pin, a press held and moved is a line. Dragging with the
 *   other mouse button looks round, and so does "Look round".
 * - **In a headset:** the trigger, with either hand. On what is there; in the air, from the hand's own tip.
 * - Where there is nothing to draw on, it is in the air at arm's length: a world needs nothing for this.
 *
 * While it is out, a press is the pen's and nothing of the world's. Opening the menu gives the presses back, and
 * closing it goes on. A comment is written down in this browser as it is drawn (comment-book.ts), and until it is
 * sent or thrown away it shows as a pin, in this browser alone. Where the browser can't keep it, the sheet says so
 * before anything is written, "Save for later" leaves the words on it, and sending needs no saving. With the tool away and no pins there is nothing in the
 * scene, no work in any frame, and no listener on the page.
 */
import * as THREE from "three";
import { type SpatialComment } from "@nswp/core";
import { type CommentWords } from "./comment-words.js";
import { type CommentSent } from "./spatial-comment.js";
import type { Controls } from "./ui/model.js";
export declare const COMMENT_TOOL: {
    /** Where a pin or a line hangs with nothing to draw on, in metres from the eyes or the hand. */
    readonly arm: 0.7;
    /** How far in front of a hand's ray it draws in the air, in metres. */
    readonly tip: 0.03;
    /** The least between two points of a line, in metres, and in widths of the line. */
    readonly step: 0.008;
    readonly stepWidths: 1.5;
    /** A line on a surface that leaps further than this, in metres or as a share of how far off it is, is lifted and set down again. */
    readonly leap: 0.3;
    readonly leapOf: 0.2;
    /** How long typed words rest before they are written down, in ms. */
    readonly settle: 400;
};
export declare const COMMENT_TOOL_WORDS: {
    readonly row: "Comment to an agent";
    readonly waiting: (n: number) => string;
    readonly point: "Point at a spot, or hold and draw";
    readonly pointVr: "Trigger on a spot, or hold it and draw";
    readonly look: "Drag to look round. Press Draw to go on.";
    readonly comment: "Your comment";
    readonly ask: "What should the agent know?";
    readonly needsWords: "Say or type a few words, then send it.";
    readonly most: "That is all one comment holds. Press Done.";
    readonly full: "20 comments wait here. Send or throw away one first.";
    readonly saved: "Saved in this browser. Its pin stays where you made it.";
    readonly notKept: "This browser won't keep it. It is here until you leave.";
    readonly noRoom: "This browser's store is full. You can send, but not save.";
    readonly noStore: "This browser saves nothing here. You can still send.";
    readonly noRoomSave: "Not saved: this browser's store is full. Send it from here.";
    readonly noStoreSave: "Not saved: this browser keeps nothing here. Send it from here.";
    readonly thrown: "Thrown away.";
    readonly allThatFits: "That is all that fits: 500 characters.";
    readonly sending: "Laying it ready…";
    readonly failed: "It couldn't be sent. Try again.";
};
/** What a world may say of itself, where the kit can't know. */
export interface CommentToolWorld {
    /** Which place this is, on a page with more than one: comments are kept for each apart. The page's path unless said. */
    place?: () => string;
    /** What a comment says of the world, over what the kit knows (its title, its address, the build it is). */
    world?: () => Partial<SpatialComment["world"]>;
}
export interface CommentToolOptions extends CommentToolWorld {
    renderer: THREE.WebGLRenderer;
    rig: THREE.Object3D;
    camera: THREE.Camera;
    /** The scene, asked for as it is needed. */
    scene: () => THREE.Object3D;
    /** For tests: what the kit has for these otherwise. */
    send?: (comment: SpatialComment, later: (sent: CommentSent) => void) => Promise<CommentSent>;
    store?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
    site?: string;
    words?: () => CommentWords;
}
export interface CommentTool {
    /** Out, as its row does. */
    start(): void;
    /** Hear a headset session's triggers: said before three takes the session, so that the pen is asked first. */
    watch(session: XRSession): void;
    /** What a press on the card or the board does, by its button. */
    press(id: string): void;
    readonly state: {
        stage: "off" | "draw" | "words";
        hand: SpatialComment | null;
        waiting: readonly SpatialComment[];
        note: string;
    };
    dispose(): void;
}
export declare function addCommentTool(controls: Controls, o: CommentToolOptions): CommentTool;
