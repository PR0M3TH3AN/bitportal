// "Show the rest" (nswp-agents D443): a message too long for a page of its chat, asked for part by part at a press.
import { count, plainText } from "./agents-format.js";
import type { AgentLine, HostAnswer } from "./agents.js";

/** Where a cut message goes on: the byte its entry starts at, how many of its characters came, and how many didn't. */
export interface LineRest { at: number; from: number; left: number; /** The line's text as it came. */ first?: string; asking?: boolean; why?: string }

export const cutNote = (words: string, left: number): string => (left ? `${words} (${left} more characters on the computer)` : words);
export const withoutNote = (text: string): string => text.replace(/ \(\d+ more characters on the computer\)$/, "");

/** A part's words, safe to show as any others, but with the line breaks and spaces at its ends: they join it on. */
const part = (v: unknown): string => (typeof v === "string" ? plainText(`x${v}x`, 40_000).slice(1, -1) : "");

/** So many parts at one press: about 70,000 characters. Then it asks again whether they want more. */
const PARTS = 10;

type Got = { from: number; next: number; text: string; asking: boolean; why: string; version: number };

export function restOf(o: { ask(host: string, session: string, rest: { at: number; from: number }): Promise<HostAnswer>; changed(): void }) {
  const all = new Map<string, Got>();
  const dressed = new WeakMap<AgentLine, { version: number; line: AgentLine }>();
  const nameOf = (host: string, session: string, r: LineRest) => `${host}:${session}:${r.at}:${r.from}`;
  let era = 0, versions = 0;

  /** The line with what came of its rest, for as long as it is cut there. */
  function dress(host: string, session: string, line: AgentLine): AgentLine {
    const r = line.rest;
    if (!r) return line;
    const got = all.get(nameOf(host, session, r)), version = got?.version ?? 0, had = dressed.get(line);
    if (had?.version === version) return had.line;
    const left = Math.max(0, r.from + r.left - (got?.next ?? r.from));
    const made: AgentLine = { ...line, text: got?.text ? cutNote(withoutNote(line.text) + got.text, left) : line.text,
      rest: { at: r.at, from: r.from, left, first: line.text, ...(got?.asking ? { asking: true } : {}), ...(got?.why ? { why: got.why } : {}) } };
    dressed.set(line, { version, line: made });
    return made;
  }

  async function show(host: string, session: string, line: AgentLine): Promise<void> {
    const r = line.rest;
    if (!r?.left) return;
    const name = nameOf(host, session, r), mine = era;
    const got = all.get(name) ?? { from: r.from, next: r.from, text: "", asking: false, why: "", version: 0 };
    if (got.asking) return;
    all.delete(name), all.set(name, got);
    if (all.size > 30) all.delete(all.keys().next().value!);
    const say = (now: Partial<Got>) => { Object.assign(got, now, { version: ++versions }); o.changed(); };
    say({ asking: true, why: "" });
    let why = "";
    try {
      for (let i = 0; i < PARTS; i++) {
        const a = await o.ask(host, session, { at: r.at, from: got.next });
        if (mine !== era) return;
        const c = a.content.rest as Record<string, unknown> | null | undefined;
        const next = count(c?.next, Number.MAX_SAFE_INTEGER), left = count(c?.left, 1e9);
        if (!a.ok || !c || c.at !== r.at || c.from !== got.next || next <= got.next) {
          why = a.ok && c && c.from === got.next && !left ? "" : a.why || (a.answered ? "The rest can’t be shown." : "Your computer didn’t answer.");
          break;
        }
        say({ text: got.text + part(c.words), next });
        if (!left) break;
      }
    } catch {
      why = "Your computer didn’t answer.";
    }
    if (mine === era) say({ asking: false, why });
  }

  /** Signed out, or as somebody else: nothing of it stays. */
  const clear = () => { era++; all.clear(); };
  return { dress, show, clear };
}
