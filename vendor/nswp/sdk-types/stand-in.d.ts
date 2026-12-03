/**
 * What stands for a person while the Docent's file is on its way, or where it can't be had (docs/plans/docent-figure.md,
 * "Phase 3", slice 3): a plain, dim upright capsule at their height in their look's main colour, with their name and
 * mark over it as on every figure. Never the old figure of parts: the Docent is the only standard body, and this only
 * holds their place until it comes.
 *
 * It is a `Figure`, so a presence moves it as it moves any: the head where their head is, the body under it, the hands
 * where their hands are. Nothing is fetched for it, and it costs one draw.
 */
import { type Look } from "@nswp/core";
import type { Figure } from "./figure.js";
/** A stand-in for someone, in their look's main colour, dim and a little see-through. */
export declare function createStandIn(look: Look | string): Figure;
