import { type BagAddRefusal, type OwnerListChange, type Receipt, type NostrEvent, type Message, type SealedMessage, type SignerMore } from "@nswp/core";
import { type OwnFiles } from "./own-files.js";
import type { PayAnswer } from "./pay-answer.js";
import type { RelayPublished } from "@nswp/core";
import { type FileBatchReason } from "@nswp/core";
import { type ItemFile, type ItemRefusal, type MadeDescription, type MadeFiles } from "@nswp/core";
import { type LookAskModel, type LookAskParts, type LookRefusal } from "@nswp/core";
import { type VrConfirm, type VrFile, type VrPart, type VrWallet } from "@nswp/core";
import { type CommentBuild, type CommentSessionRefusal, type CommentSessions, type CommentStanding, type SessionKind, type SpatialComment } from "@nswp/core";
import { type SessionsRumor } from "@nswp/core";
/** "none": the visitor has no client here that offers one. "locked": there is one, and it hasn't been unlocked for this world. */
export type SignerState = "none" | "locked" | "unlocked";
/** What `saveFiles` saved: each file in the order given, or null where it wasn't; and, where not all were, why. */
export interface FilesSaved {
    files: ({
        sha256: string;
        url: string;
        size: number;
        already: boolean;
    } | null)[];
    partial: boolean;
    /** The signer's reason, or "not-these-bytes" where what it named wasn't a file that was given. */
    reason: FileBatchReason | "not-these-bytes" | null;
}
/** Why nothing came of it: the signer's own reasons, `slow` (too many just now), or `unanswered`: nothing was heard, and nothing is known. */
export interface CommentSessionNo {
    refused: CommentSessionRefusal | "slow" | "unanswered";
}
/** A comment made here, straight to one of the visitor's own agent sessions (NSWP-19). The signer seals and sends it itself. */
export interface CommentSessionsLine {
    /**
     * The sessions it can go to, as last known; `onChange` tells when there is newer. `check`: have their computers look again
     * whether that agent can be started (`CommentComputer.startsNot`), only from their press on "Try again". The list comes at
     * once all the same, and changes when the look is over. Within a minute of the last one it is only the list.
     */
    sessions(o?: {
        check?: SessionKind;
    }): Promise<CommentSessions | CommentSessionNo>;
    /**
     * Ask the visitor to let this world do it: once, on their sign-in address's own page, so from a press (in a headset,
     * `outOfVr`). True once they said yes, or had already. Where no page can be shown, `sessions` says whether they have
     * allowed it meanwhile, on their phone say: it is refused with `not-allowed` until then.
     *
     * `start`: that it may start a new session for a comment too, where the list says that this is still to be asked (`CommentStart.ask`).
     */
    allow(o?: {
        start?: boolean;
    }): Promise<boolean>;
    /**
     * Send one, at the visitor's press, and hear where it stands. The id is the comment's and not the press's: pressed again,
     * give the same comment, and it never arrives twice. Thinned here where it is too large.
     *
     * `build`: leave to build in this world, along with it. **Only from the person's own press for that**, on this comment and
     * this session: neither the signer nor the kit can see the press. The answer then always says `build`: true where the
     * leave went along, false where only the comment did. True may still turn false (`standing`, after `onChange`). A leave
     * that is wrong, or over, is refused with `build`, and then the comment doesn't go either: make a new one at their next press.
     *
     * `after`: the session that a new one goes on from, so that it is told what was said there last. **Only from their press on a
     * button that says so**, and only where the list says that it can (`CommentStart.after`). Where it can't, it is refused with
     * `after`, and nothing goes.
     */
    send(session: string, comment: SpatialComment, build?: CommentBuild, o?: {
        after?: string;
    }): Promise<CommentStanding | CommentSessionNo>;
    /** Where these stand. One left out isn't known here: never "not sent". Null where nothing could be asked. */
    standing(ids: readonly string[]): Promise<CommentStanding[] | null>;
    /** The sessions, or where a comment stands, may have changed: ask again. */
    onChange(fn: () => void): () => void;
}
/** How a question drawn here ended, after their yes. `unheard`: nothing certain came. `refused`: it didn't do it, in its `words` where it gave any. */
export interface VrAnswered {
    confirm: string;
    is: "done" | "refused" | "unheard";
    words: string;
}
/** Whether a question is about money: how it ended is then never guessed. */
export declare const vrMoney: (c: Pick<VrConfirm, "what">) => boolean;
export interface WorldSigner {
    /** Sending a comment straight to a session of the visitor's; null where their signer doesn't offer it to this world, or to a guest. */
    readonly commentLine: CommentSessionsLine | null;
    readonly state: SignerState;
    /** Whose key it holds, once unlocked. */
    readonly pubkey: string | null;
    /** What the client calls them, once unlocked, or null. Their own choice of name, not a fact. */
    readonly name: string | null;
    /** Where their picture is, as their sign-in address read it from their own profile, or null. For their own card. */
    readonly picture: string | null;
    /** What they wrote about themselves there, or null. Their own words. */
    readonly about: string | null;
    /**
     * Whether the signer will still be unlocked for this world the next time its page is loaded: true, false, or
     * null where it is locked or doesn't say. False means this visit only: the visitor is asked again next time.
     */
    readonly remembered: boolean | null;
    /**
     * Whether the signer took this world's whole family at the sign-in (BitLogin's `family`): true, so one sign-in
     * carries to every world under its registrable domain; false, not taken; null where it was not asked (no domain
     * of its own, or not https) or the signer says nothing of it, which is "not offered".
     */
    readonly family: boolean | null;
    /**
     * Whether who it is unlocked as is a guest account the signer made for the family (BitLogin's `guest`), not yet
     * secured: true; false, an account; null where it is locked or says nothing of it. A guest has a key of its own,
     * the same in every world of the family, and may do less (no wallet, no messages; protocol/10-identity.md).
     */
    readonly guest: boolean | null;
    /**
     * Whether it holds only a device key, the identity's own key staying on their phone (protocol/10-identity.md,
     * "A device's own key"): true while unlocked so. Its passes come with a grant (`passWithGrant`), and it refuses
     * anything else the identity signs: the visitor is told "do this from your phone".
     */
    readonly device: boolean;
    /**
     * The VR way (BitLogin's docs/vr-way.md): the parts of BitLogin this world may draw in VR, as the visitor chose at
     * the pairing (`["wallet", "files", "buy", "post", "lists"]`), or none. Where a part is here, a careful ask of
     * that part comes back as a question to draw (`confirming`) and not as BitLogin's own page.
     */
    readonly vr: readonly VrPart[];
    /**
     * A careful question BitLogin put to be drawn in VR, in its own words and amounts, and when it was shown (ms), or
     * null. Draw exactly its words, and answer with `confirm`. It goes after a minute, unanswered.
     */
    readonly confirming: (VrConfirm & {
        shown: number;
    }) | null;
    /**
     * Answer the question that is up, from the visitor's press: yes (with the one file pressed, for a pick; for an
     * Allow, the account chosen, by its number) or no. A yes sooner than 0.9 s after it was shown, or anything after a
     * minute, is not sent: false. What was asked then finishes as BitLogin's answer says.
     */
    confirm(yes: boolean, file?: string, account?: number): boolean;
    /**
     * Told once for each question they said yes to here (`confirm`), as soon as it is known how that ended, for whoever
     * drew it. Returns how to stop being told.
     */
    onAnswered?(fn: (how: VrAnswered) => void): () => void;
    /** The VR way off for this world, at once, from the visitor's press. On again only at a pairing, on their phone. */
    vrOff(): void;
    /**
     * Whether this world's Allow may be asked inside VR (the signer's state says `allowInVr`): then, in a headset,
     * `askAllow` after `want`, from the press, in place of `unlock`.
     */
    readonly allowInVr: boolean;
    /**
     * Put this world's Allow, as `want` last said it, to the visitor inside VR, from their press: "drawn" once the
     * signer's question is up (`confirming`, `what: "allow"`, answered with `confirm`), or "refused" where it said no or
     * nothing in time. Then open its own window as before (`unlock`). Nothing is sent where `allowInVr` is false.
     */
    askAllow(): Promise<"drawn" | "refused">;
    /**
     * BitLogin's words where it said no and said why, in the VR way ("Do this on BitLogin's own page.", "Add sats,
     * then ask again."), as they come; and the kit's own line where a payment is open (`paymentFirst`), in any mode.
     * Returns how to stop being told.
     */
    onRefusedWords(fn: (words: string) => void): () => void;
    /**
     * The VR way's wallet (BitLogin's docs/vr-way.md, "What the frame answers"), where the visitor chose it: what it
     * holds; an invoice to receive `sats` by, and its claim once paid (`claimed`); paying an invoice and taking a
     * token, each put to them first as a question (`confirming`). Null where the wallet isn't theirs to draw here,
     * where it said no (its words come to `onRefusedWords`), or where nothing came back in time.
     */
    walletState(): Promise<VrWallet | null>;
    walletReceive(sats: number, mint?: string): Promise<{
        invoice: string;
        quote: string;
        sats: number;
    } | null>;
    walletClaim(quote: string): Promise<VrWallet | null>;
    walletSend(invoice: string): Promise<{
        preimage: string | null;
    } | null>;
    /** `walletSend`, saying what became of it (`PayAnswer`). */
    walletSendAnswer(invoice: string): Promise<PayAnswer>;
    walletTake(token: string): Promise<VrWallet | null>;
    /**
     * The VR way's files: the visitor's files as BitLogin lists them, one opened, and one saved into this world's own
     * folder there (put to them first as a question). Null as for the wallet.
     */
    filesList(): Promise<VrFile[] | null>;
    fileOpen(file: string): Promise<{
        name: string;
        type: string;
        bytes: Uint8Array;
    } | null>;
    fileSave(file: {
        name: string;
        type?: string;
        bytes: Uint8Array | ArrayBuffer;
        private?: boolean;
    }): Promise<{
        name: string;
        size: number;
        private: boolean;
    } | null>;
    /** The visitor's client, as a host to name in words, or null. */
    readonly host: string | null;
    /**
     * What the visitor let this world do beyond a note and a reaction (protocol/10-identity.md, "Asking for more"):
     * "follows", or nothing. Empty while it is locked, and from a signer that offers none of it.
     */
    readonly more: readonly SignerMore[];
    /**
     * What this signer can be asked for at all, as it says ("Asking for more"), or null where it doesn't say. A
     * name that is missing has no question in its window: asking would open a window that says nothing of it.
     */
    readonly offers: readonly SignerMore[] | null;
    /**
     * True when a signer was named for this visitor (in the arrival, or
     * outright) and has had time to answer, and hasn't: it couldn't be
     * loaded, or the browser kept it out. Then there is something to say.
     */
    readonly unanswered: boolean;
    /** True while it is being asked again because the visitor pressed for it (`retry`), and hasn't answered yet. */
    readonly asking: boolean;
    /**
     * True while the visitor is signing in here: from the press that opened the sign-in address's window, its panel or
     * its phone page (`unlock`, `signInFromPhone`, `createFromPhone`, `secureInWindow`), until they are signed in as an
     * account, the window it opened has been shut a few seconds, or five minutes pass (one minute where that window read
     * closed as it opened, so that nobody can tell when it goes). Meanwhile the page is not to be reloaded (fresh.ts asks
     * `signingIn()` in signing-in.ts), and this signer's frame is never loaded again by itself.
     */
    readonly signingIn: boolean;
    /**
     * Where the signer is being asked for on this page, when that is a
     * development server's copy and not the real address: something to name
     * when it didn't answer. Null on a real site.
     */
    readonly copy: string | null;
    /**
     * Open the client's window, where the visitor unlocks it for this world.
     * Call it from a press: a browser opens a window for nothing else. False
     * if there is no signer, or no window could be opened. Where this world
     * is shown inside a client that draws the sign-in address's own panel
     * over it (`panel`), that is asked for instead, and no window opens.
     */
    unlock(): boolean;
    /**
     * Sign in from the visitor's phone, for a headset (BitLogin's "Way 1"): its own page, `<sign-in address>/headset/`,
     * opened as a window of its own from the visitor's press, never the client's panel, whose address bar would be the
     * world's. It finds this signer through its opener, so no "noopener". `opened`: whether the window opened (false:
     * the browser refused, nobody can sign in here, or they are signed in already as an account). A guest can: their
     * real account takes the guest's place. `done`: once it has closed, the signer is asked how it stands, once, and
     * this says whether they are signed in now as an account, not a guest. Closed without pairing, they are as they were.
     */
    signInFromPhone(): {
        opened: boolean;
        done: Promise<boolean>;
    };
    /**
     * Make an account from the visitor's phone, for the guest a headset is using (BitLogin's "Create an account using
     * Phone"): its page `<sign-in address>/headset/#create`, as `signInFromPhone`. The guest becomes an account with the
     * same key and everything it has. `done` says whether they are signed in now, and no longer a guest.
     */
    createFromPhone(): {
        opened: boolean;
        done: Promise<boolean>;
    };
    /**
     * Make an account for the guest in the sign-in address's own window, `<its window>#secure` (BitLogin's "secure the
     * guest that opened it", BitLogin 170): for a browser that shows windows over a headset's world (BitBrowser), where
     * the phone isn't needed. The window finds this signer through its opener, as `unlock()`'s does, and makes the
     * guest it uses an account with the same key and everything it has. Call it from a press. False for anyone but a
     * guest, where there is no signer, or where no window could be opened. The signer says when they are an account.
     */
    secureInWindow(): boolean;
    /**
     * Whether a payment is open: a payment, a tip, a wallet send or a purchase, put to the visitor and not answered yet.
     * True brings it to the front where it is in a window, and has the kit say "Finish the payment that's open first."
     * (`onRefusedWords`). Meanwhile nothing else is put to them, and no other page of the sign-in address is opened: each
     * comes back at once as not asked. False again as soon as it is answered, its page is closed, its time has run out,
     * or they are signed out. Ask it before a press that would open the sign-in address some other way.
     */
    paymentFirst(): boolean;
    /**
     * Put a note of a careful kind to the visitor themselves: their profile
     * (0), a deletion (5) or their relay list (10002). The signer signs none
     * of these on a world's word: the sign-in address shows the visitor what
     * it is, in words, on its own page (its panel in a client that has one,
     * else its window), and signs it only at their press there. Call it from
     * a press. Resolves with the signed note, checked, or null: they said no,
     * closed it, took longer than five minutes, or the signer doesn't do this.
     */
    propose(note: {
        kind: number;
        content: string;
        tags?: string[][];
    }): Promise<NostrEvent | null>;
    /**
     * Ask the visitor for a wallet connection for this world, the same way.
     * Call it from a press. Resolves with a Nostr Wallet Connect address
     * this world may spend with, within what the wallet allows, or null.
     */
    wallet(): Promise<string | null>;
    /**
     * Ask the visitor to pay a Lightning invoice this world made, the same
     * way: their sign-in address shows them the amount and pays at their
     * press. Call it from a press. Resolves null if they didn't pay; else
     * with the payment's `preimage` where their wallet was given one, and
     * `proven`: whether that preimage really is this invoice's proof. A
     * world that hands over something of value should go by `proven`, or
     * by its own word from whoever it made the invoice with: "paid" with
     * no proof is the sign-in address's say-so and nothing more. The world
     * learns nothing else: no balance, no wallet, never a token.
     */
    pay(invoice: string): Promise<{
        preimage: string | null;
        proven: boolean;
    } | null>;
    /**
     * `pay`, saying what became of it (`PayAnswer`): null from `pay` may be a payment nothing was heard of in time, and a
     * world that offers to pay again should know the difference.
     */
    payAnswer(invoice: string): Promise<PayAnswer>;
    /**
     * Offer the visitor a file to keep among their own files, kept by their
     * sign-in address on servers they chose. Their sign-in address shows them
     * where it would go (a folder of this world's, unless they choose
     * another) and saves it only at their press there. `private`, the
     * default, is sealed so that only they can read it. Call it from a
     * press. Resolves null if they didn't save it; else with the name they
     * saved it under, its size, whether privately, and `url`: where it is
     * kept, only for a public file, and only if that address really names
     * these bytes. A world can't list their files or read this one back: it
     * asks for it with `pickFile`. At most 25 MB.
     */
    saveFile(file: {
        name: string;
        type?: string;
        bytes: Uint8Array | ArrayBuffer;
        private?: boolean;
    }): Promise<{
        name: string;
        size: number;
        private: boolean;
        url: string | null;
    } | null>;
    /**
     * Whether `saveFiles` can be asked: the signer saves many public files at one press. False for one that doesn't
     * (a guest, a headset's own key, an older sign-in address): then save them one at a time, with `saveFile`.
     */
    readonly filesAtOnce: boolean;
    /**
     * Offer the visitor many public files to keep at one press (the Forge's publish, 2026-12-21: the owner was asked
     * once for each of up to ~160 files). Their sign-in address shows `title`, how many files and how much, where they
     * go, and "then one post" with `post`; at their press it saves every one, telling `progress` after each. With
     * `post`, the next note this world asks to sign, within 10 minutes, isn't asked about again. Call it from a press.
     * Public files only, at most `FILE_BATCH` (200 files, 200 MB, 25 MB each). Resolves null where it can't be asked
     * (`filesAtOnce` false, or a file that isn't sound), or they said no; else each file in the order given, where it
     * is kept, or null where it wasn't saved (`partial`, with why). An address is passed on only if it names exactly
     * that file's bytes. Nothing else may be asked of them while it runs: a new question ends this one.
     */
    saveFiles(batch: {
        title: string;
        files: {
            name: string;
            type?: string;
            bytes: Uint8Array | ArrayBuffer;
        }[];
        post?: boolean;
    }, progress?: (done: number, total: number) => void): Promise<FilesSaved | null>;
    /**
     * This site's own folder among their files (own-files.ts; protocol/10-identity.md, "A site's own folder"): allowed once,
     * and kept from then on with no question at each save. Null where it can't be had: an older sign-in address, a guest, a
     * headset's own key. Then save as before. `onChange` tells when it comes or goes, and when their yes does.
     */
    readonly own: OwnFiles | null;
    /**
     * Say once, as the page starts, that this site keeps files in a folder of its own: its line then stands in the one Allow
     * of a sign-in, on a phone too. It asks nobody anything by itself. `name` and `saves`: what the site is
     * called in a sentence, and what it saves there ("the Forge", "worlds").
     */
    useOwnFiles(o?: {
        name?: string;
        saves?: string;
    }): void;
    /**
     * Ask the visitor to hand this world one of their files: they browse
     * their own files on their sign-in address's page, choose one, and say
     * yes. Call it from a press. Resolves with the file (already opened, if
     * it was private), or null. What comes back is a stranger's file as far
     * as the world's code is concerned: show it, never run it.
     */
    pickFile(): Promise<{
        name: string;
        type: string;
        bytes: Uint8Array;
        url: string | null;
    } | null>;
    /**
     * Ask the visitor to tip someone: a person, by their key, or (with no
     * `to`) this world itself. The world says who and how much and nothing
     * else: their sign-in address finds where the money goes (the person's
     * own profile, or this world's own `/.well-known/nswp.json`), shows it,
     * and pays at their press. Call it from a press. Resolves true if it
     * was paid, false if not; never why not. Nothing is owned afterwards.
     */
    tip(o: {
        to?: string;
        sats: number;
    }): Promise<boolean>;
    /** `tip`, saying what became of it (`PayAnswer`): false from `tip` may be a tip nothing was heard of in time. */
    tipAnswer(o: {
        to?: string;
        sats: number;
    }): Promise<PayAnswer>;
    /**
     * Ask the visitor to buy a listing (`30078:<seller>:<name>`). Their
     * sign-in address reads the listing, shows what it is, whose, and what
     * it costs, pays, and keeps the receipt. Call it from a press. Resolves
     * null if they didn't buy; else with the receipt, checked here as well:
     * really signed by a selling service the kit knows, for this listing,
     * and theirs. `delivery` is what the purchase released, where the
     * listing releases something. Something already held costs nothing.
     * `proof` is what others are shown beside a paid thing held or worn,
     * where the service signed one: never the receipt.
     *
     * Null doesn't say nothing was paid: `buyAnswer` tells those apart, and is the one to choose words by.
     */
    buy(listing: string): Promise<(Receipt & {
        event: NostrEvent;
        delivery: string | null;
        proof: string | null;
    }) | null>;
    /** `buy`, saying what became of it (`BuyAnswer`): what a visitor is told about their money comes from this. */
    buyAnswer(listing: string): Promise<BuyAnswer>;
    /**
     * Whether the visitor already holds this listing, with no question put
     * to them. Null if they don't, or if this world may not be told: a
     * world is told only of its own listings and of things bought through
     * it. A world loaded again may hear "none" for something held until
     * their sign-in address has next been shown here; `buy` then brings it
     * back and charges nothing. Checked here like any receipt. It can't say
     * whether the receipt was taken back: only the selling service can.
     * `proof` as for `buy`.
     */
    have(listing: string): Promise<(Receipt & {
        event: NostrEvent;
        proof: string | null;
    }) | null>;
    /** `have`, telling "they don't" from "no answer came" (`HaveAnswer`): the second says nothing of what they have. */
    haveAnswer(listing: string): Promise<HaveAnswer>;
    /**
     * Whether `unlock()` shows a panel in the visitor's client rather than a
     * window: this world is in the frame of a client that has one, for this
     * signer's own address (client-frame.ts). Something to choose words by.
     */
    readonly panel: boolean;
    /**
     * The sign-in address's own page (BitLogin's `/connect/`), for the kit to open the visitor's own things at, never
     * for a world to read anything from. Null before the signer has been found, and for the test signer; missing from a
     * signer of an older shape, handed over.
     */
    readonly page?: string | null;
    /**
     * Load the signer again and ask it once more: for one that was named and said nothing. False if there is nothing
     * to ask again (none was named, or it has answered).
     */
    retry(): boolean;
    /** Lock it again for this world. The visitor's own doing, from the world's menu. */
    lock(): void;
    /** Ask for a note to be signed. Null if it is locked, or it refused, or what came back wasn't what was asked. */
    sign(note: {
        kind: number;
        content: string;
        tags?: string[][];
    }): Promise<NostrEvent | null>;
    /**
     * Ask for a room pass for this world, for the session key whose public key is given
     * (protocol/10-identity.md, "A pass from the signer"). Null if it is locked, or it refused, or it is a signer
     * that makes none, or what came back isn't a pass by the key it holds, for this site and that session.
     */
    pass(session: string): Promise<NostrEvent | null>;
    /**
     * The same, with the grant behind the pass where the signer's own device key made it (protocol/10-identity.md,
     * "A device's own key"): the two travel together, in the arrival context and in a room. Null as for `pass`, and
     * where the grant doesn't check out for this site.
     */
    passWithGrant(session: string): Promise<{
        pass: NostrEvent;
        device?: NostrEvent;
    } | null>;
    /**
     * The last pass asked for was refused only because this site has asked for much in a short while (`why: "slow"`):
     * a pass may come later. `seekPass` waits and asks again by itself. False, or missing, for any other no.
     */
    readonly passSlow?: boolean;
    /**
     * The last pass asked for got no answer from a signer that isn't answering just now: a pass may come later, as for
     * `passSlow`. False, or missing, for a signer that is there and makes no passes, which says nothing to the asking.
     */
    readonly passSilent?: boolean;
    /**
     * Ask for something to be kept for this world, in a slot (protocol/12-saves.md). What comes back is a signed
     * save that only the visitor can read: this page sends it to their relays. Null if it is locked, or it
     * refused, or it is a signer that keeps nothing, or what came back isn't a save by the key it holds.
     */
    save(slot: string, data: string): Promise<NostrEvent | null>;
    /** Where this world's save in a slot is kept: the `d` to ask a relay for. Null as for `save`. */
    find(slot: string): Promise<string | null>;
    /** Have a save opened. Null if it isn't this world's, or isn't theirs, or as for `save`. */
    open(event: NostrEvent): Promise<{
        slot: string;
        data: string;
        at: number;
    } | null>;
    /**
     * Say what this world would like to be let do. It approves nothing: the signer remembers it for its own window,
     * so call `unlock()` after it, from the same press, for the visitor to be shown it. False where there is no
     * signer to tell.
     */
    want(more: readonly SignerMore[]): boolean;
    /**
     * Follow or unfollow one person, for a visitor who let this world do so (protocol/14-people-and-messages.md).
     * `list` is the newest follow list of theirs that could be found, or null where they have said they follow
     * nobody yet. What comes back is their new list, signed, for this page to send to their relays. Null if it is
     * locked, or they haven't allowed it, or it refused, or what came back isn't that list with that one change.
     */
    follow(list: NostrEvent | null, change: {
        add: string;
    } | {
        remove: string;
    }): Promise<NostrEvent | null>;
    /**
     * Change one person on this world's own lists, for a visitor who is one of its keepers (protocol/10-identity.md,
     * "The owner's screen"). Asked on the sign-in address's own page every time: no standing permission is needed or
     * granted. `list` is the newest list of theirs for `world` and that change found, or null with `none` true where
     * it was looked for and there is none. What comes back is the new list, signed, for this page to send to relays:
     * null if it is locked, or refused, or what came back isn't exactly that list with that one change.
     */
    guests(o: {
        world: string;
        list: NostrEvent | null;
        change: OwnerListChange;
        key: string;
        none?: boolean;
    }): Promise<NostrEvent | null>;
    /**
     * Have a private message written and sealed, for a visitor who let this world send them
     * (protocol/14-people-and-messages.md). What comes back is the message and its two seals: one for its reader,
     * one for the visitor to read back. This page wraps each and sends it. Null if it is locked, or they haven't
     * allowed it, or it refused, or what came back isn't that message, sealed by the key it holds.
     */
    seal(to: string, text: string): Promise<SealedMessage | null>;
    /** Have a wrapped message opened: one a relay gave this page, sent to the visitor. Null as for `seal`, or if it isn't a message for them. */
    unwrap(wrap: NostrEvent): Promise<Message | null>;
    /** Have the list of where their private messages reach them signed. Null as for `seal`. */
    reach(relays: readonly string[]): Promise<NostrEvent | null>;
    /**
     * The owner's Sessions relay (BitLogin's `docs/sessions-relay.md`, R5a; sessions.ts), for a page served from the
     * relay's own address. Its sign-in (NIP-42) for `relay`, the address this page connected to, and its challenge:
     * the signed kind 22242 to send as `["AUTH", event]`. Null if it is locked, or refused (the relay isn't the one
     * their person set, or is off, or this isn't its site), or what came back isn't exactly that.
     */
    sessionsAuth(relay: string, challenge: string): Promise<NostrEvent | null>;
    /**
     * A message to one of their sessions, written and sealed by the signer: to the session, and to the visitor for
     * their own copy. This page wraps each (kind 1059) and sends them. Null as for `sessionsAuth`, or for a session
     * the signer hasn't seen announce itself.
     */
    sessionsSeal(to: string, text: string, replyTo?: string): Promise<{
        message: SessionsRumor;
        seals: [NostrEvent, NostrEvent];
    } | null>;
    /**
     * A wrap from the Sessions relay, opened: the message read at a session thread's length, with its reply, subject
     * and start. "not-sessions" for a wrap that isn't of the threads (or a reply whose session hasn't been opened yet:
     * open the announcements first, or ask again). Null as for `sessionsAuth`.
     */
    sessionsOpen(wrap: NostrEvent): Promise<Message | "not-sessions" | null>;
    /** Whether it sends the visitor's records to BitRelay as them, as its state last said. False for a guest. */
    readonly canRelayPublish: boolean;
    /**
     * Have a record signed here a moment ago sent to BitRelay as the visitor, so that it counts towards their account's
     * room. Null where it can't be asked, was refused, or said nothing in a minute. `publishWithRoom` (relay-room.ts)
     * asks this at the right time; call that instead.
     */
    relayPublish(event: NostrEvent): Promise<RelayPublished | null>;
    /**
     * About how full the visitor's room for worlds' records at BitRelay is, in percent and in steps of five, as the sign-in
     * address said with the last record it sent on. Null while it has said nothing of it for this account.
     */
    readonly relayRoom: number | null;
    /**
     * Have the visitor's score signed (protocol/15-scores.md): for this world, on one of its boards. Any world its
     * visitor has unlocked may ask; a score is public, so ask only when the visitor has said to post it. What
     * comes back is for this page to send to relays. Null if it is locked, or it refused, or it is a signer that
     * signs no scores, or what came back isn't that score, by the key it holds, marked for this site.
     */
    score(world: string, board: string, score: number, said?: {
        title?: string;
        format?: "number" | "time";
    }): Promise<NostrEvent | null>;
    /**
     * Have it signed that the visitor holds one of this world's achievements (protocol/16-achievements.md). Any
     * world its visitor has unlocked may ask; it is public, so ask only when the visitor has said to show it. Null
     * as for `score`.
     */
    achieve(world: string, achievement: string, title: string): Promise<NostrEvent | null>;
    /**
     * Put one thing this world offers in the visitor's bag (BitLogin's `bagAdd`, its docs/bag-add.md): an account that
     * let this world `items`, or a guest. The signer finds the newest bag, puts the item last and signs; what comes back
     * is their bag, checked here (`isBagAdded`), for this page to publish. `bag` is the bag this page found, weighed only
     * as newer than any relay's. Only an item this world's own file offers (`items_offered`) is added.
     */
    bagAdd(item: string, bag?: NostrEvent | null): Promise<BagAdded>;
    /**
     * Ask the visitor to wear a look (NSWP-05, "Changing a look"): its parts, each on its list, and a model of their
     * own already saved where they keep their files (`saveFile`, or `publishLook`, which does both). Their signer builds
     * the note, shows it in words on its own page and signs it at their press there, and publishes it to their relays.
     * Call it from a press. What comes back is checked: their key, really signed, exactly the look asked for. Or a
     * refusal, with why where the signer may say (`guest`, `parts`, `model`, `slow`); null for a plain no.
     */
    look(parts: LookAskParts, model?: LookAskModel): Promise<LookAsked>;
    /**
     * Ask the visitor to publish an item they made here (BitLogin's `item` ask): `makeItem`'s description and files.
     * Their signer saves the files where they keep theirs, builds the note naming them, shows it in words, and signs and
     * publishes it at one press. Call it from a press. What comes back is checked: their key, really signed, exactly that
     * item, each file at an address naming its hash. Or a refusal, with why where the signer may say; `unanswered`
     * where it never answered at all (a sign-in address that doesn't take items yet).
     */
    item(made: {
        item: MadeDescription;
        files: MadeFiles;
    }): Promise<ItemAsked>;
    /** Be told when its state changes. Returns how to stop. */
    onChange(fn: () => void): () => void;
    /**
     * Wait until it has said whether it is unlocked, or `ms` have passed. A signer that remembers this world
     * says so a moment after the page loads: this is how to not decide anything before it has.
     */
    whenAnswered(ms: number): Promise<void>;
    dispose(): void;
}
export interface WorldSignerOptions {
    /** First timeout only. In-place keeps the frame alive and leaves a full reload to the visitor. */
    retry?: "reload" | "in-place";
    /**
     * The Airlock of the client that brought the visitor (`arrival.returnAirlock()`), where it named no signer: the
     * signer is beside it. Never the world's own default Airlock: someone who opened the world's address themselves is
     * offered the world's signer (`under`), or none (protocol/10-identity.md, "Someone no client brought").
     */
    airlock?: string | null | undefined;
    /**
     * Or where the visitor's client said their signer is: usually
     * `arrival.signer()`. Its `signer/` and `connect/` pages are under that
     * address. Given, it is used in place of the Airlock's.
     */
    under?: string | null | undefined;
    /**
     * Or the signer and its window, named outright: for a site that isn't a
     * world, whose visitor arrived from no client. Both must be https
     * addresses on one origin.
     */
    at?: {
        signer: string;
        window: string;
    };
    /** This page's query string, for tests (`signer=test` asks the client's window for a throwaway identity). */
    search?: string;
}
/** How long a world waits for an added item: the signer looks for the newest bag on several relays first. */
export declare const BAG_ADD_WAIT_MS = 20000;
/** What came of asking to put one thing in the bag: their bag, signed, to publish (`had`: it was there already); or a refusal, with why where it says. */
export type BagAdded = {
    event: NostrEvent;
    had: boolean;
} | {
    refused: BagAddRefusal | null;
};
/** What came of asking the visitor to wear a look: the look note their signer signed (and published), or why not. */
export type LookAsked = {
    event: NostrEvent;
} | {
    refused: LookRefusal | null;
};
/** What came of asking the visitor to publish an item: the note their signer signed and published, with where its files were saved; or why not. */
export type ItemAsked = {
    event: NostrEvent;
    files: {
        model: ItemFile;
        thumb?: ItemFile;
        script?: ItemFile;
    };
} | {
    refused: ItemRefusal | null;
    unanswered?: true;
};
/**
 * What came of asking whether they hold something: "yours", with the receipt, checked here; "none", which their sign-in
 * address said, or a receipt that isn't one; "unanswered": nobody signed in, no answer in time, or a refusal.
 */
export type HaveAnswer = ({
    is: "yours";
    event: NostrEvent;
    proof: string | null;
} & Receipt) | {
    is: "none";
} | {
    is: "unanswered";
};
/**
 * What became of asking the visitor to buy. Only `declined`, and `refused` with `why: "slow"`, mean nothing was paid; only `unconfirmed` means money went.
 * - `bought`: with the receipt, checked here;
 * - `unconfirmed`: money went, and there is no receipt this world can be given yet. Never asked for as if anew;
 * - `declined`: they said no, before any payment;
 * - `refused`: the sign-in address said no in words of its own, which are what to show; or it was never asked, since
 *   another payment is open, and the words say to finish that one first. With `why: "slow"`, this site had asked too
 *   often and they were never asked: nothing was paid, for certain, and the same ask works again in a while;
 * - `unanswered`: nothing said for certain (it ran out, went wrong, or was a no that doesn't say which). With `later`,
 *   its page was closed with nothing said, and that is what is heard after all: look with `have` before asking again.
 */
export type BuyAnswer = ({
    readonly is: "bought";
} & Receipt & {
    event: NostrEvent;
    delivery: string | null;
    proof: string | null;
}) | {
    readonly is: "unconfirmed";
    readonly order: string | null;
} | {
    readonly is: "declined";
} | {
    readonly is: "refused";
    readonly words: string;
    readonly why?: "slow";
} | {
    readonly is: "unanswered";
    readonly later?: Promise<BuyAnswer>;
};
/** A signer for this page, from the visitor's client. With no client, or off a browser, one that is always "none". */
export declare function createWorldSigner(opts: WorldSignerOptions): WorldSigner;
