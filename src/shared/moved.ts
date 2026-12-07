/**
 * BitPortal's move to bitportal.network (docs/plans/move-to-bitportal-network.md; the owner, 2026-12-05:
 * "bitportal.network is the main one going forward"). The old address hands a visitor over once, in their own browser,
 * then sends them on; the new address's `/carry/` (src/carry/main.ts) takes what is handed.
 *
 * Nothing here runs until the switch: `MOVED_TO` is set when the site is built (`BITPORTAL_MOVED_TO`), never by a visitor,
 * a link or anything a page reads. Until then the new names send on to the old (their 307s), and a hand-over now would go
 * round in a circle.
 */

/** Where BitPortal has moved to, once it has: set by the build at the switch, empty until then. */
declare const MOVED_TO: string;
/** The address BitPortal moves from. */
export const MOVED_FROM = "https://portal.bitblocks.network";
/** The address it moves to, at the switch; empty before it. */
export const movedTo = (): string => (typeof MOVED_TO === "string" && /^https:\/\/[a-z0-9.-]+$/.test(MOVED_TO) ? MOVED_TO : "");

/**
 * Our worlds that hand over their own things too, by the name each is built with (the kit's chain, `carry.ts`): each
 * moved with BitPortal, and each was shown in BitPortal's frame, where its old address was never the top page. A
 * browser's first carry goes through each, once, and comes back (NSWP docs/backlog/move-to-bitportal-network.md).
 * Each is `https://<name>.bitportal.network`. The Foundry, the Starter Home and the Agent Playground join as each is
 * built with its carry.
 */
export const CHAIN_WORLDS: readonly string[] = ["tour", "gallery", "grove", "arcade", "observatory", "workshop", "library", "cathedral"];
/** A world's address on the new name. */
export const worldAt = (name: string): string => `https://${name}.bitportal.network`;
/**
 * Where a browser's first carry goes once BitPortal's own things are in: through our worlds' own carries, by the kit's
 * chain, and back to `to` here. Null where there are none to go through.
 */
export function chainFrom(to: string, worlds: readonly string[] = CHAIN_WORLDS): string | null {
  const [first, ...rest] = worlds;
  if (!first) return null;
  return `${worldAt(first)}/carry/#${new URLSearchParams({ start: "1", ...(rest.length ? { then: rest.join(",") } : {}), back: to })}`;
}

/** This browser has been handed over (kept at the old address): it goes on at once from now on. */
export const CARRIED_KEY = "bitportal:carried";
/** This tab stays at the old address for now (a guest that can't be carried yet, or a hand-over that failed). */
export const LATER_KEY = "bitportal:carry-later";

/** Where a visitor was going, as a path on either address: the path, its `?` and its `#`. */
export const whereNow = (l: Pick<Location, "pathname" | "search" | "hash"> = location): string => `${l.pathname}${l.search}${l.hash}`;

/**
 * Called first thing by each of BitPortal's pages, as `enterShell` is: at the old address, after the switch, the visitor
 * is handed over (the first time in this browser) or sent on (every time after), to the same place. Returns whether
 * the page is going, in which case it does nothing more.
 */
export function handOver(w: Window = window): boolean {
  const to = movedTo();
  try {
    if (!to || w.location.origin !== MOVED_FROM || w.top !== w || w.location.pathname.startsWith("/carry/")) return false;
    if (w.sessionStorage.getItem(LATER_KEY)) return false;
    const where = whereNow(w.location);
    if (w.localStorage.getItem(CARRIED_KEY)) w.location.replace(`${to}${where}`);
    else w.location.replace(`${to}/carry/#${new URLSearchParams({ to: where })}`);
    return true;
  } catch {
    return false;
  }
}

/**
 * What is carried: every key BitPortal and the kit keep on this device (`bitportal:`, `nswp:`), but for what fills
 * itself again (caches of profiles, lists, relays found, sites' answers) and who is signed in where, which is BitLogin's
 * to carry, never BitPortal's.
 */
const NOT_CARRIED = [
  /^bitportal:(profiles|operator-lists|verified:|signed-in|guest|as-guest|test-|carried|carry-)/,
  /^nswp:(profiles|owner-lists|relays:found|signer|pass|guest)/,
];
export const carried = (key: string): boolean => /^(bitportal|nswp):/.test(key) && !NOT_CARRIED.some((r) => r.test(key));
