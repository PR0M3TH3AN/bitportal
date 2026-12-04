/**
 * Begin. Call once, after `menu`. `options` is JSON: `rule`, what this world does with items ("allowed" or "play":
 * it must be what the world's announcement says), `items_only` and `items_refused`, its own lists of the items it
 * takes, as its announcement says them (each an item's coordinate or a maker's key), `box`, where the page serves the
 * locked box for an item's own logic (left out, `item-box.html` beside the page; `false` for none, and items are then
 * shapes), and `relays`.
 * Returns `{ ok, rule }`. With no rule, or "none", there is nothing to begin: nothing carried is drawn here.
 */
export declare function items(options?: string): string;
/**
 * A model's bytes, as base64, by the hash its file is named by (`held.model`, `things[].model`). They have been
 * fetched, checked against that hash and counted: the engine reads them as a binary glTF. "" while they are on
 * their way, and "!" where the file failed a check: then a plain box of the thing's size is drawn in its place.
 * Where the frame's `files` has grown since, a box drawn for "!" is drawn again from what this gives now.
 */
export declare function model(sha: unknown): string;
/**
 * The view was pressed, on none of the engine's own controls: `press` is JSON with `from` and `dir`, where the
 * press points from and which way, and `heldMs`, how long it was held. True if that was the item's first press
 * (a tap, with something in hand that does something), sent the way they pressed: the engine then does nothing
 * else with it. A press held is still how they walk.
 */
export declare function itemTap(press?: string): boolean;
/**
 * What a press does (`pressOf`, @nswp/core), for an engine that cast its own ray: the same rule as every world's, so
 * no engine keeps an order of its own. `press` is JSON:
 * - `way`: `click`, `touch`, `trigger` or `use`;
 * - `from`: where the visitor's head is, `[x, y, z]`, for measuring how far a door or a thing is;
 * - `hit`: what the ray met: `panel`, `person` and `floor` as true; `meant` as `{ meaning, at }`; `item` as
 *   `{ heldMs, hand }`; `door` as `{ door, at }`, the door's own number and its foot `[x, y, z]`; `gate` as `{ far }`,
 *   along the ray. A door or a thing may say `far` itself instead of `at`.
 *
 * Answers JSON: `{ does }`, one of `panel`, `mean` (with `walk`), `item`, `person`, `door`, `towards-door` (each with
 * `door`), `gate`, `floor` or `nothing`. A hit it can't read is nothing: an unmarked thing is never taken for a door.
 */
export declare function press(json?: string): string;
/** The item's first press, from a control of the engine's own (a trigger in a headset). `toward` is where to send what it sends out, or nothing for where they look. */
export declare function itemUse(toward?: string): boolean;
/** What is in play for this visitor, as JSON: for tests. */
export declare function itemsInfo(): string;
/** The item's second press. */
export declare function itemSecond(): boolean;
