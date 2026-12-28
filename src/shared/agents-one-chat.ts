// A chat that changed its AI is two sessions on its computer and one conversation for the person: what was said with the
// first stands above, a line says where the other took over, and going back goes on in the same place.
import type { AgentLine, Agents } from "./agents.js";
import type { AgentSession } from "./agents-format.js";
import { copyMore, tookOver, type Kind } from "./agents-switch-words.js";

type Source = Pick<Agents, "lines" | "session" | "earlier" | "showEarlier">;
/** A line keeps its own marked copy, so that what is remembered by line (read or drawn before) is found again. */
const marked = new WeakMap<AgentLine, AgentLine>();
function mark(line: AgentLine, session: string, by: Kind, typed: boolean): AgentLine {
  const had = marked.get(line);
  if (had?.session === session && had.by === by && !!had.typed === typed) return had;
  const one: AgentLine = { ...line, session, by, ...(typed ? { typed } : {}) };
  marked.set(line, one);
  return one;
}

/** The session it came from, where it came from one: its record is asked for beside its own. */
export const before = (agents: Pick<Agents, "session">, host: string, id: string): string => {
  const from = agents.session(host, id)?.cameFrom;
  return from && from.session !== id ? from.session : "";
};

/** One session's lines with their times made to never run back: both records are the same computer's, by one clock. */
function timed(lines: AgentLine[]): { line: AgentLine; at: number }[] {
  let at = 0;
  return lines.map((line) => ({ line, at: (at = line.undated ? at : Math.max(at, line.at)) }));
}
const firstAt = (lines: AgentLine[]): number => lines.find((l) => l.who !== "note" && !l.undated && l.at > 0)?.at ?? 0;

export function wholeChat(agents: Source, host: string, id: string): AgentLine[] {
  const s = agents.session(host, id), was = before(agents, host, id);
  const own = agents.lines(host, id);
  if (!s?.cameFrom || !was) return own;
  const old = agents.lines(host, was);
  // Where one of them has more that isn't loaded, nothing from before that shows: a gap in the middle would hide.
  const floor = Math.max(agents.earlier(host, id) ? firstAt(own) : 0, agents.earlier(host, was) ? firstAt(old) : 0);
  const a = timed(old), b = timed(own);
  const out: AgentLine[] = [], seen = new Set<string>();
  let last = "", latest = 0, i = 0, j = 0;
  const change = (to: string, kind: Kind, at: number, key: string) => {
    const back = seen.has(to) || (to === id && !!a.length && !!b.length && b[0]!.at < a[0]!.at);
    // Only of the last change does the computer say which folder it was.
    const copy = to === id && !back ? s.cameFrom!.copy : undefined;
    out.push({ key: `${host}/${id}-turn-${key}`, who: "note", turnover: true, at, text: tookOver(kind, copy, back), ...(copy ? { opens: copyMore(kind) } : {}) });
  };
  while (i < a.length || j < b.length) {
    const mine = i >= a.length || (j < b.length && b[j]!.at < a[i]!.at);
    const { line, at } = mine ? b[j++]! : a[i++]!;
    if (at < floor && at > 0) continue;
    const from = mine ? id : was, kind = mine ? s.kind : s.cameFrom.kind;
    let typed = false;
    // The computer's own notes don't make a turn of the talk.
    if (from !== last && line.who !== "note") {
      if (last) change(from, kind, at, line.key), typed = line.who === "user";
      last = from;
      seen.add(from);
    }
    out.push(mark(line, from, kind, typed));
    latest = at;
  }
  // It has only just begun: nothing of its own is there yet.
  if (last !== id) change(id, s.kind, Math.max(s.updated, latest), "now");
  return out;
}

/** Which of the two has the next older page: the one whose start hides the rest. "" for none. */
export function olderIn(agents: Source, host: string, id: string): string {
  const was = before(agents, host, id), more = [id, ...(was ? [was] : [])].filter((x) => agents.earlier(host, x));
  return more.length < 2 ? more[0] ?? "" : firstAt(agents.lines(host, id)) >= firstAt(agents.lines(host, was)) ? id : was;
}

/** The chat in front isn't listed any more: the one it came from, where that is theirs again; else "". */
export function givenBack(agents: Pick<Agents, "session">, host: string, from: string): string {
  const s = from ? agents.session(host, from) : null;
  return s && !goesOnAt(agents, host, s) ? from : "";
}

/** Whether their words are to go to that session now: another AI goes on with it, and it is listed. */
export function goesOnAt(agents: Pick<Agents, "session">, host: string, s: AgentSession | null): string {
  const to = s?.goesOn?.session;
  return to && agents.session(host, to) ? to : "";
}
