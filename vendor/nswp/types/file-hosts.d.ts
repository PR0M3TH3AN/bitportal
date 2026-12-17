import type { NostrEvent } from "./event.js";
/** The kind of a person's list of the file hosts they keep their files on (Blossom's user server list, NIP-B7). */
export declare const FILE_HOST_LIST_KIND = 10063;
/**
 * The kit's own default file hosts: hosts BitBlocks runs, each serving files named by their hashes. The Grove keeps
 * the starter items, under both its names while the move to bitportal.network goes on (the owner, 2026-12-05): the
 * same files. BitBlocks' Blossom server keeps what people make and save there (the Forge's items and looks; BitRelay,
 * approved by the owner 2026-12-16), so others see them even where it isn't on their own list.
 */
export declare const FILE_HOSTS: readonly string[];
/**
 * File hosts that are one host under two names, each group the same files: the Grove while it moves to
 * bitportal.network. A file missing under one name is missing under the other (one sends on to the other), so a file
 * is asked at only the first of a group: by its own address where that is one of them, else by the first listed.
 */
export declare const SAME_FILES: readonly (readonly string[])[];
/** These addresses in order, with each after the first of its `SAME_FILES` group left out, and none twice. */
export declare function onceEachHost(urls: readonly string[], same?: readonly (readonly string[])[]): string[];
/** The most file hosts taken from one person's list, and the longest a host's address may be. */
export declare const FILE_HOST_LIMITS: {
    readonly list: 6;
    readonly url: 200;
};
/**
 * A file host's address as it may be used: `https`, no name or password in it, nothing after a `?` or `#`, and
 * ending in `/`, so that a hash put after it names a file inside it. Null for anything else.
 */
export declare function cleanFileHost(input: unknown): string | null;
/** A file's extension, from its hint: `.glb`, `.ogg`, `.js`. "" where the hint has none worth using. */
export declare function fileExtension(hint: string): string;
/** Where a file is on a file host: `<host><sha256><ext>`. */
export declare function fileAt(host: string, sha256: string, hint?: string): string;
/** Why the address beside a file's hash isn't asked, or null where it may be. */
export type HintProblem = "address" | "not-hash" | "name" | "port";
/**
 * Whether an address someone else wrote (an item's file, a door's picture, a site to check, a frame's picture) may be
 * fetched unasked at all: the one rule for every such fetch in the kit. Null where it may; else why not:
 * - `address`: not `https`, a name or password in it, or not an address;
 * - `name`: not a public name: an IP address (in any of the ways a browser reads one), `localhost`, a name of one
 *   label, one ending `.local`, `.localhost`, `.internal`, `.test` or `.home.arpa`, or any name ending in a dot;
 * - `port`: a port other than 443.
 * It costs a visitor nothing: no public site is written so. Fetch such an address with no redirect followed, so it
 * can't send the browser on to anywhere these would refuse.
 */
export declare function publicAddressProblem(url: string): "address" | "name" | "port" | null;
/**
 * Whether the address an item's note gives beside a file's hash may be asked at all (protocol/17-items.md, "Where a
 * file is fetched from"): `publicAddressProblem`'s rule, nothing after a `?` or `#` (`address`), and its last part the
 * hash, with or without an extension (`not-hash`: `<sha256>.glb`), so it names nothing but the file. Checked when it
 * is asked, never when the note is read, so no note now published stops parsing. An address with a problem is asked
 * nowhere but the hosts, by the hash.
 */
export declare function hintProblem(hint: string, sha256: string): HintProblem | null;
/** Whether an address is inside one of these file hosts. */
export declare function onFileHost(url: string, hosts: readonly string[]): boolean;
/**
 * The file hosts a person's list names, in their order: from the newest of their lists that really is theirs.
 * Each is cleaned, the same one isn't named twice, and only the first `FILE_HOST_LIMITS.list` are taken.
 */
export declare function parseFileHostList(events: readonly NostrEvent[], pubkey: string): string[];
