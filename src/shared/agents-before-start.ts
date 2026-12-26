/**
 * What a computer says of one project before a thread is started there (nswp-agents D427): the commit it begins from, and with
 * how much effort Codex works there. A computer with an older BitAgents says nothing of it, and then nothing is shown.
 */
import { ago, dayOf, messageClock } from "./agent-time.js";
import type { Choice } from "./agents-launch-options.js";

export interface BeforeStart {
  /** `at` in seconds. `branch`: "" where the folder stands on a fixed commit. `left`: files changed there and not committed. `main`: the remote's
   *  main line, as that computer last fetched it; `own`: commits that only the folder has, null where the computer can't begin from main yet (D428). */
  from?: { at: number; branch: string; left: number; main?: { name: string; behind: number; own: number | null; fetched: number } };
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
      ...(name(main.name) ? { main: { name: name(main.name), behind: count(main.behind, 1e6), own: Number.isSafeInteger(main.own) ? count(main.own, 1e6) : null, fetched: count(main.fetched) } } : {}) } } : {}),
    ...(name(codex.model) ? { codex: { model: name(codex.model), effort: effort(codex.effort), models: (Array.isArray(codex.models) ? codex.models : []).slice(0, 24).map(bag).filter((m) => name(m.id))
      .map((m) => ({ id: name(m.id), name: name(m.name) || name(m.id), effort: effort(m.effort), efforts: (Array.isArray(m.efforts) ? m.efforts : []).map(effort).filter(Boolean).slice(0, 12) })) } } : {}),
  };
}

const many = (n: number, one: string, more: string): string => n.toLocaleString() + " " + (n === 1 ? one : more);
const WEEK_S = 7 * 86400;
/** What the folder itself stands on, in a line or two; "" where that isn't known. `now` in seconds. */
export function beginsFrom(before: BeforeStart | null | undefined, now = Date.now() / 1000): string {
  const f = before?.from;
  if (!f) return "";
  const said = [`Starts from ${f.branch || "the last commit there"}, last changed ${ago(f.at, now)}${f.main?.behind ? `, ${many(f.main.behind, "commit", "commits")} behind ${f.main.name}` : ""}.`];
  if (f.main?.fetched && now - f.main.fetched > WEEK_S) said.push(`That computer last fetched ${f.main.name} ${ago(f.main.fetched, now)}.`);
  return said.join(" ");
}

/** What the person has there that no new thread sees. `choice`: there are two beginnings, and neither brings it along. `brief`: under the one line, where no choice is in sight. */
export function leftBehind(before: BeforeStart | null | undefined, choice: boolean, machine: string, brief = false): string {
  const n = before?.from?.left, on = " on " + machine;
  if (n && brief) return n === 1 ? "1 changed file" + on + " isn't committed. It doesn't come along." : n.toLocaleString() + " changed files" + on + " aren't committed. They don't come along.";
  if (n && choice) return n === 1 ? "1 changed file" + on + " isn't committed. It doesn't come along, whichever you choose." : n.toLocaleString() + " changed files" + on + " aren't committed. They don't come along, whichever you choose.";
  return !n ? "" : n === 1 ? "1 changed file in this folder isn't committed. This chat won't see it." : n.toLocaleString() + " changed files in this folder aren't committed. This chat won't see them.";
}

const DAY_S = 86400;
const longAgo = (fetched: number, now: number): boolean => now - fetched >= DAY_S;
/**
 * What a thread can begin from, where the two differ or that can't be told because main was last fetched long ago: "main" for
 * the newest, "" for the folder's own last commit; each says how it stands to the other. The first is chosen beforehand: the newest only where the folder stands on main with
 * no commit of its own, and is behind or was last fetched more than a day ago. A folder on another branch, or on a fixed
 * commit, was put there on purpose.
 */
export function beginnings(before: BeforeStart | null | undefined, now = Date.now() / 1000): Choice[] {
  const f = before?.from, m = f?.main;
  if (!f || !m || m.own === null || (!m.behind && !m.own && !longAgo(m.fetched, now))) return [];
  const newest: Choice = ["main", `Newest version (${m.name})` + (m.behind ? ` · ${many(m.behind, "commit", "commits")} newer than this folder` : "")];
  const own: Choice = ["", `This folder's last commit (${f.branch || "not on a branch"})` +
    (m.own ? ` · ${many(m.own, "commit", "commits")} of its own` : m.behind ? ` · ${many(m.behind, "commit", "commits")} older` : "")];
  return !m.own && f.branch === m.name ? [newest, own] : [own, newest];
}
/** Under the newest main, where that computer hasn't looked for a day: why it is offered, or why the number may be too small. Else "". */
export function lastFetched(before: BeforeStart | null | undefined, now = Date.now() / 1000): string {
  const m = before?.from?.main;
  return !m || !longAgo(m.fetched, now) ? "" : (m.fetched ? `Last fetched ${ago(m.fetched, now)}. ` : "") + "There may be newer work.";
}
/** Said in the thread where the newest main was wanted and couldn't be fetched; else "". */
export function startedFrom(content: Bag, now = Date.now() / 1000): string {
  const b = bag(content.begins), at = count(b.fetched), time = messageClock(at);
  if (b.newest !== false || !name(b.name)) return "";
  const today = new Date(at * 1000).toDateString() === new Date(now * 1000).toDateString();
  return (time ? `Started from the version fetched ${today ? "today" : "on " + dayOf(at)} at ${time}.` : "Started from the last version that computer has.") + " A newer one couldn't be fetched.";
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
