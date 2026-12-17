/**
 * An item made on a page, put to the visitor's signer to save and sign at one press (BitLogin's `item` ask; the
 * Forge, docs/backlog/forge-makes-items-and-looks.md). The world hands over the description by its parts and the
 * files' bytes (`makeItem`'s result). The signer saves the files where the person keeps theirs, writes every tag
 * itself with the addresses they were saved at, shows the item in words, signs and publishes it. `isItemAsked` is how
 * the world checks that what came back is exactly that item: the same tags `buildItem` writes from that description
 * and those files, at addresses that name the files' own hashes.
 */
import type { NostrEvent } from "./event.js";
import { type ItemFile } from "./item.js";
import { type MadeDescription, type MadeFiles } from "./make-item.js";
/** What a signer may say when it refuses an item, where the world can be told something true. */
export declare const ITEM_REFUSALS: readonly ["guest", "item", "files", "host", "slow"];
export type ItemRefusal = (typeof ITEM_REFUSALS)[number];
/** The pictures an `item` ask takes: PNG and WebP (a JPEG that `makeItem` takes is refused there). */
export declare const ITEM_ASK_PICTURES: readonly ["image/png", "image/webp"];
/** The `item` ask's body: the description, with a script's bytes in it, and the model's and picture's beside it. */
export interface ItemAskBody {
    item: MadeDescription & {
        script?: {
            bytes: Uint8Array;
        };
    };
    model: {
        bytes: Uint8Array;
    };
    thumb?: {
        bytes: Uint8Array;
    };
}
/** The ask's body for a made item. */
export declare function itemAskOf(made: {
    item: MadeDescription;
    files: MadeFiles;
}): ItemAskBody;
/**
 * The files where they were saved, if a signed note is exactly the item that was asked for: the asker's key, kind
 * 37303, the very tags `buildItem` writes from that description with those files, each at an address naming its own
 * hash. Null for anything else. Its signature is checked by whoever took it.
 */
export declare function isItemAsked(signed: Pick<NostrEvent, "kind" | "pubkey" | "tags" | "content" | "created_at" | "id" | "sig">, asked: {
    pubkey: string;
    item: MadeDescription;
    files: MadeFiles;
}): {
    model: ItemFile;
    thumb?: ItemFile;
    script?: ItemFile;
} | null;
