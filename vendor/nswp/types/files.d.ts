export declare const FILE_LIMITS: {
    /** The most a file passed this way may hold: 25 MB. */
    readonly bytes: number;
    /** The most characters in its name. */
    readonly name: 120;
};
/**
 * Public files saved at one press (`file-save-batch`, protocol/10-identity.md, "Many files at one press"): at most
 * `files` of them and `bytes` in all, each within `FILE_LIMITS`, under a `title` of at most that many characters (the
 * Forge's publish, 2026-12-21: the owner was asked once for each of up to ~160 files).
 */
export declare const FILE_BATCH: {
    readonly files: 200;
    readonly bytes: number;
    readonly title: 120;
};
/** Why a batch was saved only in part, as the signer says it. */
export declare const FILE_BATCH_REASONS: readonly ["server-refused", "payment-needed", "full", "too-big", "no-server", "window-closed"];
export type FileBatchReason = (typeof FILE_BATCH_REASONS)[number];
/** A batch's title: one plain line, cut at `FILE_BATCH.title` characters; "" for none. */
export declare function cleanBatchTitle(input: unknown): string;
/**
 * A file's name, as only a name: no path, nothing unseen, one line, not too long, and not "." or "..". "" for
 * anything that leaves nothing.
 */
export declare function cleanFileName(input: unknown): string;
/** A file's type, as a media type and nothing else ("image/png"). What isn't one is "application/octet-stream": just bytes. */
export declare function cleanFileType(input: unknown): string;
/** A file's bytes, as bytes: some, and no more than may be passed. Null for anything else. */
export declare function cleanFileBytes(input: unknown): Uint8Array | null;
/**
 * Where a public file is kept, as a server says it: a secure address that ends in the SHA-256 of the file (with
 * or without an ending like ".png"), and nothing after it. "" for anything else.
 */
export declare function cleanFileUrl(input: unknown): string;
/** Whether that address names exactly these bytes: the hash in it is theirs. An address that doesn't is not believed. */
export declare function fileUrlNames(url: unknown, bytes: Uint8Array): boolean;
/** A file's sha256, in hex: what an address that keeps it by its contents ends with. */
export declare const fileHash: (bytes: Uint8Array) => string;
/** Whether a public file's address ends with this sha256 (`fileUrlNames`, for bytes already hashed). */
export declare function urlNamesHash(url: unknown, hash: string): boolean;
