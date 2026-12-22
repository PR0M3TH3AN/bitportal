/**
 * The computers whose agents a visitor sees in Agents (NSWP docs/plans/bitportal-agents.md): each computer's host,
 * by its key, and the relays it listens on. A host's key is its own (nswp-agents `~/.config/nswp-sessions/host.key`),
 * not the Bridge's that Your computers keeps (computers.ts), so this is a list of its own.
 *
 * A computer is added only by the visitor's press: from its npub, or from a host that wrote to say it is theirs
 * (agents.ts, `offers`). Never by itself: anyone can seal a message to a visitor's key and say they are a computer.
 * Kept on this device; which computers someone has is nobody's business, and nothing here is published.
 */
import { BITRELAY } from "./agents-inbox.js";
import { cleanName, decodeNpub, isPublicKey } from "@nswp/core";

export interface AgentHost {
  /** The host's public key, hex: what it seals with, and what the visitor's commands are sealed to. */
  pubkey: string;
  /** Whoever was signed in when it was added: it answers their key. */
  owner: string;
  /** The computer's name, as its host says it or the visitor gave it. */
  name: string;
  /** Where it listens: encrypted relays, a few. Only old key-only pairings inherit the visitor’s original relay settings. */
  relays: string[];
  /** Seconds since 1970. */
  addedAt: number;
  /** When it was last added, renamed or moved here, in seconds: of two copies the later one is right. */
  changedAt?: number;
}

/** A computer they took off their list, and when, in seconds. Without this, leaving one out of a list says nothing: it
 *  may come from a device that never heard of it. */
export interface ForgottenHost {
  pubkey: string;
  owner: string;
  at: number;
}

const KEY = "bitportal:agent-hosts";
export const FORGOTTEN_KEY = "bitportal:agent-hosts-forgotten";
/** The most kept of these for one visitor, the latest. */
const FORGOTTEN_LIMIT = 24;
/** The most computers kept for one visitor. */
export const AGENT_HOST_LIMIT = 12;
/** A host takes one to eight relays (agents-hosts.md, section 1). */
const RELAY_LIMIT = 8;

/** Relay addresses as they may be kept: encrypted connections only, no name or password in them, a few. */
export function cleanHostRelays(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  for (const r of input) {
    if (typeof r !== "string" || r.length > 200) continue;
    try {
      const u = new URL(r);
      if (u.protocol !== "wss:" || u.username || u.password || u.search || u.hash) continue;
      const tidy = u.href.replace(/\/$/, "");
      if (!out.includes(tidy)) out.push(tidy);
    } catch {
      /* not an address */
    }
    if (out.length === RELAY_LIMIT) break;
  }
  return out;
}

/** A computer's name as it is kept. */
export const cleanHostName = (v: unknown): string => (typeof v === "string" && cleanName(v).slice(0, 32)) || "A computer";

/** Read what was kept, dropping anything that isn't what it claims to be. */
export function parseAgentHosts(raw: unknown): AgentHost[] {
  if (!Array.isArray(raw)) return [];
  const out: AgentHost[] = [];
  for (const item of raw as Partial<AgentHost>[]) {
    if (!item || typeof item !== "object" || !isPublicKey(item.pubkey) || !isPublicKey(item.owner) || item.pubkey === item.owner) continue;
    if (out.some((h) => h.pubkey === item.pubkey && h.owner === item.owner)) continue;
    // Only a genuinely empty array meant “use room relays” before BitRelay.
    // A damaged explicit route must never expand to a different audience.
    const relays = cleanHostRelays(item.relays);
    if (!Array.isArray(item.relays) || (item.relays.length && !relays.length)) continue;
    out.push({ pubkey: item.pubkey, owner: item.owner, name: cleanHostName(item.name), relays, addedAt: typeof item.addedAt === "number" && Number.isFinite(item.addedAt) ? item.addedAt : 0, ...(typeof item.changedAt === "number" && Number.isFinite(item.changedAt) ? { changedAt: item.changedAt } : {}) });
  }
  return out;
}

export function loadAgentHosts(store: Pick<Storage, "getItem"> | null = safeStorage()): AgentHost[] {
  try {
    return parseAgentHosts(JSON.parse(store?.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}

export function storeAgentHosts(list: readonly AgentHost[], store: Pick<Storage, "setItem"> | null = safeStorage()): boolean {
  try {
    store?.setItem(KEY, JSON.stringify(list));
    return !!store;
  } catch {
    return false;
  }
}

/** Read what was kept of the forgotten ones: each once, its latest date, the latest first. */
export function parseForgotten(raw: unknown): ForgottenHost[] {
  if (!Array.isArray(raw)) return [];
  const out = new Map<string, ForgottenHost>(), of = new Map<string, number>();
  for (const f of raw as Partial<ForgottenHost>[]) {
    if (!f || typeof f !== "object" || !isPublicKey(f.pubkey) || !isPublicKey(f.owner) || typeof f.at !== "number" || !Number.isFinite(f.at)) continue;
    const was = out.get(f.owner + f.pubkey);
    if (!was || f.at > was.at) out.set(f.owner + f.pubkey, { pubkey: f.pubkey, owner: f.owner, at: f.at });
  }
  return [...out.values()].sort((a, b) => b.at - a.at || (a.pubkey < b.pubkey ? -1 : 1)).filter((f) => (of.set(f.owner, (of.get(f.owner) ?? 0) + 1), of.get(f.owner)! <= FORGOTTEN_LIMIT));
}

export function loadForgotten(store: Pick<Storage, "getItem"> | null = safeStorage()): ForgottenHost[] {
  try {
    return parseForgotten(JSON.parse(store?.getItem(FORGOTTEN_KEY) ?? "[]"));
  } catch {
    return [];
  }
}

/** When a computer's entry was made or last changed. */
export const hostDate = (h: AgentHost): number => Math.max(h.addedAt, h.changedAt ?? 0);

/**
 * Two lists of one visitor's computers as one, computer by computer: the later copy of each, and none that was
 * forgotten since. `edited`: whether `mine` was changed here since the last sync, for two copies of the same date.
 */
export function joinHosts(mine: readonly AgentHost[], theirs: readonly AgentHost[], forgotten: readonly ForgottenHost[], edited: (h: AgentHost) => boolean = () => false): AgentHost[] {
  const joined = new Map(theirs.map((h) => [h.pubkey, h]));
  for (const h of mine) {
    const other = joined.get(h.pubkey);
    if (!other || hostDate(h) > hostDate(other) || (hostDate(h) === hostDate(other) && edited(h))) joined.set(h.pubkey, h);
  }
  return [...joined.values()].filter((h) => !forgotten.some((f) => f.pubkey === h.pubkey && f.at > hostDate(h)));
}

/** Take one off their list, on every device: when it was forgotten is kept first, then the list without it. */
export function forgetAgentHost(owner: string, pubkey: string, now: number, store: Pick<Storage, "getItem" | "setItem"> | null = safeStorage()): boolean {
  const list = loadAgentHosts(store), was = list.find((h) => h.owner === owner && h.pubkey === pubkey);
  try {
    // Later than its own date, whatever this device's clock says.
    store?.setItem(FORGOTTEN_KEY, JSON.stringify(parseForgotten([...loadForgotten(store), { owner, pubkey, at: Math.max(Math.floor(now), was ? hostDate(was) + 1 : 0) }])));
  } catch {
    return false;
  }
  return storeAgentHosts(removeAgentHost(list, owner, pubkey), store);
}

/** The computers that answer `owner`. */
export const hostsOf = (list: readonly AgentHost[], owner: string): AgentHost[] => list.filter((h) => h.owner === owner);

/** Resolve the old implicit setting in memory. New pairings always store an explicit route. */
export function withLegacyRelays(host: AgentHost, previous: () => string[]): AgentHost {
  return host.relays.length ? host : { ...host, relays: cleanHostRelays(previous()) };
}

/** Add or update one: its name and relays, if it was there. Null with why, where it can't be. */
export function addAgentHost(list: readonly AgentHost[], host: Omit<AgentHost, "addedAt" | "changedAt">, now: number, forgotten: readonly ForgottenHost[] = []): { list: AgentHost[] } | { why: string } {
  if (!isPublicKey(host.pubkey) || !isPublicKey(host.owner)) return { why: "That isn't a computer's key." };
  if (host.pubkey === host.owner) return { why: "That's your own key, not a computer's." };
  const rest = list.filter((h) => !(h.pubkey === host.pubkey && h.owner === host.owner));
  if (rest.length === list.length && hostsOf(list, host.owner).length >= AGENT_HOST_LIMIT) return { why: `You have ${AGENT_HOST_LIMIT} computers here already. Forget one first.` };
  const was = list.find((h) => h.pubkey === host.pubkey && h.owner === host.owner);
  const relays = host.relays.length ? cleanHostRelays(host.relays) : [BITRELAY];
  if (!relays.length) return { why: "This computer needs a secure relay address." };
  const made: AgentHost = { pubkey: host.pubkey, owner: host.owner, name: cleanHostName(host.name), relays, addedAt: was?.addedAt ?? Math.floor(now) };
  // Later than the copy it replaces, and than its last forgetting, whatever this device's clock says.
  const gone = forgotten.find((f) => f.pubkey === host.pubkey && f.owner === host.owner)?.at ?? 0;
  const at = Math.max(Math.floor(now), gone, was ? hostDate(was) + 1 : 0);
  if (at > made.addedAt) made.changedAt = at;
  return { list: [...rest, made] };
}

export const removeAgentHost = (list: readonly AgentHost[], owner: string, pubkey: string): AgentHost[] => list.filter((h) => !(h.owner === owner && h.pubkey === pubkey));

/**
 * What a visitor typed to add a computer: its npub (or hex key), then any relays it listens on, with spaces or
 * commas between. `{ pubkey, relays }`, or why not.
 */
export function readHostLine(text: string): { pubkey: string; relays: string[] } | { why: string } {
  const parts = text.trim().split(/[\s,]+/).filter(Boolean);
  if (!parts.length) return { why: "Paste the computer's npub, as its host printed it." };
  let pubkey = "";
  try {
    pubkey = parts[0]!.startsWith("npub1") ? decodeNpub(parts[0]!) : parts[0]!.toLowerCase();
  } catch {
    /* said below */
  }
  if (!isPublicKey(pubkey)) return { why: "That isn't a computer's npub. Its host prints it when it starts." };
  const asked = parts.slice(1);
  const relays = cleanHostRelays(asked);
  if (relays.length < asked.length) return { why: "A relay has to be a wss:// address, with nothing after it." };
  return { pubkey, relays };
}

/** A computer asking to be added, from the link its host opened. */
export interface AddLink {
  pubkey: string;
  name: string;
  relays: string[];
  code: string;
}

/**
 * The link a host with no owner opens on its computer (nswp-agents A1, agreed 2026-12-17):
 * `/agents/add/#host=<npub>&code=<one-time code>&relays=<wss list, commas>&name=<its name>`, all in the fragment, so
 * the code never goes to a server. Null where it isn't one.
 */
export function readAddLink(hash: string): AddLink | null {
  const q = new URLSearchParams(hash.replace(/^#/, ""));
  const host = q.get("host") ?? "";
  const code = q.get("code") ?? "";
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(code)) return null;
  let pubkey = "";
  try {
    pubkey = host.startsWith("npub1") ? decodeNpub(host) : host.toLowerCase();
  } catch {
    return null;
  }
  if (!isPublicKey(pubkey)) return null;
  return { pubkey, code, name: cleanHostName(q.get("name")), relays: cleanHostRelays((q.get("relays") ?? "").split(",").filter(Boolean)) };
}

function safeStorage(): Storage | null {
  try {
    return localStorage;
  } catch {
    return null;
  }
}
