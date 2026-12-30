/**
 * "Bag", in the menu every world has: the items a visitor has, taking one in hand, and putting it away
 * (protocol/17-items.md).
 *
 * The same tab in a world and at the visitor's home, on a phone, at a desk and on a headset's wrist. In a place
 * that draws nothing carried, the bag can still be looked through, and says that nothing in it works there.
 *
 * It also has the visitor's one switch for all items: off, nothing of anyone's is fetched, drawn or run.
 *
 * How it is laid out, and why. What they have is shown as the things themselves, side by side, each drawn from
 * its own model (item-preview.ts). Choosing one puts it at the head of the tab, large and turning, with the one
 * thing most people came to do, taking it in hand, as the first button under it: before this, that button was
 * the third row of a list, under two rows of housekeeping, and on a phone it was out of sight. Where a thing
 * can't be held, the tab says so in that button's place and says why. Housekeeping is last.
 */
import { type ItemLists } from "@nswp/core";
import type { Bag } from "./bag.js";
import type { ItemKeep } from "./item-keep.js";
import type { ItemPreviews } from "./item-preview.js";
import { type Selling } from "./selling.js";
import { type ItemStore } from "./item-store.js";
import type { Items } from "./items.js";
import type { Keyboard } from "./keyboard.js";
import type { Controls } from "./ui/model.js";
export interface BaggingOptions {
    bag: Bag;
    /**
     * Things for sale through a platform (selling.ts; docs/plans/selling-a-paid-item-and-skin.md): what each is to this
     * visitor (free, theirs, for sale, not known yet), and buying one. A paid thing that isn't theirs is shown with its
     * price and "Buy", and can't be held or worn. Left out, nothing is sold here, and a thing whose note says it is for
     * sale is shown and neither held nor worn.
     */
    selling?: Selling;
    /**
     * What looks items up. Their descriptions are all that is needed; where it can also give a model (items.ts),
     * each thing is shown as itself, drawn from that model. Without, each is shown by its first letter.
     */
    items: Pick<ItemStore, "known" | "describe"> & Partial<Pick<ItemStore, "onChange" | "thumb" | "trying" | "lookAgain" | "note">> & Partial<Pick<Items, "model" | "elsewhere" | "fault">>;
    /**
     * What draws each thing's picture. Left out or `null`, each is shown by its first letter, and the Bag works the
     * same. Drawing a thing from its model needs the renderer, which this file doesn't load: a world gets its
     * pictures made for it by `addBagControls` from `nswp-sdk/three` (bag-pictures.ts), and a page without the
     * renderer passes its own here if it wants them.
     */
    previews?: ItemPreviews | null;
    /**
     * What the device keeps of the pictures, by each model's hash and its tints (kept-stills.ts): a kept one is shown
     * before anything is fetched or drawn. Left out, the page's own; null keeps nothing.
     */
    keep?: ItemKeep | null;
    /** Whether things may move for this visitor: off, the chosen thing is shown still. Left out, as the menu's own setting says. */
    motion?: () => boolean;
    /** What this place is called, for saying where a thing can't be held. */
    place?: () => string;
    /** The visitor's key here, or null: a guest carries nothing, and has no tab. */
    me(): string | null;
    /** What this place does with items: "none", "allowed" or "play". */
    rule(): string;
    /**
     * This place's own lists of the items it takes (protocol/17-items.md, "A world's lists"). A thing in the bag that
     * they refuse is dimmed and says "Not allowed here" on it, and stays in the bag. Left out, every item the rule allows.
     */
    itemLists?: () => ItemLists;
    /** What they hold now, by its coordinate, or "". */
    holding(): string;
    /** Take one in hand, in the colours they chose for it, or put it away with "". */
    hold(item: string, tints?: Record<string, string>): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** What they wear on their head now, by its coordinate, or "". Left out with `wear`, where hats aren't worn. */
    wearing?(): string;
    /**
     * Put a hat on, in the colours they chose for it, or take it off with "" (protocol/17-items.md, "Worn things").
     * Where it is given, a thing that is wearable and fits the head is worn by its one press, not held.
     */
    wear?(item: string, tints?: Record<string, string>): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** They chose a colour for one of their things: where it is the one in their hand or on their head, it is recoloured now. */
    tinted?: (item: string, tints: Record<string, string>) => void;
    /** Where this place hasn't yet been let change the bag: have the visitor asked, from a press. */
    ask?: (then: () => void) => string;
    /** Whether a change can be signed now. */
    allowed?: () => boolean;
    keyboard?: () => Keyboard | null;
    presenting?: () => boolean;
    /**
     * A few items offered here, by coordinate, for someone to put in their bag with one press: a client's starter
     * items. Shown only where the bag can be changed, and only the ones not already in it. Twelve at most.
     */
    offered?: () => string[];
    /** Read what the visitor copied. For tests; left out, the browser's own. */
    copied?: () => Promise<string>;
}
/** Where a site keeps what its visitor last held there. */
export declare const HELD_KEY = "nswp:holding";
/** Where a site keeps what its visitor last wore there. */
export declare const WORN_KEY = "nswp:wearing";
export interface Bagging {
    refresh(): void;
    /**
     * What stays here when they go through a door: the thing in their hand where it isn't in their bag, which the
     * next world wouldn't take up (a link is anyone's to write, so a world takes up only a thing in the visitor's own
     * bag: protocol/17-items.md). A line to say as they go, or null where nothing is left behind.
     */
    leftBehind(): string | null;
    /**
     * One press on a thing, as on its tile: the thing held is put away, a thing in their bag is held, a thing offered
     * here is held and put in their bag in the same press where this page can. For a thing in the world a scene offers
     * (`kit.offerItem`). `again` is how that press is made once more, for a thing that asks first whether its code may run:
     * "Press it again to take it." where left out.
     */
    press(item: string, again?: string): Promise<void>;
    /**
     * The hats in their bag that can be put on here, in the bag's order, by coordinate and name: for "Your look"'s Hat
     * row (`addLookEditor`, `hats`). Empty where hats aren't worn here (no `wear`), for a guest, or with nothing that fits
     * the head. A thing not yet described is asked for, and counted once it is.
     */
    hats(): {
        item: string;
        title: string;
        price?: string;
        bought?: true;
        elsewhere?: true;
    }[];
    /**
     * Of these hats offered to everyone (a client's own, by coordinate: ours from `sites/items/hats.json`), the ones that
     * can be worn here and aren't in their bag yet, by coordinate and name: for "Your look"'s Hat row (`LookHats.offered`),
     * never the Bag tab. A thing not yet described is asked for, and counted once it is.
     */
    hatsOffered(items: readonly string[]): {
        item: string;
        title: string;
        price?: string;
        bought?: true;
        elsewhere?: true;
    }[];
    /**
     * Buy a thing for sale (selling.ts), on the visitor's sign-in address's own panel: what to say. Where this page sells
     * nothing (the kit's SELLING_OPEN false), it buys nothing and says so.
     */
    buy(item: string): Promise<{
        ok: boolean;
        said: string;
    }>;
    /**
     * Put a hat on, as its Wear in the bag does (in the colours they chose for it, switching their items on where they
     * were off), or take the one worn off with "". One not in their bag yet is put in it in the same press, where this
     * page can (adding only), and where it can't the line says so plainly. Returns what to say.
     */
    wear(item: string): Promise<{
        ok: boolean;
        said: string;
    }>;
}
/** What a tried item says of itself in the Bag (`createItems({ trying })`): plainly, that nobody else sees it. */
export declare const TRYING_WORDS = "Not published: seen only by you, on this machine.";
/** An item in what someone typed or pasted: its coordinate, or its `naddr`. "" for anything else. */
export declare function itemIn(text: unknown): string;
export declare function addBagControls(controls: Controls, opts: BaggingOptions): Bagging;
