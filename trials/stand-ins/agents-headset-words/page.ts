// The headset's real panel of chats (src/walk/agentsPanel.ts) without a headset: a made-up computer, and a keyboard whose
// answer comes when the trial says so. Nothing is asked of a relay, a signer or a computer.
import { agentsPanel } from "../../../src/walk/agentsPanel.js";
import { oneRowEach, type Agents } from "../../../src/shared/agents.js";
import type { AgentSession } from "../../../src/shared/agents-format.js";

const HOST = "a".repeat(64), ME = "b".repeat(64), now = Math.floor(Date.now() / 1000);
const row = (id: string, title: string, updated: number) => ({ id, kind: "claude", where: "app", title, folder: "/made-up/garden", state: "idle", updated, can: ["send"], files: true, preview: "" }) as unknown as AgentSession;
const sessions = [row("a1111111-1111-4111-8111-111111111111", "Garden wall", now - 60), row("a3333333-3333-4333-8333-333333333333", "The gate's hinges", now - 900)];
const list = { host: "Workshop", sessions } as never;
const computer = { host: { pubkey: HOST, owner: ME, name: "Workshop", relays: [], addedAt: 0 }, state: oneRowEach(list), heardAt: Date.now(), trouble: "", silent: false, temporaryFiles: true, seenAt: now, outdated: false, version: "", kinds: ["claude", "codex"] };
const known: Record<string, unknown> = {
  computers: () => [computer], session: (h: string, id: string) => (h === HOST ? sessions.find((s) => s.id === id) ?? null : null),
  lines: () => [], detail: () => ({}), earlier: () => false, copies: () => [], historyStatus: () => ({ text: "", loading: false, retry: false }), onChange: () => {},
  ask: async () => ({ answered: false, ok: false, why: "", content: {} }),
};
const agents = new Proxy(known, { get: (o, k) => (k in o ? o[k as string] : async () => undefined) }) as unknown as Agents;

// The panel's root is closed to everybody; the trial reads it here.
let root: ShadowRoot;
const attach = Element.prototype.attachShadow;
Element.prototype.attachShadow = function (o) { const r = attach.call(this, o); if (this.getAttribute("aria-hidden") === "true") root = r; return r; };

// Every microphone the panel was given, to see that none is left on.
const mics: MediaStream[] = [], hear = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
navigator.mediaDevices.getUserMedia = async (o) => { const s = await hear(o); mics.push(s); return s; };

let visible = true, me: string | null = ME, answer: ((text: string | null) => void) | undefined, asked = { title: "", value: "" };
const panel = agentsPanel({
  agents, account: () => me, allowed: () => true, visible: () => visible, capture: () => ({ text: "", label: "" }),
  controls: { theme: { accent: "#42eead", ink: "#eaf5fa", glass: "#0a121a" }, letters: { touch() {} }, run() {} } as never,
  ask: (o) => ((asked = o), new Promise((done) => { answer = done; })),
});
const canvas = document.createElement("canvas");
canvas.width = panel.sheet.width; canvas.height = panel.sheet.height;
document.body.append(canvas);
const g = canvas.getContext("2d")!;
let targets: { id: string; label: string }[] = [];
const draw = () => { panel.tick(); if (visible) targets = (panel.sheet.draw(g, { items: [] } as never, "") as unknown as { fixed: typeof targets }).fixed; };
setInterval(draw, 50);

(window as unknown as { words: unknown }).words = {
  /** What can be pressed on the sheet just now. */
  labels: () => targets.map((t) => t.label),
  press(label: string) { const t = targets.find((x) => x.label === label || x.label.startsWith(label)); if (t) panel.sheet.press(t.id); return !!t; },
  asked: () => asked, typing: () => !!answer,
  /** The keyboard goes away with these words; null: they gave up. */
  done(text: string | null) { answer?.(text); answer = undefined; },
  /** The menu is put away, or up again. */
  menu(up: boolean) { visible = up; draw(); },
  /** The headset goes to sleep, or is put on again: the page out of sight, and with it the sheet. */
  sleeps(on: boolean) {
    Object.defineProperty(document, "hidden", { configurable: true, get: () => on });
    if (!on) visible = true;
    document.dispatchEvent(new Event("visibilitychange"));
    if (on) visible = false;
    draw();
  },
  account(to: "me" | "other" | null) { me = to === "me" ? ME : to && "d".repeat(64); if (to === "other") computer.host.owner = "d".repeat(64); else computer.host.owner = ME; },
  open(title: string) { [...root.querySelectorAll<HTMLButtonElement>("button[data-thread],button[data-shortcut]")].find((b) => b.textContent!.includes(title))!.click(); },
  title: () => root.getElementById("title")!.textContent,
  draft: () => root.querySelector<HTMLTextAreaElement>("#draft")!.value,
  prompt: () => root.querySelector<HTMLTextAreaElement>("#new-thread-dialog textarea[placeholder^=What]")?.value,
  newThread(open: boolean) { const d = root.querySelector<HTMLDialogElement>("#new-thread-dialog")!; if (open) root.getElementById("new-thread")!.click(); else d.close(); },
  /** Words of another device come into the box in front. */
  elsewhere(text: string) { const b = root.querySelector<HTMLTextAreaElement>("#draft")!; b.value = text; b.dispatchEvent(new Event("input", { bubbles: true })); },
  text: () => root.getElementById("chat")!.innerText,
  mics: () => mics.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length,
};
