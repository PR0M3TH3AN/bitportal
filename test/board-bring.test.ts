import { expect, it } from "vitest";
import { byProject, notThere, readBrought, readList, runFor, type BringItem } from "../src/shared/board-bring.js";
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
  const one = await runFor(ME, items, NOW - 50, s, NOW);
  expect(one).toMatchObject({ owner: ME, at: NOW });
  expect(one.run).toMatch(/^[0-9a-f]{32}$/);
  expect(await runFor(ME, items, NOW - 50, s, NOW + 6 * DAY)).toEqual(one);
  for (const other of [await runFor(ME, [{ title: "B" }], NOW - 50, memory(), NOW), await runFor("2".repeat(64), items, NOW - 50, s, NOW)]) expect(other.run).not.toBe(one.run);
  const late = memory(), first = await runFor(ME, items, 0, late, NOW);
  expect((await runFor(ME, items, 0, late, NOW + 7 * DAY)).run).not.toBe(first.run);
  const signed = memory(), before = await runFor(ME, items, 0, signed, NOW);
  expect((await runFor(ME, items, NOW + 60, signed, NOW + 90)).run, "a roster signed since: older cards would be refused").not.toBe(before.run);
});

it("reads the answer: what is in, what still has to go, what was refused, and why it stopped", () => {
  const sent: BringItem[] = ["A", "B", "C", "D", "E", "F"].map((title) => ({ title })), answer = (list: string[], stopped?: string) => ({ results: list.map((status) => ({ id: "x", status })), ...(stopped ? { stopped } : {}) });
  expect(readBrought(sent, answer(["stored", "there", "removed", "stored", "stored", "stored"]))).toEqual({ done: 6, left: [], refused: [], why: "" });
  const cut = readBrought(sent, answer(["stored", "stored", "rejected", "unknown", "not-tried", "not-tried"], "room"));
  expect([cut.done, cut.refused.map((i) => i.title), cut.left.map((i) => i.title), cut.why]).toEqual([2, ["C"], ["D", "E", "F"], "Your space on BitRelay is full."]);
  for (const none of [null, undefined, {}, answer(["stored"])]) expect(readBrought(sent, none)).toMatchObject({ done: 0, left: sent });
  expect(readBrought(sent, answer(["stored", "stored", "stored", "stored", "stored", "nonsense"])).left).toHaveLength(1);
  expect(readBrought(sent, answer(Array(6).fill("not-tried"), "never heard of")).why).toContain("nothing comes twice");
});
