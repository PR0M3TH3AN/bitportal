// Which of the kit's entries this site vendors (scripts/vendor.mjs). A file of its own so it can be tested: the
// vendor script does its work as it is loaded.

/**
 * The kit's entries (the `exports` of its packages/sdk/package.json), and what this site does with each. Every one
 * the kit has must be named here, taken or left: a new entry in the kit that this list doesn't know stops the
 * vendoring, so it can't be silently left out. (`nswp-sdk/bag` was, for a kit version: the release vendored without
 * it, and nothing said so.)
 */
// ./music: captions of what is sung, for worlds that perform (NSWP 1192, NSWP-18 Performances), a renderer entry like
// ./three. Taken with the rest; the portal shows no performance yet.
// ./debug-log (NSWP 2128, kit 0.174.0): the fault log a world and its client share, for the shell and the door page.
export const SDK_TAKEN = ["./three", "./home", "./ui", "./terminal", "./menu", "./menu-above", "./bag", "./keep-open", "./music", "./debug-log"];
export const SDK_LEFT = {
  // A world's own way in (portals, arrival). BitPortal isn't a world: what it uses of that comes with the others.
  ".": "the world's own entry, which this site doesn't use by itself",
  // NSWP 1666 (kit 0.159.0): arriveImmersive, takeArrival and arrivalTimes, with no three.js.
  "./arrive": "the light entry for pages with no three.js; BitPortal takes arriveImmersive and takeArrival from ./three",
  // NSWP 1687: a world's conversations (nswp-sdk/dialogue), with no three.js.
  "./dialogue": "a world's conversations; the portal draws none yet",
  // The dialogue-voice PR (NSWP): a character's spoken voice (nswp-sdk/voice, `createVoice`). Named before the kit
  // has it, so release:prepare's step 0 passes the release that brings it.
  "./voice": "a character's spoken voice; the portal has no characters that speak yet",
  // NSWP 2452 (kit 0.183.0): the crossing's stars, with no three.js. For the stars over a world while it loads, which this
  // site doesn't draw yet; the pull request that does moves it to SDK_TAKEN.
  "./stars": "the stars between two worlds; the portal doesn't draw them over a loading world yet",
  // NSWP 2590: the parts of "Comment to an agent", for a page with a comment card of its own. In a world of the kit they
  // come by themselves after the first picture. Named before the kit has it, as ./voice was.
  "./comments": "the comment card's parts, for a page with a card of its own; the portal's rooms get the kit's by themselves",
};
/** The source files to build, from the kit's own list. Throws where the two lists disagree, saying how. */
export function sdkEntries(exported) {
  const names = Object.keys(exported ?? {});
  const unknown = names.filter((n) => !SDK_TAKEN.includes(n) && !(n in SDK_LEFT));
  if (unknown.length) throw new Error(`The kit has ${unknown.length === 1 ? "an entry" : "entries"} this site's vendor script doesn't know: ${unknown.map((n) => `nswp-sdk${n.slice(1)}`).join(", ")}. Add each to SDK_TAKEN in scripts/vendor.mjs (with its alias in scripts/build.mjs and its path in tsconfig.json), or to SDK_LEFT with why it is left.`);
  const gone = SDK_TAKEN.filter((n) => typeof exported?.[n] !== "string");
  if (gone.length) throw new Error(`This site takes ${gone.map((n) => `nswp-sdk${n.slice(1)}`).join(", ")}, which the kit no longer has.`);
  return SDK_TAKEN.map((n) => exported[n]);
}
