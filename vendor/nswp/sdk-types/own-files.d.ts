/**
 * A site's own folder among its visitor's files, the site's side (`WorldSigner.own`; protocol/10-identity.md, "A site's own
 * folder"; the messages are core's own-files.ts).
 *
 *   const own = worldSigner().own;                  // null: not here. Save as today
 *   if (own && !own.allowed) await own.ask();       // from a press
 *   const kept = await own?.put({ key, name, bytes, type, uses, base });
 *
 * Nothing here throws, and "I don't know" is an answer of its own: a version whose bytes went out may be saved, whatever
 * came back. Look for its `sha256` in `list(key)` before saying it isn't.
 */
import { type OwnFilesRefusal, type OwnFilesRequest, type OwnFileStep, type OwnRefusalSays, type OwnRoom, type OwnSaved, type OwnToday, type OwnVersion, type OwnWorld, type SignerReply } from "@nswp/core";
export declare const OWN_FILES_WAIT: {
    /** With nothing heard at all of a save, it isn't known how it ended. */
    readonly firstMs: 10000;
    /** Between one word of a save and the next, and for a file to come. The signer says its step again every 20 s. */
    readonly wordMs: 120000;
    /** For a list. */
    readonly askMs: 30000;
    /** For a name, or putting one in the bin: another page of theirs may be changing the folder first. */
    readonly changeMs: 60000;
    /** For their yes, as long as the sign-in address keeps the question. */
    readonly yesMs: number;
    /** After its page has gone, for the signer to say how it stands. */
    readonly graceMs: 3000;
    /**
     * When the signer is asked again how it stands, after a sign-in whose Allow had the line, or a page that has gone: their
     * yes is written beside the sign-in, and it may be a few seconds before the signer reads it.
     */
    readonly looksMs: readonly [4000, 10000, 20000, 40000, 60000];
    /** For a press in VR once they were told to allow it on their phone, and when in that time the signer is asked again: it may keep a no for 5 s. */
    readonly phoneMs: 8000;
    readonly againMs: 5200;
};
/** What a site is told it may do about a no in VR, where no page of the sign-in address can be shown. */
export declare const allowOwnFilesWords: (site: string, saves?: string) => string;
/**
 * The kit's own reasons, beside the signer's. `in-headset`: the question can't be shown in VR here; `no-window`: the browser
 * let no window open (it wants a press); `open`: a payment is open and goes first; `not-sound`: a part of what was handed
 * over can't be sent as it is; `not-these-bytes`: the file that came isn't the one the list named; `unanswered`: they were
 * asked, and it ended without a yes or a no of theirs (its page went first, say). Nothing was sent, and the next press asks again.
 */
export type OwnFilesNo = OwnFilesRefusal | "in-headset" | "no-window" | "open" | "not-sound" | "not-these-bytes" | "unanswered";
export type OwnRefused = {
    readonly is: "refused";
    readonly why?: OwnFilesNo;
    readonly words?: string;
} & OwnRefusalSays;
/** Nothing was heard that says how it ended. After a `put`, it may be saved. */
export type OwnUnknown = {
    readonly is: "unknown";
};
type Own<T> = Promise<({
    readonly is: "done";
} & T) | OwnRefused | OwnUnknown>;
export interface OwnFilePut {
    /** The site's own id for this world, which never changes: 24 hex characters, small letters. */
    key: string;
    /** What the person sees it called. */
    name: string;
    /** Or a promise of them, for `ask`: the question has to open in the press itself, and packing a world may take longer. */
    bytes: Uint8Array | Promise<Uint8Array>;
    type: string;
    /** The version that is open now: never cleared away to make room. */
    open?: string;
    /** A name, for one that is to stay until it is taken away by hand. */
    checkpoint?: string;
    /** Every earlier file this version needs, each named directly: 40 at most. */
    uses?: readonly string[];
    /** The version this one was made from. Left out for a world's first alone: without it nothing guards against a second branch. */
    base?: string;
    /** From a press alone: where their yes is missing, ask for it, and go on with this save. After a no to that, not again in this visit. */
    ask?: boolean;
    onStep?: (step: OwnFileStep) => void;
}
export interface OwnFiles {
    /** Whether they allowed it. It may turn true a moment after they sign in (`WorldSigner.onChange`). */
    readonly allowed: boolean;
    /** Whether `ask` can show its question here and now: false in VR, but in a browser that shows windows there. */
    readonly canAsk: boolean;
    /** Ask for their yes, from a press, on the sign-in address's own page. */
    ask(): Own<object>;
    /** Keep a version. One at a time: the next waits its turn. The same bytes from the same `base` are never sent twice. */
    put(version: OwnFilePut): Promise<({
        readonly is: "saved";
    } & OwnSaved) | OwnRefused | OwnUnknown>;
    /** This site's worlds; or, with a key, that world's versions. */
    list(): Own<{
        worlds: OwnWorld[];
        room?: OwnRoom;
        today?: OwnToday;
    }>;
    list(key: string): Own<{
        key: string;
        name: string;
        versions: OwnVersion[];
        newest?: string;
        room?: OwnRoom;
        today?: OwnToday;
    }>;
    /** One file. Held to the hash a list gave for it: a file that stands in no list any more, only in some `uses`, can't be. */
    get(file: string): Own<{
        name: string;
        type: string;
        bytes: Uint8Array;
    }>;
    /** Make a version a checkpoint of that name; with "", an ordinary version again, which may make room at the very next save. */
    rename(file: string, name: string): Own<{
        file: string;
    }>;
    /** Off the list and into the person's bin. Its bytes stay for as long as another version needs them. */
    remove(file: string): Own<{
        file: string;
    }>;
}
/** What the signer's side of the page lends this. */
export interface OwnFilesLine {
    post(request: OwnFilesRequest): void;
    nextId(): string;
    /** Whose files, or null while nobody is signed in. */
    who(): string | null;
    allowed(): boolean;
    /** Told whenever the signer's state may have changed. */
    onChange(fn: () => void): () => void;
    /** Say that this site would like the folder, under `id`, and show the sign-in address's page: up while `still`. Null where it can't be shown. */
    show(id: string): {
        still(): boolean;
    } | null;
    /** What to say where a payment or another question is open on the sign-in address's page, which is brought to the front. */
    busy(): string | null;
    /** Ask the signer how it stands. */
    look(): void;
    /** What the site is called in a sentence, and what it saves ("worlds"). */
    site(): {
        name: string;
        saves: string;
    };
}
/**
 * `heard`: whether that reply was one of these. `lost`: the signer's frame is another, or gone. `lookForYes`: they were
 * asked, and their yes may still be on its way.
 */
export declare function createOwnFiles(line: OwnFilesLine): OwnFiles & {
    heard(reply: SignerReply): boolean;
    lost(): void;
    lookForYes(): void;
};
export {};
