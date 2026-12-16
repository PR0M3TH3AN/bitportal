// The operators' block lists as a file anyone can read over https: dist/lists/blocked.json, written at every build
// (scripts/build.mjs) and compared hourly (scripts/check-blocked-lists.mjs). For a browser with no relay code of its
// own (BitBrowser's Airlock) and for worlds' pages and tools.
//
// The server is trusted for freshness only. Everything that decides is signed, and in the file as signed:
//   - `signedEvents`: the newest of each operator's two block lists (kind 30078, `d` = bitportal:governance:
//     address-deny:v1 and user-deny:v1), read the way this site reads them (BitFeed's resolveAccess);
//   - `worldEvents`: each blocked world's own announcement (kind 37300), newest per coordinate, signed by its maker,
//     which says the world's address: how a door to a bare address is matched, as the Airlock matches it here
//     (src/shared/airlock-core.ts, `operatorsSay`).
// `worlds`, `makers` and `origins` are what those say, for convenience; a reader checks them against the events.
//
// A reading no relay answered is no reading: the build keeps the file it had (with its own `updated`), and never writes
// an empty list that looks fresh.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const core = await import(join(ROOT, "vendor", "nswp", "nswp-core.js"));
const { resolveAccess } = await import(join(ROOT, "vendor", "bitfeed", "bitfeed-access.js"));

/** Where the file is served, on this site. */
export const BLOCKED_PATH = "/lists/blocked.json";
export const NAMESPACE = "bitportal";
export const DENY_DS = [`${NAMESPACE}:governance:address-deny:v1`, `${NAMESPACE}:governance:user-deny:v1`];
const LIST_KIND = 30078;

/** This copy's operators, as src/shared/instance.ts names them (read from it, so the two never differ). */
export function operatorsOf(source = readFileSync(join(ROOT, "src", "shared", "instance.ts"), "utf8")) {
  const line = source.match(/operators:\s*\[([^\]]*)\]/);
  const keys = [...(line?.[1] ?? "").matchAll(/"([0-9a-f]{64})"/g)].map((m) => m[1]);
  if (!keys.length) throw new Error("No operator key found in src/shared/instance.ts");
  return keys;
}

/** The newest event of each slot (kind, author, d), a tie going to the smaller id: NIP-01's rule. */
export function newestPerSlot(events) {
  const best = new Map();
  for (const e of events) {
    const slot = `${e.kind}:${e.pubkey}:${core.getTagValue(e, "d") ?? ""}`;
    const had = best.get(slot);
    if (!had || e.created_at > had.created_at || (e.created_at === had.created_at && e.id < had.id)) best.set(slot, e);
  }
  return [...best.values()].sort((a, b) => (a.id < b.id ? -1 : 1));
}

/**
 * The file's body from what relays said: `lists` (any events; only the operators' two block lists, verified, are
 * taken) and `announcements` (any events; only verified announcements of a blocked world are taken). Pure.
 */
export function blockedFile({ lists, announcements, operators, now }) {
  const ops = new Set(operators);
  const signedEvents = newestPerSlot(lists.filter((e) => e && e.kind === LIST_KIND && ops.has(e.pubkey) && DENY_DS.includes(core.getTagValue(e, "d") ?? "") && core.verifyEvent(e)));
  const snap = resolveAccess({ events: signedEvents, operators, namespace: NAMESPACE, allowList: NAMESPACE, verify: (e) => core.verifyEvent(e), now });
  // An operator's own world is never blocked by its own list, as here (operatorsSay).
  const worlds = [...new Set(snap.addresses.deny)].filter((c) => c.startsWith(`${core.WORLD_KIND}:`) && !ops.has(c.split(":")[1])).sort();
  const makers = [...new Set(snap.people.deny)].filter((p) => !ops.has(p)).sort();
  const worldEvents = newestPerSlot(
    announcements.filter((e) => {
      if (!e || e.kind !== core.WORLD_KIND || !core.verifyEvent(e)) return false;
      const parsed = core.parseWorldEvent(e);
      return parsed.ok && worlds.includes(`${core.WORLD_KIND}:${e.pubkey}:${parsed.value.d}`);
    }),
  );
  const origins = {};
  for (const e of worldEvents) {
    const parsed = core.parseWorldEvent(e);
    try {
      origins[new URL(parsed.value.url).origin] = `${core.WORLD_KIND}:${e.pubkey}:${parsed.value.d}`;
    } catch {
      /* not an address */
    }
  }
  return { v: 1, updated: now, operators, worlds, makers, origins, signedEvents, worldEvents };
}

/** Read the lists from relays, `ms` at most for each ask. Null where no relay answered the lists' request. */
export async function readBlocked({ relays = core.DEFAULT_RELAYS, operators = operatorsOf(), ms = 8000, now = Math.floor(Date.now() / 1000) } = {}) {
  const got = await core.queryRelays(relays, { kinds: [LIST_KIND], authors: operators, "#d": DENY_DS }, ms).catch(() => null);
  if (!got || !Object.values(got.relays ?? {}).some((s) => s === "eose")) return null;
  const draft = blockedFile({ lists: got.events, announcements: [], operators, now });
  let announcements = [];
  if (draft.worlds.length) {
    const named = draft.worlds.slice(0, 200).map((c) => c.split(":"));
    const res = await core.queryRelays(relays, { kinds: [core.WORLD_KIND], authors: [...new Set(named.map((p) => p[1]))], "#d": [...new Set(named.map((p) => p.slice(2).join(":")))], limit: 400 }, ms).catch(() => null);
    announcements = res?.events ?? [];
  }
  return blockedFile({ lists: got.events, announcements, operators, now });
}

/** The ids that say what the file says: its lists' and announcements'. Two files with the same ids say the same. */
export const idsOf = (file) => [...(file?.signedEvents ?? []), ...(file?.worldEvents ?? [])].map((e) => e.id).sort();
