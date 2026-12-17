/**
 * Wearing a model of one's own, made on a page (the Forge, docs/backlog/forge-makes-items-and-looks.md): the model
 * checked and hashed (`makeLook`), saved in public where the visitor keeps their files (`signer.saveFile`), then a
 * look naming it signed at their press (`signer.look`). The signer builds the note, shows it in words, signs and
 * publishes it; what comes back is checked to be exactly the look asked for.
 *
 * Presses: one to save the model, one for its picture where there is one, and one to sign. BitLogin's `look` with
 * the model's bytes saves and signs at one press (its PR 234); it is used here once it is live at bitlogin.network,
 * where today a look carrying bytes gets no answer at all.
 */
import { type LookAskParts, type LookRefusal, type MakeLookOptions, type MakeLookRefusal, type NostrEvent } from "@nswp/core";
import type { WorldSigner } from "./signer.js";
/** Why a look wasn't worn: the model's own (`makeLook`), the signer's (`LookRefusal`), or one of these. */
export type PublishLookRefusal = MakeLookRefusal | LookRefusal | "signed-out" | "no";
export interface PublishLookOptions extends MakeLookOptions {
    /**
     * The look's parts: its colours and shape, drawn wherever the model isn't. Left out, the visitor's current ones
     * (`current`), so a new model never resets them.
     */
    parts?: LookAskParts;
    /** Their current look note. Left out, the one their arrival named (`ownLookNote`). */
    current?: () => Promise<NostrEvent | null>;
}
/**
 * A look worn, or why not. Where a later step failed, `saved` says which files were already saved, and where: they
 * stay in the visitor's files, for a page to show or offer to delete.
 */
export type PublishedLook = {
    ok: true;
    event: NostrEvent;
} | {
    ok: false;
    why: PublishLookRefusal;
    words: string;
    saved?: {
        model?: string;
        thumb?: string;
    };
};
/**
 * Make a model into the visitor's look: checked, saved and signed, each at their own press. Call it from a press.
 * Files saved before a later no stay in their files, where they can delete them.
 */
export declare function publishLook(signer: Pick<WorldSigner, "state" | "pubkey" | "guest" | "saveFile" | "look">, bytes: Uint8Array, o?: PublishLookOptions): Promise<PublishedLook>;
