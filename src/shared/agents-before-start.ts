/**
 * What a computer says of one project before a thread is started there (nswp-agents D427): the commit it begins from, and with
 * how much effort Codex works there. A computer with an older BitAgents says nothing of it, and then nothing is shown.
 */
import { ago } from "./agent-time.js";
import type { Choice } from "./agents-launch-options.js";

export interface BeforeStart {
  /** `at` in seconds. `left`: files changed there and not committed. `main`: the remote's main line, as that computer last fetched it. */
  from?: { at: number; branch: string; left: number; main?: { name: string; behind: number; fetched: number } };
  codex?: { model: string; effort: string; models: { id: string; name: string; effort: string; efforts: string[] }[] };
}

type Bag = Record<string, unknown>;
const bag = (v: unknown): Bag => (v && typeof v === "object" && !Array.isArray(v) ? (v as Bag) : {});
const count = (v: unknown, most = 1e11): number => (Number.isSafeInteger(v) && (v as number) > 0 ? Math.min(v as number, most) : 0);
const name = (v: unknown): string => (typeof v === "string" ? v.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, " ").trim().slice(0, 80) : "");
const effort = (v: unknown): string => (typeof v === "string" && /^[a-z][a-z0-9_-]{0,19}$/.test(v) ? v : "");

/** The answer, read: null where it isn't about that folder. */
export function readBeforeStart(content: Bag, folder: string): BeforeStart | null {
  const b = bag(content.before);
  if (content.ok !== true || b.folder !== folder) return null;
  const from = bag(b.from), main = bag(from.main), codex = bag(b.codex);
  return {
    ...(count(from.at) ? { from: { at: count(from.at), branch: name(from.branch), left: count(from.left, 1e6),
      ...(name(main.name) ? { main: { name: name(main.name), behind: count(main.behind, 1e6), fetched: count(main.fetched) } } : {}) } } : {}),
    ...(name(codex.model) ? { codex: { model: name(codex.model), effort: effort(codex.effort), models: (Array.isArray(codex.models) ? codex.models : []).slice(0, 24).map(bag).filter((m) => name(m.id))
      .map((m) => ({ id: name(m.id), name: name(m.name) || name(m.id), effort: effort(m.effort), efforts: (Array.isArray(m.efforts) ? m.efforts : []).map(effort).filter(Boolean).slice(0, 12) })) } } : {}),
  };
}

const many = (n: number, one: string, more: string): string => n.toLocaleString() + " " + (n === 1 ? one : more);
const WEEK_S = 7 * 86400;
/** What the thread begins with, in a line or two; "" where that isn't known. `now` in seconds. */
export function beginsFrom(before: BeforeStart | null | undefined, now = Date.now() / 1000): string {
  const f = before?.from;
  if (!f) return "";
  const said = [`Starts from ${f.branch || "the last commit there"}, last changed ${ago(f.at, now)}${f.main?.behind ? `, ${many(f.main.behind, "commit", "commits")} behind ${f.main.name}` : ""}.`];
  if (f.main?.fetched && now - f.main.fetched > WEEK_S) said.push(`That computer last fetched ${f.main.name} ${ago(f.main.fetched, now)}.`);
  if (f.left) said.push(many(f.left, "file that is changed there and not committed doesn't", "files that are changed there and not committed don't") + " come along.");
  return said.join(" ");
}

const WORDS: Record<string, string> = { xhigh: "Extra high" };
export const effortWords = (e: string): string => WORDS[e] ?? e[0]!.toUpperCase() + e.slice(1).replace(/[-_]/g, " ");
/** The efforts to choose from for that model ("" for Codex's own): first what it works with if nothing is chosen, and whose word that is. None where the computer doesn't say. */
export function efforts(before: BeforeStart | null | undefined, model: string): Choice[] {
  const c = before?.codex, m = c?.models.find((x) => x.id === (model || c.model));
  if (!c || !m?.efforts.length) return [];
  const own = c.effort ? effortWords(c.effort) + ", from your Codex settings" : m.effort ? effortWords(m.effort) + ", as this model comes" : "As Codex is set";
  return [["", own], ...m.efforts.map((e): Choice => [e, effortWords(e)])];
}
