/** This page's own save: the device's, as a download. */
export declare function download(blob: Blob, name: string): void;
/**
 * Hand a file to the visitor: their device's own save. True where it went up to the client to be saved there,
 * under a name of the client's own; false where this page saved it as a download, under `name`.
 */
export declare function saveFile(blob: Blob, name: string): boolean;
/**
 * Somewhere else a file may be kept from inside a headset, where no download can be: the visitor's BitLogin Files,
 * where they chose BitLogin inside VR (ui/vr-wallet.ts). `here` says whether it may be now; `keep` puts it there,
 * at their press, and says whether it went.
 */
export interface KeptElsewhere {
    here(): boolean;
    keep(blob: Blob, name: string): Promise<boolean>;
}
/** @internal Said by the VR way's Files (ui/vr-wallet.ts). */
export declare function setKeptElsewhere(to: KeptElsewhere | null): void;
/** Whether a file can be kept somewhere else just now, from inside a headset. */
export declare function keepsElsewhere(): boolean;
/** Keep a file there, at the visitor's press. False where it can't be, or didn't go. */
export declare function keepElsewhere(blob: Blob, name: string): Promise<boolean>;
