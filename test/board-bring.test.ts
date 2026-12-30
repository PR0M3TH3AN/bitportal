import { expect, it } from "vitest";
import { byProject, keepRun, notThere, readBrought, readersLine, readList, runFor, waitFor, type BringItem } from "../src/shared/board-bring.js";
import type { Card } from "../src/shared/board.js";

const file = (items: unknown) => JSON.stringify({ v: 1, items }), ME = "1".repeat(64);
const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

it("reads a file's requests in the form BitLogin takes, the same each time", () => {
  const raw = file([{ id: "x", title: " A  gate\n that\u200b closes ", area: "Garden", priority: 3, body: "It\u0007 squeaks.\r\n\nOil it.", checks: ["Quiet ", 5] }, { title: "Ivy", priority: 9 }]);
  expect(readList(raw)).toEqual([{ title: "A gate that closes", area: "Garden", priority: 3, body: "It squeaks.\r\n\nOil it.", checks: ["Quiet"] }, { title: "Ivy" }]);
  expect(readList(raw)).toEqual(readList(raw));
});

it("says what is wrong with a file, and never takes half of it", () => {
  const no = (raw: string) => { try { readList(raw); return ""; } catch (e) { return (e as Error).message; } };
  for (const raw of ["", "null", "[]", file([]), file("x")]) expect(no(raw)).toBe("This file isn't a list of requests.");
  expect(no(file([{ title: "A" }, { body: "b" }]))).toBe("Request 2 in this file has no title.");
  expect(no(file([{ title: "A", area: "Côte" }]))).toContain("project's name");
  expect(no(file([{ title: "A", body: "x".repeat(4001) }]))).toContain("4,000");
  expect(no(file([{ title: "A", area: "B" }, { title: "a", area: "B" }]))).toContain("twice");
  expect(no(file([{ title: "A" }, { title: "a", area: "general" }]))).toContain("twice");
  expect(no(file(Array.from({ length: 2001 }, (_, i) => ({ title: `T${i}` }))))).toContain("2,001 requests");
});

it("leaves out what the board has, and counts by project", () => {
  const items: BringItem[] = [{ title: "A gate", area: "Garden" }, { title: "A gate", area: "Museum" }, { title: "Ivy", area: "Garden" }, { title: "Loose" }];
  expect(notThere(items, [{ project: "Garden", title: "a GATE" }, { project: "", title: "Loose" }] as Card[]).map((i) => i.title + i.area)).toEqual(["A gateMuseum", "IvyGarden"]);
  expect(byProject(items)).toEqual([["Garden", 2], ["", 1], ["Museum", 1]]);
});

it("goes on with the same run for the same file, and only while BitLogin still takes it", async () => {
  const s = memory(), items: BringItem[] = [{ title: "A" }], NOW = 1_800_000_000, DAY = 86400;
  const one = (await runFor(ME, items, NOW - 60, s, NOW, 0))!;
  expect(one).toMatchObject({ owner: ME, at: NOW });
  expect(one.run).toMatch(/^[0-9a-f]{32}$/);
  expect((await runFor(ME, items, NOW - 60, s, NOW, 0))!.run, "nothing went out with it: it needn't be kept").not.toBe(one.run);
  keepRun({ ...one, asked: NOW + 5 }, s);
  expect(await runFor(ME, items, NOW - 60, s, NOW + 6 * DAY, 0)).toMatchObject({ run: one.run, at: one.at });
  expect((await runFor("2".repeat(64), items, NOW - 60, s, NOW, 0))!.run).not.toBe(one.run);
});

it("begins anew after a run that was begun only once the board shows what that one wrote", async () => {
  const items: BringItem[] = [{ title: "A" }], NOW = 1_800_000_000, DAY = 86400;
  const begun = async (over?: number) => { const s = memory(), r = (await runFor(ME, items, NOW - 60, s, NOW, 0))!; keepRun({ ...r, asked: NOW + 5, ...(over ? { over } : {}) }, s); return s; };
  const later = NOW + 7 * DAY;
  // The seven days are over; a roster signed since; or the file has changed: each would give the cards new addresses.
  for (const [list, roster, now] of [[items, NOW - 60, later], [items, NOW + 100, NOW + 4000], [[...items, { title: "B" }], NOW - 60, NOW + 4000]] as const) {
    const s = await begun(NOW + 90);
    expect(await runFor(ME, list, roster, s, now, 0)).toBeNull();
    expect(await runFor(ME, list, roster, s, now, NOW + 90)).toBeNull();
    expect((await runFor(ME, list, roster, s, now, NOW + 91))!.at).toBe(now);
  }
  const lost = await begun();
  expect(await runFor(ME, items, NOW - 60, lost, later, NOW + 2400), "nobody heard how it ended: BitLogin may have gone on").toBeNull();
  expect(await runFor(ME, items, NOW - 60, lost, later, NOW + 2406)).not.toBeNull();
});

it("says who can read them: the computers and agents they chose, and who works there", () => {
  const line = (...roles: string[]) => readersLine({ tags: [["d", "x"], ...roles.map((r, i) => ["p", String(i).repeat(64), r])] });
  expect(line("runner")).toBe("You and the computer you chose can read them. An agent working on it could read them too.");
  expect(line("runner", "runner")).toBe("You and the computers you chose can read them. An agent working on one of them could read them too.");
  expect(line("runner", "runner", "agent")).toBe("You, the computers and the agent you chose can read them. Other agents working on one of those computers could read them too.");
});

it("waits until the list of computers is a minute old", () => {
  expect([waitFor(1000, 1000), waitFor(1000, 1059), waitFor(1000, 1060), waitFor(1000, 9000)]).toEqual([60, 1, 0, 0]);
});

it("reads the answer: what is in, what still has to go, what was refused, and why it stopped", () => {
  const sent: BringItem[] = ["A", "B", "C", "D", "E", "F"].map((title) => ({ title })), answer = (list: string[], stopped?: string) => ({ results: list.map((status) => ({ id: "x", status })), ...(stopped ? { stopped } : {}) });
  expect(readBrought(sent, answer(["stored", "there", "removed", "stored", "stored", "stored"]))).toEqual({ done: 6, left: [], refused: [], why: "" });
  const cut = readBrought(sent, answer(["stored", "stored", "rejected", "unknown", "not-tried", "not-tried"], "room"));
  expect([cut.done, cut.refused.map((i) => i.title), cut.left.map((i) => i.title), cut.why]).toEqual([2, ["C"], ["D", "E", "F"], "Your space on BitRelay is full."]);
  expect(readBrought(sent, { results: [], stopped: "roster" })).toEqual({ done: 0, left: sent, refused: [], why: "", early: true });
  for (const none of [null, undefined, {}, answer(["stored"])]) expect(readBrought(sent, none)).toMatchObject({ done: 0, left: sent });
  expect(readBrought(sent, answer(["stored", "stored", "stored", "stored", "stored", "nonsense"])).left).toHaveLength(1);
  expect(readBrought(sent, answer(Array(6).fill("not-tried"), "never heard of")).why).toContain("nothing comes twice");
});
