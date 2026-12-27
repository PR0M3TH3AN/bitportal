import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Controls } from "nswp-sdk/ui";

/** A tip in progress is kept open: what Agents asks BitLogin for waits, and says so. */
const m = vi.hoisted(() => ({ ask: vi.fn(), open: vi.fn(), tab: { allow: async (): Promise<string> => "" } }));
vi.mock("../src/shared/session.js", () => ({
  askFor: m.ask, stillOpenWords: m.open, asks: () => [], knownSignedIn: () => null, needsAllow: () => false,
  onSignedInChange: () => () => {}, quietVault: async () => null, readSignedIn: async () => null, signIn: async () => false, signInHost: () => "login.test",
}));
vi.mock("../src/shared/agents.js", () => ({ createAgents: () => ({ start() {}, list: async () => {}, onChange: () => () => {} }) }));
vi.mock("../src/shared/agent-sync.js", () => ({ computerSync: () => ({ checking: () => false, resume() {}, accountChanged() {}, start() {} }) }));
vi.mock("../src/shared/agents-controls.js", () => ({ addAgentsControls: (_: unknown, o: { allow(): Promise<string> }) => ((m.tab = o), { refresh() {} }) }));
import { homeAgents } from "../src/shared/agents-home.js";
import { mayShareFiles } from "../src/shared/agents-allow.js";

beforeEach(() => {
  vi.stubGlobal("addEventListener", () => {});
  vi.stubGlobal("window", new EventTarget());
  vi.stubGlobal("document", { hidden: false, addEventListener() {} });
  m.open.mockReturnValue("");
});
afterEach(() => (vi.unstubAllGlobals(), vi.resetAllMocks()));

it("says which one is open when messages are to be allowed, and a no is still a no", async () => {
  homeAgents({ controls: {} as Controls, me: () => null, relays: () => [], presenting: () => false });
  m.ask.mockResolvedValue("open");
  m.open.mockReturnValue("Your tip is still open there.");
  expect(await m.tab.allow()).toBe("Your tip is still open there.");
  m.ask.mockResolvedValue("declined");
  expect(await m.tab.allow()).toContain("Nothing was changed");
  m.ask.mockResolvedValue("blocked");
  expect(await m.tab.allow()).toContain("is ready now");
});

it("keeps the words that came with the answer, though the tip is done before they are shown", async () => {
  m.ask.mockResolvedValue("open");
  m.open.mockReturnValue("Your tip is still open there.");
  const asked = mayShareFiles("Try Send again.");
  await new Promise((ok) => setTimeout(ok, 5));
  m.open.mockReturnValue("");
  expect(await asked).toBe("Your tip is still open there.");
  expect(await mayShareFiles("Try Send again.")).toBe("Try Send again.");
  m.ask.mockResolvedValue("allowed");
  expect(await mayShareFiles("Try Send again.")).toBe("");
});
