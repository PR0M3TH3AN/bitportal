/**
 * What this device keeps of items, so the Bag shows them at once (docs/backlog/item-pictures-fast.md): an item's note
 * by its coordinate, a drawn still by its model's hash and its tints, and a file by its hash. Kept on the device
 * only, nothing mirrored anywhere, and gone with the site's data.
 *
 * - **IndexedDB**, one database for the origin (`nswp-items`) with the stores `notes`, `stills` and `files`. Each
 *   entry carries when it was last used, and the least recently used goes first past the bounds (`ITEM_KEEP_LIMITS`).
 * - **Nothing is believed for being kept.** A kept note is checked again whenever it is read (its signature, its kind,
 *   the maker its coordinate names); a kept file is taken only by its hash, which the reader checks. Whatever wrote
 *   into the store, nothing in it is trusted more than what came from a relay or a host.
 * - **Items off:** nothing is kept or read, and turning them off clears it all.
 * - **Where IndexedDB is refused** (a private window, a page without one), nothing is kept, and everything works as it
 *   always did, without it.
 *
 * Each world is its own site, so each keeps its own. A client keeps one for every world its Bag shows.
 */
import { type NostrEvent } from "@nswp/core";
/** How much is kept, at most: the least recently used goes first. Files by their bytes, the rest by their number. */
export declare const ITEM_KEEP_LIMITS: {
    readonly notes: 600;
    readonly stills: 400;
    readonly files: 32000000;
};
export interface ItemKeep {
    /** The kept note for an item, checked again as it is read: null where there is none, or it doesn't check out. */
    note(coordinate: string): Promise<NostrEvent | null>;
    /** Keep a note (only one that checks out is kept), or forget the item's with null. */
    keepNote(coordinate: string, note: NostrEvent | null): Promise<void>;
    /** A still drawn of a model, in these tints, as a picture file: null where none is kept. */
    still(model: string, tints?: Record<string, string>): Promise<Blob | null>;
    keepStill(model: string, tints: Record<string, string> | undefined, picture: Blob): Promise<void>;
    /**
     * Whether any still may be kept here, answered at once: false on a device that has kept none since it was last
     * cleared, so a first picture never waits for the keep to be read.
     */
    mayHaveStills(): boolean;
    /** A file's bytes by their hash, as they were kept: whoever reads them checks the hash. Null where none is kept. */
    file(sha256: string): Promise<Uint8Array | null>;
    /** Keep a file's bytes: only once they matched their hash and the kit's reader took them (item-store.ts). */
    keepFile(sha256: string, bytes: Uint8Array): Promise<void>;
    /** Whether any file may be kept here, answered at once: false where none has been since the keep was last cleared. */
    mayHaveFiles(): boolean;
    /** Forget everything kept. */
    clear(): Promise<void>;
}
/** A note checks out for an item: really signed, of the item's kind, by the maker its coordinate names, of that name. */
export declare function noteFor(coordinate: string, note: unknown): note is NostrEvent;
export interface ItemKeepOptions {
    /** Keep in memory only, for this page: tests, and a page that asks for nothing to outlive it. */
    memory?: boolean;
    /** Whether anything may be kept or read just now: off while the visitor has items off. Left out, always. */
    allowed?: () => boolean;
    /** The time, in ms. For tests. */
    now?: () => number;
}
/** What this device keeps of items. Where nothing can be kept, every read is null and every write is nothing. */
export declare function createItemKeep(o?: ItemKeepOptions): ItemKeep;
