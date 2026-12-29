import { expect, it } from "vitest";
import { COMMENT_MOST, commentsDesk, doneLookup, type Done, type DoneAs } from "../src/shared/comments-desk.js";

it("returns the same first completion for new snapshots, duplicate IDs, and empty lists", () => {
  const lookup = doneLookup();
  let seed = 729;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const states: DoneAs[] = ["sent", "removed", "going", "back"];
  for (let round = 0; round < 256; round++) {
    const count = round === 0 ? 0 : round === 1 ? COMMENT_MOST.done : Math.floor(random()*100);
    const rows: Done[] = Array.from({length:count}, () => [
      String(Math.floor(random()*40)), states[Math.floor(random()*4)]!, Math.floor(random()*1e6),
    ]);
    for (let i=0; i<=40; i++) {
      const id = String(i);
      if (lookup(rows, id) !== rows.find(d => d[0] === id)) throw Error("Different completion at " + round + "/" + id);
    }
    expect(lookup([], "0")).toBeUndefined();
  }
});

it("looks through a full comment history once for repeated list reads and reconciliation", () => {
  const lookup = doneLookup();
  let reads = 0;
  const rows: Done[] = Array.from({length:COMMENT_MOST.done}, (_,i) => {
    const row: Done = [String(i), "removed", 1];
    Object.defineProperty(row, 0, {get: () => { reads++; return String(i); }});
    return row;
  });
  const misses = (count:number, get: (list: Done[], id:string) => Done | undefined) => {
    reads = 0;
    for (let i = 0; i < count; i++) if (get(rows, "other" + i)) throw Error("Unexpected match");
    return reads;
  };
  const old = (list: Done[], id:string) => list.find(d => d[0] === id);
  expect(misses(COMMENT_MOST.all, old)).toBe(12000);
  expect(misses(COMMENT_MOST.done, old)).toBe(160000);
  expect(misses(COMMENT_MOST.all, lookup)).toBe(400);
  expect(misses(COMMENT_MOST.done, lookup)).toBe(0);
});

it("uses the index on the desk and discards it on an account change", async () => {
  let owner = "first", reads = 0;
  const history: Done[] = Array.from({length:COMMENT_MOST.done}, (_,i) => {
    const row: Done = [String(i), "sent", 1000];
    Object.defineProperty(row, 0, {get: () => { reads++; return String(i); }});
    return row;
  });
  const desk = commentsDesk({
    now: () => 1000000, me: () => owner, signedOut: () => false, vault: async () => null,
    record: {fetch: async () => null, put: async () => false},
    box: {lock() {}, forget() {}, use: async who => ({waiting:[],done:who === "first" ? history : [],wraps:[]})},
  });
  desk.again();
  await desk.loaded();
  reads = 0;
  for (let i=0; i<history.length; i++) expect(desk.sent(String(i))).toBe(true);
  expect(reads).toBe(history.length);
  owner = "second";
  expect(desk.sent("0")).toBe(false);
  desk.again();
  await desk.loaded();
  expect(desk.sent("0")).toBe(false);
});
