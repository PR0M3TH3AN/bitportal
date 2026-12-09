/**
 * Arriving in Cyberspace with something to search for: `/walk/cyberspace/#q=<text>` (the owner, 2026-12-04, and again on
 * 2026-12-07 after trying it in a headset; NSWP docs/backlog/search-cyberspace-from-the-browser.md). BitBrowser's home
 * page opens it; any page may link to it the same way, a world's own "Search Cyberspace" door or a link on a site.
 *
 * Anyone can write such a link, so what it says is only ever text for the search box: at most what the box holds
 * (`SEARCH_MOST`, the box's own `maxLength`), control and invisible formatting characters taken out, runs of space made
 * one. It is never read as an address, a door, a world to open or a command, and never put into markup: the room puts
 * it in the search box and runs Cyberspace's own search, which only looks through the worlds already here and asks
 * nothing of anyone with it.
 */

/** What the search box holds: `maxLength` of the box in src/walk/cyberspace.ts. */
export const SEARCH_MOST = 80;

/** The text a link asks to search for, made safe for the box; null where there is none. */
export function searchText(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") return null;
  const text = raw
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return null;
  // By characters, never halving one made of two code units.
  return Array.from(text).slice(0, SEARCH_MOST).join("").trim() || null;
}

/**
 * Read `q` from an address's fragment (`#q=…`, beside anything else there, `&` between): the text to search for, and the
 * fragment as it is to be left, without it. Decoded as a link writes it (`%20` or `+` for a space); a part that can't
 * be decoded is no search. Every other part of the fragment is left exactly as it was.
 */
export function searchFromHash(hash: string): { text: string | null; rest: string } {
  const parts = hash.replace(/^#/, "").split("&").filter((p) => p !== "");
  let text: string | null = null;
  const kept: string[] = [];
  for (const part of parts) {
    if (part === "q" || part.startsWith("q=")) {
      if (text === null) {
        try {
          text = searchText(decodeURIComponent(part.slice(2).replace(/\+/g, " ")));
        } catch {
          text = null;
        }
      }
      continue;
    }
    kept.push(part);
  }
  return { text, rest: kept.length ? `#${kept.join("&")}` : "" };
}
