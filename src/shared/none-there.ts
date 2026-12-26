/**
 * Whether a person's relays really hold no note of theirs. A note that wasn't found and a note that isn't there look
 * alike, and here they must not: a browser told there is none sends its own copy as the newest.
 *
 * So "none" is believed only when every relay of theirs says so. Not counted: a backup's word (the kit asks relays
 * they never chose when none of theirs answers), and a relay that lets nobody read. A relay that stays silent would
 * hold them up for good, so one silent three times, an hour or more apart and over more than a day, while another of
 * theirs answered, is no longer waited for until it answers again.
 *
 * BitRelay beside others is not counted either way, as in the kit: it is given only half a second after the rest, and
 * its "nothing" can mean that it wants a sign-in first. On its own it counts like any other.
 *
 * The kit has a like rule (`surelyNone`), which it doesn't hand out.
 */
import { BITRELAY } from "@nswp/core";

const SILENT_KEY = "bitportal:sync-silent";
const HOUR = 3600_000;
export const GONE = { times: 3, overMs: 24 * HOUR, apartMs: HOUR } as const;

type Store = Pick<Storage, "getItem" | "setItem">;
interface Silence {
  since: number;
  last: number;
  times: number;
}

const refused = (said: string) => /^closed: (auth-required|restricted):/.test(said);

function silences(store: Store | null): Record<string, Silence> {
  try {
    const kept = JSON.parse(store?.getItem(SILENT_KEY) ?? "{}") as Record<string, Partial<Silence> | null>;
    return Object.fromEntries(
      Object.entries(kept ?? {}).filter((e): e is [string, Silence] => [e[1]?.since, e[1]?.last, e[1]?.times].every((n) => Number.isFinite(n))),
    );
  } catch {
    return {};
  }
}

/**
 * Call after each asking, found or not: it also remembers who was silent. `own`: the person's relays. `answers`: what
 * each relay asked said ("eose" where it answered in full).
 */
export function noneThere(own: readonly string[], answers: Readonly<Record<string, string>>, store: Store | null, now: number): boolean {
  const others = own.filter((url) => url !== BITRELAY);
  const asked = (others.length ? others : own).map((url) => ({ url, said: answers[url] ?? "no answer" })).filter((a) => !refused(a.said));
  // Nobody answered: this browser may be offline, which says nothing of any relay.
  if (!asked.some((a) => a.said === "eose")) return false;
  const before = silences(store);
  const silent: Record<string, Silence> = {};
  for (const { url, said } of asked) {
    if (said === "eose") continue;
    const had = before[url];
    if (!had || had.last > now) silent[url] = { since: now, last: now, times: 1 };
    else silent[url] = now - had.last >= GONE.apartMs ? { since: had.since, last: now, times: had.times + 1 } : had;
  }
  try {
    store?.setItem(SILENT_KEY, JSON.stringify(silent));
  } catch {
    /* counted from the start next time */
  }
  return Object.values(silent).every((s) => s.times >= GONE.times && now - s.since >= GONE.overMs);
}
