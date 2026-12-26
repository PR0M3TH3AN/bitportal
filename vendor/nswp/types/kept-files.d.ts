/**
 * Which files a browser may keep for good, named one by one.
 *
 * A file with its hash in its name never changes, so a browser may keep it and never ask again. Said for a whole folder
 * (`/chunks/*`), that is a trap: a host sends a folder's rule with "not found" too, and a browser keeps that answer just
 * as long. Tried in Chrome on 2026-12-23: a visitor who once met a missing file stayed without it after it was back,
 * reload or not, for as long as the rule said (a year). So the rule names the files that are in this build. A file that
 * isn't there is under no such rule, and is asked for again at the next visit.
 *
 * Build-time only. `keptForGood` gives the paths for a host's rules, in the form Vercel's `source` takes, which is also
 * a regular expression.
 */
/** What such a rule says: kept for a year, and never asked for again meanwhile. */
export declare const KEPT_FOR_GOOD = "public, max-age=31536000, immutable";
/**
 * The paths of `names` in `folder` ("chunks", "previews") that may be kept for good: only files named by their hash,
 * the others are left out. Empty for none.
 */
export declare function keptForGood(folder: string, names: readonly string[]): string[];
