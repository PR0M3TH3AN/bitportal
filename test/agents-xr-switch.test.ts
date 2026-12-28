// Who answers next, in a headset: a row beside the message, the words before Send in short lines, and the same thread.
import { expect, it, vi } from "vitest";
import { createControls } from "nswp-sdk/ui";
import type { Agents } from "../src/shared/agents.js";
import { addAgentsControls } from "../src/shared/agents-controls.js";

const HOST = "b".repeat(64), OWNER = "a".repeat(64);
const OLD = "f1111111-1111-4111-8111-111111111111", NEW = "f2222222-2222-4222-8222-222222222222";


function fixture(leaves: Record<string, unknown> = { ok: true, folder: "copy", because: "claude-app" }, switches = true) {
  const controls = createControls({ title: "Cyberspace" }), detail: Record<string, unknown> = {};
  let sessions: Record<string, unknown>[] = [{ id: OLD, kind: "claude", where: "app", can: ["send"], title: "Garden wall", folder: "/g", state: "idle", updated: 100 }];
  const lines: Record<string, unknown[]> = { [OLD]: [{ key: "a", who: "user", text: "How high?", at: 10 }, { key: "b", who: "agent", text: "1.20 m.", at: 20 }] };
  let heard: (c: Record<string, unknown>) => void = () => {};
  const takeover = vi.fn(async (_h: string, _c: Record<string, unknown>, on: typeof heard) => { heard = on; return { ok: true, said: "" }; });
  const send = vi.fn().mockResolvedValue({ ok: true, said: "Sent." });
  const ask = vi.fn<(t: string, v: string, l?: number) => Promise<string | null>>().mockResolvedValue("Draw the third rise.");
  const takeBack = vi.fn().mockResolvedValue({ answered: true, ok: true, why: "", content: {} });
  const agents = {
    takeBack,
    computers: () => [{ host: { pubkey: HOST, owner: OWNER, name: "Desk", addedAt: 1 }, switches, state: { sessions, host: "Desk", missing: {} } }],
    session: (_: string, id: string) => sessions.find((s) => s.id === id), detail: () => detail, send, takeover, open: vi.fn(), glance: vi.fn(), list: vi.fn(),
    ask: async () => ({ answered: true, ok: true, why: "", content: leaves }), showEarlier: vi.fn(),
    onChange: vi.fn(), start: vi.fn(), stop: vi.fn(), close: vi.fn(), asking: () => 0, asks: () => null, offers: () => [], lines: (_: string, id: string) => lines[id] ?? [], earlier: () => false, looking: vi.fn(),
  } as unknown as Agents;
  const tab = addAgentsControls(controls, { agents, pubkey: () => OWNER, allowed: () => true, allow: () => "", now: () => 100000, presenting: () => true, xrAgentsVisible: () => true, ask });
  const items = () => controls.view().sections.find((x) => x.id === "agents")!.items;
  const labels = () => items().map((x) => x.label);
  const settle = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
  const press = async (label: string) => {
    const action = items().find((x) => x.label === label);
    expect(action, `${label} in ${labels().join(" | ")}`).toBeDefined();
    expect(controls.run(action!.id)).toBe(true);
    await settle();
  };
  return { detail, controls, labels, press, settle, takeBack, takeover, send, ask, tab, say: async (c: Record<string, unknown>) => { heard(c); await settle(); tab.refresh(); await settle(); },
    list: (l: Record<string, unknown>[]) => { sessions = l; }, sessions: () => sessions, lines };
}

it("one row changes who answers, says what to know in short lines, and is taken back by the same row", async () => {
  const { press, labels, takeover } = fixture();
  await press("Garden wall");
  await press("Claude answers · Change");
  expect(labels()).toContain("Codex answers next · Undo");
  const said = labels().filter((l) => l.length > 40);
  expect(said.join(" ")).toContain("Codex goes on from here, in a copy of your folder, unsaved work included.");
  expect(said.join(" ")).toContain("This chat, and the files Codex opens, go to OpenAI.");
  expect(labels().join(" ")).not.toContain("The Claude app still has this chat open");
  await press("More");
  expect(labels().join(" ")).toContain("The Claude app still has this chat open, so it’s a copy.");
  await press("Less");
  expect(said.every((l) => l.length <= 110)).toBe(true);
  await press("Codex answers next · Undo");
  expect(labels()).toContain("Claude answers · Change");
  expect(labels().join(" ")).not.toContain("OpenAI");
  expect(takeover).not.toHaveBeenCalled();
});

it("Send lets Codex go on once, keeps the words until it is sure, and goes along to the one conversation", async () => {
  const t = fixture();
  await t.press("Garden wall");
  await t.press("Claude answers · Change");
  await t.press("Draft message");
  await t.press("Send draft");
  expect(t.takeover).toHaveBeenCalledTimes(1);
  expect(t.takeover.mock.calls[0]![1]).toMatchObject({ session: OLD, kind: "codex", text: "Draw the third rise." });
  expect(t.send).not.toHaveBeenCalled();
  expect(t.labels()).toContain("Sending…");
  await t.say({ ok: true, delivery: "preparing" });
  expect(t.labels().join(" ")).toContain("Codex is taking over. This can take two minutes.");
  t.list([{ id: NEW, kind: "codex", where: "runner", can: ["send"], title: "Garden wall", folder: "/c", state: "working", updated: 200, cameFrom: { kind: "claude", session: OLD, copy: true } },
    { ...t.sessions()[0], goesOn: { kind: "codex", session: NEW } }]);
  t.lines[NEW] = [{ key: "c", who: "user", text: "Draw the third rise.", at: 200 }];
  await t.say({ ok: true, session: NEW, kind: "codex", delivery: "started" });
  expect(t.labels()).not.toContain("Edit draft");
  expect(t.labels()).toContain("Codex answers · Change");
  expect(t.controls.letters.view().with).toBe("Garden wall");
  expect(t.controls.letters.view().lines.map((l) => l.text)).toEqual(["How high?", "1.20 m.", "Codex took over · in a copy", "Draw the third rise."]);
});

it("a first turn that never began gives the words back, with or without the start having been heard", async () => {
  for (const started of [true, false]) {
    const t = fixture();
    await t.press("Garden wall");
    await t.press("Claude answers · Change");
    await t.press("Draft message");
    await t.press("Send draft");
    if (started) await t.say({ ok: true, session: NEW, kind: "codex", delivery: "started" });
    await t.say({ ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
    expect(t.labels()).toContain("Edit draft");
    expect(t.labels()).toContain("Claude answers · Change");
    expect(t.labels().join(" ")).toContain("Codex has no allowance left. Your chat with Claude is as it was.");
    expect(t.labels().join(" ")).toContain("Your message is still in the box.");
  }
});

it("both have run out: each is said, Claude's with its time, and the words are still there", async () => {
  const t = fixture();
  const at = Math.floor(Date.now() / 1000);
  t.detail.usage = { at, windows: [], exhausted: true, reset: at + 3600 };
  await t.press("Garden wall");
  expect(t.labels().join(" ")).toMatch(/Claude has no allowance left until .*\d/);
  await t.press("Let Codex go on");
  await t.press("Draft message");
  await t.press("Send draft");
  await t.say({ ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  expect(t.labels().join(" ")).toMatch(/Claude has no allowance left until .*\d.*\. Codex has no allowance left either\. Your message is still in the box\./);
  expect(t.labels()).toContain("Claude answers · Change");
  // Sending now would find nobody either: the same order, and where the message is stands there once.
  await t.press("Send draft");
  const held = t.labels().join(" ");
  expect(held).toMatch(/Claude can’t answer until .*\d.*\. Your message is still in the box\. Codex has no allowance left either\./);
  expect(held.match(/Your message is still in the box/g)).toHaveLength(1);
});

it("the list says that it failed before the answer does: they stay in the conversation, and the words come back", async () => {
  const t = fixture();
  await t.press("Garden wall");
  await t.press("Claude answers · Change");
  await t.press("Draft message");
  await t.press("Send draft");
  t.list([{ id: NEW, kind: "codex", where: "runner", can: ["send"], title: "Garden wall", folder: "/c", state: "working", updated: 200, cameFrom: { kind: "claude", session: OLD, copy: true } },
    { ...t.sessions()[0], can: [], goesOn: { kind: "codex", session: NEW } }]);
  await t.say({ ok: true, session: NEW, kind: "codex", delivery: "started" });
  expect(t.labels()).toContain("Codex answers · Change");
  t.list([{ id: OLD, kind: "claude", where: "app", can: ["send"], title: "Garden wall", folder: "/g", state: "idle", updated: 300 }]);
  t.tab.refresh();
  await t.settle();
  expect(t.controls.letters.view().with).toBe("Garden wall");
  expect(t.labels()).toContain("Claude answers · Change");
  await t.say({ ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  expect(t.labels()).toContain("Edit draft");
  expect(t.labels().join(" ")).toContain("Your message is still in the box.");
});

it("what they began to write to Codex meanwhile stays, below the words that came back, while the list still says it's taken", async () => {
  for (const long of [false, true]) {
    const t = fixture(), next = long ? "x".repeat(7990) : "And the shed.";
    await t.press("Garden wall");
    await t.press("Claude answers · Change");
    await t.press("Draft message");
    await t.press("Send draft");
    t.list([{ id: NEW, kind: "codex", where: "runner", can: ["send"], title: "Garden wall", folder: "/c", state: "idle", updated: 200, cameFrom: { kind: "claude", session: OLD, copy: true } },
      { ...t.sessions()[0], can: [], goesOn: { kind: "codex", session: NEW } }]);
    await t.say({ ok: true, session: NEW, kind: "codex", delivery: "started" });
    t.ask.mockResolvedValueOnce(next);
    await t.press("Draft message");
    await t.say({ ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
    t.list([{ id: OLD, kind: "claude", where: "app", can: ["send"], title: "Garden wall", folder: "/g", state: "idle", updated: 300 }]);
    t.tab.refresh();
    await t.settle();
    expect(t.labels().join(" ")).toContain(long ? "Your earlier message is kept." : "Your message is still in the box.");
    t.ask.mockResolvedValueOnce(null);
    await t.press("Edit draft");
    expect(t.ask.mock.lastCall![1]).toBe(long ? next : "Draw the third rise.\n\nAnd the shed.");
    if (!long) continue;
    await t.press("Discard draft");
    t.ask.mockResolvedValueOnce(null);
    await t.press("Edit draft");
    expect(t.ask.mock.lastCall![1]).toBe("Draw the third rise.");
  }
});

it("where it can't, Send starts nothing and says why", async () => {
  const t = fixture({ ok: false, why: "both", branch: "agents/12ab34cd" });
  await t.press("Garden wall");
  await t.press("Claude answers · Change");
  expect(t.labels().join(" ")).toContain("Nothing is lost.");
  await t.press("More");
  expect(t.labels().join(" ")).toContain("agents/12ab34cd");
  expect(t.labels()).toContain("Go on with Claude");
  await t.press("Draft message");
  await t.press("Send draft");
  expect(t.takeover).not.toHaveBeenCalled();
  expect(t.send).not.toHaveBeenCalled();
  expect(t.labels()).toContain("Edit draft");
});

it("a file in the way is named, and one press asks for it to be renamed", async () => {
  const t = fixture({ ok: false, why: "in-the-way", file: ".env", branch: "agents/12ab34cd" });
  await t.press("Garden wall");
  await t.press("Claude answers · Change");
  expect(t.labels().join(" ")).toContain("Claude made a file that Codex’s folder already has: .env. Neither was touched.");
  await t.press("Ask Claude to rename it");
  expect(t.labels()).toContain("Edit draft");
  expect(t.labels()).toContain("Claude answers · Change");
  expect(t.takeover).not.toHaveBeenCalled();
  expect(t.send).not.toHaveBeenCalled();
});

it("Take back goes to the part of the chat where the message waits, also after another AI went on", async () => {
  const t = fixture();
  t.list([{ id: NEW, kind: "claude", where: "runner", can: ["send"], title: "Garden wall", folder: "/c", state: "idle", updated: 200, cameFrom: { kind: "codex", session: OLD } },
    { ...t.sessions()[0], kind: "codex", goesOn: { kind: "claude", session: NEW } }]);
  t.lines[OLD]!.push({ key: "w", who: "user", text: "Paint it white.", at: 30, sent: "queued", back: "item-1", waitsFor: "chatgpt" });
  t.lines[NEW] = [{ key: "c", who: "user", text: "Go on.", at: 200 }];
  await t.press("Garden wall");
  await t.press("Take back · Paint it white.");
  expect(t.takeBack.mock.calls.map(([host, session, line]) => [host, session, line.back])).toEqual([[HOST, OLD, "item-1"]]);
});

it("the first press on Send is held while Claude has surely run out, with and without another AI to go on", async () => {
  for (const switches of [true, false]) {
    const t = fixture(undefined, switches), at = Math.floor(Date.now() / 1000);
    t.detail.usage = { at, windows: [], exhausted: true, reset: at + 3600 };
    await t.press("Garden wall");
    await t.press("Draft message");
    expect(t.labels()).not.toContain("Send anyway");
    await t.press("Send draft");
    expect(t.send).not.toHaveBeenCalled();
    expect(t.labels()).toContain("Edit draft");
    expect(t.labels().join(" ")).toMatch(/Claude can’t answer until .*\d.*\. Your message is still in the box\./);
    expect(t.labels().join(" ")).not.toContain("no allowance left");
    expect(t.labels().includes("Let Codex go on")).toBe(switches);
    // Send is never the second press.
    await t.press("Send draft");
    expect(t.send).not.toHaveBeenCalled();
    await t.press("Send anyway");
    expect(t.send).toHaveBeenCalledTimes(1);
    expect(t.send.mock.calls[0]![2]).toBe("Draw the third rise.");
    expect(t.labels()).not.toContain("Send anyway");
    // A second message isn't asked about again, until Claude refuses once more.
    await t.press("Draft message");
    await t.press("Send draft");
    expect(t.send).toHaveBeenCalledTimes(2);
    t.detail.usage = { at: at + 5, windows: [], exhausted: true, reset: at + 3600 };
    await t.press("Draft message");
    await t.press("Send draft");
    expect(t.send).toHaveBeenCalledTimes(2);
    expect(t.labels()).toContain("Send anyway");
  }
});

it("held words written on the kit's own keyboard wait in the draft, and Codex can go on with them", async () => {
  const t = fixture(), at = Math.floor(Date.now() / 1000);
  t.detail.usage = { at, windows: [], exhausted: true, reset: at + 3600 };
  await t.press("Garden wall");
  t.controls.letters.send("Said out loud.");
  await t.settle();
  t.tab.refresh();
  expect(t.send).not.toHaveBeenCalled();
  expect(t.labels()).toContain("Edit draft");
  await t.press("Let Codex go on");
  expect(t.labels()).not.toContain("Send anyway");
  await t.press("Send draft");
  expect(t.takeover.mock.calls[0]![1]).toMatchObject({ kind: "codex", text: "Said out loud." });
});

it("Codex the same, by a figure alone, and never by one without a time", async () => {
  const t = fixture(), at = Math.floor(Date.now() / 1000);
  t.list([{ id: OLD, kind: "codex", where: "runner", can: ["send"], title: "Garden wall", folder: "/g", state: "idle", updated: 100 }]);
  t.detail.usage = { at, windows: [{ minutes: 300, used: 100, reset: at + 3600 }] };
  await t.press("Garden wall");
  await t.press("Draft message");
  await t.press("Send draft");
  expect(t.labels().join(" ")).toMatch(/Codex can’t answer until/);
  expect(t.labels()).toContain("Let Claude go on");
  t.detail.usage = { at, windows: [], exhausted: true };
  await t.press("Send draft");
  expect(t.send).toHaveBeenCalledTimes(1);
});
