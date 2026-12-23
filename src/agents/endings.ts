import type { AgentLine, Agents, SendResult } from "../shared/agents.js";

/**
 * How the visitor's messages end, for BitPulse's daily totals (shared/usage.ts, `countOutcome`): the last step each one
 * reached, once, and how long the answer took. Only a listed word and "claude" or "codex" leave here: never the words,
 * their length, the thread, the computer or the account. It is all kept in memory: a page that goes ends what is open at the step it is at.
 */
export type Ending = "sent" | "confirmed" | "read" | "answered" | "failed" | "silent";
export type Kind = "claude" | "codex";

const ORDER: readonly Ending[] = ["failed", "sent", "confirmed", "read", "answered"];
/** Nothing at all from the computer for this long, with somebody looking: it is silent. */
export const SILENT_AFTER = 60_000;
/** Nothing further for this long: the step it is at was its last. */
export const SETTLED_AFTER = 10 * 60_000;
const TICK = 5_000;
/** A hidden page's timers run once a minute. A longer gap was a sleep, which is nobody's waiting. */
const SLEPT = 75_000;
const MOST = 40;

/** Where the message `line` is now, by what the thread shows. Null: it isn't there any more. */
export function stepOf(lines: readonly AgentLine[], line: string): Ending | "unsure" | null {
  const i = lines.findIndex((l) => l.key === line || l.mine === line);
  const l = lines[i];
  if (!l) return null;
  if (l.replied || (l.sent === "here" && lines.slice(i + 1).some((x) => x.who === "agent"))) return "answered";
  if (l.sent === "here") return "read";
  if (l.sent !== "waiting") return "confirmed";
  const said = lines.filter((x) => x.who === "note" && x.of === line && x.delivery).at(-1)?.delivery;
  if (!said || said === "unknown") return "unsure";
  return said === "failed" ? "failed" : ["started", "completed", "stopped"].includes(said) ? "read" : "confirmed";
}

export interface Sent {
  host: string;
  session: string;
  kind: Kind;
  /** When Send was pressed, in milliseconds. */
  at: number;
  /** The session was at work already: what it says next may not be the answer. */
  busy: boolean;
  result: SendResult;
}

/** Where the endings go: this page's own totals (shared/usage.ts), or the page above it (shared/tell-outcome.ts). */
export interface Counts {
  ended(how: Ending, kind: Kind): void;
  answeredIn(ms: number, kind: Kind): void;
  /** They did something here. Told at each press: the script lets the first of a day through. */
  used(): void;
}

/** One for a page, whatever it shows its threads in: each tells what was sent there, and what is in front of them. */
export interface Follow {
  sent(m: Sent): void;
  used(): void;
  /** The page goes: what is still open ends at the step it has reached, with no time. */
  leave(): void;
  watch(watching: (host: string, session: string) => boolean): void;
}
export function follow(agents: Pick<Agents, "lines" | "onChange">, counts: Counts): Follow {
  const views: ((host: string, session: string) => boolean)[] = [];
  const { sent, leave } = endings({ ...counts, agents, watching: (host, session) => views.some((v) => v(host, session)) });
  return { sent, leave, used: () => counts.used(), watch: (v) => void views.push(v) };
}

export function endings(o: Omit<Counts, "used"> & {
  agents: Pick<Agents, "lines" | "onChange">;
  /** Whether they are looking at this thread. */
  watching(host: string, session: string): boolean;
  now?: () => number;
}): Pick<Follow, "sent" | "leave"> {
  interface Open extends Omit<Sent, "result"> { line: string; step: Ending; still: number; seen: number; away: boolean }
  const now = o.now ?? Date.now;
  const open = new Map<string, Open>();
  let timer: ReturnType<typeof setInterval> | undefined, last = 0;
  const end = (m: Open, how: Ending): void => {
    open.delete(m.line);
    o.ended(how, m.kind);
  };
  const look = (): void => {
    for (const m of [...open.values()]) {
      if (!o.watching(m.host, m.session)) m.away = true;
      const lines = o.agents.lines(m.host, m.session), step = stepOf(lines, m.line);
      // Signed out, or the thread is gone: nobody can say how it ended.
      if (step === null) { open.delete(m.line); continue; }
      if (step === "failed") { end(m, step); continue; }
      if (step !== "unsure" && ORDER.indexOf(step) > ORDER.indexOf(m.step)) (m.step = step), (m.still = 0);
      if (m.step !== "answered") continue;
      // Only a wait somebody sat through is a time: an answer found on coming back is not. Nor are words from the middle
      // of other work: a message read from an inbox never stands in the record, so any later words look like its reply.
      const inbox = lines.some((l) => (l.key === m.line || l.mine === m.line) && l.sent === "delivered");
      if (!m.away && !(m.busy && inbox)) o.answeredIn(now() - m.at, m.kind);
      end(m, "answered");
    }
    if (!open.size) clearInterval(timer), (timer = undefined);
  };
  const tick = (): void => {
    const gone = now() - last;
    last = now();
    for (const m of open.values()) {
      if (gone > SLEPT) { m.away = true; continue; }
      m.still += gone;
      if (o.watching(m.host, m.session)) m.seen += gone;
    }
    look();
    for (const m of [...open.values()]) {
      if (m.step === "sent" && m.seen >= SILENT_AFTER) end(m, "silent");
      else if (m.still >= SETTLED_AFTER) end(m, m.step);
    }
  };
  o.agents.onChange(() => { if (open.size) look(); });
  return {
    leave() {
      look();
      for (const m of [...open.values()]) end(m, m.step);
      look();
    },
    sent({ result, ...m }) {
      if (!result.line) {
        if (result.step) o.ended(result.step, m.kind);
        return;
      }
      if (!result.ok && result.step) {
        open.delete(result.line);
        return o.ended(result.step, m.kind);
      }
      const again = open.get(result.line);
      // The same words pressed again after "it may have arrived" are the same message.
      if (again) {
        if (result.ok && again.step === "failed") again.step = "sent";
        again.still = 0;
      } else if (open.size < MOST) open.set(result.line, { ...m, line: result.line, step: result.ok ? "sent" : "failed", still: 0, seen: 0, away: false });
      if (!timer) (last = now()), (timer = setInterval(tick, TICK));
      look();
    },
  };
}
