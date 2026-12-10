import { describe, expect, it } from "vitest";
import { createWorkerFeed, serveWorkerFeed } from "bitfeed";
import type { AccessSnapshot } from "bitfeed/access";
import { composeShelves, rankShelves, shelfCandidates, shelfFeed } from "../src/shared/rank.js";
import type { Candidate } from "../src/shared/shelves.js";

// The lobby's worker is BitFeed's own (`serveWorkerFeed`, BitFeed 0.10.0; src/lobby/feed-worker.ts), the page's end
// `createWorkerFeed` (src/lobby/main.ts, and the room's walls in src/walk/main.ts). Here both ends sit on a
// MessageChannel, as a page and its worker do.
describe("the lobby's shelves, through BitFeed's worker calls", () => {
  const OP = "ab".repeat(32);
  const at = (n: string) => `37300:${OP}:${n}`;
  const ACCESS: AccessSnapshot = { v: 1, namespace: "bitportal", operators: [OP], people: { allow: [], deny: [] }, addresses: { allow: [], deny: [] }, topics: { allow: [], deny: [] }, words: { deny: [] }, items: { allow: [], deny: [], makersAllow: [], makersDeny: [] }, lists: [], unread: {}, hash: "test" };
  const now = 1_800_000_000;
  const day = 86400;
  const cands: Candidate[] = [
    { id: at("first"), createdAt: now - 40 * day, rank: 0, total: 4, fits: true, intensity: "low", topics: ["art"] },
    { id: at("second"), createdAt: now - 30 * day, rank: 1, total: 4, fits: true, intensity: null },
    { id: at("ride"), createdAt: now - 1 * day, rank: 2, total: 4, fits: true, intensity: "high", topics: ["games"] },
    { id: at("headset-only"), createdAt: now - 2 * day, rank: 3, total: 4, fits: false, intensity: "low" },
  ];
  const pair = () => {
    const { port1, port2 } = new MessageChannel();
    const stop = serveWorkerFeed(port2, shelfFeed);
    const wf = createWorkerFeed(port1);
    return { wf, done: () => { wf.close(); stop(); port1.close(); port2.close(); } };
  };

  it("composes the same shelves, in the same order, with the same reasons, as on the page", async () => {
    const { wf, done } = pair();
    try {
      await wf.setCandidates(shelfCandidates(cands));
      const tastes = { like: ["art"], dislike: ["games"] };
      const there = await composeShelves((r) => wf.compose(r), now, "2026-11-17", tastes, ACCESS);
      const here = await rankShelves(cands, now, "2026-11-17", tastes, ACCESS);
      expect(there).toEqual(here);
      expect(there.map((s) => s.id)).toEqual(["start", "gentle", "new", "tag-art"]);
    } finally {
      done();
    }
  });

  it("takes only what changed, and composes over it", async () => {
    const { wf, done } = pair();
    try {
      await wf.setCandidates(shelfCandidates(cands));
      const newer: Candidate = { id: at("newest"), createdAt: now - 60, rank: 4, total: 5, fits: true, intensity: "low" };
      await wf.updateCandidates({ add: shelfCandidates([newer]), remove: [at("second")] });
      const shelves = await composeShelves((r) => wf.compose(r), now, "2026-11-17", { like: [] }, ACCESS);
      const newest = shelves.find((s) => s.id === "new")!;
      expect(newest.items[0]!.id).toBe(at("newest"));
      expect(shelves.flatMap((s) => s.items.map((i) => i.id))).not.toContain(at("second"));
    } finally {
      done();
    }
  });

  it("the room's walls: only the start shelf is composed", async () => {
    const { wf, done } = pair();
    try {
      await wf.setCandidates(shelfCandidates(cands));
      const shelves = await composeShelves((r) => wf.compose(r), now, "2026-11-17", { like: [] }, ACCESS, null, ["start"]);
      expect(shelves.map((s) => s.id)).toEqual(["start"]);
      expect(shelves[0]).toEqual((await rankShelves(cands, now, "2026-11-17", { like: [] }, ACCESS))[0]);
    } finally {
      done();
    }
  });

  it("the operators' lists, enforced in the worker as on the page", async () => {
    const { wf, done } = pair();
    try {
      await wf.setCandidates(shelfCandidates(cands));
      const blocked: AccessSnapshot = { ...ACCESS, topics: { allow: [], deny: ["games"] }, hash: "blocked" };
      const there = await composeShelves((r) => wf.compose(r), now, "2026-11-17", { like: [] }, blocked);
      expect(there).toEqual(await rankShelves(cands, now, "2026-11-17", { like: [] }, blocked));
    } finally {
      done();
    }
  });
});
