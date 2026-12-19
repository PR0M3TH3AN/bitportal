/**
 * The shared backlog in Agents (nswp-agents D347): feature requests and work items kept by one of the visitor's
 * computers, the keeper, which is also its lock. Read here, field by field, from what the keeper seals back. Nothing
 * here sends anything (agents.ts `backlog` does, on the visitor's press).
 *
 * An item's words were written by the visitor or proposed by an agent; a proposed item is shown as the agent's, and
 * only the visitor's press marks one ready or done.
 */

export const STATUSES = ["proposed", "ready", "claimed", "in progress", "review", "done"] as const;
export type ItemStatus = (typeof STATUSES)[number];

export interface BacklogItem {
  id: string;
  title: string;
  area: string;
  priority: number;
  status: ItemStatus;
  body: string;
  checks: string[];
  /** "owner", or "agent <name>". */
  requester: string;
  branch: string;
  /** The pull request's address: https only. */
  pr: string;
  claim: { holder: string; session: string; machine: string; by: "keeper" | "owner"; at: number; until: number | null; seq: number } | null;
  created: number;
  updated: number;
}

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const words = (v: unknown, n: number): string => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "").trim().slice(0, n) : "");
const num = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const https = (v: unknown): string => {
  if (typeof v !== "string" || v.length > 300) return "";
  try {
    const u = new URL(v);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch {
    return "";
  }
};

/** One item, read; null where it isn't one. */
export function readItem(v: unknown): BacklogItem | null {
  const r = obj(v);
  if (typeof r.id !== "string" || !/^[0-9a-f]{12}$/.test(r.id) || !STATUSES.includes(r.status as ItemStatus)) return null;
  const title = words(r.title, 160);
  if (!title) return null;
  const c = obj(r.claim);
  return {
    id: r.id,
    title,
    area: words(r.area, 40) || "general",
    priority: Math.min(3, Math.max(0, Math.round(num(r.priority)))),
    status: r.status as ItemStatus,
    body: words(r.body, 4000),
    checks: (Array.isArray(r.checks) ? r.checks : []).map((x) => words(x, 300)).filter(Boolean).slice(0, 12),
    requester: words(r.requester, 60) || "owner",
    branch: words(r.branch, 120),
    pr: https(r.pr),
    claim: Object.keys(c).length ? { holder: words(c.holder, 40) || "owner", session: words(c.session, 80), machine: words(c.machine, 40), by: c.by === "owner" ? "owner" : "keeper", at: num(c.at), until: typeof c.until === "number" ? c.until : null, seq: num(c.seq) } : null,
    created: num(r.created),
    updated: num(r.updated),
  };
}

/** The keeper's `list` answer: the items it carries, and how many it has in all. */
export function readList(c: Record<string, unknown>): { items: BacklogItem[]; total: number; leaseMinutes: number } | null {
  if (c.ok !== true || !Array.isArray(c.items)) return null;
  const items = c.items.map(readItem).filter((x): x is BacklogItem => !!x);
  return { items, total: num(c.total) || items.length, leaseMinutes: num(c.leaseMinutes) };
}

/** Items by area, then by status in the backlog's order, then priority. */
export function byArea(items: readonly BacklogItem[]): [string, BacklogItem[]][] {
  const m = new Map<string, BacklogItem[]>();
  for (const it of items) m.set(it.area, [...(m.get(it.area) ?? []), it]);
  return [...m].sort((a, b) => a[0].localeCompare(b[0])).map(([a, list]) => [a, [...list].sort((x, y) => STATUSES.indexOf(x.status) - STATUSES.indexOf(y.status) || x.priority - y.priority || x.created - y.created)]);
}

/** Who holds it, in a few words. */
export function holderWords(it: BacklogItem, now = Date.now() / 1000): string {
  const c = it.claim;
  if (!c) return "";
  const who = c.holder === "owner" ? (c.session ? `held for ${c.session}` : "held by you") : c.holder;
  const where = c.machine ? ` on ${c.machine}` : "";
  const lease = c.until === null ? "" : c.until > now ? `, lease ${Math.max(1, Math.round((c.until - now) / 60))} min` : ", lease ended";
  return `${who}${where}${lease}`;
}

/**
 * The first message of a session started for an item: the item, and how to take it (its id and the hold's number,
 * the keeper's hand-over). The item's words are marked as the backlog's, so the session reads them as the task.
 */
export function startText(it: BacklogItem, seq: number): string {
  const checks = it.checks.length ? `\nDone when:\n${it.checks.map((c) => `- ${c}`).join("\n")}` : "";
  return [
    `Backlog item ${it.id} (${it.area}, priority ${it.priority}): ${it.title}`,
    it.body ? `\n${it.body}` : "",
    checks,
    `\nFirst take it with the backlog tool: claim, id ${it.id}, seq ${seq} (my hand-over to this session). Update it to in progress as you start, and to review with your pull request. Only I mark it done.`,
  ].join("").slice(0, 7900);
}
