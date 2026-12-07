/**
 * Fetching someone else's file by its hash (protocol/17-items.md, "Where a file is fetched from").
 *
 * The owner, 2026-12-04: "Their worlds can host items they make and anyone on anyworld if they are allowed should be
 * able to use them". So a file is asked for first at the address its note names, then by its hash on the file hosts
 * on the viewer's own list (their kind 10063 list, read from relays by their key) and the kit's default
 * (`FILE_HOSTS`). The address is a stranger's word, so it is asked only where it names the file by its hash, on a
 * public name and the default port (`hintProblem`); and whatever comes is taken only if its bytes have the hash.
 *
 * The stricter choice is the visitor's own: "Only load files from hosts I use" keeps every file to their list and the
 * kit's default. A guest has no list of their own: only `FILE_HOSTS`.
 */
import { queryRelays } from "@nswp/core";
/**
 * Whether this visitor loads other people's files only from the file hosts they use (and the kit's own), the stricter
 * choice. Off unless they turned it on: files come from where their notes say. Turning it on goes with them, as their
 * other settings do, and a link or a client may turn it on for them; nothing turns it off but their own press. The old
 * switch's `filesAnywhere: false` is not read: every visitor who never touched it sent it.
 */
export declare function ownHostsOnly(): boolean;
/** Keep other people's files to the hosts this visitor uses, or let them come from where their notes say again. */
export declare function setOwnHostsOnly(on: boolean): void;
/** The older name, turned round: true unless the visitor keeps files to their own hosts. */
export declare function filesAnywhere(): boolean;
/** The older name, turned round: `setOwnHostsOnly(!on)`. */
export declare function setFilesAnywhere(on: boolean): void;
/** Be told when the switch changes, or the viewer's own list arrives. Returns how to stop. */
export declare function onFileHostsChange(fn: () => void): () => void;
/** For tests: forget the switch and the viewer's list, so both are read afresh. */
export declare function forgetFileHosts(): void;
export interface FileHostsOptions {
    relays?: string[];
    query?: typeof queryRelays;
    now?: () => number;
}
/**
 * Read the file hosts this viewer keeps their files on, from their kind 10063 list: once for each key, and kept
 * for the visit. Null (a guest) leaves only the kit's own. What is read is what `fileHosts()` gives from then on.
 */
export declare function learnFileHosts(pubkey: string | null, opts?: FileHostsOptions): Promise<string[]>;
/** The viewer's list, as it is known now: the hosts their own sign-in address keeps their files on, then `FILE_HOSTS`. */
export declare function fileHosts(): string[];
/**
 * Whether the address a note gives beside a file's hash may be asked (`hintProblem`, core). A world on the builder's
 * own machine (`isTryingHost`) still asks its own files there, at its own address and port, though that isn't a
 * public name.
 */
export declare function hintAsked(hint: string, sha256: string, origin?: string): boolean;
/**
 * Whether the place a file says it is kept is somewhere this viewer chose not to load files from: off their own list,
 * with "Only load files from hosts I use" on. Such a file is still asked for by its hash from the hosts on their list.
 */
export declare function keptElsewhere(hint: string): boolean;
export interface FetchByHashOptions {
    /** The most bytes taken. */
    most?: number;
    /** Fetch an address's bytes: the browser's own, with nothing sent with it, unless given. */
    fetchBytes?: (url: string) => Promise<Uint8Array | null>;
    /** Whose own list is used, read first if it hasn't been: the signed-in viewer's key, or null for a guest. */
    viewer?: string | null;
    hosts?: FileHostsOptions;
}
/**
 * The addresses a file is asked for at, in order: the note's own address first where it may be asked (`hintAsked`),
 * and, with the stricter choice on, only where it is on the visitor's list; then each listed host, by the hash. A host
 * under two names (core `SAME_FILES`) is asked under one of them only.
 */
export declare function addressesFor(sha256: string, hint: string, hosts?: readonly string[], own?: boolean, origin?: string): string[];
/**
 * Why a file didn't come, as the Bag card and a person's card say it (docs/plans/item-files-from-their-makers.md,
 * section 6): kept only somewhere the visitor chose not to load files from; named at an address that isn't the file's
 * own (not by its hash, or not a public name on the default port); its site didn't answer, or doesn't let other
 * worlds read it (a page can't tell those two apart); or what came isn't the file its maker signed.
 */
export type FileCause = "elsewhere" | "not-own" | "missing" | "wrong";
/** Why a file didn't come, and the host it is kept at (or the one that sent the wrong file): "" where none is known. */
export interface FileFault {
    cause: FileCause;
    host: string;
}
/** What asking for a file came to: its bytes, or null; and whether something came that wasn't it. */
export interface Fetched {
    bytes: Uint8Array | null;
    /** Something came that was too big, or didn't have the hash: asking the same places again would get the same. */
    wrong: boolean;
    /** Why it didn't come, where it didn't: null where it did. */
    fault: FileFault | null;
}
/** The words for why a file didn't come: one plain line, the same wherever a box is shown. */
export declare function fileFaultLine(fault: FileFault): string;
/** `fetchByHash`, saying whether something wrong came. */
export declare function fetchByHashSaying(sha256: string, hint: string, opts?: FetchByHashOptions): Promise<Fetched>;
/**
 * A file's bytes at one address only, taken only if they have this hash and are no more than `most`: for a file the
 * page itself serves, such as an unsigned item tried on the builder's own machine (item-store.ts, `trying`), which
 * is on no file host of anyone's. Nowhere else is asked.
 */
export declare function fetchAtByHash(sha256: string, url: string, opts?: Pick<FetchByHashOptions, "most" | "fetchBytes">): Promise<Fetched>;
/**
 * A file's bytes, by its hash: asked for only where the viewer's own list allows (`addressesFor`), one address at a
 * time, and taken only if they have that hash and are no more than `most`. Null where none had it.
 */
export declare function fetchByHash(sha256: string, hint: string, opts?: FetchByHashOptions): Promise<Uint8Array | null>;
