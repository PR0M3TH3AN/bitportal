/**
 * Signing from inside a world (protocol/10-identity.md, "Signing from a
 * world"): the pure parts.
 *
 * A world never holds its visitor's key. It asks a hidden signer served by
 * the visitor's own client, embedded in the world's page, and that signer
 * answers with a signed note or a refusal. This file is what both sides
 * agree on: where a client's signer and its sign-in window are, what the
 * messages between a world and the signer look like, which kinds of note a
 * world may have signed, and how a note is tidied and marked before it is
 * signed.
 *
 * Nothing here signs anything, and nothing here is a secret.
 */
import type { EventTemplate, NostrEvent } from "./event.js";
import { type VrConfirm, type VrFile, type VrPart, type VrWallet } from "./vr-way.js";
import { type CommentSessionRefusal, type CommentSessions, type CommentStanding, type SessionKind } from "./comment-to-session.js";
import { type SpatialComment } from "./spatial-comment.js";
import { type Message, type SealedMessage } from "./message.js";
import { type SessionsRumor } from "./sessions.js";
import { type BagAddRefusal } from "./bag.js";
import { type LookAskModel, type LookAskParts, type LookRefusal } from "./make-look.js";
import { type ItemAskBody, type ItemRefusal } from "./item-ask.js";
import { type FileBatchReason } from "./files.js";
import { type OwnFilesRefusal, type OwnFilesReply, type OwnFilesRequest, type OwnRefusalSays } from "./own-files.js";
export declare const SIGNER_PROTOCOL = "nswp-signer";
export declare const SIGNER_VERSION = 1;
export declare const SIGN_LIMITS: {
    /** The longest a note's content may be, in characters. */
    readonly contentChars: 8000;
    readonly tags: 60;
    readonly tagItems: 8;
    readonly tagChars: 400;
    /** How long an unlocked signer stays unlocked for a world, at most. Closing the world's page ends it sooner. */
    readonly grantSec: number;
    /** No more than this many notes for one world in `perMs`: the pace of a person, not of a script. */
    readonly burst: 3;
    readonly perMs: 60000;
    /** And no more than this many in an hour. */
    readonly hourly: 20;
    /**
     * A pass is counted apart from notes, so signing in doesn't use up a post: no more than this many passes for
     * one world in `perMs`, and in an hour. A reader asks once per sign-in and once when a pass runs out.
     */
    readonly passBurst: 2;
    readonly passHourly: 10;
};
/**
 * How a kind of note is treated when a world asks for it.
 *
 * - "ordinary": allowed once the visitor has unlocked the signer for that world.
 * - "careful": only with the visitor's say each time, on a surface their client draws. Not built yet: refused.
 * - "never": refused, whatever anyone says.
 */
export type SignClass = "ordinary" | "careful" | "never";
/** What a world may have signed once the visitor has said yes to it: a note, and a reaction to one. */
export declare const ORDINARY_KINDS: readonly number[];
/**
 * What is never signed for a world: private messages and their wrappings,
 * passes and room signals (a world would be signing itself in), anything
 * that proves who someone is to a server or a relay, wallet and remote-signer
 * traffic, and application data, which is where a client keeps its own.
 */
export declare const NEVER_KINDS: readonly number[];
export declare function signClass(kind: unknown): SignClass;
/** The tag a signer puts on every note it signs for a world: which world asked. A world can't leave it off. */
export declare const WORLD_TAG = "nswp:world";
/**
 * What a world asked to have signed, as it may be signed for that world: an
 * ordinary kind, its words within the limit, its tags tidied, and marked with
 * the world that asked. The time is the signer's own, never the world's.
 * Null for anything else.
 */
export declare function prepareForWorld(input: unknown, world: string, now: number): EventTemplate | null;
/** Whether a signed note is the one that was asked for: the same kind, words and tags, plus the signer's mark. */
export declare function isWhatWasAsked(asked: {
    kind: number;
    content: string;
    tags: string[][];
}, signed: NostrEvent): boolean;
export interface SignGate {
    /** Whether another note may be signed for this world now. Counts it if so. `now` is in milliseconds. */
    take(now: number): boolean;
}
/** One world's notes, counted: a world the visitor said yes to still can't pour notes out under their name. */
export declare function createSignGate(limits?: {
    burst: number;
    perMs: number;
    hourly: number;
}): SignGate;
/**
 * Where a client's signer and its sign-in window are: beside its Airlock.
 * A client whose Airlock is at `https://client.example/go/` serves them at
 * `/signer/` and `/connect/`. Null for an Airlock that isn't an https address.
 */
export declare function signerAddresses(airlock: string | null | undefined): {
    origin: string;
    signer: string;
    window: string;
} | null;
/**
 * Where a signer and its sign-in window are, for a client that keeps them
 * somewhere of their own and says where in the arrival (`signer`): at
 * `signer/` and `connect/` under that address. Null for anything that isn't
 * an https address.
 */
export declare function signerAt(base: string | null | undefined): {
    origin: string;
    signer: string;
    window: string;
} | null;
/** From a world: "what state are you in?", "sign this", or "lock": the visitor's own way to end it from the world's menu. */
export type SignerRequest = {
    t: "state";
    id: string;
} | {
    t: "lock";
    id: string;
}
/**
 * "Not now", pressed in the world's own menu: put the question that stands on the sign-in address's page away. Its page
 * decides, since only it knows whether Pay was just pressed. Answered `putAway`; an older signer says nothing.
 */
 | {
    t: "notNow";
    id: string;
} | {
    t: "sign";
    id: string;
    event: {
        kind: number;
        content: string;
        tags: string[][];
    };
}
/**
 * A room pass for this world, for the session key named (protocol/10-identity.md, "A pass from the signer").
 * The world gives the session's public key and nothing else: the signer writes the rest.
 */
 | {
    t: "pass";
    id: string;
    session: string;
}
/**
 * Keep this for me (protocol/12-saves.md). The world gives a slot's name and the words to keep, and nothing
 * else: the signer works out where it is kept from the world's own address, encrypts it, and signs it.
 */
 | {
    t: "save";
    id: string;
    slot: string;
    data: string;
}
/** Where is my save in this slot kept? So the world can ask a relay for it. */
 | {
    t: "find";
    id: string;
    slot: string;
}
/** Open this save, which a relay gave me. Opened only if it is this world's. */
 | {
    t: "open";
    id: string;
    event: NostrEvent;
}
/**
 * This world would like to be let do more than a note and a reaction (protocol/10-identity.md, "Asking for
 * more"). It approves nothing: the signer remembers it for its own window, where the visitor is shown it.
 * `family` asks, before the first sign-in, that it be for the world's whole family: `"https://*.<registrable
 * domain>"`, the world's own, so one sign-in carries to every world under that domain. BitLogin's word, carried
 * unchanged; a signer honours it only for a family it knows, judged by the browser's own origin, and says so in
 * its state (`familyTaken`). One that doesn't know the word says nothing of it.
 * `guest`, with `family`, asks that a visitor nobody is signed in as be given a guest account for the family, made
 * and kept by the signer, the same guest in every world of it (BitLogin's word, carried unchanged; its
 * docs/guest-accounts.md, G3). It asks for one, never for a second; the signer says in its state that it is one.
 */
 | {
    t: "want";
    id: string;
    more?: SignerMore[];
    family?: string;
    guest?: true;
}
/**
 * Follow or unfollow one person (protocol/14-people-and-messages.md). The world hands over the newest follow
 * list it found for the visitor, or null where they have none, and the one change. The signer makes the change.
 */
 | {
    t: "follow";
    id: string;
    list: NostrEvent | null;
    add?: string;
    remove?: string;
}
/**
 * Send a private message (protocol/14-people-and-messages.md). The world gives who it is to and the words, and
 * nothing else. The signer writes it and seals it, to its reader and to the visitor; the world wraps and sends.
 */
 | {
    t: "seal";
    id: string;
    to: string;
    text: string;
}
/** Open this wrapped message, which a relay gave me. The signer opens both layers and checks who wrote it. */
 | {
    t: "unwrap";
    id: string;
    event: NostrEvent;
}
/** Sign where the visitor's private messages reach them: a few relays (kind 10050). */
 | {
    t: "reach";
    id: string;
    relays: string[];
}
/**
 * Sign my visitor's score (protocol/15-scores.md). The world gives its own coordinate, the board and the score,
 * and nothing else: the signer writes the note and marks it with the site that asked.
 */
 | {
    t: "score";
    id: string;
    world: string;
    board: string;
    score: number;
    title?: string;
    format?: "number" | "time";
}
/**
 * Sign that my visitor holds one of my achievements (protocol/16-achievements.md). The world gives its own
 * coordinate, the achievement's name and what it is called: the signer writes the note and marks it.
 */
 | {
    t: "achieve";
    id: string;
    world: string;
    achievement: string;
    title: string;
}
/**
 * Put one thing this world offers in my visitor's bag (BitLogin's `bagAdd`, docs/bag-add.md): the item's coordinate,
 * and the bag as the world found it, weighed only as a newer bag than any relay gave. The signer finds the newest
 * bag, puts the item last, keeps everything else and signs. Never a removal, never more than one item.
 */
 | {
    t: "bagAdd";
    id: string;
    item: string;
    bag?: NostrEvent;
}
/**
 * Put this to the person themselves (protocol/10-identity.md, "Asking the person"): a note of a careful kind,
 * which the signer never signs on a world's word. The sign-in address shows it to them in words, on a page of
 * its own, and it is signed only at their press there.
 */
 | {
    t: "propose";
    id: string;
    event: {
        kind: number;
        content: string;
        tags: string[][];
    };
}
/**
 * A look, by its parts and a model of their own (NSWP-05, "Changing a look"): the signer builds the note, shows it in
 * words, and signs it at their press. Answered `asking`, then `signed` or `refused` with `why` (`LookRefusal`).
 */
 | {
    t: "look";
    id: string;
    look: LookAskParts;
    model?: LookAskModel;
}
/**
 * An item the visitor made here, with its files' bytes (`itemAskOf`): the signer saves them where the person keeps
 * theirs, builds the note naming them, shows it in words and signs it at one press. Answered `asking`, then
 * `signed` or `refused` with `why` (`ItemRefusal`).
 */
 | ({
    t: "item";
    id: string;
} & ItemAskBody)
/** Ask the person for a wallet connection for this world, the same way: on the sign-in address's own page. */
 | {
    t: "wallet";
    id: string;
}
/**
 * Ask the person to pay this Lightning invoice, the same way. The world made the invoice; the sign-in address
 * shows them the amount and pays at their press. The world is told it was paid and nothing about their wallet.
 */
 | {
    t: "pay";
    id: string;
    invoice: string;
}
/**
 * Offer the person a file to keep among their own files, the same way: the sign-in address shows them where it
 * would go, and it is saved only at their press there. `private` (the default) is sealed so only they can read it.
 */
 | {
    t: "file-save";
    id: string;
    name: string;
    type: string;
    bytes: Uint8Array;
    private: boolean;
}
/**
 * Public files saved at one press (protocol/10-identity.md, "Many files at one press"), for a signer whose state
 * says `supportsFileBatch`: the sign-in address shows the title, how many files and how much, where they go, and
 * "then one post" where `post` is set; at the person's press it saves every one. Answered `asking`, then
 * `files-saving` after each file, then `files-saved` (whole, or `partial` with a reason) or `refused`. Public only:
 * a private file goes through `file-save`, one at a time.
 */
 | {
    t: "file-save-batch";
    id: string;
    title: string;
    files: {
        name: string;
        type: string;
        bytes: Uint8Array;
    }[];
    post?: true;
}
/** Ask the person to hand this world one of their files, the same way: they choose it, and say yes. */
 | {
    t: "file-pick";
    id: string;
}
/**
 * Ask the person to tip someone, the same way: a person, by their key, or (with no `to`) this world itself. The
 * world names who and how much and nothing else: the sign-in address finds where the money goes and shows it.
 */
 | {
    t: "tip";
    id: string;
    to?: string;
    sats: number;
}
/**
 * Ask the person to buy a listing, the same way. The sign-in address reads the listing, shows what it is and
 * what it costs, pays, and keeps the receipt. The world never signs as the buyer and never sees the wallet.
 */
 | {
    t: "buy";
    id: string;
    listing: string;
}
/**
 * Does my visitor hold a receipt for this listing? Answered at once, with no question put to them, and only
 * for a listing that is this world's own or was bought through it.
 */
 | {
    t: "have";
    id: string;
    listing: string;
}
/**
 * Change one person on this world's own lists (protocol/10-identity.md, "The owner's screen"), the same way: on the
 * sign-in address's own page, every time, with no standing say-so. The world hands over its coordinate, the newest
 * list it found for the signed-in keeper (or null, with `none` where it has looked and there is none), and the one
 * change. The sign-in address checks that the account is one of the world's keepers, builds the new list itself
 * and signs it; the world sends it to relays.
 */
 | {
    t: "guests";
    id: string;
    world: string;
    list: NostrEvent | null;
    change: "allow" | "unallow" | "block" | "unblock";
    key: string;
    none?: true;
}
/**
 * The VR way (vr-way.ts): the visitor's press on a question the signer put as a `confirm`, by that question's own
 * id. `file` is the one file pressed, for a pick. For an Allow, `answer` says it again in BitLogin's words
 * (docs/vr-sign-in.md) and `account` is the account chosen, by its number. What it did is the answer to this.
 */
 | {
    t: "confirmed";
    id: string;
    confirm: string;
    yes: boolean;
    file?: string;
    answer?: "allow" | "no";
    account?: number;
}
/** The VR way off for this world, at once, from the visitor's press in it. On again only at a pairing. */
 | {
    t: "vrOff";
    id: string;
}
/**
 * Allow in VR (protocol/10-identity.md, "The VR way"): put this world's Allow, as `want` last said it, to the
 * visitor inside VR, from their press there, where the signer's state said `allowInVr`. Answered by `confirm`
 * (`what: "allow"`), to be drawn, or by `refused` at once, and then the world opens the signer's own window.
 */
 | {
    t: "allow";
    id: string;
}
/**
 * The VR way's wallet and files (vr-way.ts; BitLogin's docs/vr-way.md, "What the frame answers"), for the kit to
 * draw: the wallet's state, an invoice to receive by and its claim, and the visitor's files. Sending, taking a
 * token and saving a file come back as a `confirm` first.
 */
 | {
    t: "walletState";
    id: string;
} | {
    t: "walletReceive";
    id: string;
    sats: number;
    mint?: string;
} | {
    t: "walletClaim";
    id: string;
    quote: string;
} | {
    t: "walletSend";
    id: string;
    invoice: string;
} | {
    t: "walletTake";
    id: string;
    token: string;
} | {
    t: "filesList";
    id: string;
} | {
    t: "fileOpen";
    id: string;
    file: string;
} | {
    t: "fileSave";
    id: string;
    name: string;
    type: string;
    bytes: Uint8Array;
    private: boolean;
}
/**
 * The owner's Sessions relay (BitLogin's `docs/sessions-relay.md`, R5a; sessions.ts), for a page served from the
 * relay's own address and nothing else. The signer makes each event itself: the relay's sign-in for that relay and
 * challenge (answered `signed`), a message to a session it has seen announce itself, sealed to it and to the
 * visitor (answered `sessionsSealed`; this page wraps and sends), and a wrap of the threads opened (answered
 * `sessionsMessage`, or `refused` with `why: "not-sessions"` for one that isn't of them).
 */
 | {
    t: "sessionsAuth";
    id: string;
    relay: string;
    challenge: string;
} | {
    t: "sessionsSeal";
    id: string;
    to: string;
    text: string;
    replyTo?: string;
} | {
    t: "sessionsOpen";
    id: string;
    event: NostrEvent;
}
/** This site's own folder among its visitor's files, once they allowed `own-files` (own-files.ts). */
 | OwnFilesRequest
/**
 * A record of the visitor's, signed for this page a moment ago, to be sent to BitRelay by the signer, signed in there
 * as them: only so does it count towards the room their account has. Asked only of a signer whose state says
 * `supportsRelayPublish`, and with no question put to anyone. Answered by `relayPublished`, or `refused`.
 */
 | {
    t: "relayPublish";
    id: string;
    event: NostrEvent;
}
/**
 * A comment made here, straight to one of the visitor's own agent sessions (comment-to-session.ts), where the signer's
 * state said `agents`: the sessions it can go to; the visitor's yes to it, asked on the sign-in address's own page, from a
 * press; the comment, to a session by the signer's own name for it; and where some of them stand. The comment's id is the
 * comment's and not the press's: the same one never arrives twice. `build` is leave to build here, given with it at the
 * person's own press: read here as it came, and by the signer whole (`readCommentBuild`), which refuses a wrong one.
 * `start` with `agentsAllow`: that this world may start a session for a comment too (`CommentStart.ask`).
 * `check` with `agents`: look again whether that agent can be started, at the person's press on "Try again" and no other time.
 * `after`, with a comment that starts a session: the one it goes on from (`CommentStart.after`), at their press for that.
 */
 | {
    t: "agents";
    id: string;
    check?: SessionKind;
} | {
    t: "agentsAllow";
    id: string;
    start?: true;
} | {
    t: "agentsSend";
    id: string;
    to: string;
    comment: SpatialComment;
    points?: number;
    build?: unknown;
    after?: string;
} | {
    t: "agentsComments";
    id: string;
    ids: string[];
};
/**
 * The careful kinds a world may put to its visitor, to be signed at their own press on the sign-in address's page:
 * their profile (0), a deletion (5), their relay list (10002). A closed list. Not who they follow (3): a whole
 * list signed for a world could unfollow everyone, so following is one person at a time (`follow`).
 */
export declare const PROPOSE_KINDS: readonly number[];
/** A deletion (NIP-09): a request, signed by whoever wrote a note, that relays drop it. */
export declare const DELETION_KIND = 5;
/** The most text a purchase may release to a world: room for a key, not for the goods. */
export declare const DELIVERY_LIMIT = 20000;
/** A wallet connection as it may be handed to a world: a Nostr Wallet Connect address, and not too long. */
export declare function cleanWalletUri(input: unknown): string;
/**
 * What a world may ask its visitor to let it do, beyond a note and a reaction. A closed list: each is a thing a
 * visitor can be asked in a few plain words, and none is "sign whatever I hand you".
 *
 * - "follows": follow and unfollow people for them, one at a time (the `follow` message).
 * - "messages": send private messages as them, and read the ones sent to them (`seal`, `unwrap`, `reach`).
 * - "items": put things this world offers in their bag, one at a time (`bagAdd`; BitLogin's words: "Let this world
 *   put things it offers in your bag."). A guest's signer adds without asking.
 * - "own-files": keep private files in a folder of this site's own (own-files.ts). Asked only of a signer that offers it.
 */
export declare const SIGNER_MORE: readonly ["follows", "messages", "items", "own-files"];
export type SignerMore = (typeof SIGNER_MORE)[number];
/** What was asked for or allowed, as it may be used: only names on the list, each once. */
export declare function cleanMore(input: unknown): SignerMore[];
/**
 * From the signer. `ready` is said once, unasked, when it has loaded. `state`
 * answers a request and is said again whenever it changes. A refusal never
 * says why.
 */
export type SignerReply = {
    t: "ready";
} | {
    t: "state";
    id?: string;
    unlocked: boolean;
    pubkey?: string;
    name?: string;
    picture?: string;
    about?: string;
    until?: number;
    remembered?: boolean;
    more?: SignerMore[];
    offers?: SignerMore[];
    familyTaken?: boolean;
    guest?: boolean;
    device?: boolean;
    vr?: VrPart[];
    allowInVr?: boolean;
    supportsFileBatch?: boolean;
    agents?: boolean;
    supportsRelayPublish?: boolean;
} | {
    t: "signed";
    id: string;
    event: NostrEvent;
    device?: NostrEvent;
}
/** Answers `find`: the `d` of this world's save in that slot. */
 | {
    t: "found";
    id: string;
    d: string;
}
/** Answers `open`: what was kept, in which slot, and when. */
 | {
    t: "opened";
    id: string;
    slot: string;
    data: string;
    at: number;
}
/** Answers `seal`: the message as written, and its two seals. */
 | {
    t: "sealed";
    id: string;
    message: SealedMessage["message"];
    seals: SealedMessage["seals"];
}
/** Answers `unwrap`: the message that was inside. */
 | {
    t: "message";
    id: string;
    message: Message;
}
/**
 * Answers `propose` and `wallet`, at once: the person is to be asked. The world has the sign-in address's page
 * shown (its panel, or its window), and the real answer comes later under the same `id`.
 */
 | {
    t: "asking";
    id: string;
}
/** Answers `wallet`, once the person has said yes: the connection, for this world. */
 | {
    t: "wallet";
    id: string;
    uri: string;
}
/** Answers `pay`, once the person has paid: with the payment's proof, where their wallet was given one. */
 | {
    t: "paid";
    id: string;
    preimage?: string;
}
/**
 * Answers `file-save`, once the person has saved it: under what name, how big, and whether privately. `url` is
 * where it is kept, only if they kept it public. Never a folder, never a server for a private file, never a key.
 */
 | {
    t: "file-saved";
    id: string;
    name: string;
    size: number;
    private: boolean;
    url?: string;
}
/** Answers `file-save-batch` while it saves: how many of how many are done. Not the answer: that comes after. */
 | {
    t: "files-saving";
    id: string;
    done: number;
    total: number;
}
/**
 * Answers `file-save-batch`: each file saved, in the order asked, by the sha256 of what was stored, where
 * (`url`), its size, and `already` where the person's files held it before. `partial`, with why, where only some
 * were saved: those listed. Each is checked against what was asked by whoever asked (signer.ts `saveFiles`).
 */
 | {
    t: "files-saved";
    id: string;
    files: {
        sha256: string;
        url: string;
        size: number;
        already?: true;
    }[];
    partial?: true;
    reason?: FileBatchReason;
}
/** Answers `file-pick`, once the person has chosen one: the file itself, already opened if it was private. */
 | {
    t: "file";
    id: string;
    name: string;
    type: string;
    bytes: Uint8Array;
    url?: string;
}
/**
 * Answers `buy`, once it is bought: the receipt, whole and as the selling service signed it, and what the
 * purchase released where the listing releases something (a key for a sealed world), as text. And the receipt's
 * `proof`, where the service signed one (`<end>.<mark>.<signature>`, protocol/10-identity.md, "A proof's form"):
 * what others are shown beside the thing, never the receipt.
 */
 | {
    t: "bought";
    id: string;
    receipt: NostrEvent;
    delivery?: string;
    proof?: string;
}
/**
 * Answers `buy` where money went and there is no receipt this world can be given yet: a part was paid, or all of it
 * with the selling service not answering. Never a no: whoever reads it must not say nothing was charged. `order` is
 * the service's name for it, where the signer knows it.
 */
 | {
    t: "unconfirmed";
    id: string;
    order?: string;
}
/** Answers `have`: the visitor's receipt for that listing, and its `proof` where there is one. */
 | {
    t: "receipt";
    id: string;
    receipt: NostrEvent;
    proof?: string;
}
/** Answers `have`: they hold none that this world may be told of. */
 | {
    t: "none";
    id: string;
}
/**
 * Answers `notNow`. `closed`: put away, and the question itself is answered under its own id, before this. `paying`: it
 * stays, since money may be on its way. `none`: no question stood.
 */
 | {
    t: "putAway";
    id: string;
    how: PutAwayHow;
}
/**
 * It said no. Never why, except where it may say in `words` what to do instead: a signer holding only a device key
 * (NSWP-10, "A device's own key": "Do this from your phone"), and the VR way ("Do this on BitLogin's own page.").
 * To a `buy`, a no with no `why` may also mean the question ran out, so it doesn't prove nothing was paid; `declined`
 * does: the person said no, before any payment.
 * To a `sign` or a `pass`, `slow`: this site has asked for more in a minute or an hour than it gets, and the same
 * ask may be answered later. To a question put to the person, as the first answer: they were never asked, so nothing
 * was paid.
 * To a question put to the person: `open`, it wasn't put to them, since an earlier one of this page's is still open
 * and goes on, answered under its own id; `unclear`, they said yes and how it ended isn't known: never read as a no;
 * `failed`, they said yes and it came to nothing: certain that nothing was done, and not their no. Never said of money.
 */
 | ({
    t: "refused";
    id: string;
    words?: string;
    why?: BagAddRefusal | LookRefusal | ItemRefusal | CommentSessionRefusal | OwnFilesRefusal | "not-sessions" | "declined" | "open" | "unclear" | "failed";
} & OwnRefusalSays)
/**
 * Answers `bagAdd`: the visitor's bag with the item in it, signed, for the world to publish; `had` where it was in
 * it already, and this is their bag as it is.
 */
 | {
    t: "bagAdded";
    id: string;
    event: NostrEvent;
    had?: true;
}
/** The VR way: a careful ask put to the kit to draw, in BitLogin's own words and amounts (vr-way.ts), answered by `confirmed`. */
 | ({
    t: "confirm";
    id: string;
} & VrConfirm)
/** The VR way: what the wallet holds (`walletState`, and `walletClaim` with `claimed`). */
 | ({
    t: "wallet-state";
    id: string;
} & VrWallet)
/** The VR way: an invoice for the visitor's own wallet to be paid by, and its quote to claim it with. */
 | {
    t: "invoice";
    id: string;
    invoice: string;
    quote: string;
    sats: number;
}
/** The VR way: the visitor's files, as BitLogin lists them. */
 | {
    t: "files";
    id: string;
    files: VrFile[];
}
/** Answers `sessionsSeal`: the message as written (never signed), and its two seals, for the session and then for the visitor. */
 | {
    t: "sessionsSealed";
    id: string;
    message: SessionsRumor;
    seals: [NostrEvent, NostrEvent];
}
/** Answers `sessionsOpen`: a message of the threads, whole. */
 | {
    t: "sessionsMessage";
    id: string;
    message: SessionsRumor;
}
/** Of this site's own folder (own-files.ts). A `refused` to one of its asks may carry `room`, `today`, `after`, `limit` and `files`. */
 | OwnFilesReply
/** Answers `relayPublish`. */
 | ({
    t: "relayPublished";
    id: string;
} & RelayPublished)
/** Answers `agents`, `agentsAllow`, `agentsSend` and `agentsComments`. An id nothing is known of is left out. */
 | ({
    t: "agents";
    id: string;
} & CommentSessions) | {
    t: "agents-allowed";
    id: string;
} | {
    t: "agents-sent";
    id: string;
    comment: CommentStanding;
} | {
    t: "agents-comments";
    id: string;
    comments: CommentStanding[];
}
/** Said by itself: the sessions, or where a comment stands, have changed. It says nothing else: ask again. */
 | {
    t: "agents-changed";
};
/**
 * How a record handed to the signer for BitRelay went. `said`: BitRelay's own words where it didn't take it. `why`: it
 * wasn't sent. "unclaimed", their account has no larger room there; "not-ours", not a record signed for this page
 * lately; "limited", no more goes today (or the same record was asked more than three times); "offline", BitRelay couldn't
 * be reached; "full", their storage there has no room for a record that adds to it, `said` beside it where BitRelay said so.
 * `room`, with an `ok`: about how full their room for worlds' records is by now, in percent and in steps of five, rounded
 * down. Left out where the signer doesn't know, or doesn't say.
 */
export interface RelayPublished {
    ok: boolean;
    room?: number;
    said?: string;
    why?: (typeof RELAY_NOT_SENT)[number];
}
export declare const RELAY_NOT_SENT: readonly ["offline", "limited", "unclaimed", "not-ours", "full"];
/** The most of a relay's words that is passed on. */
export declare const RELAY_SAID = 160;
export declare const signerMessage: <T extends SignerRequest | SignerReply>(message: T) => T & {
    nswp: string;
    v: number;
};
/** Read what a world sent the signer. Null for anything else. The event is checked later, by `prepareForWorld`. */
export declare function readSignerRequest(data: unknown): SignerRequest | null;
/** What became of a "Not now" pressed in the world's menu (`putAway`). */
export type PutAwayHow = "closed" | "paying" | "none";
/** The most a refusal's `words` may say: one line. Long enough for what a sign-in address says of a part-paid purchase. */
export declare const REFUSED_WORDS = 360;
export declare function readSignerReply(data: unknown): SignerReply | null;
export declare const HANDOFF_PROTOCOL = "nswp-handoff";
export type HandoffMessage = 
/** Window to every frame of the page that opened it: "is one of you mine?" */
{
    t: "hello";
    nonce: string;
}
/** Signer to window: which world embeds it (as the browser says), and a throwaway key to seal the hand-off to. */
 | {
    t: "frame";
    nonce: string;
    world: string;
    recipient: string;
}
/** Window to signer, after the visitor pressed Allow: the sealed hand-off, for that world. */
 | {
    t: "grant";
    nonce: string;
    world: string;
    sealed: {
        senderPublicKey: string;
        payload: string;
    };
    name?: string;
}
/** Signer to window: it is unlocked, or it could not be. */
 | {
    t: "done";
    nonce: string;
    ok: boolean;
};
export declare const handoffMessage: <T extends HandoffMessage>(message: T) => T & {
    nswp: string;
    v: number;
};
export declare function readHandoffMessage(data: unknown): HandoffMessage | null;
