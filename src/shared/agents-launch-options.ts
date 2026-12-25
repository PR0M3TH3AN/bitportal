// Shared by the native XR picker and the web conversation form.
import { modelName } from "../agents/continuation.js";
import { RESOURCES_FRESH_MS } from "./agent-compute.js";
import type { Agents, HostView } from "./agents.js";

export type Choice = [value: string, label: string];
export type Provider = "codex" | "claude";
export type Permission = "plan" | "ask" | "edits";
export const providers: Choice[] = [["codex", "Codex"], ["claude", "Claude Code"]];
export const permissions = (kind: string): Choice[] => [
  ["ask", kind === "claude" ? "Ask before acting" : "Ask before untrusted commands"],
  ...(kind === "claude" ? [["plan", "Plan only"] as Choice] : []),
  ["edits", kind === "claude" ? "Allow file edits" : "Ask when Codex requests approval"],
];

/** Who takes over when this one lets go, and what the button for it says. */
export const otherOf = (kind: string): Provider => kind === "claude" ? "codex" : "claude";
export const nameOf = (kind: string) => kind === "claude" ? "Claude" : "Codex";
export const letGoOn = (kind: string) => `Let ${nameOf(kind)} go on`;
/**
 * The whole of what the new thread doesn't have, said before it starts. The copy is made from the project's own folder
 * (nswp-agents makeWorktree), so a chat that worked in a folder or on a branch of its own leaves its commits behind too.
 */
export const STAYS = "It starts in a fresh copy of the project, from the last commit in the project’s folder. Unsaved files stay behind, and so does work committed on any other branch.";

/** The project a thread's folder belongs to: that very folder, or the nearest one around it. "" where none is offered. */
export function projectOf(folder: string | undefined, choices: Choice[]) {
  if (!folder) return "";
  return choices.map(([path]) => path).filter(path => folder === path || folder.startsWith(path.replace(/\/$/, "") + "/"))
    .sort((a, b) => b.length - a.length)[0] ?? "";
}

export function projects(view?: HostView): Choice[] {
  const byPath = new Map<string, string>();
  for (const { name, folder } of view?.resources?.projects ?? view?.resources?.repos ?? []) {
    if (folder && folder.trim() === folder && !/[\u0000-\u001f\u007f]/.test(folder)) byPath.set(folder, name);
  }
  const rows = [...byPath];
  return rows.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))
    .map(([folder, name]) => [folder, rows.some(([other, n]) => other !== folder && n === name) ? name + " · " + folder : name]);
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
