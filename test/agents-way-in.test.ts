import { expect, it } from "vitest";
import { createControls } from "nswp-sdk/ui";
import type { Agents } from "../src/shared/agents.js";
import { addAgentsControls, HAVE_IT, WAY_IN } from "../src/shared/agents-controls.js";

function tab(me: string | null) {
  const controls = createControls({ title: "BitAgents" });
  const agents = { computers: () => [], session: () => null, onChange() {}, start() {}, stop() {}, close() {}, asking: () => 0, asks: () => null, offers: () => [], lines: () => [], earlier: () => false, looking() {} } as unknown as Agents;
  addAgentsControls(controls, { agents, pubkey: () => me, allowed: () => true, allow: () => "", now: () => 1000, presenting: () => false, signInRow: { label: () => HAVE_IT, press() {} } });
  const section = () => controls.view().sections.find((s) => s.id === "agents")!;
  return { section, labels: () => section().items.map((r) => r.label), press: (label: string) => controls.run(section().items.find((r) => r.label === label)!.id) };
}

it("says what it needs before anybody signs in or allows anything", () => {
  const { section, labels } = tab(null);
  expect(section().note).toBe(WAY_IN);
  expect(WAY_IN).toMatch(/small program on that computer, which isn’t out yet/);
  expect(labels()).toEqual([HAVE_IT]);
});

it("keeps the repository’s command and the npub behind Other ways", async () => {
  const { labels, press } = tab("a".repeat(64));
  const has = (w: RegExp) => labels().some((l) => w.test(String(l)));
  expect([has(/^Get BitAgents/), has(/repo/), has(/npub/)]).toEqual([true, false, false]);
  press("Other ways");
  await Promise.resolve();
  expect([has(/repo/), has(/npub/)]).toEqual([true, true]);
  press("Hide other ways");
  await Promise.resolve();
  expect([has(/repo/), has(/npub/)]).toEqual([false, false]);
});
