import type { XrInput } from "./input.js";
type Takes = Pick<XrInput, "grabbable" | "letGo">;
export interface EarlyGrabs extends Takes {
    /** The input is there: everything given so far, in the order it was given, and all that is given from now on. */
    begin(input: Takes): void;
}
export declare function createEarlyGrabs(): EarlyGrabs;
export {};
