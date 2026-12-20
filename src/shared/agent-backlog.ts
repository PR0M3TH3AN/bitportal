import { getConversationKey, getPublicKey, isHex64, nip44Encrypt } from "@nswp/core";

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
  branch: string;
  /** The pull request's address: https only. */
  pr: string;
  claim: { holder: string; session: string; machine: string; by: "rule" | "owner"; at: number; until: number | null } | null;
  created: number;
  updated: number;
  /** How an imported ask stood where it was written down: done, in progress, on hold, asked or open. Shown only. */
  state?: string;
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
    claim: Object.keys(c).length ? { holder: words(c.holder, 40) || "owner", session: words(c.session, 80), machine: words(c.machine, 40), by: c.by === "owner" ? "owner" : "rule", at: num(c.at), until: typeof c.until === "number" ? c.until : null } : null,
    created: num(r.created),
    updated: num(r.updated),
    ...(words(r.state, 40) ? { state: words(r.state, 40) } : {}),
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
    it.body ? `\n${it.body}` : "",
    checks,
    `\nFirst take it with the backlog tool: claim, id ${it.id}, handover ${hold} (my hand-over to this session). Update it to in progress as you start, and to review with your pull request. Only I mark it done.`,
  ].join("").slice(0, 7900);
}

// ---- Importing the asks already written down, signed with the visitor's own key (nswp-agents D348) ----

export const BACKLOG_LABEL = "bitblocks.backlog";
export const ITEM_KIND = 30442;
const hexOf = (b: Uint8Array): string => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");

/**
 * `text` sealed to `readers` as the hosts seal it (`seal` in nswp-agents backlog.mjs, v2): one content key, wrapped for
 * each reader with a throwaway key, so the visitor's signer needs no key here and BitLogin is asked only to sign.
 */
export function sealForReaders(text: string, readers: readonly string[]): string {
  const k = crypto.getRandomValues(new Uint8Array(32));
  const once = crypto.getRandomValues(new Uint8Array(32));
  try {
    const keys: Record<string, string> = {};
    for (const r of [...new Set(readers)].filter(isHex64).slice(0, 64)) keys[r] = nip44Encrypt(hexOf(k), getConversationKey(once, r));
    return JSON.stringify({ v: 2, by: getPublicKey(once), keys, body: nip44Encrypt(text, k) });
  } finally {
    k.fill(0);
    once.fill(0);
  }
}

/** An ask, as a runner's `import-plan` lists it. */
export interface PlannedAsk {
  title: string;
  area: string;
  priority: number;
  body: string;
  state: string;
}
export interface ImportPlan {
  found: number;
  already: number;
  total: number;
  states: Record<string, number>;
  repos: string[];
  next: number | null;
  items: PlannedAsk[];
  readers: string[];
  relays: string[];
}

/** A page of a runner's `import-plan`, read; null where it isn't one. */
export function readImportPlan(c: Record<string, unknown>): ImportPlan | null {
  if (c.ok !== true || !Array.isArray(c.items) || !Array.isArray(c.readers) || !Array.isArray(c.relays)) return null;
  const items: PlannedAsk[] = [];
  for (const v of c.items) {
    const r = obj(v);
    const title = words(r.title, 160);
    const area = words(r.area, 40);
    if (!title || !/^[A-Za-z0-9][\w .+-]{0,39}$/.test(area)) continue;
    const p = Number(r.priority);
    items.push({ title, area, priority: Number.isInteger(p) && p >= 0 && p <= 3 ? p : 2, body: words(r.body, 4000), state: words(r.state, 40) || "open" });
  }
  const states: Record<string, number> = {};
  for (const [k, v] of Object.entries(obj(c.states))) if (typeof v === "number") states[words(k, 40)] = v;
  const relays = c.relays.filter((u): u is string => typeof u === "string" && /^wss?:\/\//.test(u)).slice(0, 8);
  return {
    found: num(c.found),
    already: num(c.already),
    total: num(c.total),
    states,
    repos: (Array.isArray(c.repos) ? c.repos : []).map((x) => words(x, 80)).filter(Boolean),
    next: typeof c.next === "number" && Number.isInteger(c.next) ? c.next : null,
    items,
    readers: c.readers.filter(isHex64).slice(0, 64),
    relays,
  };
}

/** A new item's id: 12 hex, as the hosts make them. */
export const newItemId = (): string => hexOf(crypto.getRandomValues(new Uint8Array(6)));

/**
 * The item event for one ask, for the visitor's signer to sign (kind 30442, the hosts' `itemEvent`): proposed, with how
 * it stood. Its words are sealed to the roster's readers; the tags name only its id, the label and the readers.
 */
export function askTemplate(ask: PlannedAsk, readers: readonly string[], now: number, id = newItemId()): { kind: number; created_at: number; tags: string[][]; content: string } {
  const fields = { title: ask.title, area: ask.area, priority: ask.priority, body: ask.body, state: ask.state };
  const tags = [["d", id], ["L", BACKLOG_LABEL], ...[...new Set(readers)].map((r) => ["p", r]), ["l", "item", BACKLOG_LABEL]];
  return { kind: ITEM_KIND, created_at: Math.floor(now), tags, content: sealForReaders(JSON.stringify(fields), readers) };
}

/** How the asks to import stood, in a line: "680 asks: 367 open, 109 done, …". */
export function planWords(p: Pick<ImportPlan, "total" | "states" | "already">): string {
  const order = ["open", "asked", "in progress", "on hold", "done"];
  const parts = Object.entries(p.states).sort((a, b) => (order.indexOf(a[0]) + 1 || 99) - (order.indexOf(b[0]) + 1 || 99)).map(([k, n]) => `${n} ${k}`);
  return `${p.total} ask${p.total === 1 ? "" : "s"} to import${parts.length ? `: ${parts.join(", ")}` : ""}.${p.already ? ` ${p.already} already in the backlog are left out.` : ""}`;
}
