import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { endings, follow, stepOf, type Sent } from "../src/agents/endings.js";
import type { AgentLine } from "../src/shared/agents.js";

const you = (more: Partial<AgentLine> = {}): AgentLine => ({ key: "send-1", who: "you", text: "private words", at: 1, sent: "waiting", ...more });
const note = (delivery: string): AgentLine => ({ key: "n", who: "note", text: "", at: 2, of: "send-1", delivery });
const here: AgentLine = { key: "rec-1", mine: "send-1", who: "user", text: "private words", at: 1, sent: "here" };
const reply: AgentLine = { key: "rec-2", who: "agent", text: "an answer", at: 3 };

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

function page() {
  const got: string[] = [];
  let lines: AgentLine[] = [], looking = true, changed = () => {};
  const e = endings({
    agents: { lines: () => lines, onChange: (f) => { changed = f; return () => {}; } },
    watching: () => looking,
    ended: (how, kind) => got.push(`${how} ${kind}`),
    answeredIn: (ms, kind) => got.push(`${ms}ms ${kind}`),
  });
  return {
    got,
    show: (...l: AgentLine[]) => { lines = l; changed(); },
    look: (on: boolean) => { looking = on; },
    send: (result: Sent["result"], more: Partial<Sent> = {}) => e.sent({ host: "h", session: "s", kind: "claude", at: Date.now(), busy: false, result, ...more }),
  };
}
const ok = { ok: true, said: "", line: "send-1" };

it("follows one page's messages from every view of its threads", () => {
  let lines: AgentLine[] = [you()], changed = () => {};
  const got: string[] = [], f = follow({ lines: () => lines, onChange: (g) => { changed = g; return () => {}; } },
    { ended: (how, kind) => got.push(`${how} ${kind}`), answeredIn: (ms, kind) => got.push(`${ms}ms ${kind}`), used: () => got.push("used") });
  let front = "s";
  f.used();
  expect(got.splice(0)).toEqual(["used"]);
  f.watch(() => false);
  f.watch((_, session) => session === front);
  const send = () => f.sent({ host: "h", session: "s", kind: "codex", at: Date.now(), busy: false, result: ok });
  send();
  vi.advanceTimersByTime(3000);
  lines = [here, reply]; changed();
  expect(got.splice(0)).toEqual(["3000ms codex", "answered codex"]);
  // In front in none of them: answered all the same, and no time.
  front = "another"; lines = [you()]; changed();
  send();
  vi.advanceTimersByTime(3000);
  lines = [here, reply]; changed();
  expect(got).toEqual(["answered codex"]);
});

it("ends what is still open when the page goes, at the step it has reached, once and with no time", () => {
  let lines: AgentLine[] = [you()], changed = () => {};
  const got: string[] = [], f = follow({ lines: () => lines, onChange: (g) => { changed = g; return () => {}; } },
    { ended: (how, kind) => got.push(`${how} ${kind}`), answeredIn: (ms, kind) => got.push(`${ms}ms ${kind}`), used: () => {} });
  const send = () => f.sent({ host: "h", session: "s", kind: "claude", at: Date.now(), busy: false, result: ok });
  f.leave();
  expect(got).toEqual([]);
  send();
  f.leave();
  expect(got.splice(0)).toEqual(["sent claude"]);
  lines = [here]; send();
  f.leave();
  expect(got.splice(0)).toEqual(["read claude"]);
  // Kept by the browser and come back to: it was counted already.
  lines = [here, reply]; changed();
  vi.advanceTimersByTime(11 * 60_000);
  f.leave();
  expect(got).toEqual([]);
});

it("reads a message's step from what the thread shows", () => {
  expect(stepOf([], "send-1")).toBeNull();
  expect(stepOf([you()], "send-1")).toBe("unsure");
  expect(stepOf([you(), note("unknown")], "send-1")).toBe("unsure");
  for (const [d, step] of [["queued", "confirmed"], ["accepted", "confirmed"], ["steered", "confirmed"], ["started", "read"], ["completed", "read"], ["failed", "failed"]] as const)
    expect(stepOf([you(), note(d)], "send-1")).toBe(step);
  expect(stepOf([{ ...here, sent: "queued" }], "send-1")).toBe("confirmed");
  expect(stepOf([reply, here], "send-1")).toBe("read");
  expect(stepOf([here, reply], "send-1")).toBe("answered");
  expect(stepOf([you({ sent: "delivered" }), reply], "send-1")).toBe("confirmed");
  expect(stepOf([you({ sent: "delivered", replied: true }), reply], "send-1")).toBe("answered");
});

it("counts an answered message once, with the time to its first words", () => {
  const p = page();
  p.show(you());
  p.send(ok);
  vi.advanceTimersByTime(3000);
  p.show(you(), note("queued"));
  p.show(here);
  expect(p.got).toEqual([]);
  vi.advanceTimersByTime(4000);
  p.show(here, reply);
  p.show(here, reply, { ...reply, key: "rec-3" });
  vi.advanceTimersByTime(20 * 60_000);
  expect(p.got).toEqual(["7000ms claude", "answered claude"]);
});

it("counts no time for an answer found on coming back, nor for words from the middle of other work", () => {
  const p = page();
  p.show(you());
  p.send(ok, { kind: "codex" });
  p.look(false);
  vi.advanceTimersByTime(6000);
  p.look(true);
  p.show(here, reply);
  p.show(you({ sent: "delivered", replied: true }), reply);
  p.send(ok, { busy: true });
  expect(p.got).toEqual(["answered codex", "answered claude"]);
});

it("counts no time when a page kept out of sight is woken for a moment and finds the answer", () => {
  // BitBrowser keeps a closed panel's page, and asks it twice what it still holds: it counts as visible for that long.
  const p = page();
  p.show(you());
  p.send(ok);
  p.look(false);
  vi.advanceTimersByTime(45_000);
  p.look(true);
  vi.advanceTimersByTime(1000);
  p.show(here, reply);
  vi.advanceTimersByTime(1000);
  p.look(false);
  expect(p.got).toEqual(["answered claude"]);
  // Nor is a computer silent for those moments.
  p.show(you());
  p.send(ok);
  p.look(false);
  vi.advanceTimersByTime(45_000);
  p.look(true);
  vi.advanceTimersByTime(2000);
  p.look(false);
  vi.advanceTimersByTime(5 * 60_000);
  expect(p.got).toEqual(["answered claude"]);
});

it("says silent after a minute without a word from the computer, but only while somebody looks", () => {
  const p = page();
  p.show(you());
  p.look(false);
  p.send(ok);
  vi.advanceTimersByTime(3 * 60_000);
  expect(p.got).toEqual([]);
  p.look(true);
  vi.advanceTimersByTime(61_000);
  expect(p.got).toEqual(["silent claude"]);
});

it("says the last step once nothing further came for ten minutes", () => {
  const p = page();
  p.show(you(), note("queued"));
  p.send(ok);
  vi.advanceTimersByTime(8 * 60_000);
  p.show(here);
  vi.advanceTimersByTime(9 * 60_000);
  expect(p.got).toEqual([]);
  vi.advanceTimersByTime(2 * 60_000);
  expect(p.got).toEqual(["read claude"]);
});

it("doesn't call a computer silent because this device slept", () => {
  const p = page();
  p.show(you());
  p.send(ok);
  vi.setSystemTime(Date.now() + 3600_000);
  vi.advanceTimersByTime(5000);
  expect(p.got).toEqual([]);
  p.show(here, reply);
  expect(p.got).toEqual(["answered claude"]);
});

it("counts what never went, and nothing where the visitor has something to put right", () => {
  const p = page();
  p.show(you());
  p.send({ ok: false, said: "", step: "silent" });
  p.send({ ok: false, said: "", step: "failed", line: "send-1" });
  p.send({ ok: false, said: "At most 8000 characters." });
  expect(p.got).toEqual(["silent claude", "failed claude"]);
});

it("takes the same words pressed again after a lost connection as one message", () => {
  const p = page();
  p.show(you(), note("unknown"));
  p.send({ ok: false, said: "", line: "send-1" });
  vi.advanceTimersByTime(2 * 60_000);
  p.send(ok);
  p.show(you(), note("failed"));
  p.show(here, reply);
  expect(p.got).toEqual(["failed claude"]);
});

it("forgets a message whose thread is gone, as after signing out", () => {
  const p = page();
  p.show(you());
  p.send(ok);
  p.show();
  vi.advanceTimersByTime(30 * 60_000);
  expect(p.got).toEqual([]);
});
