// Shared by the native XR picker and the web conversation form.
import { modelName } from "../agents/continuation.js";
import { RESOURCES_FRESH_MS } from "./agent-compute.js";
import type { Agents, HostView } from "./agents.js";

export type Choice = [value: string, label: string, group?: string];
/** A folder a thread can start in. `first`: used last. `copy`: a working copy of another one. */
export interface Project { folder: string; name: string; label: string; group: "first" | "rest" | "copy"; of?: string }
export type Provider = "codex" | "claude";
export type Permission = "plan" | "ask" | "edits";
export const providers: Choice[] = [["codex", "Codex"], ["claude", "Claude Code"]];
export const permissions = (kind: string): Choice[] => [
  ["ask", kind === "claude" ? "Ask before acting" : "Ask before untrusted commands"],
  ...(kind === "claude" ? [["plan", "Plan only"] as Choice] : []),
  ["edits", kind === "claude" ? "Allow file edits" : "Ask when Codex requests approval"],
];

/** How many of those used last stand first: a page of the headset's list. */
export const PROJECTS_FIRST = 6;
export const within = (folder: string, project: string): boolean => folder === project || (folder.startsWith(project) && /[\\/]/.test(folder[project.length]!));
/** A computer's name, and a piece of its key only where another of theirs has the same one. */
export const nameOf = (v: HostView, all: readonly HostView[]): string =>
  v.host.name + (all.some((w) => w.host.pubkey !== v.host.pubkey && w.host.owner === v.host.owner && w.host.name === v.host.name) ? " · " + v.host.pubkey.slice(-8) : "");

/**
 * The folders on that computer that chats were in last, the newest first. Ask once for a list that is open and keep it: an
 * order that follows every answer would move the rows under a finger. Null while nothing says it. A chat in a working copy
 * counts for the project it is a copy of, and the copy itself never stands here.
 */
export const usedLast = (view?: HostView): string[] | null => usedAt(view)?.slice(0, PROJECTS_FIRST).map((p) => p.folder) ?? null;
/** All of them, each with when that was, in seconds. */
export function usedAt(view?: HostView): { folder: string; at: number }[] | null {
  const all: { name: string; folder: string; used?: number; of?: string }[] | undefined = view?.resources?.projects ?? view?.resources?.repos, sessions = view?.state?.sessions;
  if (!all || (!sessions && !view?.resources?.projects?.some((p) => p.used))) return null;
  const own = (p: { folder: string; used?: number }) => Math.max(p.used ?? 0, ...(sessions ?? []).filter((s) => within(s.folder, p.folder)).map((s) => s.updated));
  const repos = all.filter((p) => !p.of);
  // By its name, as the computer gives it. Two projects of that name: it can't be told whose copy it is, so it counts for neither.
  const alone = (p: { name: string }) => repos.filter((r) => r.name === p.name).length === 1;
  const copies = (p: { name: string }) => (alone(p) ? all.filter((c) => c.of === p.name) : []);
  // Every chat begun here works in a copy made for it, which stands in no list.
  const made = (p: { name: string }) => (alone(p) ? (sessions ?? []).filter((s) => madeFor(s.folder) === p.name && !all.some((l) => within(s.folder, l.folder))).map((s) => s.updated) : []);
  return repos.map((p) => ({ folder: p.folder, at: Math.max(own(p), ...copies(p).map(own), ...made(p)) })).filter((p) => p.at > 0).sort((a, b) => b.at - a.at);
}
/** The project's name in the folder of a copy BitAgents made for a chat ("worktrees/Cathedral-1a2b3c4d"), or undefined for any other folder. */
export const madeFor = (folder: string): string | undefined => /[\\/]worktrees[\\/]([^\\/]+)-[0-9a-f]{8}(?:[\\/]|$)/.exec(folder)?.[1];
/** The working copies there that chats were in, the newest first; asked and kept like `usedLast`. */
export function copiesLast(view?: HostView): string[] | null {
  const all = view?.resources?.projects, sessions = view?.state?.sessions;
  if (!all || !sessions) return null;
  return all.filter((p) => p.of).map((p) => ({ folder: p.folder, at: Math.max(0, ...sessions.filter((s) => within(s.folder, p.folder)).map((s) => s.updated)) }))
    .filter((p) => p.at > 0).sort((a, b) => b.at - a.at).map((p) => p.folder);
}
/** What New thread offers on that computer: `first` as `usedLast` gave it, then its projects by name, then working copies, those `copies` names before the others. */
export function projects(view?: HostView, first: readonly string[] = [], copies: readonly string[] = []): Project[] {
  const byPath = new Map<string, { name: string; of?: string }>();
  for (const { folder, ...p } of (view?.resources?.projects ?? view?.resources?.repos ?? []) as { name: string; folder: string; of?: string }[]) {
    if (folder && folder.trim() === folder && !/[\u0000-\u001f\u007f]/.test(folder)) byPath.set(folder, p);
  }
  const names = [...byPath.values()].map((p) => p.name), order = ["first", "rest", "copy"];
  const lastIn = (folder: string) => { const i = copies.indexOf(folder); return i < 0 ? copies.length : i; };
  return [...byPath].map(([folder, { name, of }]): Project => ({ folder, name, ...(of ? { of } : {}),
    label: (names.indexOf(name) !== names.lastIndexOf(name) ? name + " · " + folder : name) + (of ? " · copy of " + of : ""),
    group: first.includes(folder) ? "first" : of ? "copy" : "rest" }))
    .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || first.indexOf(a.folder) - first.indexOf(b.folder) || lastIn(a.folder) - lastIn(b.folder) || a.label.localeCompare(b.label));
}
/** From how many folders on a search is offered. With fewer, all of them stand in the list, working copies last. */
export const SEARCH_FROM = 10;
export const NO_PROJECT = "No project by that name";
/** Those to show: where there is a search, working copies only where their own name is searched for, or where there is nothing else. */
export function matching<P extends Project>(all: P[], search: string): P[] {
  const term = search.trim().toLowerCase(), some = all.filter((p) => p.group !== "copy");
  if (!term) return some.length && all.length >= SEARCH_FROM ? some : all;
  return all.filter((p) => (p.group === "copy" ? p.name : p.label + " " + p.folder).toLowerCase().includes(term));
}
/** Working copies shown at first; the others by a press. */
export const COPIES_SHOWN = 10;
/** The one that is named exactly as they typed; else the one project a search leaves, with nothing beside it but its own working copies; or the one copy it leaves. */
export function onlyOne<P extends Project>(found: P[], search = ""): P | undefined {
  const exact = found.filter((p) => p.name.toLowerCase() === search.trim().toLowerCase()), named = exact.filter((p) => p.group !== "copy");
  if (exact.length) return named.length === 1 ? named[0] : exact.length === 1 ? exact[0] : undefined;
  const own = found.filter((p) => p.group !== "copy"), one = own.length ? own[0]! : found[0];
  return own.length > 1 || !one || found.some((p) => p !== one && !(own.length && p.of === one.name)) ? undefined : one;
}

/** Said beside a computer's name in a list, before it is chosen. */
export const notAnswering = (v: HostView): string => (v.silent ? " · not answering" : "");
export function unavailable(v: HostView, now: number) {
  if (v.trouble) return v.trouble;
  if (v.silent) return (v.host.name || "This computer") + " hasn't answered. It may be asleep or off. Wake it, then press Refresh projects.";
  if (v.outdated || v.noCompute) return "Update BitAgents on this computer to list projects.";
  if (!v.resources) return "Waiting for this computer’s projects…";
  if (!v.resourcesAt || v.resourcesAt > now || now - v.resourcesAt > RESOURCES_FRESH_MS)
    return "The project list is out of date. Refresh before starting.";
  if (v.resources.running.turns >= v.resources.most.turns) return "This computer is at its thread limit. Refresh after a turn finishes.";
  return "";
}

export function recentModels(agents: Agents, view: HostView | undefined, kind: string) {
  const known = new Set<string>();
  if (!view?.state) return known;
  for (const s of view.state.sessions) {
    if (s.kind !== kind) continue;
    const info = agents.detail?.(view.host.pubkey, s.id);
    for (const name of [info?.model, ...(info?.models ?? [])]) if (name && modelName(name)) known.add(name);
  }
  return known;
}
