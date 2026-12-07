/** Files fetched at once: enough to fill a phone's connection, few enough that the first of each section comes first. */
export declare const SERVED_AT_ONCE = 3;
export interface ServedResult {
    /** Whether the world serves made parts for this work (a parts.json that reads). */
    listed: boolean;
    /** How many parts it lists. */
    total: number;
    /** The singers whose parts came, from the world or from what this browser kept of it. */
    got: Set<string>;
    /** Of those, how many were read from what this browser kept. */
    fromKept: number;
    /** Bytes fetched now, and kept here. */
    fetchedBytes: number;
    keptBytes: number;
    /** False once the browser refused to keep a part: it is fetched again next visit. */
    keptHere: boolean;
    /** Each part that couldn't be used, and why (it is made on the device instead). */
    failed: {
        singer: string;
        why: string;
    }[];
}
/**
 * Hands each served part of the work at `workBase` (its folder, ending "/") to `onPart` as it comes. Resolves once every
 * listed part came or failed; never rejects. `distance` says how far each singer is from the visitor now, by its id.
 */
export declare function fetchServedParts(workBase: string, onPart: (singer: string, samples: Float32Array, rate: number) => void, o?: {
    distance?: (singer: string) => number;
    atOnce?: number;
    onEach?: (r: ServedResult) => void;
    fetch?: typeof fetch;
}): Promise<ServedResult>;
