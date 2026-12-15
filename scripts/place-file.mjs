// BitBrowser's place file (NSWP docs/backlog/bitbrowser-a-general-browser.md; the owner: BitPortal's worlds are one
// place for a browser's permissions, so one yes to the microphone covers them all). BitBrowser holds no Nostr code, so
// it reads a plain file at the door's site, /.well-known/bitbrowser-place.json: { "version": 1, "origins": [...] },
// https origins with no path, at most 5000, served as an HTTP 200 with no redirect, under 512 KB. BitLogin's frame
// gets its saved data without a question only where the frame's origin and the page's are both listed.
//
// Made on every build (scripts/build.mjs) from the worlds Cyberspace lists as BitPortal's: the starter set, whose
// list and listings are signed by BitPortal's official key (src/starter/starter-set.json), each signature checked here
// as the lobby and Cyberspace check them. A world announced by anyone else, which Cyberspace shows only where its own
// site vouches, is not in it: sharing a browser's permissions is for the worlds BitPortal itself lists. Beside them:
// each of our worlds' new name (its bitportal.network address, where the move takes it), BitPortal's own address and
// BitLogin's family. The door's own origin (portal.bitblocks.network) is always in without being listed.
//
// `signin`: the origins whose sign-in BitBrowser keeps for every world of the place, so a visitor signed in once is
// known in each without a press (the owner, 2026-12-09: "No press"). BitLogin at both of its names, as BitPortal's
// pages frame both. At most 8. A BitBrowser without the key's support (before 0056) reads past it.

/** The file's place under the site. */
export const PLACE_FILE = ".well-known/bitbrowser-place.json";
/** BitBrowser's limits: the most origins, and the most bytes. */
export const PLACE_MOST_ORIGINS = 5000;
export const PLACE_MOST_BYTES = 512 * 1024;
/** Always listed: BitPortal's own address, and BitLogin's at both of its names. */
export const PLACE_ALWAYS = Object.freeze(["https://bitportal.network", "https://login.bitportal.network", "https://bitlogin.network"]);
/** The sign-in origins BitBrowser keeps for the place, and the most it takes. */
export const PLACE_SIGNIN = Object.freeze(["https://bitlogin.network", "https://login.bitportal.network"]);
export const PLACE_MOST_SIGNIN = 8;
/** The door's own origin: in without being listed. */
export const PLACE_DOOR = "https://portal.bitblocks.network";

const OUR_OLD = /^https:\/\/([a-z0-9-]+)\.bitblocks\.network$/;

/**
 * The file's content for a starter bundle ({ curator, set, worlds }), with the kit's `verifyEvent`, `parseListEvent`
 * and `parseWorldEvent`. Throws where the set isn't BitPortal's, signed, or where the file would break BitBrowser's
 * limits: a build that can't make it doesn't ship a wrong one.
 */
export function placeFile(bundle, { verifyEvent, parseListEvent, parseWorldEvent }) {
  const curator = bundle?.curator;
  if (typeof curator !== "string" || !/^[0-9a-f]{64}$/.test(curator)) throw new Error("place file: the starter set names no curator");
  if (!verifyEvent(bundle.set) || bundle.set.pubkey !== curator) throw new Error("place file: the starter set's list isn't signed by its curator");
  const list = parseListEvent(bundle.set);
  if (!list.ok) throw new Error("place file: the starter set's list doesn't read as a list");
  const onList = new Set(list.value.worlds);
  const origins = new Set(PLACE_ALWAYS);
  // Every world the curator's signed list names, each by its own signed announcement: by the curator's key (ours, and
  // the listings it wrote), or by the key the list names for it (The Forge, Astra's own, the owner, 2026-12-14). The
  // list's coordinate carries the key, so an announcement by any other key is not on it.
  for (const event of bundle.worlds ?? []) {
    if (!verifyEvent(event)) continue;
    const world = parseWorldEvent(event);
    if (!world.ok || !onList.has(world.value.coordinate)) continue;
    let origin;
    try {
      origin = new URL(world.value.url).origin;
    } catch {
      continue;
    }
    if (!origin.startsWith("https://")) continue;
    origins.add(origin);
    const ours = OUR_OLD.exec(origin);
    if (ours && ours[1] !== "portal") origins.add(`https://${ours[1]}.bitportal.network`);
  }
  origins.delete(PLACE_DOOR);
  const file = { version: 1, origins: [...origins].sort(), signin: [...PLACE_SIGNIN] };
  const text = `${JSON.stringify(file, null, 1)}\n`;
  if (file.origins.length > PLACE_MOST_ORIGINS) throw new Error(`place file: ${file.origins.length} origins, more than ${PLACE_MOST_ORIGINS}`);
  if (file.signin.length > PLACE_MOST_SIGNIN) throw new Error(`place file: ${file.signin.length} sign-in origins, more than ${PLACE_MOST_SIGNIN}`);
  for (const o of file.signin) if (!origins.has(o)) throw new Error(`place file: sign-in origin ${o} isn't one of the place's origins`);
  if (Buffer.byteLength(text) >= PLACE_MOST_BYTES) throw new Error("place file: 512 KB or more");
  return { file, text };
}
