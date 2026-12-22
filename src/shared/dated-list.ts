/**
 * One list kept in two places, joined thing by thing: the computers of Agents (agent-hosts.ts) and the saved doors
 * (saved.ts, sync.ts).
 *
 * A list that is only replaced whole loses what one browser added and another never heard of. So each thing has its own
 * date, and what was taken off is remembered with the date it was taken off:
 *
 * - of two copies of one thing, the later is right;
 * - a thing left out of a list says nothing: that list may come from a browser that never heard of it;
 * - only a taking off that is later than the thing itself takes it away, so adding it again brings it back.
 *
 * Dates are in seconds since 1970.
 */
export interface TakenOff {
  id: string;
  at: number;
}

/** Two lists as one. `edited`: whether `mine` was changed here since the two were last in step, for two copies of one date. */
export function joinDated<T>(mine: readonly T[], theirs: readonly T[], off: readonly TakenOff[], of: { id(t: T): string; date(t: T): number; edited?(t: T): boolean }): T[] {
  const joined = new Map(theirs.map((t) => [of.id(t), t]));
  for (const t of mine) {
    const other = joined.get(of.id(t));
    if (!other || of.date(t) > of.date(other) || (of.date(t) === of.date(other) && of.edited?.(t))) joined.set(of.id(t), t);
  }
  const gone = new Map(latestOff(off).map((f) => [f.id, f.at]));
  return [...joined.values()].filter((t) => !((gone.get(of.id(t)) ?? -Infinity) > of.date(t)));
}

/** What was taken off, each once with its latest date, the latest first, and no more than `most`. */
export function latestOff<T extends TakenOff>(off: readonly T[], most = Infinity): T[] {
  const out = new Map<string, T>();
  for (const f of off) if (!(out.get(f.id)?.at! >= f.at)) out.set(f.id, f);
  return [...out.values()].sort((a, b) => b.at - a.at || (a.id < b.id ? -1 : 1)).slice(0, most);
}
