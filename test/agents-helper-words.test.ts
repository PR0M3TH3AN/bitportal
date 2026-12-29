import { expect, it } from "vitest";
import { helperLabel, plainAsk } from "../src/shared/agent-helper.js";
import { readMessages, rowWords, type AgentSession } from "../src/shared/agents-format.js";

const id = "f".repeat(32);
const row = (state: string, phase?: string) => rowWords({ state, ...(phase ? { helper: { id, phase, busy: false } } : {}) } as AgentSession);

it("a row says one thing: what the helper did while the chat rests, else the chat's own state", () => {
  expect(row("stopped")).toBe("stopped");
  expect(row("stopped", "expired")).toBe("No answer");
  expect(row("idle", "finished")).toBe("Helper answered");
  expect(row("asks", "finished")).toBe("needs you");
  expect(row("working", "started")).toBe("working");
  // The headset's row has room for about 17 letters after "Claude · " (seen cut there on 2026-12-27).
  for (const phase of ["proposal", "asked", "started", "stopping", "uncertain", "finished", "failed", "busy", "stopped", "expired", "released"] as const)
    expect(helperLabel({ id, phase, busy: ["asked", "started", "stopping", "uncertain"].includes(phase) }).length, phase).toBeLessThanOrEqual(17);
});

it("a person never reads the mark an agent writes for its computer", () => {
  const ask = "BITAGENTS_HELPER: Which way does the oak gate open?", plain = "Question for a helper: Which way does the oak gate open?";
  const said = (who: string, words: string) => readMessages({ session: "a".repeat(8) + "-1111-4111-8111-" + "a".repeat(12), at: 1, turns: [{ who, words, at: "2026-12-27T12:00:00Z" }] })?.turns[0]?.words;
  expect(said("agent", "I can ask.\n" + ask)).toBe("I can ask.\n" + plain);
  expect(said("user", ask)).toBe(ask);
  expect(plainAsk(ask + "\nand more")).toBe(ask + "\nand more");
  expect(plainAsk("BITAGENTS_HELPER: Which way does…")).toBe("Question for a helper: Which way does…");
});
