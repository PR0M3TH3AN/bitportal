// The top-level Portal alone owns counting and the preference. No setting or
// activity data crosses the frame boundary, travels in an arrival or syncs.
import "./usage-client.js";
import { DEFAULTS, loadSettings } from "./settings.js";
import { PLAIN_KEY } from "./shell-way.js";

type Surface = "lobby" | "world" | "landing";
type Counter = { stop(): void; enabled(): boolean; setEnabled(value: boolean): void };
type Client = { bind(input: HTMLInputElement, options: { app: "bitportal" }): () => void; install(options: { app: "bitportal"; surface: Surface; eligible(): boolean }): Counter };

// A closed list, independent of the shell's navigable sites. No visitor homes,
// third-party worlds, editors, item boxes, private rooms, URLs or door details.
const publicWorlds = new Set([
  "tour", "gallery", "grove", "arcade", "observatory", "workshop",
  "library", "foundry", "playground", "cathedral",
].map(name => "https://" + name + ".bitblocks.network"));
export function publicWorld(origin: string, at: unknown): boolean {
  return publicWorlds.has(origin) && at === "/";
}

export function permitsTotals(surface: Surface): boolean {
  try {
    const path = { lobby: "/doors/", world: "/shell/", landing: "/" }[surface];
    if (window.top !== window || location.href !== "https://portal.bitblocks.network" + path) return false;
    if (sessionStorage.getItem(PLAIN_KEY) === "1" || localStorage.getItem("nswp:unseen") === "1" ||
        localStorage.getItem("bitportal:go-plain") === "1" || localStorage.getItem("bitportal:go-as") === "plain") return false;
    // loadSettings normally substitutes defaults for unreadable or empty relay
    // lists. Fail closed instead of treating a broken preference as permission.
    const stored = JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}");
    if (!stored || typeof stored !== "object" || Array.isArray(stored) ||
        ("ranking" in stored && stored.ranking !== true) ||
        ("relays" in stored && JSON.stringify(stored.relays) !== JSON.stringify(DEFAULTS.relays))) return false;
    const kept = loadSettings();
    return kept.ranking && kept.relays.join("\n") === DEFAULTS.relays.join("\n");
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

// Local to the top-level client. Never part of a world message or profile sync.
export function bindUsage(input: HTMLInputElement): (() => void) | undefined {
  if (location.origin !== "https://portal.bitblocks.network" || window !== window.top) return;
  return (window as Window & { BitPulseUsage?: Client }).BitPulseUsage?.bind(input, { app: "bitportal" });
}
