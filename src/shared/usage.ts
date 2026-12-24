// The top-level Portal alone owns counting and the preference. No setting or
// activity data crosses the frame boundary, travels in an arrival or syncs.
import "./usage-client.js";
import { loadSettings } from "./settings.js";
import { PLAIN_KEY } from "./shell-way.js";
import type { UsageWords } from "./usage-words.js";

type Surface = "lobby" | "world" | "landing";
/** Where outcomes may be counted. Views of Agents aren't: BitPulse has no such surface. */
type Counted = Surface | "agents";
type Counter = { stop(): void; enabled(): boolean; setEnabled(value: boolean): void };
type Client = { bind(input: HTMLInputElement, options: { app: "bitportal"; note?: HTMLElement }): () => void; install(options: { app: "bitportal"; surface: Surface; eligible(): boolean }): Counter;
  words: string; shortWords?: string; needsNotice(): boolean; noticeShown(): void;
  count(name: string, a: string, b?: string): void; time(ms: number): string | undefined; work(ms: number): string | undefined; waited(ms: number): string | undefined };

// A closed list, independent of the shell's navigable sites. No visitor homes,
// third-party worlds, editors, item boxes, private rooms, URLs or door details.
const publicWorlds = new Set([
  "tour", "gallery", "grove", "arcade", "observatory", "workshop",
  "library", "foundry", "playground", "cathedral",
].map(name => "https://" + name + ".bitblocks.network"));
export function publicWorld(origin: string, at: unknown): boolean {
  return publicWorlds.has(origin) && at === "/";
}

export function permitsTotals(surface: Counted): boolean {
  try {
    const path = { lobby: "/doors/", world: "/shell/", landing: "/", agents: "/agents/" }[surface];
    if (window.top !== window || location.href !== "https://portal.bitblocks.network" + path) return false;
    if (sessionStorage.getItem(PLAIN_KEY) === "1" || localStorage.getItem("nswp:unseen") === "1" ||
        localStorage.getItem("bitportal:go-plain") === "1" || localStorage.getItem("bitportal:go-as") === "plain") return false;
    // loadSettings normally substitutes defaults for unreadable or empty relay
    // lists. Fail closed instead of treating a broken preference as permission.
    // Relays of their own are no such choice: a visitor is invited to add them.
    const stored = JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}");
    if (!stored || typeof stored !== "object" || Array.isArray(stored) ||
        ("ranking" in stored && stored.ranking !== true) ||
        ("relays" in stored && !(Array.isArray(stored.relays) && stored.relays.length > 0 && stored.relays.every((r: unknown) => typeof r === "string")))) return false;
    return loadSettings().ranking;
  } catch {
    return false;
  }
}

export function countUsage(surface: Surface, ready: () => boolean): Counter | undefined {
  if (!permitsTotals(surface)) return;
  try {
    const client = (window as Window & { BitPulseUsage?: Client }).BitPulseUsage;
    return client?.install({ app: "bitportal", surface, eligible: () => permitsTotals(surface) && ready() });
  } catch {
    return;
  }
}

const client = (): Client | undefined => (window as Window & { BitPulseUsage?: Client }).BitPulseUsage;

export type { UsageWords };

/** The words this visitor still has to be shown, or null: they were, counting is off, or they aren't counted here. */
export function usageWords(surface: Counted): UsageWords | null {
  if (!permitsTotals(surface)) return null;
  try {
    const c = client();
    return c?.words && c.needsNotice() ? { text: c.words, ...(c.shortWords ? { short: c.shortWords } : {}), shown: () => c.noticeShown() } : null;
  } catch {
    return null;
  }
}

/**
 * One outcome of this visit, in BitPulse's listed words and no others: a daily total, tied to nothing. Behind the same
 * choices as the view counts, read each time. Until this visitor has been shown the words, the script holds it in memory.
 */
export function countOutcome(surface: Counted, name: string, a: string | undefined, b?: string): void {
  if (!a || !permitsTotals(surface)) return;
  try {
    client()?.count(name, a, b);
  } catch {
    /* counting is never in the way */
  }
}
/** A time as one of the script's steps ("2-4s"). */
export const timeWord = (ms: number): string | undefined => client()?.time(ms);
/** A wait after a press as one of the script's steps ("300ms-1s"), finer than `timeWord`'s. */
export const waitWord = (ms: number): string | undefined => client()?.waited(ms);
/** The device, as one of the four words the totals know: any other headset is "unknown". */
export const deviceWord = (device: string): string => ({ quest_3s: "quest-3s", phone: "phone", desktop: "desktop" })[device] ?? "unknown";

/** The same words, for beside the switch in Settings. */
export const usageAbout = (): string => client()?.words ?? "";

// Local to the top-level client. Never part of a world message or profile sync.
// `note`: beside the switch, filled, shown and hidden by the script: what it says to somebody whose browser asks sites not
// to count, who may still switch it on by a press of their own. Never asked of them, and never done for them.
export function bindUsage(input: HTMLInputElement, note?: HTMLElement): (() => void) | undefined {
  if (location.origin !== "https://portal.bitblocks.network" || window !== window.top) return;
  return (window as Window & { BitPulseUsage?: Client }).BitPulseUsage?.bind(input, { app: "bitportal", ...(note ? { note } : {}) });
}
