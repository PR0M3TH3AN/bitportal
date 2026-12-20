/** Local hints, never a queue. A ticket contains opaque IDs and its creation
 * time only. It cannot reconstruct, publish or authorize a command. Results
 * still have to pass the normal signed-in relay and pairing checks in Agents.
 */
import { getEventHash, isHex64 } from "@nswp/core";
import type { AgentHost } from "./agent-hosts.js";
import type { AgentLine } from "./agents.js";
import type { HostResult } from "./agents-format.js";

type Route = "send" | "steer";
type Ticket = { at: number; pairing: string; target: string };
export type DeliveryStore = Pick<Storage, "length" | "key" | "getItem" | "setItem" | "removeItem">;
const prefix = "bitportal:agent-interrupted:";
const lifetime = 24 * 3600;
const limit = 32;

// Domain-separated local identifiers. This template is only hashed, never signed or sent.
function scope(h: AgentHost, id: string, at: number, session = "", route = "") {
  return getEventHash({ kind: 0, pubkey: h.owner, created_at: at, tags: [],
    content: JSON.stringify(["bitportal:interrupted:v1", h.pubkey, h.addedAt, id, session, route]) });
}
function read(store: DeliveryStore, id: string, now: number): Ticket | null {
  if (!isHex64(id)) return null;
  const raw = store.getItem(prefix + id);
  if (!raw || raw.length > 256) return null;
  try {
    const t = JSON.parse(raw);
    if (t && Number.isSafeInteger(t.at) && t.at <= now && now - t.at < lifetime &&
        isHex64(t.pairing) && isHex64(t.target)) return t;
  } catch { /* not one of our tickets */ }
  return null;
}
function browserStore(): DeliveryStore | null {
  try { return localStorage; } catch { return null; }
}

export function interruptedSends(now: () => number, store = browserStore()) {
  // One key per request. Two open tabs cannot overwrite one another's list.
  const pending = new Map<string, Ticket>();
  const outcomes = new Map<string, { result: HostResult; at: number }>();
  const visible = new Map<string, { host: AgentHost; session: string; route: Route }>();
  const remove = (id: string) => {
    try { store?.removeItem(prefix + id); } catch { /* expires even in read-only storage */ }
  };
  function scan() {
    if (!store) return [];
    const ids: string[] = [];
    const rows: [string, Ticket][] = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key?.startsWith(prefix)) ids.push(key.slice(prefix.length));
    }
    for (const id of ids) {
      const t = read(store, id, now());
      if (t) rows.push([id, t]);
      else remove(id);
    }
    rows.sort((a,b) => b[1].at - a[1].at);
    for (const [id] of rows.slice(limit)) remove(id);
    return rows.slice(0, limit);
  }
  function reset() {
    visible.clear();
    outcomes.clear();
    pending.clear();
  }
  function restore() {
    reset();
    try { for (const [id,t] of scan()) pending.set(id,t); } catch { /* storage is optional */ }
  }
  function remember(host: AgentHost, session: string, route: Route, id: string) {
    if (!store) return false;
    try {
      const at = now();
      const rows = scan();
      store.setItem(prefix + id, JSON.stringify({ at, pairing: scope(host,id,at),
        target: scope(host,id,at,session,route) }));
      if (rows.length === limit) remove(rows.at(-1)![0]);
      return true;
    } catch { return false; }
  }
  function matches(route: Route, result: HostResult) {
    if (result.delivery === "steered") return result.ok && route === "steer";
    if (result.delivery === "queued") return result.ok && route === "send";
    return true;
  }
  function open(host: AgentHost, session: string) {
    for (const [id,t] of pending) {
      if (now() - t.at >= lifetime || t.pairing !== scope(host,id,t.at)) continue;
      for (const route of ["send","steer"] as const) {
        if (t.target !== scope(host,id,t.at,session,route)) continue;
        visible.set(id, {host,session,route});
        const receipt = outcomes.get(id);
        if (receipt && matches(route,receipt.result) && receipt.result.delivery !== "unknown") remove(id);
      }
    }
  }
  /** Only call for a verified result, bound by the host to this exact command ID.
   * It can arrive before the user opens the thread. Never resolve by text. */
  function receive(host: AgentHost, id: string, result: HostResult, at: number) {
    const t = pending.get(id);
    if (!t || now() - t.at >= lifetime || t.pairing !== scope(host,id,t.at)) return false;
    const previous = outcomes.get(id);
    if (previous && (previous.at > at || ["completed","failed","stopped"].includes(previous.result.delivery) ||
        (previous.result.delivery !== "unknown" && result.delivery === "unknown"))) return false;
    const shown = visible.get(id);
    if (shown && !matches(shown.route,result)) return false;
    outcomes.set(id, { result, at });
    if (shown && result.delivery !== "unknown") remove(id);
    return !!shown;
  }
  function notes(host: AgentHost, session: string): AgentLine[] {
    const rows: AgentLine[] = [];
    for (const [id,v] of visible) {
      const t = pending.get(id)!;
      if (v.session !== session || v.host.owner !== host.owner || v.host.pubkey !== host.pubkey ||
          v.host.addedAt !== host.addedAt || now() - t.at >= lifetime) continue;
      const result = outcomes.get(id)?.result;
      const verified = result && matches(v.route,result) ? result : undefined;
      const status = !verified || verified.delivery === "unknown" ? "Delivery uncertain. Check the conversation before retrying." :
        !verified.ok ? "The computer reported a failure. Check the conversation before retrying." :
        verified.delivery === "steered" ? "Steered into the active turn." :
        verified.delivery === "queued" ? "Queue accepted on your computer." :
        verified.delivery === "completed" ? "Turn completed." :
        verified.delivery === "started" ? "Turn started." : "Your computer acknowledged the request.";
      rows.push({key:"interrupted-"+id, who:"note", at:t.at,
        text:(v.route === "steer" ? "Earlier Steer request · " : "Earlier send · ") + status});
    }
    return rows.reverse();
  }
  return { restore, reset, remember, open, receive, remove, notes, hasNotes: () => visible.size > 0 };
}
