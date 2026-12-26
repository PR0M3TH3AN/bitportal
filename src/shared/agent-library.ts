import { isSessionId, plainWords, type AgentSession } from "./agents-format.js";
import type { HostView } from "./agents.js";
import type { Section } from "./sync.js";

export interface Group { id: string; name: string; members: string[] }
export interface Library {
  stars: string[]; pins: string[]; groups: Group[];
  /** Only the archived revision. The runner reports updates in seconds and replies in milliseconds. */
  archived?: Record<string, [number, number]>;
}
export type Seen = Record<string, number>;
export interface Entry { host: string; key: string; machine: string; s: AgentSession; offline: boolean }
export interface Folder { id: string; name: string; entries: Entry[]; group?: Group; path?: string }

const host = /^[0-9a-f]{64}\//;
const thread = (v: string) => host.test(v) && isSessionId(v.slice(65));
const refs = (list: unknown, valid = thread) =>
  Array.isArray(list) ? [...new Set<string>(list.filter(x => typeof x === "string" && valid(x)))] : [];
export function library(v?: unknown): Library {
  const data = v as Partial<Library> | undefined;
  const groups: Group[] = [];
  if (Array.isArray(data?.groups)) for (const g of data.groups) {
    const name = plainWords(g?.name, 48);
    if (name && isSessionId(g?.id) && !groups.some(x => x.id === g.id))
      groups.push({ id: g.id, name, members: refs(g.members) });
  }
  const pins = refs(data?.pins, k => thread(k) || groups.some(g => g.id === k) ||
    (k.startsWith("project/") && host.test(k.slice(8)) && k.length <= 373));
  const archived = Object.fromEntries(Object.entries(data?.archived ?? {}).filter(([key, times]) =>
    thread(key) && Array.isArray(times) && times.length === 2 && times.every(t => Number.isSafeInteger(t) && t >= 0)));
  return { stars: refs(data?.stars), pins, groups, ...(Object.keys(archived).length ? { archived } : {}) };
}

function markers(v: unknown): Seen {
  const pairs = Object.entries(v && typeof v === "object" ? v as Seen : {})
    .filter(([key, at]) => thread(key) && Number.isSafeInteger(at) && at > 0);
  return Object.fromEntries(pairs.sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 120));
}
function parse(raw: string | null) {
  try { return JSON.parse(raw || "null"); } catch { return null; }
}
function accounts(raw: string | null): Record<string, unknown> {
  const data = parse(raw);
  return Object.fromEntries(Object.entries(data && typeof data === "object" ? data : {}).filter(([k]) => /^[a-f0-9]{64}$/.test(k)));
}
// Only organizational references travel in the existing encrypted account settings.
// Keep the read positions separate so opening a thread never overwrites a group edit.
function section(name: string, clean: (data: unknown) => unknown): Section {
  return {
    name, key: "bitportal:" + name,
    pack(raw, _store, who) {
      const data = accounts(raw)[who];
      return data ? JSON.stringify(clean(data)) : null;
    },
    unpack(raw, kept, who) {
      const all = accounts(kept);
      if (raw) all[who] = clean(parse(raw));
      else delete all[who];
      return JSON.stringify(all);
    },
  };
}
export const librarySection = section("agent-library", library);
export const seenSection = section("agent-seen", markers);
export function mergeSeen(a: string, b: string) {
  const data = markers(parse(a));
  for (const [k, v] of Object.entries(markers(parse(b)))) data[k] = Math.max(data[k] || 0, v);
  return JSON.stringify(markers(data));
}
function load(s: Section, owner: string) {
  try { return accounts(localStorage.getItem(s.key))[owner]; } catch { return undefined; }
}
function save(s: Section, owner: string, value: unknown) {
  const data = JSON.stringify(value);
  if (!owner || new TextEncoder().encode(data).length > 16000) return false;
  try {
    localStorage.setItem(s.key, s.unpack!(data, localStorage.getItem(s.key), owner)!);
    return true;
  } catch { return false; }
}
export const getLibrary = (owner: string) => library(load(librarySection, owner));
export const getSeen = (owner: string) => markers(load(seenSection, owner));
export const saveLibrary = (owner: string, data: Library) => save(librarySection, owner, library(data));
export function markSeen(owner: string, key: string, at: number) {
  if (!at || !owner || !thread(key)) return false;
  const data = getSeen(owner);
  if ((data[key] || 0) >= at) return false;
  return save(seenSection, owner, markers({ ...data, [key]: at }));
}
export const unread = ({key, s}: Entry, seen: Seen) => (s.lastReply || 0) > (seen[key] || 0);
export function toggleRef(refs: string[], key: string) {
  const i = refs.indexOf(key);
  if (i >= 0) refs.splice(i, 1);
  else refs.push(key);
}
type ArchiveEntry = Pick<Entry, "key" | "s" | "offline">;
export type ArchiveAction = "Archive" | "Bring back";

/** Only a deliberate press can archive. Neither task completion nor an idle chat proves a Git push. */
export function archiveAction(data: Library, { key, s, offline }: ArchiveEntry): ArchiveAction | undefined {
  if (s.state === "asks" || s.state === "working" || !Number.isSafeInteger(s.updated) || s.updated<=0) return;
  const at = data.archived?.[key];
  // Startup announcements omit the reply timestamp until the full list arrives.
  if (at && at[0] === s.updated && (!s.lastReply || at[1] === s.lastReply)) return "Bring back";
  if (!offline && !s.unavailable && (s.state === "idle" || s.state === "stopped")) return "Archive";
}
export function setArchived(data: Library, entry: ArchiveEntry, action: ArchiveAction) {
  if (!thread(entry.key) || !entry.key.endsWith("/" + entry.s.id) || archiveAction(data, entry) !== action) return false;
  if (action === "Bring back") delete data.archived![entry.key];
  else (data.archived ??= {})[entry.key] = [entry.s.updated, entry.s.lastReply ?? 0];
  return true;
}
/** New work cancels the old choice permanently, even if a turn starts and stops in the same second. */
export function reopenActive(owner: string, views: readonly HostView[]) {
  const data=getLibrary(owner);
  if (!data.archived) return data;
  let changed=false;
  for (const v of views) {
    if (v.host.owner!==owner || v.trouble || v.silent) continue;
    for (const s of v.state?.sessions ?? []) {
      const key=v.host.pubkey+"/"+s.id, at=data.archived[key];
      if (!at || s.updated<at[0]) continue;
      if (s.state==="working" || s.state==="asks" || s.updated>at[0] || (s.lastReply??0)>at[1]) {
        delete data.archived[key];
        changed=true;
      }
    }
  }
  if (changed) {
    if (!Object.keys(data.archived).length) delete data.archived;
    saveLibrary(owner,data);
  }
  return data;
}
export function saveArchive(owner: string, entry: ArchiveEntry, action: ArchiveAction) {
  const data = getLibrary(owner);
  return setArchived(data, entry, action) && saveLibrary(owner, data);
}
/** A chat goes on as another one: what they pinned, starred or grouped goes along. */
export function carryRefs(owner: string, from: string, to: string): void {
  const data = getLibrary(owner), was = JSON.stringify(data);
  const carry = (refs: string[]) => {
    const i = refs.indexOf(from);
    if (i >= 0) refs.splice(i, 1, ...(refs.includes(to) ? [] : [to]));
  };
  for (const refs of [data.stars, data.pins, ...data.groups.map(g => g.members)]) carry(refs);
  if (data.archived) delete data.archived[to];
  if (JSON.stringify(data) !== was) saveLibrary(owner, data);
}
export function organize(entries: Entry[], data: Library, now = Date.now()) {
  const sorted = [...entries].sort((a,b) => b.s.updated - a.s.updated || a.key.localeCompare(b.key));
  const archived: Entry[] = [], ordered: Entry[] = [];
  for (const x of sorted) (archiveAction(data, x) === "Bring back" ? archived : ordered).push(x);
  const projects = new Map<string, Folder>();
  for (const item of ordered) {
    const path = item.s.folder;
    const id = "project/" + item.host + "/" + path;
    const name = path.split(/[\\/]/).filter(Boolean).pop() || "Other threads";
    if (!projects.has(id)) projects.set(id, { id, name, path, entries: [] });
    projects.get(id)!.entries.push(item);
  }
  const folders: Folder[] = data.groups.map(group => ({ id: group.id, name: group.name, group,
    entries: ordered.filter(x => group.members.includes(x.key)) }));
  folders.push(...projects.values());
  // Waiting on the visitor's answer now, the longest wait first. An offline computer's last word may be out of date.
  const needs = ordered.filter(x => x.s.state === "asks" && !x.offline).reverse();
  return {
    needs, archived,
    pinned: ordered.filter(x => data.pins.includes(x.key)),
    pinnedFolders: folders.filter(x => data.pins.includes(x.id)),
    // One they pinned stands above already: once is enough, and Recent has room for another.
    recent: ordered.filter(x => x.s.updated >= now / 1000 - 7 * 86400 && !data.pins.includes(x.key)),
    starred: ordered.filter(x => data.stars.includes(x.key)),
    folders: folders.filter(x => !data.pins.includes(x.id)),
  };
}
