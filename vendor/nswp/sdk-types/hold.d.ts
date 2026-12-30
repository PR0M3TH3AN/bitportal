/**
 * Whether a thing may be taken in hand, and whether the visitor has let its own code run: the rules and the words,
 * the same whatever draws the world or the Bag.
 *
 * It is a file of its own, with no renderer in it, so that a client's page can run the kit's Bag (`nswp-sdk/bag`)
 * without loading one. Moved out of play.ts word for word; play.ts still hands these on.
 */
import { type Item, type ItemLists } from "@nswp/core";
/** Whether this visitor has let an item's script run: by its hash, so a changed script is asked about again. */
export declare function scriptAllowed(sha256: string): boolean;
export declare function allowScript(sha256: string): void;
/** How the first press on a thing with code of its own ends: which press is their yes. Where that isn't the Bag's Hold, the page that knows says its own (bagging.ts). */
export declare const HOLD_AGAIN = "Press Hold again to let it.";
/** A name short enough that the whole line is read in a headset, which shows three rows (said-line.ts). */
export declare const shortTitle: (title: string) => string;
/**
 * Whether a thing may be taken in hand here, and the words for it where it may not: the same rules and the same
 * words whatever draws the world. `asked` remembers the script the visitor was last told about, so that a second
 * press on the same item is their yes to it.
 */
export declare function mayHold(described: Item | null, o: {
    rule: string;
    lists?: ItemLists;
    scripts: boolean;
    asked: {
        sha: string;
    };
    guest?: boolean;
    guestItems?: boolean;
}): {
    ok: true;
} | {
    ok: false;
    said: string;
};
/**
 * Whether a thing may be worn on the head here (protocol/17-items.md, "Worn things"), and the words for it where it
 * may not: a world that draws no items draws no hats, and a guest wears one only where the world and the hat's maker
 * let guests. A hat runs nothing of its own, so there is nothing to ask about.
 */
export declare function mayWear(described: Item | null, o: {
    rule: string;
    lists?: ItemLists;
    guest?: boolean;
    guestItems?: boolean;
}): {
    ok: true;
} | {
    ok: false;
    said: string;
};
