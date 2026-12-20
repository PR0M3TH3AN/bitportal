import type { Choice } from "./page-actions.js";
import type { AgentSession } from "../shared/agents-format.js";

// The visible title line must be on screen and reachable, including inside scrolling or collapsed lists.
export function reachable(row: HTMLButtonElement) {
  if (!row.isConnected || row.matches(":disabled") ||
      row.closest('details:not([open]),[inert],[hidden],[aria-hidden=true],[aria-disabled=true]')) return false;
  const line = row.querySelector("span") ?? row;
  if (!line.checkVisibility?.({ visibilityProperty:true, opacityProperty:true, contentVisibilityAuto:true })) return false;
  const r = line.getBoundingClientRect();
  if (!r.width || !r.height || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) return false;
  return row.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
}

const states = { working:"Working", asks:"Needs you", idle:"Idle", stopped:"Stopped", unknown:"Unknown" };
export function threadChoices(groups: HTMLElement, expanded: boolean, toggle: HTMLButtonElement,
  active: () => boolean, session: (key: string) => AgentSession | null): Choice[] {
  if (!active()) return [];
  if (expanded) return reachable(toggle) ? [{ title:"Show thread list", detail:"In BitPortal",
    current: () => active() && reachable(toggle), open: () => toggle.click() }] : [];
  const used = new Set<string>();
  const rows: Choice[] = [];
  for (const item of groups.querySelectorAll<HTMLButtonElement>("button[data-thread], button[data-shortcut]")) {
    const key = item.dataset.thread ?? item.dataset.shortcut;
    if (!key || used.has(key) || !reachable(item)) continue;
    const s = session(key);
    if (!s) continue;
    used.add(key);
    // The host does not distinguish hand-written titles from prompts. Never export either.
    rows.push({ title: (s.kind === "codex" ? "Codex" : "Claude") + " thread " + (rows.length + 1),
      detail: states[s.state], open: () => item.click(),
      current: () => active() && groups.contains(item) && reachable(item) &&
        (item.dataset.thread ?? item.dataset.shortcut) === key && session(key) === s });
    if (rows.length === 24) break;
  }
  return rows;
}
