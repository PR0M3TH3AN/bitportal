import { expect, it, vi } from "vitest";
import { providerCapabilities } from "../src/shared/agent-capabilities.js";
import { commands, runCommand } from "../src/shared/agent-commands.js";
import type { AgentInteraction, AgentSession } from "../src/shared/agents-format.js";

const session: AgentSession = {
  id: "f4444444-4444-4444-8444-444444444444", title: "Door", folder: "Cathedral", updated: 90,
  kind: "codex", where: "desktop", state: "working", can: ["send"],
};
const base = { session, writable: true, detail: { model: "current", steerTurn: "turn-a" }, canRefreshUsage: true };
const now = 100;

it("only offers the exact confirmed turn to a writable Codex composer", () => {
  expect(providerCapabilities(base, now).steer.turn).toBe("turn-a");
  expect(providerCapabilities({...base,detail:{}}, now).steer.reason).toMatch(/Codex on the computer has this step/);
  expect(providerCapabilities({...base,detail:{},session:{...session,where:"runner"}}, now).steer.reason).toMatch(/goes in after it/);
  expect(providerCapabilities({ ...base, session: { ...session, where: "runner" } }, now).steer.turn).toBe("turn-a");
  for (const change of [
    { writable: false }, { detail: {} }, { model: "other" }, { attachment: true },
    { session: { ...session, where: "saved" } }, { session: { ...session, can: [] } },
  ]) {
    const steer = providerCapabilities({ ...base, ...change }, now).steer;
    expect(steer.turn).toBe("");
    expect(steer.reason).not.toBe("It can take a message right now.");
  }
});

it("keeps the current model distinct from models the runner offers for the next message", () => {
  const saved = { ...base, session: { ...session, where: "saved" }, detail: { models: ["one", "two", "one"] } };
  expect(providerCapabilities(base, now).model.choices).toEqual([]);
  expect(providerCapabilities(saved, now).model.choices).toEqual(["one", "two"]);
  expect(providerCapabilities({ ...saved, steering: "previous" }, now).model.choices).toEqual([]);
  expect(providerCapabilities({ ...saved, writable: false }, now).model.choices).toEqual([]);
});

it("keeps reported Claude usage but does not offer a Codex refresh or Steer", () => {
  const claude = { ...base, session: { ...session, kind: "claude" as const, where: "app" },
    detail: { ...base.detail, usage: { at: 95, exhausted: true, reset: 110, windows: [] } } };
  const caps = providerCapabilities(claude, now);
  expect(caps.usage).toMatchObject({ limited: true, refresh: false });
  expect(caps.steer.turn).toBe("");
  expect(providerCapabilities(claude, 110).usage.limited).toBe(false);
  expect(providerCapabilities(base, now).usage.refresh).toBe(true);
  expect(providerCapabilities({ ...base, canRefreshUsage: false }, now).usage.refresh).toBe(false);
});

it("describes only a current structured decision and never exports its private contents", () => {
  const asks = { ...base, session: { ...session, state: "asks" as const, where: "runner" } };
  const interaction: AgentInteraction = {
    id: "private-id", kind: "permission", title: "private-command", expires: 120, questions: [],
  };
  const context = { ...asks, detail: { interaction } };
  const caps = providerCapabilities(context, now);
  expect(caps.approval.request).toBe("permission");
  expect(JSON.stringify(caps)).not.toContain("private-");
  expect(providerCapabilities(context, 120).approval.request).toBeUndefined();
  expect(providerCapabilities(asks, now).approval.request).toBeUndefined();
  expect(providerCapabilities(asks, now).approval.reason).toContain("computer");
});

it("status stays local, reports unknown child status and never infers progress from prose", () => {
  const action = vi.fn();
  const menu = commands({ ...base, session: { ...session, title: "↳ Subagent requested · Done" },
    earlier: false, refresh: action, previous: action, delivery: action, select: action });
  expect(providerCapabilities(base, now).children.available).toBe(false);
  expect(runCommand(menu, "/status").said).toContain("Subagent status unavailable");
  expect(runCommand(menu, "/model").said).toContain("New thread");
  expect(action).not.toHaveBeenCalled();
});
