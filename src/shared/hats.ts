/**
 * The hats BitPortal offers to everyone in "Your look" (the Docent's phase 3, slice 8): our own twelve, as NSWP's
 * `sites/items/hats.json` describes them, each an item of kind 37303 under the key that signs every world and item
 * (`546f…`, the operator's). Offered by coordinate only: the row lists one once its signed description is found on the
 * relays (all twelve published by the official key, NSWP 957, 2026-12-03). One press puts it on and in the visitor's bag.
 */
const OURS = "546f9f791aba0984777051d93605b66e87ce0dc88fb0053fbe8475eec19aa00c";
export const OUR_HATS: readonly string[] = ["horns", "aerial", "bubbles", "party", "propeller", "sprout", "crown", "ears", "bulb", "dish", "flame", "unihorn"].map((d) => `37303:${OURS}:${d}`);
