/** The most of each that is read or sent. `uses`: sent with one version; `reads`: read of one. `gets`: files fetched at once, the rest wait their turn. */
export declare const OWN_FILES: {
    readonly uses: 40;
    readonly reads: 200;
    readonly worlds: 300;
    readonly versions: 200;
    readonly servers: 10;
    readonly server: 120;
    readonly gets: 6;
};
/**
 * Why the signer said no. `no-server`: the person has no file server; `no-fitting-server`: none of theirs takes such files.
 * `missing`: files named in `uses` are gone (`files`), so send a whole one. `newer`: a newer version
 * than `base` is there (`files` has its id), and nothing was saved. `unclear`: the bytes went out, and how it ended isn't
 * known: never read as a no.
 */
export declare const OWN_FILES_REFUSALS: readonly ["not-allowed", "signed-out", "no-server", "no-fitting-server", "unreachable", "full", "folders-full", "too-many-today", "too-big", "server-refused", "unread", "slow", "not-found", "unclear", "missing", "newer"];
export type OwnFilesRefusal = (typeof OWN_FILES_REFUSALS)[number];
export declare const OWN_FILE_STEPS: readonly ["sending", "checking", "listing"];
export type OwnFileStep = (typeof OWN_FILE_STEPS)[number];
/** The room there is, where the server tells, in bytes; and what uses it, where the signer counted it. */
export interface OwnRoom {
    used: number;
    of: number;
    versions?: number;
    checkpoints?: number;
    others?: number;
    rest?: number;
}
/** The site's saves today, and how many it may make. */
export interface OwnToday {
    used: number;
    of: number;
}
export interface OwnWorld {
    key: string;
    name: string;
    versions: number;
    size: number;
    at: number;
}
export interface OwnVersion {
    file: string;
    sha256: string;
    size: number;
    at: number;
    /** Whether the record that names it has reached a relay: until then only this device may know of it. */
    listed: boolean;
    /** Its name, for one that is kept until it is taken away by hand. */
    checkpoint?: string;
    uses?: string[];
    base?: string;
    /** Which project's key it is sealed with; not there: the person's own. A site that doesn't know the key doesn't open it. */
    sealed?: string;
}
export interface OwnSaved {
    file: string;
    sha256: string;
    size: number;
    at: number;
    listed: boolean;
    servers: string[];
    room?: OwnRoom;
    today?: OwnToday;
    /** Those very bytes, made from that very version, were there: nothing was sent. */
    already?: true;
}
/** One version to keep. `open` is the version that is open now, which is never cleared away; `checkpoint` is a name. */
export interface OwnPut {
    key: string;
    name: string;
    bytes: Uint8Array;
    type: string;
    open?: string;
    checkpoint?: string;
    uses?: string[];
    base?: string;
}
/** What a refusal may carry beside its `why`. */
export interface OwnRefusalSays {
    room?: OwnRoom;
    today?: OwnToday;
    after?: number;
    limit?: number;
    files?: string[];
}
export type OwnFilesRequest = ({
    t: "own-put";
    id: string;
} & OwnPut)
/** The site's worlds; or, with a `key`, that world's versions. */
 | {
    t: "own-list";
    id: string;
    key?: string;
}
/** Answered `file`, as `file-pick` is. */
 | {
    t: "own-get";
    id: string;
    file: string;
}
/** A name makes a version a checkpoint; none makes a checkpoint an ordinary version again. */
 | {
    t: "own-name";
    id: string;
    file: string;
    name: string;
}
/** Into the bin. */
 | {
    t: "own-remove";
    id: string;
    file: string;
};
export type OwnFilesReply = 
/** At once, at each step, and again while one lasts. Not the answer. */
{
    t: "own-saving";
    id: string;
    step: OwnFileStep;
} | ({
    t: "own-saved";
    id: string;
} & OwnSaved) | {
    t: "own-worlds";
    id: string;
    worlds: OwnWorld[];
    room?: OwnRoom;
    today?: OwnToday;
}
/** `newest`: which version is the newest, by where each came from and not by its time. Not there where the signer doesn't say, or there is none. */
 | {
    t: "own-versions";
    id: string;
    key: string;
    name: string;
    versions: OwnVersion[];
    newest?: string;
    room?: OwnRoom;
    today?: OwnToday;
} | {
    t: "own-done";
    id: string;
    file: string;
};
export declare const isOwnFile: (v: unknown) => v is string;
/** 24 hex characters: a signer gives any other key no answer at all, so none is ever sent. */
export declare const isOwnKey: (v: unknown) => v is string;
/** A version to keep, as it may be asked for; null where any part of it isn't sound. Never sent with a part left out. */
export declare function cleanOwnPut(v: unknown): OwnPut | null;
/** What a site asked, once its `id` is read. Null for anything else. */
export declare function readOwnFilesRequest(d: Record<string, unknown>, id: string): OwnFilesRequest | null;
/** What the signer answered, once its `id` is read. Null for anything else. */
export declare function readOwnFilesReply(d: Record<string, unknown>, id: string): OwnFilesReply | null;
/** What a refusal says beside its `why`: only what is sound of it. */
export declare function readOwnRefusal(d: Record<string, unknown>): OwnRefusalSays;
