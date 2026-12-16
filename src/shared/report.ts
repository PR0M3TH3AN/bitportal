/**
 * Reporting a world (NIP-56, kind 1984): the visitor's own report, signed by their own key at their sign-in address
 * at their own press, about a world's publisher and its announcement. BitGate reads these (its docs/nips.md, NIP-56),
 * and an operator's lists may act on reports from people it trusts. Nothing is sent for anyone but by their press.
 *
 * Asked for by BitBrowser's "Report this world" (the orchestrator, 2026-12-16), which opens `/report/?world=<address>`.
 */
import { DEFAULT_RELAYS, fetchManifest, latestAddressable, WORLD_KIND, type EventTemplate, type Manifest, type NostrEvent } from "@nswp/core";

export const REPORT_KIND = 1984;
/** BitRelay, BitBlocks' own relay, where the operators read reports first. */
export const BITRELAY = "wss://relay.bitblocks.network";
/** The most a report's own words may be. */
export const REPORT_WORDS_MOST = 1000;

/** NIP-56's report types, each in the words a visitor picks it by. */
export const REASONS = [
  { type: "nudity", label: "Nudity or sexual content" },
  { type: "malware", label: "Malware, or a scam" },
  { type: "profanity", label: "Hateful or abusive words" },
  { type: "illegal", label: "Something illegal" },
  { type: "spam", label: "Spam" },
  { type: "impersonation", label: "Pretending to be someone else" },
  { type: "other", label: "Something else" },
] as const;
export type ReasonType = (typeof REASONS)[number]["type"];
export const isReason = (t: unknown): t is ReasonType => REASONS.some((r) => r.type === t);

/** What a report is about: the world's publisher, and its announcement where one was found. */
export interface ReportTarget {
  /** The world's address, as an https origin. */
  origin: string;
  /** Its publisher's key, as its own site's manifest names it. */
  pubkey: string;
  /** Its announcement's coordinate, `37300:<pubkey>:<d>`. */
  coordinate: string;
  /** Its latest announcement's id, where a relay had it. */
  eventId: string | null;
  /** The world's own title, where its announcement says. */
  title: string | null;
}

/** The address a page was asked to report: an https origin, or null for anything else. */
export function worldAddress(raw: string | null): string | null {
  if (!raw || raw.length > 2000) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.origin : null;
  } catch {
    return null;
  }
}

/**
 * The publisher and announcement a site's own manifest names for this origin: the world whose entry is at it, and
 * the publisher that lists that world. Null where the manifest names none.
 */
export function targetIn(manifest: Manifest, origin: string): { pubkey: string; d: string } | null {
  for (const [d, w] of Object.entries(manifest.worlds ?? {})) {
    let at: string | null = null;
    try {
      at = new URL(w.entry.url, origin).origin;
    } catch {
      at = null;
    }
    if (at !== origin) continue;
    const pubkey = Object.entries(manifest.publishers ?? {}).find(([, p]) => p.worlds.includes(d))?.[0];
    if (pubkey && /^[0-9a-f]{64}$/.test(pubkey)) return { pubkey, d };
  }
  return null;
}

/** Find what a report about `origin` names: its manifest's publisher, and its announcement from relays. */
export async function findTarget(
  origin: string,
  relays: string[],
  query: (relays: string[], filter: object, ms: number) => Promise<{ events: NostrEvent[] }>,
): Promise<ReportTarget | null> {
  const m = await fetchManifest(origin).catch(() => null);
  const named = m?.manifest ? targetIn(m.manifest, origin) : null;
  if (!named) return null;
  const coordinate = `${WORLD_KIND}:${named.pubkey}:${named.d}`;
  let eventId: string | null = null;
  let title: string | null = null;
  try {
    const got = await query(relays, { kinds: [WORLD_KIND], authors: [named.pubkey], "#d": [named.d] }, 5000);
    const latest = latestAddressable(got.events.filter((e) => e.pubkey === named.pubkey && e.kind === WORLD_KIND))[0];
    if (latest) {
      eventId = latest.id;
      title = latest.tags.find((t) => t[0] === "title")?.[1]?.slice(0, 120) ?? null;
    }
  } catch {
    /* reported by its publisher and coordinate alone */
  }
  return { origin, pubkey: named.pubkey, coordinate, eventId, title };
}

/** The report, unsigned (NIP-56): the type on the publisher's `p` and on the announcement's `e`, its words as content. */
export function buildReport(target: ReportTarget, reason: ReasonType, words: string, now: number = Date.now()): EventTemplate {
  const tags: string[][] = [["p", target.pubkey, reason]];
  if (target.eventId) tags.push(["e", target.eventId, reason]);
  tags.push(["a", target.coordinate], ["r", `${target.origin}/`]);
  return { kind: REPORT_KIND, created_at: Math.floor(now / 1000), tags, content: words.trim().slice(0, REPORT_WORDS_MOST) };
}

/** Where a report goes: BitRelay first, then a few public relays and the visitor's own, each once. */
export function reportRelays(own: readonly string[]): string[] {
  return [...new Set([BITRELAY, ...DEFAULT_RELAYS, ...own.filter((r) => /^wss:\/\//.test(r))])].slice(0, 8);
}
