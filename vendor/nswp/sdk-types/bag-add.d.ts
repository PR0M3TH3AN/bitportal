/**
 * A world with no client putting one thing it offers in its visitor's bag (BitLogin's `bagAdd`, its docs/bag-add.md):
 * what a world's page hands its Bag (`worldBagAdd`), and a scene naming a thing in the world as one it offers
 * (`kit.offerItem`, `offerItemFor`). Under a client that writes the bag (BitPortal's shell) none of this is used: the
 * client writes it, as before.
 *
 *   const adding = worldBagAdd(controls, { presenting: () => renderer.xr.isPresenting, mayAdd: () => !above.has });
 *   const bag = createBag({ me, addOne: adding.addOne, mayAdd: adding.mayAdd });
 *   const bagging = addBagControls(controls, { bag, …, offered: () => offered, allowed: adding.allowed, ask: adding.ask });
 *   const offerItem = offerItemFor(controls, { offered: () => offered, press: (item) => bagging.press(item) });
 */
import { type NostrEvent } from "@nswp/core";
import type { BagAdded } from "./signer.js";
import type { Controls } from "./ui/model.js";
export interface WorldBagAdd {
    /** Asks the visitor's signer to add one thing (`signer.bagAdd`), handing over the bag this page found. */
    addOne(item: string, bag: NostrEvent | null): Promise<BagAdded>;
    /** Whether adding may be used now: a signer is named here and no client above writes the bag. */
    mayAdd(): boolean;
    /** Whether this world may add now: a guest, or an account that let it `items`. */
    allowed(): boolean;
    /** Ask an account once to let this world put things it offers in their bag, and add when they say yes. */
    ask(then: () => void): string;
}
/** What a world's page hands its Bag, for adding one thing it offers through the visitor's signer. */
export declare function worldBagAdd(controls: Controls, o: {
    presenting: () => boolean;
    mayAdd?: () => boolean;
}): WorldBagAdd;
/**
 * A scene's way to name a thing in the world as one it offers (`kit.offerItem(thing, item)`): a click or a tap on it
 * is the one press its tile in the Bag is, held and bagged at once. Only for an item this world's own file offers
 * (`items_offered`); anything else is refused, with one console line. True where it is offered now.
 *
 * One offer for each thing: offering the same thing again puts its last offer away first, so a scene can change what
 * a thing offers as often as it likes. `kit.offerItem(thing, "")` takes a thing's offer away (no console line): a
 * scene that offers things room by room takes the last room's away as it leaves it, so nothing is kept for them.
 */
export declare function offerItemFor(controls: Controls, o: {
    offered: () => readonly string[];
    press: (item: string) => Promise<void>;
}): (thing: unknown, item: string) => boolean;
