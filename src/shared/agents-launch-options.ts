// Shared by the native XR picker and the web conversation form.
import { modelName } from "../agents/continuation.js";
import { RESOURCES_FRESH_MS } from "./agent-compute.js";
import type { Agents, HostView } from "./agents.js";

export type Choice = [value: string, label: string, group?: string];
/** A folder a thread can start in. `first`: used last. `copy`: a working copy of another one. */
export interface Project { folder: string; label: string; group: "first" | "rest" | "copy" }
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
/**
 * The folders on that computer that chats were in last, the newest first. Ask once for a list that is open and keep it: an
 * order that follows every answer would move the rows under a finger. Null while nothing says it. A chat in a working copy
 * counts for the project it is a copy of, and the copy itself never stands here.
 */
export function usedLast(view?: HostView): string[] | null {
  const all: { name: string; folder: string; used?: number; of?: string }[] | undefined = view?.resources?.projects ?? view?.resources?.repos, sessions = view?.state?.sessions;
  if (!all || (!sessions && !view?.resources?.projects?.some((p) => p.used))) return null;
  const within = (folder: string, project: string) => folder === project || (folder.startsWith(project) && /[\\/]/.test(folder[project.length]!));
  const own = (p: { folder: string; used?: number }) => Math.max(p.used ?? 0, ...(sessions ?? []).filter((s) => within(s.folder, p.folder)).map((s) => s.updated));
  const repos = all.filter((p) => !p.of);
  // By its name, as the computer gives it. Two projects of that name: it can't be told whose copy it is, so it counts for neither.
  const copies = (p: { name: string }) => (repos.filter((r) => r.name === p.name).length === 1 ? all.filter((c) => c.of === p.name) : []);
  return repos.map((p) => ({ folder: p.folder, at: Math.max(own(p), ...copies(p).map(own)) })).filter((p) => p.at > 0).sort((a, b) => b.at - a.at).slice(0, PROJECTS_FIRST).map((p) => p.folder);
}
/** What New thread offers on that computer: `first` as `usedLast` gave it, then its projects by name, then working copies. */
export function projects(view?: HostView, first: readonly string[] = []): Project[] {
  const byPath = new Map<string, { name: string; of?: string }>();
  for (const { folder, ...p } of (view?.resources?.projects ?? view?.resources?.repos ?? []) as { name: string; folder: string; of?: string }[]) {
    if (folder && folder.trim() === folder && !/[\u0000-\u001f\u007f]/.test(folder)) byPath.set(folder, p);
  }
  const names = [...byPath.values()].map((p) => p.name), order = ["first", "rest", "copy"];
  return [...byPath].map(([folder, { name, of }]): Project => ({ folder,
    label: (names.indexOf(name) !== names.lastIndexOf(name) ? name + " · " + folder : name) + (of ? " · copy of " + of : ""),
    group: first.includes(folder) ? "first" : of ? "copy" : "rest" }))
    .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || first.indexOf(a.folder) - first.indexOf(b.folder) || a.label.localeCompare(b.label));
}
/** From how many folders on a search is offered. With fewer, all of them stand in the list, working copies last. */
export const SEARCH_FROM = 8;
export const NO_PROJECT = "No project by that name";
/** Those to show: where there is a search, working copies only where they are searched for, or where there is nothing else. */
export function matching(all: Project[], search: string): Project[] {
  const term = search.trim().toLowerCase(), some = all.filter((p) => p.group !== "copy");
  if (!term) return some.length && all.length >= SEARCH_FROM ? some : all;
  return all.filter((p) => (p.label + " " + p.folder).toLowerCase().includes(term));
}
/** The one project a search leaves, with nothing beside it but its own working copies; or the one copy it leaves. */
export function onlyOne(found: Project[]): Project | undefined {
  const own = found.filter((p) => p.group !== "copy"), one = own.length ? own[0]! : found[0];
  return own.length > 1 || !one || found.some((p) => p !== one && !(own.length && p.label.endsWith(" · copy of " + one.label))) ? undefined : one;
}

export function unavailable(v: HostView, now: number) {
  if (v.trouble) return v.trouble;
  if (v.silent) return "This computer hasn't answered. Check that BitAgents is running on it, then refresh.";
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
