/** The most doors a page asks a light for. Each is asked once; more than this is an engine asking in a loop. */
export declare const DOOR_GLOWS_MOST = 256;
/**
 * Ask for a door's light in its picture's colour. `entry` is JSON: the door's `id` (the engine's own, up to 60
 * characters) and its `picture`, `{ "url", "sha256" }`: the soft 360° picture of where it leads (`pano-soft`,
 * protocol/04-previews.md), or its full one, as this world serves it. Fetched by the rule for what a page fetches
 * unasked (its own site, or a public name), with no credentials, no referrer and no redirect. The answer is a `glow`
 * event, once; a door whose picture can't be had, or doesn't match its hash, is told nothing and keeps the world's
 * colour. A file larger than a full picture's limit is not read past it. Each door is asked for once, and a second
 * ask for the same `id` is never answered: the engine keeps each door's colour itself.
 */
export declare function doorGlow(entry: string): void;
