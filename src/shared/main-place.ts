/**
 * BitPortal's main place (protocol/03-arrival.md, "The main place"; the owner, 2026-12-03: "lets make the cyberspace the
 * main world. And all travel tab UIs need to have it as the top link. Not home."): Cyberspace. Said to every world in
 * the arrivals the Airlock writes, and the first row of every Travel tab this site draws: the shell's over a world, and
 * the room's. In Cyberspace itself the row isn't a link to where they stand.
 */
export const MAIN_PLACE_TITLE = "Cyberspace";
/** Its path on this site; its address is this site's own (the kit believes a main place only on the Airlock's site). */
export const MAIN_PLACE_PATH = "/walk/cyberspace/";

/** The old link names the place with an exact fragment part, never with a search or room value. */
export function isCyberspace({ pathname, hash }: Pick<Location, "pathname" | "hash">): boolean {
  return /^\/walk\/cyberspace\/?$/.test(pathname)
    || (/^\/walk(?:\/|$)/.test(pathname) && hash.replace(/^#/, "").split("&").includes("cyberspace"));
}
