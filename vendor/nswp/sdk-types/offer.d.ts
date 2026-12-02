/**
 * A place offers more than walking about, and the visitor takes it or not (`controls.offer`;
 * docs/plans/intent-in-every-mode.md, section 6): a stick and buttons on a touch screen (`pad`), the intense way at a
 * casual desk (`intense`). The orchestrator's answer A, 2026-12-01, with its three conditions:
 *
 * - **The world gives one line, said once a visit** (`says`). Every word of the rows is the kit's own.
 * - **A row in Moving, with "Not now" beside it.** In the kit's own menu, where a world stands alone, the same row
 *   leads the bar too. Under a client (menu-above.ts), only the rows go up: the bar's is never said upward.
 * - **Nothing in a headset:** the hands are already the controls. The world is told `taken: false` at once.
 * - **Taken on a touch screen,** the kit's own stick and buttons come up (`setPad`, touch-pad.ts) until the place is
 *   left; at a casual desk, the intense way.
 *
 * And the order: the kit's own questions first (how they move, BitLogin's asks): an offer waits while one is up or
 * due, and is never drawn over one. One offer at a time: the next waits for the first to be taken, turned down or put
 * away. Turned down, it is turned down for the visit, by its kind and not by the offer: a later offer of the same
 * kind in that visit (whatever its words) comes up already turned down: its row in Moving only, nothing on the bar,
 * nothing said, and the world told `taken: false` at once. The row is there for the visitor to ask for it; asked for,
 * it is taken, and that kind is no longer turned down.
 *
 *   const offered = controls.offer({ pad: true, intense: true, says: "This room is played with a stick and buttons." });
 *   offered.onAnswer((taken) => …);   // taken: true, or false (Not now, a headset, or put away)
 *   offered.done();                    // as they leave the place: everything as before
 */
import type { ControlsMoving, UiAction } from "./ui/model.js";
/** What a place offers: a stick and buttons on a touch screen, the intense way at a casual desk, and its one line. */
export interface PlaceOffer {
    pad?: boolean;
    intense?: boolean;
    /** The world's own line, said once a visit when the offer comes up ("This room is played with a stick and buttons."). */
    says: string;
}
/** An offer made: what the visitor said, if they have, and how to be told. */
export interface PlaceOffered {
    /** True taken, false not (turned down, a headset, put away), null not answered yet. */
    readonly taken: boolean | null;
    /** Be told the answer, and any later one (asked for again from the row in Moving). Returns how to stop. */
    onAnswer(fn: (taken: boolean) => void): () => void;
    /** The place is left: its rows go, and if it wasn't answered, it is told `taken: false`. */
    done(): void;
}
/** The kit's own words for an offer's rows: never a world's. */
export declare const OFFER_WORDS: {
    readonly pad: "Show game controls";
    readonly padShort: "Controls";
    readonly intense: "Play the intense way";
    readonly notNow: "Not now";
};
/** Every row an offer adds has an id that starts so: whoever describes a world upward knows them by it. */
export declare const OFFER_ROW = "offer-";
/** How long after the page is up an offer waits at the least: the kit's own question comes a moment after (1.2 s). */
export declare const OFFER_WAITS_MS = 2000;
/** The tabs of the kit's own questions: an offer waits while one is up. */
export declare const OFFER_AFTER_TABS: readonly string[];
/** What an offer needs of the controls. */
export interface OfferHost {
    add(...actions: UiAction[]): void;
    remove(id: string): void;
    say(text: string): void;
    run(id: string): boolean;
    moving(): ControlsMoving;
    /** The tabs showing now, by id. */
    showing(): string[];
    /** Be told when the controls change. Returns how to stop. */
    subscribe(fn: () => void): () => void;
    /** The kit's own stick and buttons up on a touch screen, or put away (touch-pad.ts). */
    setPad?(on: boolean): void;
}
export declare function createOffers(host: OfferHost, now?: () => number): (o: PlaceOffer) => PlaceOffered;
