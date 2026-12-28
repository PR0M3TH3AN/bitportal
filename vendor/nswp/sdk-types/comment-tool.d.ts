/**
 * "Comment to an agent", in every world of the kit (`addViewControls` adds its rows, comment-row.ts, and this file comes
 * after the first picture): point at a spot or draw on what is
 * there, say or type a few words, and send it to one's own agents. Never by itself: at a press on "Send to: <session>",
 * where the visitor's sign-in address offers that to this world (comment-choice.ts), and otherwise laid ready in
 * BitAgents, where it waits until the visitor sends it from there (spatial-comment.ts).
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
import { type CommentSheetView } from "./comment-sheet.js";
import { type CommentWords } from "./comment-words.js";
import type { CommentSessionsLine } from "./signer.js";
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
    /** The sessions on one page of the list, and on the board in a headset, which has to stay within reach. */
    readonly sessions: 6;
    readonly sessionsVr: 4;
    /** For this long after the card has become another one, or its Send names another session, a press that sends or throws away is meant for what stood there before, in ms. */
    readonly still: 500;
    /** How long one thrown away can be brought back, in ms. */
    readonly bringBack: 8000;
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
    readonly thrownNote: "Pressed by mistake? You can bring it back for a few seconds.";
    readonly bringBack: "Bring it back";
    readonly allThatFits: "That is all that fits: 500 characters.";
    readonly sending: "Laying it ready…";
    readonly failed: "It couldn't be sent. Try again.";
    readonly onItsWay: (n: number) => string;
    readonly who: "Who gets it?";
    readonly sendTo: (name: string) => string;
    /** In the list of who gets it: choosing sends. */
    readonly sendNow: (name: string) => string;
    readonly sendingTo: "Sending…";
    readonly others: "Another agent";
    readonly toAgent: "Send to an agent";
    readonly inBitAgents: "You choose which one in BitAgents.";
    /** Why "Another agent" can't be pressed yet, or what else is behind it. */
    readonly thereIn: "in BitAgents";
    readonly afterYes: "after your yes";
    readonly oneMoment: "one moment…";
    readonly more: (n: number) => string;
    readonly known: (n: number) => string;
    readonly orLeave: "or leave it in BitAgents";
    readonly outNote: "and come back in one press";
    readonly chooseOne: "Choose who gets it";
    readonly leave: "Leave it in BitAgents";
    readonly allowOut: "Leave VR to allow it";
    readonly lookAgain: "Look again";
    readonly lookFirst: "Press to look for your computers.";
    readonly sentOne: (text: string) => string;
    readonly unpinned: "Its pin is gone. What you sent stays sent.";
};
/** What a world may say of itself, where the kit can't know. */
export interface CommentToolWorld {
    /** Which place this is, on a page with more than one: comments are kept for each apart. The page's path unless said. */
    place?: () => string;
    /** What a comment says of the world, over what the kit knows (its title, its address, the build it is). */
    world?: () => Partial<SpatialComment["world"]>;
    /** What this address is called in a sentence ("the Forge"), where they are told to allow it on their phone. "this site" unless said. */
    siteName?: string;
    /**
     * False: never straight to a session from here, even where their sign-in address offers it. A comment is laid ready
     * for BitAgents, as everywhere it isn't offered.
     */
    toSession?: false;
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
    line?: () => CommentSessionsLine | null;
    who?: () => string | null;
    /** Told when who is signed in, or what their signer offers, may have changed. */
    onSigner?: (fn: () => void) => () => void;
}
/** What is out: nothing, the pen, the words, the list of who may get it, one that was sent, or one just thrown away. */
export type CommentStage = "off" | "draw" | "words" | "choose" | "sent" | "thrown";
/** What it hears of a headset session's triggers, each before anybody else on the page does. */
export interface CommentEars {
    selectstart(e: XRInputSourceEvent): void;
    select(e: XRInputSourceEvent): void;
    selectend(e: XRInputSourceEvent): void;
    end(): void;
}
export interface CommentTool {
    /** Out, as its row does. */
    start(): void;
    /** The next of those that wait here, out, as their row does. */
    next(): void;
    /** A headset session's triggers, for a page that listens for it (comment-row.ts): `watch` listens by itself. */
    hear(session: XRSession): CommentEars;
    /** Hear a headset session's triggers: said before three takes the session, so that the pen is asked first. */
    watch(session: XRSession): void;
    /** What a press on the card or the board does, by its button. */
    press(id: string): void;
    readonly state: {
        stage: CommentStage;
        hand: SpatialComment | null;
        waiting: readonly SpatialComment[];
        note: string;
    };
    /** What its card, or in a headset its board, shows while it is out. */
    readonly sheet: CommentSheetView | null;
    dispose(): void;
}
export declare function addCommentTool(controls: Controls, o: CommentToolOptions): CommentTool;
