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
export const SDK_TAKEN = ["./three", "./home", "./ui", "./terminal", "./menu", "./menu-above", "./bag", "./keep-open", "./music"];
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
  // NSWP 2128 (kit 0.174.0): the fault log a world and its client share. Named before the kit has it, as ./voice was: taken
  // here, vendoring any kit without it would stop. It moves to SDK_TAKEN in the change that puts it in place of
  // src/shared/debug/log.ts, once that kit is in.
  "./debug-log": "the kit's fault log; the portal keeps its own until kit 0.174.0 is in",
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
