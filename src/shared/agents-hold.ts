// While the AI that answers has surely run out, the first press on Send sends nothing: the words stay in the box, and
// beside them stand "Let Codex go on" (where that can be) and "Send anyway". The page, the menu and the headset ask here.
import { surelyOut, type Usage } from "./agent-usage.js";
import type { AgentSession } from "./agents-format.js";
import { untilTime } from "./agent-time.js";
import { heldWords } from "./agents-switch-words.js";

type Who = Pick<AgentSession, "kind" | "state"> | null | undefined;

/** `changed`: draw again, once the time has passed. */
export function holdBack(changed: () => void) {
  /** Chats whose Send was pressed and held. */
  const asked = new Set<string>();
  /** Where they pressed "Send anyway", and what the computer had last said by then: it counts until a newer refusal. */
  const passed = new Map<string, number>();
  let timer: ReturnType<typeof setTimeout> | undefined, due = 0;
  /** Until when it is held, in seconds; 0 for not at all. By the real clock, as the figures are (agent-usage.ts). */
  function until(key: string, s: Who, usage?: Usage): number {
    if (!s || !usage || s.state !== "idle" && s.state !== "stopped") return 0;
    const free = passed.get(key);
    if (free !== undefined && !(usage.exhausted && usage.at > free)) return 0;
    return surelyOut(usage);
  }
  function again(at: number) {
    if (due === at) return;
    clearTimeout(timer);
    due = at;
    timer = setTimeout(() => { due = 0; changed(); }, Math.min(Math.max(at * 1000 - Date.now(), 0) + 250, 2 ** 31 - 1));
    (timer as { unref?(): void }).unref?.();
  }
  return {
    /** A press on Send: whether it is held. */
    press(key: string, s: Who, usage?: Usage): boolean {
      if (!until(key, s, usage)) { asked.delete(key); return false; }
      asked.add(key);
      return true;
    },
    /** What stands above the box after such a press, as long as it holds; "" for nothing. */
    words(key: string, s: Who, usage?: Usage): string {
      const at = asked.has(key) ? until(key, s, usage) : 0;
      if (!at) { asked.delete(key); return ""; }
      again(at);
      return heldWords(s!.kind, untilTime(at));
    },
    /** "Send anyway": from now on this chat sends, until the computer reports another refusal. */
    pass(key: string, usage?: Usage): void { asked.delete(key); passed.set(key, usage?.at ?? 0); },
    clear(): void { asked.clear(); passed.clear(); clearTimeout(timer); due = 0; },
  };
}
