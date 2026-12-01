/**
 * How closed a visitor's hands are, as a headset reads them (docs/plans/docent-figure.md, phase 2, "The hands close
 * as the visitor's do"): what the Docent others see closes its own hands to. The same four numbers whatever the
 * input: from a controller, its trigger and squeeze; from a tracked hand, its pinch and the curl of its other fingers.
 */
export interface HandClosed {
    /** The trigger, or a tracked hand's pinch: 0 open to 1 fully. */
    trigger: number;
    /** The squeeze (the grip button), or how far a tracked hand's other three fingers are curled: 0 to 1. */
    squeeze: number;
}
export interface HandsClosed {
    left: HandClosed;
    right: HandClosed;
}
/** Both hands open: what a visitor with no hands tracked is. */
export declare const HANDS_OPEN: HandsClosed;
/** Hands as they are kept and said: each number in tenths, 0 to 0.9. */
export declare function cleanHands(input: unknown): HandsClosed;
/**
 * How closed a visitor's hands are, as they say it to a room (the word `hands`, protocol/06-rooms.md): four digits
 * in tenths, the left trigger, the left squeeze, the right trigger and the right squeeze, as in "hands:0009" for the
 * right hand's grip squeezed. Null (no hands tracked, or out of a headset) is "hands:0000".
 */
export declare function buildHands(hands: HandsClosed | null): string;
/** Read it: the hands, or null for anything that isn't the word. */
export declare function parseHands(text: unknown): HandsClosed | null;
/** Whether a hand is closed at all, as said: one step or more on either number. */
export declare function handsClosedAny(h: HandsClosed): boolean;
