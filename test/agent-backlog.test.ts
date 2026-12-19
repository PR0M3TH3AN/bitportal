import { describe, expect, it } from "vitest";
import { BITRELAY, byArea, holderWords, readItem, readList, relayWords, rosterRelays, rosterTemplate, startText } from "../src/shared/agent-backlog.js";

const item = (o: Record<string, unknown> = {}) => ({ id: "0123456789ab", title: "Hand menu in Forge", area: "Forge", priority: 1, status: "ready", body: "Open it on the left wrist.", checks: ["opens on the wrist"], requester: "owner", created: 1, updated: 2, ...o });

describe("the shared backlog, as Agents reads it (nswp-agents D347)", () => {
  it("reads an item field by field and drops what isn't one", () => {
    expect(readItem(item())).toMatchObject({ title: "Hand menu in Forge", status: "ready", claim: null });
    expect(readItem(item({ status: "deployed" }))).toBeNull();
    expect(readItem(item({ id: "../x" }))).toBeNull();
    expect(readItem(item({ pr: "javascript:alert(1)" }))!.pr).toBe("");
    expect(readItem(item({ pr: "https://github.com/PR0M3TH3AN/forge/pull/7" }))!.pr).toBe("https://github.com/PR0M3TH3AN/forge/pull/7");
    expect(readItem(item({ priority: 9 }))!.priority).toBe(3);
    expect(readList({ ok: true, total: 3, items: [item(), { nonsense: 1 }] })).toMatchObject({ total: 3, items: [{ id: "0123456789ab" }] });
    expect(readList({ok:true,items:[item()],next:"0123456789ab"})?.next).toBe("0123456789ab");
    expect(readList({ok:true,items:[item()],next:"wrong"})?.next).toBeUndefined();
    expect(readList({ ok: false, why: "this computer doesn't keep the backlog" })).toBeNull();
  });
  it("groups by area, then status and priority", () => {
    const g = byArea([item({ id: "000000000001", area: "BitLogin", status: "done" }), item({ id: "000000000002", status: "review" }), item({ id: "000000000003", priority: 0 })].map((x) => readItem(x)!));
    expect(g.map(([a, l]) => [a, l.map((i) => i.id)])).toEqual([["BitLogin", ["000000000001"]], ["Forge", ["000000000003", "000000000002"]]]);
  });
  it("says who holds it and how long the lease has left", () => {
    const held = readItem(item({ status: "claimed", claim: { holder: "astra", machine: "desktop", by: "rule", at: 1, until: 1000 + 600 } }))!;
    expect(holderWords(held, 1000)).toBe("astra on desktop, lease 10 min");
    expect(holderWords(readItem(item({ status: "claimed", claim: { holder: "owner", session: "new claude session", until: null } }))!, 1000)).toBe("held for new claude session");
  });
  it("hands an item to a new session with its id and the hold's number", () => {
    const text = startText(readItem(item())!, "ab".repeat(32));
    expect(text).toMatch(/^Backlog item 0123456789ab \(Forge, priority 1\): Hand menu in Forge/);
    expect(text).toMatch(/- opens on the wrist/);
    expect(text).toMatch(/claim, id 0123456789ab, handover (ab){32}/);
    expect(text).toMatch(/Only I mark it done/);
  });
  it("writes the roster as the hosts read it, BitRelay deciding when it's there", () => {
    const t = rosterTemplate({ runners: ["a".repeat(64)], agents: [{ pubkey: "b".repeat(64), name: "astra" }], relays: ["wss://r1.example", BITRELAY, "wss://r2.example"], leaseMinutes: 30, settleSeconds: 10, mostClaims: 1 }, 1000.7);
    expect(t.kind).toBe(30441);
    expect(t.created_at).toBe(1000);
    expect(t.tags).toContainEqual(["d", "bitblocks.backlog.roster"]);
    expect(t.tags).toContainEqual(["p", "b".repeat(64), "agent", "astra"]);
    expect(t.tags).toContainEqual(["decider", BITRELAY]);
    expect(rosterRelays("")).toEqual([BITRELAY]);
    expect(rosterRelays("wss://a.example/, wss://a.example")).toEqual(["wss://a.example"]);
    expect(rosterRelays("ws://plain.example")).toHaveProperty("why");
    expect(relayWords(2)).toMatch(/BitRelay/);
    expect(relayWords(3)).toMatch(/with 1 down/);
  });
});
