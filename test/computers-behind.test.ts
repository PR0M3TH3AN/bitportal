import { expect, it, vi } from "vitest";

// The settings' round as a page makes it, with the record of the computers standing in: how long that takes is not the round's.
const calls = vi.hoisted(() => [] as { done(): void }[]);
vi.mock("../src/shared/computers-record.js", () => ({
  COMPUTERS_D: "bitportal/agents-computers",
  recordShelf: () => ({}),
  keepComputers: () => new Promise<string>((done) => calls.push({ done: () => done("same") })),
}));
vi.mock("nswp-sdk/ui", () => ({ queryBacked: async () => ({ events: [], relays: {} }), publishBacked: async () => ({ relays: {} }) }));
vi.mock("../src/shared/session.js", () => ({ knownSignedIn: () => null, quietVault: async () => null, readSignedIn: async () => null }));

const storage = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};

it("a round comes back while the record's relays say nothing, and the records go one at a time", async () => {
  vi.stubGlobal("location", { search: "?signer=test" });
  vi.stubGlobal("window", { localStorage: storage(), dispatchEvent: () => true });
  vi.stubGlobal("localStorage", storage());
  vi.stubGlobal("sessionStorage", storage());
  const { runSync } = await import("../src/shared/sync-run.js");
  for (let i = 0; i < 3; i++) expect((await runSync()).why).toBeUndefined();
  // Three rounds are over; the first record still waits, and the two after it are one.
  expect(calls).toHaveLength(1);
  calls[0]!.done();
  await vi.waitFor(() => expect(calls).toHaveLength(2));
  calls[1]!.done();
  await new Promise((r) => setTimeout(r, 5));
  expect(calls).toHaveLength(2);
});
