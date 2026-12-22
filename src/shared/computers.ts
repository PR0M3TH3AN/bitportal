/**
 * The computers a visitor has added to their home, to open a terminal on
 * (NSWP's browser/bridge.md).
 *
 * Each is a Bridge: a small program the visitor runs on their own computer,
 * which answers their key and nobody else's. What is kept here is its public
 * key, the name the visitor gave it and whose it is. It goes to their other
 * devices in their settings note, sealed so that only their own key can read
 * it (sync.ts), and is published nowhere else: which computers someone owns is
 * nobody's business.
 */
import { cleanName, decodeNpub, isPublicKey } from "@nswp/core";
import { latestOff, type TakenOff } from "./dated-list.js";

export interface Computer {
  /** The Bridge's public key. */
  pubkey: string;
  /** What the visitor calls it. */
  name: string;
  /** The key it answers: whoever was signed in when it was added. */
  owner: string;
  /** Where it listens, when that isn't the usual relays. */
  relays: string[];
  /** When it was added or last named here, in seconds since 1970. */
  addedAt: number;
}

/** A computer its owner took off their list (`id`: its key), and when: what takes it off in their other browsers. */
export interface ForgottenComputer extends TakenOff {
  owner: string;
}

const KEY = "bitportal:computers";
export const FORGOTTEN_COMPUTERS_KEY = "bitportal:computers-removed";
/** The most of those kept for one owner, the latest. */
const FORGOTTEN_LIMIT = 24;
/** How many one owner may add. Two browsers' lists joined may be longer: none is dropped for it. */
export const COMPUTER_LIMIT = 6;
/** The most kept in one browser, whoever's they are. */
const KEPT_LIMIT = 60;
const RELAY_LIMIT = 4;

/** Relay addresses as they may be kept: encrypted connections only, a few of them. */
export function cleanBridgeRelays(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  for (const r of input) {
    if (typeof r !== "string" || r.length > 200) continue;
    try {
      const u = new URL(r);
      if (u.protocol !== "wss:" || u.username || u.password) continue;
      const tidy = u.href.replace(/\/$/, "");
      if (!out.includes(tidy)) out.push(tidy);
    } catch {
      /* not an address */
    }
    if (out.length === RELAY_LIMIT) break;
  }
  return out;
}

/** Read what was kept, dropping anything that isn't what it claims to be. */
export function parseComputers(raw: unknown): Computer[] {
  if (!Array.isArray(raw)) return [];
  const out: Computer[] = [];
  for (const item of raw as Partial<Computer>[]) {
    if (!item || typeof item !== "object" || !isPublicKey(item.pubkey) || !isPublicKey(item.owner) || item.pubkey === item.owner) continue; // real keys only: the right length is not enough
    if (out.some((c) => c.pubkey === item.pubkey && c.owner === item.owner)) continue;
    out.push({
      pubkey: item.pubkey,
      owner: item.owner,
      name: (typeof item.name === "string" && cleanName(item.name).slice(0, 32)) || "My computer",
      relays: cleanBridgeRelays(item.relays),
      addedAt: typeof item.addedAt === "number" && Number.isFinite(item.addedAt) ? item.addedAt : 0,
    });
    if (out.length === KEPT_LIMIT) break;
  }
  return out;
}

export function loadComputers(storage: Pick<Storage, "getItem"> = localStorage): Computer[] {
  try {
    return parseComputers(JSON.parse(storage.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}

export function storeComputers(list: Computer[], storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(KEY, JSON.stringify(parseComputers(list)));
  } catch {
    /* a full or closed store loses nothing that matters: the Bridge prints its link again */
  }
}

/** Read what was kept of the forgotten ones, trusting nothing in it. */
export function parseForgottenComputers(raw: unknown): ForgottenComputer[] {
  if (!Array.isArray(raw)) return [];
  const byOwner = new Map<string, ForgottenComputer[]>();
  for (const f of raw as Partial<ForgottenComputer>[]) {
    if (!f || typeof f !== "object" || !isPublicKey(f.id) || !isPublicKey(f.owner) || typeof f.at !== "number" || !Number.isFinite(f.at)) continue;
    byOwner.set(f.owner, [...(byOwner.get(f.owner) ?? []), { id: f.id, owner: f.owner, at: f.at }]);
  }
  return [...byOwner.values()].flatMap((all) => latestOff(all, FORGOTTEN_LIMIT));
}

export function loadForgottenComputers(storage: Pick<Storage, "getItem"> | null = typeof localStorage === "undefined" ? null : localStorage): ForgottenComputer[] {
  try {
    return parseForgottenComputers(JSON.parse(storage?.getItem(FORGOTTEN_COMPUTERS_KEY) ?? "[]"));
  } catch {
    return [];
  }
}

/** Take one off its owner's list, in all their browsers: when it was done is kept first, then the list without it. */
export function forgetComputer(pubkey: string, owner: string, now = Date.now() / 1000, storage: Pick<Storage, "getItem" | "setItem"> = localStorage): void {
  const list = loadComputers(storage);
  const was = list.find((c) => c.pubkey === pubkey && c.owner === owner);
  if (!was) return;
  try {
    storage.setItem(FORGOTTEN_COMPUTERS_KEY, JSON.stringify(parseForgottenComputers([...loadForgottenComputers(storage), { id: pubkey, owner, at: Math.max(Math.floor(now), was.addedAt + 1) }])));
  } catch {
    /* a full or closed store keeps the list as it was, too */
  }
  storeComputers(removeComputer(list, pubkey, owner), storage);
}

/** The computers that answer this key, oldest first. */
export function computersOf(list: Computer[], owner: string): Computer[] {
  return list.filter((c) => c.owner === owner).sort((a, b) => a.addedAt - b.addedAt || (a.pubkey < b.pubkey ? -1 : 1));
}

/**
 * Add one, or rename one already there. Returns null when this owner has as many as may be kept. It is dated later than
 * the copy it replaces, and no earlier than its last forgetting, whatever this device's clock says.
 */
export function addComputer(list: Computer[], c: Computer, forgotten: readonly ForgottenComputer[] = loadForgottenComputers()): Computer[] | null {
  const [clean] = parseComputers([c]);
  if (!clean) return null;
  const same = (x: { owner: string }, key: string) => key === clean.pubkey && x.owner === clean.owner;
  const was = list.find((x) => same(x, x.pubkey)), gone = forgotten.find((f) => same(f, f.id));
  clean.addedAt = Math.max(clean.addedAt, gone?.at ?? 0, was ? was.addedAt + 1 : 0);
  const others = list.filter((x) => !(x.pubkey === clean.pubkey && x.owner === clean.owner));
  if (computersOf(others, clean.owner).length >= COMPUTER_LIMIT) return null;
  return [...others, clean];
}

export function removeComputer(list: Computer[], pubkey: string, owner: string): Computer[] {
  return list.filter((c) => !(c.pubkey === pubkey && c.owner === owner));
}

export interface PairingRequest {
  pubkey: string;
  relays: string[];
}

/**
 * What a pairing link asks: the part of the address after `#`, as the Bridge
 * prints it (`bridge=npub1…`, and `relay=wss://…` for each relay that isn't
 * one of the usual ones). Null when it asks nothing, or asks it badly.
 */
export function pairingRequest(hash: string): PairingRequest | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const key = params.get("bridge");
  if (!key) return null;
  try {
    return { pubkey: decodeNpub(key), relays: cleanBridgeRelays(params.getAll("relay")) };
  } catch {
    return null;
  }
}
