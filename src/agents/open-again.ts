// The Agents page loads a newer version by itself (src/shared/newer.ts). What was open is opened again after it.

const AGAIN = "bitportal:agents-again";
/** The thread that was open, for the same account. */
export interface Open { owner: string; host: string; id: string; wide: boolean }

/** Kept for this tab alone: when, and what to open. */
export function keepOpen(open: Open | undefined, at = Date.now()) {
  try { sessionStorage.setItem(AGAIN, JSON.stringify({ at, open })); return true; } catch { return false; }
}
export function keptOpen(now = Date.now()): { last: number; open?: Open } {
  try {
    const v = JSON.parse(sessionStorage.getItem(AGAIN) ?? "null") as { at?: unknown; open?: Partial<Open> } | null;
    if (typeof v?.at !== "number" || v.at > now) return { last: 0 };
    const o = v.open, whole = now - v.at < 60_000 && typeof o?.owner === "string" && typeof o.host === "string" && typeof o.id === "string";
    return { last: v.at, ...(whole ? { open: { owner: o.owner!, host: o.host!, id: o.id!, wide: o.wide === true } } : {}) };
  } catch { return { last: 0 }; }
}
