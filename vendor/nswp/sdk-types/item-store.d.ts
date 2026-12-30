/**
 * Fetching an item, with nothing drawn (protocol/17-items.md): its description, and each file it names, as bytes
 * that have been checked. This is the part every engine shares. What draws a world takes a model's bytes from
 * here and makes of them what it draws with: Three.js in `items.ts`, Godot in its addon.
 *
 * An item is something a stranger made. So nothing of it is handed on until it has been checked:
 *
 * - its description is taken only with a real signature by the maker its coordinate names;
 * - each file is taken only if its bytes have the hash the description gives, and are no larger than allowed;
 * - a model is read and counted first (`readGlb` in the core): one with too much in it, or one that names
 *   anything outside itself, is not handed on at all.
 *
 * A file is asked for at the address its note names, where that address names the file by its hash on a public
 * site, then by its hash on the visitor's own file hosts and the kit's (`fetchByHash`, file-hosts.ts). A visitor who
 * keeps files to the hosts they use ("Only load files from hosts I use") sees one kept only elsewhere drawn as its
 * marker. A visitor who would rather nothing were fetched has one switch for all items
 * (`showsItems`).
 */
import { queryRelays, type GlbCount, type Item, type ItemInput, type NostrEvent } from "@nswp/core";
import { type FileFault } from "./file-hosts.js";
import { type ItemKeep } from "./item-keep.js";
/** The most an item's files may be: its models (the core's `MODEL_BUDGET`, the same for every engine), and a sound. */
export declare const ITEM_BUDGET: {
    readonly bytes: 2000000;
    readonly triangles: 20000;
    readonly meshes: 40;
    readonly materials: 16;
    readonly texture: 1024;
    /** The most one of an item's sounds may weigh, in bytes. */
    readonly sound: 150000;
    /** The most an item's own small picture (`thumb`) may weigh, in bytes: shown only until its model is drawn. */
    readonly thumb: 200000;
};
/**
 * Whether this visitor has items drawn, and run, at all. Theirs to set; on unless they turned it off, here or
 * where they came from: it goes with them from world to world, as their other settings do
 * (protocol/11-the-visitors-console.md, "Settings that travel").
 */
export declare function showsItems(): boolean;
/** Turn every item off, or on again, for this visitor: nothing of anyone's is fetched, drawn or run while it is off. */
export declare function setShowsItems(on: boolean): void;
/** For tests: forget what was read, so the next look reads it afresh. */
export declare function forgetItemsSwitch(): void;
export declare function onItemsChange(fn: () => void): () => void;
export declare function pageItemKeep(): ItemKeep;
export interface ItemStoreOptions {
    relays?: string[];
    query?: typeof queryRelays;
    /** Fetch a file's bytes, at one address. For tests; left out, the browser's own. */
    fetchBytes?: (url: string) => Promise<Uint8Array | null>;
    /**
     * Whose own file hosts are used: the signed-in viewer's key, or null for a guest. Left out, whoever the visitor
     * arrived as.
     */
    viewer?: () => string | null;
    now?: () => number;
    /**
     * What the device keeps of items (item-keep.ts): a kept note shows an item at once, while the relays are asked
     * again for a newer one. Left out, the page's own; null keeps nothing.
     */
    keep?: ItemKeep | null;
    /**
     * Unsigned descriptions to try on the builder's own machine (docs/backlog/items-made-by-strangers.md): each an
     * item under `TRYING_MAKER`, its files fetched and checked by hash like any other's. Taken only where the page's
     * host is one `isTryingHost` takes (the kit's own local serving), and ignored anywhere else; one with an error
     * (`itemProblems`) is left out. Never asked of a relay, never kept, and never said to a room.
     */
    trying?: readonly ItemInput[];
    /** The page's host, for `trying`. For tests; left out, the page's own. */
    host?: () => string;
}
/** A model file and its box: an item's own, or one of the things it sends out. */
export interface ModelNamed {
    model: {
        url: string;
        sha256: string;
    };
    size: [number, number, number];
}
export interface ItemStore {
    /** An item's description, by its coordinate: from relays, really signed by the maker it names. Null if there is none. */
    describe(coordinate: string): Promise<Item | null>;
    /** What is known of one already, with nothing asked. */
    known(coordinate: string): Item | null;
    /**
     * The signed note an item was read from, the newest taken, with nothing asked: for what the item's own note says
     * beside its words (that it is for sale through a platform, `readThingForSale`). Null for one not taken yet, or tried.
     */
    note(coordinate: string): NostrEvent | null;
    /**
     * A model's bytes, once: fetched, checked against its hash, read and counted. Null where any of that fails, or
     * the visitor has items turned off: whatever draws the world then draws a plain marker of the thing's size.
     */
    modelBytes(named: ModelNamed): Promise<{
        bytes: Uint8Array;
        count: GlbCount;
    } | null>;
    /** One of an item's own sounds, as its bytes: fetched and checked against its hash. Null if there is none, or it failed. */
    sound(item: Item, name: string): Promise<Uint8Array | null>;
    /**
     * An item's own small picture (`thumb`), as its bytes: fetched and checked against its hash, within
     * `ITEM_BUDGET.thumb` and 1024 pixels a side. Null if it has none, it failed, or items are off. Shown only until its model is drawn.
     */
    thumb(item: Item): Promise<Uint8Array | null>;
    /** An item's script, as its text: fetched and checked against its hash. Null if it has none, or it failed. */
    script(item: Item): Promise<string | null>;
    /**
     * Whether a file of this item didn't come because it is kept somewhere the visitor doesn't load files from:
     * what its card says, beside its marker.
     */
    elsewhere(item: Pick<Item, "model" | "script">): boolean;
    /**
     * Why this item is shown as a plain box, where its model or its script last didn't come: its cause and host, for the
     * card's one line (`fileFaultLine`). Null where both came, or haven't been asked for yet.
     */
    fault(item: Pick<Item, "model" | "script">): FileFault | null;
    /**
     * Be told when what is known of an item changes after it was described: a newer note came, or its maker deleted
     * it. Returns how to stop.
     */
    onChange(fn: (coordinate: string) => void): () => void;
    /** Be told of every item whose note this page has read, from anyone who asked, those before now too. Returns how to stop. */
    onRead?(fn: (item: Item) => void): () => void;
    /** The unsigned items being tried here (`trying`), in the order given: empty anywhere but the builder's own machine. */
    trying(): Item[];
    /**
     * The visitor asked to look again (a Bag's "Look again"): items not found are asked for afresh, now, with whatever
     * hold their last answer had let go. Only at the visitor's own press: nothing else clears a hold.
     */
    lookAgain(coordinates: readonly string[]): void;
}
/**
 * How an item that wasn't found is asked for again. On its own: after `ms`, then twice that, `times` in all. And for
 * how long its "not found" answer is kept meanwhile, so that whatever asks for it (a menu drawn every 400 ms, a row
 * built for each thing) is answered at once from what is known and never starts a query of its own: `hold.first`
 * seconds, twice that each time it is not found again, at the most `hold.most` seconds. A visitor's own "Look again"
 * lets the hold go (`lookAgain`). Before this, a "not found" was forgotten at once, and every draw of "Your look"
 * asked the relays again for each of twelve hats (the owner's Cyberspace hitching, 2026-12-03).
 */
export declare const ITEM_ASK_AGAIN: {
    readonly ms: 5000;
    readonly times: 2;
    readonly hold: {
        readonly first: 30;
        readonly most: 600;
    };
};
/**
 * At most this many items are asked for in one REQ, each its own filter (NIP-01): a relay that limits a REQ's filters
 * meets no more than it can take.
 */
export declare const ITEM_ASK_TOGETHER = 8;
/** Items asked for within this long of the first wait for one another, to be asked together: about one frame. */
export declare const ITEM_ASK_WAIT_MS = 16;
/** At most how long a model waits for the device's keep, where files are kept, before it is fetched anyway. */
export declare const KEPT_FILE_GRACE_MS = 1500;
/** Count what a loaded model holds, and say whether it is within what may be drawn. */
export declare function createItemStore(opts?: ItemStoreOptions): ItemStore;
