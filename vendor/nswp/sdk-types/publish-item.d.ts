/**
 * Publishing an item made on a page (the Forge, docs/backlog/forge-makes-items-and-looks.md): `makeItem`'s
 * description and files, put to the visitor's signer (`signer.item`), which saves the files where they keep theirs,
 * signs the note naming them and publishes it, all at one press. What comes back is checked to be exactly that item.
 *
 * Where saving worked and signing didn't, the files stay in the person's own files, where they can delete them; a
 * note is never signed that names a file nobody saved.
 */
import { type ItemFile, type ItemRefusal, type MadeItem, type NostrEvent } from "@nswp/core";
import type { WorldSigner } from "./signer.js";
/** Why an item wasn't published: the signer's (`ItemRefusal`), or one of these. */
export type PublishItemRefusal = ItemRefusal | "thumb" | "signed-out" | "unanswered" | "no";
export type PublishedItem = {
    ok: true;
    event: NostrEvent;
    files: {
        model: ItemFile;
        thumb?: ItemFile;
        script?: ItemFile;
    };
} | {
    ok: false;
    why: PublishItemRefusal;
    words: string;
};
/** Publish a made item through the visitor's signer, at their one press. Call it from a press. */
export declare function publishItem(signer: Pick<WorldSigner, "state" | "pubkey" | "guest" | "item">, made: Extract<MadeItem, {
    ok: true;
}>): Promise<PublishedItem>;
