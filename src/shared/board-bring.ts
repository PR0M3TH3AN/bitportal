/**
 * Many requests at once, from a file: a backlog that was kept elsewhere comes onto the board as cards of their own account,
 * with one approval on BitLogin's page (its `bring`). Every card comes in as a request; nothing starts by itself.
 *
 * Nothing comes twice. A run has a number and a time, kept on this device with the file's fingerprint: the same file taken
 * again goes on with the same run, and BitLogin gives the same card the same id. What is on the board already stays away.
 */
import type { NostrEvent } from "@nswp/core";
import type { Card } from "./board.js";

export interface BringItem { title: string; area?: string; priority?: number; body?: string; checks?: string[] }
export interface BringRequest { op: "bring"; owner: string; roster: NostrEvent; run: string; at: number; items: BringItem[] }
export const MOST_BROUGHT = 2000;
const MOST_BYTES = 6 * 1024 * 1024, WEEK_S = 7 * 86400;

const line = (v: unknown, n: number): string => (typeof v === "string" ? v.replace(/[\p{Cf}\p{Cs}]/gu, "").replace(/[\s\p{Cc}]+/gu, " ").trim().slice(0, n).trim() : "");
const text = (v: unknown): string => (typeof v === "string" ? v.replace(/[\p{Cf}\p{Cs}]/gu, "").replace(/[^\P{Cc}\n\r\t]/gu, "").trim() : "");
const keyOf = (area: string | undefined, title: string): string => `${area || "general"}\n${title.toLowerCase()}`;

/** A file's requests: `{items: [{title, area, priority, body, checks}]}`. Throws, in words for them, where it can't be used. */
export function readList(raw: string): BringItem[] {
  let all: unknown;
  try { all = (JSON.parse(raw) as { items?: unknown } | null)?.items; } catch { throw new Error("This file isn't a list of requests."); }
  if (!Array.isArray(all) || !all.length) throw new Error("This file isn't a list of requests.");
  const seen = new Set<string>(), items = all.map((v, i): BringItem => {
    const r = (v && typeof v === "object" ? v : {}) as Record<string, unknown>, title = line(r.title, 160), area = line(r.area, 40), body = text(r.body);
    if (!title) throw new Error(`Request ${i + 1} in this file has no title.`);
    if (area && !/^[A-Za-z0-9][\w .+-]*$/.test(area)) throw new Error(`“${area}” can't be a project's name: letters, digits, spaces, . _ + -`);
    if (body.length > 4000) throw new Error(`“${title}” is too long: at most 4,000 characters.`);
    if (seen.has(keyOf(area, title))) throw new Error(`“${title}” is in this file twice.`);
    seen.add(keyOf(area, title));
    const checks = (Array.isArray(r.checks) ? r.checks : []).map((c) => line(c, 300)).filter(Boolean).slice(0, 12);
    return { title, ...(area ? { area } : {}), ...([0, 1, 2, 3].includes(r.priority as number) ? { priority: r.priority as number } : {}), ...(body ? { body } : {}), ...(checks.length ? { checks } : {}) };
  });
  if (items.length > MOST_BROUGHT) throw new Error(`This file has ${items.length.toLocaleString("en-US")} requests. At most ${MOST_BROUGHT.toLocaleString("en-US")} go at once.`);
  if (new TextEncoder().encode(JSON.stringify(items)).length > MOST_BYTES) throw new Error("This file is too large: at most 6 MB.");
  return items;
}
/** Those that aren't on the board yet, by project and title. */
export function notThere(items: readonly BringItem[], cards: readonly Card[]): BringItem[] {
  const has = new Set(cards.map((c) => keyOf(c.project, c.title)));
  return items.filter((i) => !has.has(keyOf(i.area, i.title)));
}
/** How many of each project, the most first. */
export function byProject(items: readonly BringItem[]): [string, number][] {
  const n = new Map<string, number>();
  for (const i of items) n.set(i.area ?? "", (n.get(i.area ?? "") ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export interface Run { owner: string; file: string; run: string; at: number }
const RUN_KEY = "bitportal:agents-board-bring";
const hex = (b: Uint8Array): string => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
/** This file's run on this device: the one begun before, as long as it may still go on, or a new one. */
export async function runFor(owner: string, items: readonly BringItem[], rosterAt: number, storage: Pick<Storage, "getItem" | "setItem">, now: number): Promise<Run> {
  const file = hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(items)))));
  try {
    const was = JSON.parse(storage.getItem(RUN_KEY) ?? "null") as Run | null;
    // An hour less than BitLogin allows: it may stay open for a while.
    if (was && was.owner === owner && was.file === file && /^[0-9a-f]{32}$/.test(was.run) && Number.isSafeInteger(was.at) && was.at >= rosterAt && was.at <= now && now - was.at < WEEK_S - 3600) return was;
  } catch { /* a new one */ }
  const run: Run = { owner, file, run: hex(crypto.getRandomValues(new Uint8Array(16))), at: Math.max(now, rosterAt) };
  // Without it a second try in this page still knows its run. After a reload the board itself says what is there.
  try { storage.setItem(RUN_KEY, JSON.stringify(run)); } catch { /* as said */ }
  return run;
}

export interface Brought {
  /** On the board now, or there before, or taken away by them since. */
  done: number;
  /** Still to go, unchanged and in order. */
  left: BringItem[];
  refused: BringItem[];
  /** How it ended, in words. "" where all went through. */
  why: string;
}
const WHY: Record<string, string> = {
  room: "Your space on BitRelay is full.",
  today: "BitRelay takes no more from you today. Go on tomorrow.",
  closed: "You stopped it.",
  refused: "BitRelay didn't take them.",
};
const BROKE = "It broke off, or BitLogin wasn't answered. Go on whenever you like: nothing comes twice.";
/** BitLogin's answer to one press, read against what was sent. An answer that doesn't fit counts as none. */
export function readBrought(sent: readonly BringItem[], answer: unknown): Brought {
  const a = answer as { results?: unknown; stopped?: unknown } | null, results = a?.results;
  if (!Array.isArray(results) || results.length !== sent.length) return { done: 0, left: [...sent], refused: [], why: BROKE };
  const how = results.map((r) => String((r as { status?: unknown } | null)?.status)), of = (...names: string[]): BringItem[] => sent.filter((_, i) => names.includes(how[i]!));
  const done = of("stored", "there", "removed").length, refused = of("rejected"), left = sent.filter((_, i) => !["stored", "there", "removed", "rejected"].includes(how[i]!));
  return { done, left, refused, why: typeof a!.stopped === "string" ? WHY[a!.stopped] ?? BROKE : left.length ? BROKE : "" };
}
