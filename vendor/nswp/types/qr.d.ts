/**
 * A QR code, as dark and light squares: for an invoice to be scanned by a phone while the visitor is in a headset
 * (the VR way's Receive, ui/vr-wallet.ts). Byte mode, error correction level M, the smallest version that holds the
 * text, and the mask with the lowest penalty, as ISO/IEC 18004 says. Nothing is fetched and nothing is kept.
 *
 *   const rows = qrModules("LNBC1..."); // rows[y][x]: true is dark. Draw it with a quiet zone of 4 around.
 */
/** The most text a QR code can hold here, in bytes. */
export declare const QR_MOST_BYTES = 2331;
/** The squares of a QR code holding `text` (UTF-8), rows of columns, dark true. `mask` picks one, for tests. */
export declare function qrModules(text: string, opts?: {
    mask?: number;
}): boolean[][];
