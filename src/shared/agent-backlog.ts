/**
 * The shared backlog in Agents (nswp-agents D348): feature requests and work items as signed events on the visitor's
 * relays, with no keeper. Any of their computers that the roster names a runner answers for it. Read here, field by
 * field, from what a runner seals back. Nothing here sends anything (agents.ts `backlog` does, on the visitor's press).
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
  source?: TaskLink;
  target?: TaskLink;
  progress?: string;
  history?: {at:number; who:string; what:string; target?:TaskLink}[];
  branch: string;
  /** The pull request's address: https only. */
  pr: string;
  claim: { holder: string; session: string; machine: string; by: "rule" | "owner"; at: number; until: number | null } | null;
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
    source: taskLink(r.source),
    target: taskLink(r.target),
    progress: words(r.progress,200),
    history: (Array.isArray(r.history) ? r.history : []).slice(-20).flatMap(value=>{
      const h=obj(value);
      const what=words(h.what,300);
      const at=num(h.at);
      return what && at>0 && at<1e11 ? [{at, who:words(h.who,40),what,target:taskLink(h.target)}] : [];
    }),
    requester: words(r.requester, 60) || "owner",
    branch: words(r.branch, 120),
    pr: https(r.pr),
    claim: Object.keys(c).length ? { holder: words(c.holder, 40) || "owner", session: words(c.session, 80), machine: words(c.machine, 40), by: c.by === "owner" ? "owner" : "rule", at: num(c.at), until: typeof c.until === "number" ? c.until : null } : null,
    created: num(r.created),
    updated: num(r.updated),
  };
}

/** A runner's `list` answer: the items, how many in all, and how many of the relays answered. */
export function readList(c: Record<string, unknown>): { items: BacklogItem[]; next?:string; total: number; leaseMinutes: number; relays: number; answered: number; enough: boolean } | null {
  if (c.ok !== true || !Array.isArray(c.items)) return null;
  const items = c.items.map(readItem).filter((x): x is BacklogItem => !!x);
  return { items, ...(typeof c.next === "string" && c.next === items.at(-1)?.id ? {next:c.next} : {}), total: num(c.total) || items.length, leaseMinutes: num(c.leaseMinutes), relays: num(c.relays), answered: num(c.relaysAnswered), enough: c.enough === true };
}

export const BITRELAY = "wss://relay.bitblocks.network";
/** What the visitor chose for the roster: their runners, their agents, the relays and the lease. */
export interface RosterChoice {
  runners: string[];
  agents: { pubkey: string; name: string }[];
  relays: string[];
  leaseMinutes: number;
  settleSeconds: number;
  mostClaims: number;
}
/** Relay addresses as the roster takes them: wss://, no name, no query; BitRelay when none. */
export function rosterRelays(text: string): string[] | { why: string } {
  const out: string[] = [];
  for (const raw of text.split(/[\s,]+/).filter(Boolean)) {
    try {
      const u = new URL(raw);
      if (u.protocol !== "wss:" || u.username || u.password || u.search || u.hash) return { why: `${raw}: a relay is a wss:// address` };
      const tidy = u.href.replace(/\/$/, "");
      if (!out.includes(tidy)) out.push(tidy);
    } catch {
      return { why: `${raw}: not an address` };
    }
  }
  return (out.length ? out : [BITRELAY]).slice(0, 9);
}
/**
 * The roster's event, for the visitor's signer to sign (nswp-agents D348, kind 30441): plain tags, the same as the
 * hosts' `rosterTemplate`. BitRelay decides when it is among the relays, else the first.
 */
export function rosterTemplate(r: RosterChoice, now: number): { kind: number; created_at: number; tags: string[][]; content: string } {
  const tags = [["d", "bitblocks.backlog.roster"], ["L", "bitblocks.backlog"], ["l", "roster", "bitblocks.backlog"]];
  for (const k of r.runners) tags.push(["p", k, "runner"]);
  for (const a of r.agents) tags.push(["p", a.pubkey, "agent", a.name.slice(0, 40)]);
  for (const u of r.relays) tags.push(["relay", u]);
  tags.push(["decider", r.relays.includes(BITRELAY) ? BITRELAY : r.relays[0]!]);
  tags.push(["lease", String(r.leaseMinutes)], ["settle", String(r.settleSeconds)], ["claims", String(r.mostClaims)]);
  return { kind: 30441, created_at: Math.floor(now), tags, content: "" };
}
/** What a roster's relay count means, in a sentence. */
export function relayWords(n: number): string {
  if (n <= 1) return "With one relay, claims pause while it's down.";
  if (n === 2) return "With two relays, BitRelay (or the first) decides, and claims pause while it's down.";
  return n % 2 ? `With ${n} relays, claims work with ${Math.floor(n / 2)} down.` : `With ${n} relays, claims work with ${n / 2 - 1} down, or ${n / 2} if BitRelay is up.`;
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
 * The first message of a session started for an item: the item, and how to take it (its id and the hold's id, the
 * visitor's hand-over).
 */
export function startText(it: BacklogItem, hold: string): string {
  const checks = it.checks.length ? `\nDone when:\n${it.checks.map((c) => `- ${c}`).join("\n")}` : "";
  return [
    `Backlog item ${it.id} (${it.area}, priority ${it.priority}): ${it.title}`,
    (it.body ? `\n${it.body}` : "").concat(checks).slice(0,7000),
    `\nFirst take it with the backlog tool: claim, id ${it.id}, handover ${hold} (my hand-over to this session). Check runner_info for contacts and registered computers. Wait for a confirmed claim before working. Use update at milestones and complete with results, tests and any PR when finished. If interrupted or blocked, report that instead. Only I mark it done.`,
  ].join("").slice(0, 7900);
}

/** Locators are hints inside the sealed item. Resolve only against the current account's computers. */
export interface TaskLink {
  repo?: string;
  project?: string;
  file?: string;
  machine?: string;
  computer?: string;
  provider?: "codex" | "claude";
  thread?: string;
  message?: string;
}

export function taskLink(value: unknown): TaskLink | undefined {
  const r = obj(value);
  const link: TaskLink = {};
  for (const name of ["repo","project","machine"] as const) {
    const label = r[name];
    if (typeof label === "string" && /^[\p{L}\p{N}_][\p{L}\p{N} ._+-]{0,79}$/u.test(label)) link[name] = label;
  }
  if (typeof r.file === "string" && r.file.length <= 180 && /^(?:[\w-]+\/)*[\w.-]+\.md$/.test(r.file)) link.file = r.file;
  if (typeof r.computer === "string" && /^[a-f0-9]{64}$/.test(r.computer)) link.computer = r.computer;
  if (r.provider === "codex" || r.provider === "claude") {
    link.provider = r.provider;
    if (typeof r.thread === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(r.thread)) {
      link.thread = r.thread;
      if (typeof r.message === "string" && /^[a-f0-9]{64}$/.test(r.message)) link.message = r.message;
    }
  }
  return Object.keys(link).length ? link : undefined;
}

export async function locator(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), b=>b.toString(16).padStart(2,"0")).join("");
}

// Page offsets and transport keys change on refresh. Keep the transcript's time, role and text in the digest only.
export const messageLocator = (line:{who:string;at:number;text:string;undated?:boolean}) =>
  locator(JSON.stringify([line.who === "agent" ? "agent" : "user",line.undated ? 0 : line.at,line.text]));

export function linkLabel(link?: TaskLink) {
  return [link?.repo, link?.project === link?.repo ? "" : link?.project, link?.file, link?.machine,
    link?.provider === "claude" ? "Claude" : link?.provider === "codex" ? "Codex" : "",
    link?.thread?.slice(0,8)].filter(Boolean).join(" · ");
}
