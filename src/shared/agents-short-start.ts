/**
 * What stands in New thread before anybody has chosen anything, and the one line that says all of it: the same on the
 * page, in the headset's panel and in its plain chat. It only reads the lists every device has; nothing starts here.
 */
import { effortWords, type BeforeStart } from "./agents-before-start.js";
import { nameOf, notAnswering, projects, PROJECTS_FIRST, providers, usedAt, within, type Permission, type Project, type Provider } from "./agents-launch-options.js";
import type { HostView } from "./agents.js";

/** A project on one of their computers. */
export interface Place extends Project { host: string }
/** What was used last on each computer, as it was when the list was opened: rows never move under a finger. */
export interface Used { at: Map<string, { folder: string; at: number }[]>; copies: Map<string, string[]> }

/** The projects of all their computers, those used last first. A computer's name stands beside a project only where another has one of that name, or where it isn't answering. */
export function everywhere(views: readonly HostView[], used: Used): Place[] {
  const top = views.flatMap((v) => (used.at.get(v.host.pubkey) ?? []).map((p) => ({ ...p, host: v.host.pubkey }))).sort((a, b) => b.at - a.at).slice(0, PROJECTS_FIRST);
  const rank = (p: { host: string; folder: string }) => top.findIndex((t) => t.host === p.host && t.folder === p.folder);
  const all = views.flatMap((v) => {
    const host = v.host.pubkey;
    return projects(v, top.filter((t) => t.host === host).map((t) => t.folder), used.copies.get(host) ?? []).map((p) => ({ ...p, host, v }));
  });
  const on = new Map<string, Set<string>>();
  for (const p of all) on.set(p.name, (on.get(p.name) ?? new Set()).add(p.host));
  const order = ["first", "rest", "copy"];
  // Working copies keep the order of their own computer.
  return all.map(({ v, ...p }) => ({ ...p, label: p.label + (on.get(p.name)!.size > 1 || v.silent ? " · " + nameOf(v, views) : "") + notAnswering(v) }))
    .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || (a.group === "first" ? rank(a) - rank(b) : a.group === "rest" ? a.label.localeCompare(b.label) : 0));
}

/** The project a chat's folder belongs to: also from a working copy of it, and from the copy BitAgents made for the chat ("worktrees/Cathedral-1a2b3c4d"). Undefined where that can't be told. */
export function projectOf(view: HostView, folder: string): { name: string; folder: string } | undefined {
  const all: { name: string; folder: string; of?: string }[] = view.resources?.projects ?? view.resources?.repos ?? [];
  const named = (name: string) => { const found = all.filter((p) => !p.of && p.name === name); return found.length === 1 ? found[0] : undefined; };
  const own = all.filter((p) => within(folder, p.folder)).sort((a, b) => b.folder.length - a.folder.length)[0];
  if (own) return own.of ? named(own.of) : own;
  const made = /[\\/]worktrees[\\/]([^\\/]+)-[0-9a-f]{8}(?:[\\/]|$)/.exec(folder)?.[1];
  return made ? named(made) : undefined;
}
/** Who answered in the last chat of that project there. */
export function lastAgent(view: HostView | undefined, folder: string): Provider | undefined {
  let last: { kind: Provider; updated: number } | undefined;
  for (const s of view?.state?.sessions ?? [])
    if ((s.kind === "claude" || s.kind === "codex") && (!last || s.updated > last.updated) && (within(s.folder, folder) || projectOf(view!, s.folder)?.folder === folder)) last = s;
  return last?.kind;
}

/** Who answered in their last chat, whichever project and computer it was in. */
export function lastAnywhere(views: readonly HostView[]): Provider | undefined {
  let last: { kind: Provider; updated: number } | undefined;
  for (const v of views) for (const s of v.state?.sessions ?? []) if ((s.kind === "claude" || s.kind === "codex") && (!last || s.updated > last.updated)) last = s;
  return last?.kind;
}
export const awake = (v: HostView): boolean => !v.silent && !v.trouble;
/** They have no chat at all, and every computer that is awake has said so: which agent it is to be is theirs to say. */
export const noChatYet = (views: readonly HostView[]): boolean => views.some(awake) && views.every((v) => !awake(v) || !!v.state) && !lastAnywhere(views);
/** Start doesn't count for so long after what it would do has changed by itself. */
export const STEADY_MS = 500;
/** Its list is still to come. One that says nothing counts as silent after a while. */
const stillToCome = (v: HostView): boolean => awake(v) && !v.outdated && !v.noCompute && !v.resources;
/**
 * The project, computer and agent that stand there beforehand: those of the chat they came from, else the project used last,
 * on whichever computer. Where that computer isn't answering, another that is awake and has a project of that name; for
 * the one used last, else the last on one that is awake. Null while a list that could change it is still to come, and
 * where there is nothing to go by. `only`: the one computer they are looking at. `instead`: the computer it would have been, had it answered.
 */
export function beforehand(views: readonly HostView[], o: { chat?: { host: string; folder: string; kind: string }; only?: string } = {}): { host: string; folder: string; kind?: Provider; instead?: string } | null {
  const here = views.filter((v) => !o.only || v.host.pubkey === o.only);
  const last = here.flatMap((v) => (usedAt(v) ?? []).map((p) => ({ ...p, v }))).sort((a, b) => b.at - a.at);
  /** The same project on another computer that is awake: where it was used last, else the only one that has it. */
  const elsewhere = (name: string, not: HostView) => {
    const all = here.filter((v) => v !== not && awake(v)).flatMap((v) => projects(v).filter((p) => !p.of && p.name === name).map((p) => ({ folder: p.folder, v })));
    return all.length < 2 ? all[0] : last.find((p) => all.some((a) => a.v === p.v && a.folder === p.folder));
  };
  const put = (v: HostView, folder: string, kind = lastAgent(v, folder) ?? lastAnywhere(views), not?: HostView) => ({ host: v.host.pubkey, folder, ...(kind ? { kind } : {}), ...(not ? { instead: not.host.pubkey } : {}) });
  const from = o.chat && here.find((v) => v.host.pubkey === o.chat!.host);
  if (from) {
    if (stillToCome(from)) return null;
    const kind = o.chat!.kind === "claude" ? "claude" : "codex", project = projectOf(from, o.chat!.folder);
    if (project) {
      const other = awake(from) ? undefined : elsewhere(project.name, from);
      return other ? put(other.v, other.folder, kind, from) : put(from, project.folder, kind);
    }
  }
  if (here.some(stillToCome) || !last.length) return null;
  const first = last[0]!, name = projectOf(first.v, first.folder)?.name;
  const same = awake(first.v) || !name ? undefined : elsewhere(name, first.v), other = same ?? (awake(first.v) ? undefined : last.find((p) => awake(p.v)));
  // The same project elsewhere keeps the agent of its last chat.
  return other ? put(other.v, other.folder, same && lastAgent(first.v, first.folder), first.v) : put(first.v, first.folder);
}

const count = (n: number, one: string) => n.toLocaleString() + " " + one + (n === 1 ? "" : "s");
/** Which state of the project it begins from, in a few words: whatever isn't the newest is said. */
function version(before: BeforeStart | null | undefined, main: boolean, now: number): string {
  if (main) return "newest version";
  const f = before?.from, m = f?.main;
  if (!f || !m) return "this folder's last commit";
  const said = [...(f.branch === m.name ? [] : [f.branch ? "branch " + f.branch : "a fixed commit"]), ...(m.behind ? [count(m.behind, "commit") + " older"] : []), ...(m.own ? [count(m.own, "commit") + " of its own"] : [])];
  return said.join(", ") || (now - m.fetched < 86400 && m.own !== null ? "newest version" : "this folder's last commit");
}
/** What it may do without asking: always said. */
const MAY: Record<Provider, Record<Permission, string>> = {
  codex: { ask: "asks before untrusted commands", plan: "plans only", edits: "asks when Codex requests approval" },
  claude: { ask: "asks before acting", plan: "plans only", edits: "may edit files without asking" },
};
/**
 * "laptop · Codex · newest version · asks before untrusted commands". It names all that Start will do and leaves out nothing
 * that differs from the ordinary. `main`: it begins from the newest main, fetched at Start.
 * `instead`: the computer this one steps in for.
 */
export function startLine(o: { machine: string; instead?: string; kind: Provider; model?: string; effort?: string; before?: BeforeStart | null; main?: boolean; folder?: string; may: Permission; now?: number }): string {
  const effort = o.effort ? effortWords(o.effort).toLowerCase() : "";
  return [o.machine + (o.instead ? ", because " + o.instead + " isn't answering" : ""), [providers.find(([k]) => k === o.kind)![1], o.model, effort && (o.model ? effort : effort + " effort")].filter(Boolean).join(", "),
    o.folder && version(o.before, !!o.main, o.now ?? Date.now() / 1000), MAY[o.kind][o.may]].filter(Boolean).join(" · ");
}
/** Said where all is ready. */
export const OWN_COPY = "The agent works in a copy of its own. Your folder stays as it is.";
/** The first choice of a model: none of ours. */
export const ownChoice = (kind: string): string => (kind === "claude" ? "Claude" : "Codex") + "'s own choice";

/** The model and effort they chose for a project, on this device alone, as nothing carries them between devices. A project stands there as a number: its folder is nobody's to read. */
export const CHOSEN_KEY = "bitportal:agents-start-choices";
const MOST_KEPT = 60;
type Kept = [project: number, model: string, effort: string];
function numberOf(words: string): number {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of words) { const c = ch.codePointAt(0)!; a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return 4294967296 * (2097151 & b) + (a >>> 0);
}
export interface ProjectFor { owner: string; host: string; folder: string; kind: string }
const mark = (p: ProjectFor) => numberOf([p.owner, p.host, p.kind, p.folder].join("\n"));
function kept(): Kept[] {
  try {
    const all: unknown = JSON.parse(localStorage.getItem(CHOSEN_KEY) ?? "[]");
    return Array.isArray(all) ? all.filter((k): k is Kept => Array.isArray(k) && typeof k[0] === "number" && typeof k[1] === "string" && k[1].length <= 80 && typeof k[2] === "string" && k[2].length <= 20) : [];
  } catch { return []; }
}
export function chosenBefore(p: ProjectFor): { model: string; effort: string } {
  const [, model = "", effort = ""] = kept().find(([k]) => k === mark(p)) ?? [];
  return { model, effort };
}
/** At a start that went well. Nothing chosen: nothing is kept. */
export function keepChosen(p: ProjectFor, model: string, effort: string): void {
  const id = mark(p), rest = kept().filter(([k]) => k !== id);
  try { localStorage.setItem(CHOSEN_KEY, JSON.stringify([...rest, ...(model || effort ? [[id, model, effort]] : [])].slice(-MOST_KEPT))); } catch { /* a browser that keeps nothing */ }
}
