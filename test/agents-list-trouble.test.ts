import { expect, it, vi } from "vitest";
import { createControls } from "nswp-sdk/ui";
import type { Agents } from "../src/shared/agents.js";
import { addAgentsControls, listTroubleWords } from "../src/shared/agents-controls.js";

const ME = "a".repeat(64);
function fixture(computers: { name: string }[]) {
  const controls = createControls({ title: "Agents" });
  const state = { why: "", account: ME as string | null };
  const agents = {
    computers: () => computers.map((c) => ({ host: { pubkey: "b".repeat(64), owner: ME, name: c.name, addedAt: 1 }, state: { sessions: [], host: c.name, missing: {} } })),
    onChange: vi.fn(), start: vi.fn(), close: vi.fn(), looking: vi.fn(), offers: () => [], asking: () => 0, asks: () => null, session: () => null, lines: () => [], earlier: () => false,
  } as unknown as Agents;
  const tab = addAgentsControls(controls, {
    agents, pubkey: () => state.account, allowed: () => true, allow: () => "", now: () => 100000, presenting: () => false,
    syncComputers: async () => "", checkingComputers: () => false, listTrouble: () => state.why,
  });
  const labels = () => (tab.refresh(), controls.view().sections.find((x) => x.id === "agents")!.items.map((x) => x.label));
  return { state, labels };
}

it("stands just above the button that tries again, and goes once the list is in step", () => {
  const { state, labels } = fixture([{ name: "Desk" }]);
  expect(labels()).toContain("Sync computers");
  expect(labels().join()).not.toContain("Press the button below");
  for (const why of ["unsent", "locked", "unreadable", "capacity"]) {
    state.why = why;
    const all = labels();
    expect(all[all.indexOf("Sync computers") - 1], why).toBe(listTroubleWords(why));
  }
  state.why = "";
  expect(labels().join()).not.toMatch(/button below/);
});

it("is there for someone whose computers never came, too", () => {
  const { state, labels } = fixture([]);
  state.why = "unreadable";
  const all = labels();
  expect(all[all.indexOf("Find my computers") - 1]).toContain("couldn't be read");
});
