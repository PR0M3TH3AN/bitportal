/**
 * Words a member says to the others in their room, over the room's own mesh and nowhere else (the kit's
 * `presence.say` / `presence.heard`, agreed with the NSWP builder on 2026-12-09 for Cyberspace's shared search halls;
 * docs/plans/cyberspace-shared-searches.md). The latest value is kept per member per name, a late joiner is told it,
 * null means it's gone, and it's dropped when the member leaves. Never sent to a relay.
 *
 * Until the kit has it, `wordsOf` finds nothing and nothing is said: a search stays the visitor's own. The stand-in
 * (`roomBus`) keeps the kit's limits, so what is built against it works the same on the kit's.
 */
export interface RoomWords {
  /** Say a value under `name` to everyone in the room. False, and nothing said, if it is too large or not allowed. */
  say(name: string, value: unknown): boolean;
  /** Hear what others say under `name`: `value` null when it's gone. Returns how to stop hearing. */
  heard(name: string, fn: (pubkey: string, value: unknown) => void): () => void;
}

/** The kit's limits: `<world>:<word>`, lowercase, at most 32 characters, and a value of at most 4 KB written out. */
export const NAME_RULE = /^[a-z0-9-]+:[a-z0-9-]+$/;
export const NAME_MOST = 32;
export const VALUE_MOST = 4096;
/** Names the kit keeps for itself. */
const KIT_OWN = ["juke", "room", "nswp", "kit"];

export function nameAllowed(name: string): boolean {
  return name.length <= NAME_MOST && NAME_RULE.test(name) && !KIT_OWN.includes(name.split(":")[0]!);
}
export function valueFits(value: unknown): boolean {
  if (value === null) return true;
  try {
    return new TextEncoder().encode(JSON.stringify(value)).length <= VALUE_MOST;
  } catch {
    return false;
  }
}

/** The kit's, where this kit has it: its presence's own `say` and `heard`. Otherwise null. */
export function wordsOf(presence: unknown): RoomWords | null {
  const p = presence as Partial<RoomWords> | null;
  return p && typeof p.say === "function" && typeof p.heard === "function" ? (p as RoomWords) : null;
}

/**
 * A stand-in for the kit's room words, for tests and trials: members on one bus hear each other, with the kit's limits
 * and its keeping (the latest per member per name; told to a late joiner; gone when a member leaves).
 */
export function roomBus(): { join(pubkey: string): RoomWords & { leave(): void } } {
  const kept = new Map<string, Map<string, unknown>>();
  const ears = new Set<{ pubkey: string; name: string; fn: (pubkey: string, value: unknown) => void }>();
  const tell = (from: string, name: string, value: unknown) => {
    for (const e of ears) if (e.name === name && e.pubkey !== from) e.fn(from, value);
  };
  return {
    join(pubkey) {
      kept.set(pubkey, new Map());
      return {
        say(name, value) {
          if (!nameAllowed(name) || !valueFits(value)) return false;
          const mine = kept.get(pubkey);
          if (!mine) return false;
          const copy = value === null ? null : (JSON.parse(JSON.stringify(value)) as unknown);
          if (copy === null) mine.delete(name);
          else mine.set(name, copy);
          tell(pubkey, name, copy);
          return true;
        },
        heard(name, fn) {
          const ear = { pubkey, name, fn };
          ears.add(ear);
          for (const [who, said] of kept) if (who !== pubkey && said.has(name)) fn(who, said.get(name));
          return () => void ears.delete(ear);
        },
        leave() {
          const mine = kept.get(pubkey);
          kept.delete(pubkey);
          for (const name of mine?.keys() ?? []) tell(pubkey, name, null);
          for (const e of [...ears]) if (e.pubkey === pubkey) ears.delete(e);
        },
      };
    },
  };
}
