// @ts-expect-error node types are not in the site's own config
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { createControls } from "nswp-sdk/ui";
import { BESIDE, carefulButton, carefulRowId } from "../src/shared/agents-press.js";
import { addAgentsControls } from "../src/shared/agents-controls.js";
import type { Agents } from "../src/shared/agents.js";

const read = (path: string) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
/** Decided: only a press on the button itself. Something new belongs here, or in agents-press.ts as harmless. */
const CAREFUL_BUTTONS = ["new-group", "new-version", "copy-draft", "use", "accept", "local-voice", "queue", "steer", "attach", "voice-note", "discard-note", "voice", "send", "ask-peer"];
const CAREFUL_ROWS = ["allow-again", "allow", "sign-in", "inbox", "pair", "pair-no", "offer-add-1", "offer-no-1", "pin", "download-1", "command-1", "model-1", "queue", "steer",
  "continue-1", "ask-1", "wake-1", "star", "pin-group", "pin-thread", "add-1", "add", "group", "read", "rename", "delete", "keep", "create", "sync", "get", "have-repo", "unlink-1", "forget-1"];
const LAUNCH_CAREFUL = ["cancel", "default", "custom", "start", "permissions", "provider", "context", "remove"];
/** Lines: there is nothing on them to press. */
const LINES = ["elsewhere", "offer-1", "sync-trouble", "computer-1", "empty", "top"];

it("every button of the page is decided: harmless there, or careful here", () => {
  const ids = [...read("src/agents/index.html").matchAll(/<button\b[^>]*?\bid="([^"]+)"/g)].map((m) => m[1]!);
  expect(ids.length).toBeGreaterThan(25);
  expect(ids.filter((id) => !BESIDE.includes("#" + id) && !CAREFUL_BUTTONS.includes(id))).toEqual([]);
  expect(CAREFUL_BUTTONS.filter((id) => !ids.includes(id) || BESIDE.includes("#" + id))).toEqual([]);
  // And a harmless one that was renamed isn't left behind.
  expect(BESIDE.filter((s) => s.startsWith("#") && !ids.includes(s.slice(1)))).toEqual([]);
});

it("every row of the menu's tab is decided too", () => {
  const code = read("src/shared/agents-controls.ts");
  const rows = [...code.matchAll(/\bid: ?(?:`\$\{id\}-([^`]*)`|id ?\+ ?"-([^"]+)")/g)].map((m) => (m[1] ?? m[2])!.replace(/\$\{.*$/, "1").replace(/-$/, "-1"));
  expect(rows.length).toBeGreaterThan(50);
  expect(rows.filter((r) => carefulRowId(r) && ![...CAREFUL_ROWS, ...LINES].includes(r))).toEqual([]);
  expect(CAREFUL_ROWS.filter((r) => !carefulRowId(r))).toEqual([]);
  const launch = [...read("src/shared/agents-xr-launch.ts").matchAll(/\bbutton\("([^"]+)"/g)].map((m) => m[1]!.replace(/-$/, "-1"));
  expect(launch.length).toBeGreaterThan(15);
  expect(launch.filter((r) => carefulRowId("launch-" + r) !== LAUNCH_CAREFUL.includes(r))).toEqual([]);
});

it("a button nobody has named is careful, and one is asked by what it is, not by its words", () => {
  const el = (...is: string[]) => ({ matches: (s: string) => is.some((x) => s.split(",").includes(x)) }) as unknown as Element;
  expect(carefulButton(el("button"))).toBe(true);
  expect(carefulButton(el("#send"))).toBe(true);
  expect(carefulButton(el("[data-thread]"))).toBe(false);
  expect(carefulRowId("something-new")).toBe(true);
  expect(carefulRowId("launch-something-new")).toBe(true);
  expect(carefulRowId("voice-start")).toBe(true);
});

it("the menu's rows carry the mark, whatever a thread is called", () => {
  const controls = createControls({ title: "Cyberspace" }), owner = "a".repeat(64), pubkey = "b".repeat(64);
  const sessions = [{ id: "f1111111-1111-4111-8111-111111111110", kind: "claude", where: "runner", can: ["send", "wake"], title: "Delete the old door", folder: "Portal", state: "idle", updated: 100 }];
  const agents = {
    computers: () => [{ host: { pubkey, owner, name: "Desk", addedAt: 1 }, state: { sessions, host: "Desk", missing: {} } }],
    session: () => sessions[0], detail: () => ({}), send() {}, open() {}, onChange() {}, start() {}, close() {}, looking() {}, asking: () => 0, asks: () => null, offers: () => [], lines: () => [], earlier: () => false, list() {},
  } as unknown as Agents;
  addAgentsControls(controls, { agents, pubkey: () => owner, allowed: () => true, allow: () => "", now: () => 100000, presenting: () => true, xrAgentsVisible: () => true, ask: async () => null });
  const items = () => controls.view().sections.find((s) => s.id === "agents")!.items;
  const thread = items().find((i) => i.label === "Delete the old door")!;
  expect(thread.careful).toBe(false);
  expect(items().find((i) => i.id === "agents-create")!.careful).toBe(true);
});

it("in a headset the menu at the desk says only where Agents is: the room's own tab says the rest, once", () => {
  const controls = createControls({ title: "BitPortal" }), owner = "a".repeat(64);
  let vr = true;
  const agents = { computers: () => [], session: () => null, onChange() {}, start() {}, stop() {}, close() {}, looking() {}, asking: () => 0, asks: () => null, offers: () => [], lines: () => [], list() {} } as unknown as Agents;
  addAgentsControls(controls, { agents, pubkey: () => owner, allowed: () => true, allow: () => "", again: () => true, allowAgain: async () => true, now: () => 100000, presenting: () => vr, elsewhere: "In a headset, it is in your room." });
  const tab = () => controls.view().sections.find((s) => s.id === "agents")!;
  expect([tab().note || "", tab().items.map((i) => i.label)]).toEqual(["", ["In a headset, it is in your room."]]);
  // Out of the headset it says what is wanted, with its row.
  vr = false;
  expect(tab().note).toMatch(/^Allow BitPortal once more at your sign-in address\./);
  expect(tab().items.map((i) => i.id)).toEqual(["agents-allow-again"]);
});

it("the headset's panel says both marks, and never lights a button that is off", () => {
  expect(read("src/walk/agents-surface.ts")).toContain('careful:carefulButton(el),off:el.matches(":disabled")');
  expect(read("src/walk/agentsPanel.ts")).toContain("b.id===hot && !b.off");
});
