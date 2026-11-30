import type { Controls, UiAction, UiSection } from "./model.js";
export declare const VR_WALLET_TAB = "bitlogin-wallet";
export declare const VR_FILES_TAB = "bitlogin-files";
/** How often a claim is asked while an invoice waits to be paid, and for how long. */
export declare const VR_RECEIVE: {
    readonly everyMs: 3000;
    readonly forMs: number;
};
/** A code to scan, drawn black on white with its quiet zone, as a canvas: null where there is no page to draw on. */
export declare function qrCanvas(text: string, px?: number): HTMLCanvasElement | null;
/** The wallet's tab: what it holds, or the invoice waiting to be paid. There only where the visitor chose it. */
export declare const vrWalletSection: () => UiSection;
/** The wallet's presses. */
export declare function vrWalletActions(controls: Controls): UiAction[];
/** The Files tab: a file opened, on its card. There only where the visitor chose it. */
export declare const vrFilesSection: () => UiSection;
/** The Files presses: one row for each file, and Back. A picture taken in a headset is saved here too. */
export declare function vrFilesActions(controls: Controls): UiAction[];
