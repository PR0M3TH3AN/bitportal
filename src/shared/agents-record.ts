import type { AgentLine } from "./agents.js";

/** Part of a thread's record above its newest page: its lines, and the place its computer pages back from next. */
export interface Page { from: number; lines: AgentLine[] }

const said = (l: AgentLine) => l.who === "user" || l.who === "agent";
const whole = (text: string) => text.replace(/ \(\d+ more characters on the computer\)$/, "");
const same = (a: AgentLine, b: AgentLine) => a.who === b.who && a.text === b.text && (a.undated ? !!b.undated : a.at === b.at && !b.undated);
/** The newest reply of a session at work: it grows, and its time with it. */
const grew = (a: AgentLine, b: AgentLine) => a.who === "agent" && b.who === "agent" && b.at >= a.at && whole(b.text).startsWith(whole(a.text));

/** What stands above a newer snapshot of the same thread. A busy session's newest page starts later each time: what it
 *  left behind is kept, so nothing goes from under a reader's eye. The two are joined where the old lines, to their
 *  end, are the first of the new ones, with at least one of them dated and unchanged. Null when they don't meet:
 *  something between them is missing, and it isn't hidden by putting them together. */
export function joinPages(pages: Page[], latest: Page, lines: AgentLine[]): Page[] | null {
  const parts = [...pages, latest], all = parts.flatMap((p) => p.lines);
  const old = all.flatMap((l, i) => (said(l) ? [i] : [])), now = lines.filter(said);
  for (let start = Math.max(0, old.length - now.length); start < old.length; start++) {
    const shared = old.slice(start).map((i) => all[i]!);
    if (!shared.some((l, i) => !l.undated && same(l, now[i]!)) ||
        !shared.every((l, i) => same(l, now[i]!) || (i === shared.length - 1 && grew(l, now[i]!)))) continue;
    let cut = old[start]!;
    // A line's own notes above it go with it.
    while (cut > 0 && all[cut - 1]!.key.startsWith(all[cut]!.key + "-")) cut--;
    const kept: Page[] = [];
    for (const p of parts) {
      if (cut <= 0) break;
      kept.push({ from: p.from, lines: p.lines.slice(0, cut) });
      cut -= p.lines.length;
    }
    return kept;
  }
  return null;
}

/** The place to page back from next, or 0 when the start is shown. */
export const olderThan = (r: { pages: Page[]; latestFrom: number }) => (r.pages.length ? r.pages[0]!.from : r.latestFrom);

/** A thread left open for days doesn't grow without end: its oldest pages go, to be asked for again. */
export function trimPages(pages: Page[], most: number): Page[] {
  let count = pages.reduce((n, p) => n + p.lines.length, 0), first = 0;
  while (count > most && first < pages.length - 1) count -= pages[first++]!.lines.length;
  return pages.slice(first);
}
