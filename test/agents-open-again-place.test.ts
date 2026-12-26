import { expect, it } from "vitest";
import { findMark, lineName, readOpen, type Mark } from "../src/agents/open-again.js";

const line = (who: string, at: number, text: string, undated = false) => ({ who, at, text, ...(undated ? { undated } : {}) });
const mark = (l: ReturnType<typeof line>): Mark => ({ line: lineName(l), at: l.undated ? 0 : l.at, path: [], by: 0 });
const talk = [line("user", 10, "Hello"), line("agent", 20, "Done."), line("user", 30, "Again"), line("agent", 40, "Done.")];

it("finds the message by what it says and when, whoever's list it is in", () => {
  expect(findMark(mark(talk[1]!), talk)).toEqual({ index: 1, older: false, same: true });
  expect(findMark(mark(talk[3]!), talk)).toEqual({ index: 3, older: false, same: true });
  // "you" on the page that sent it is "user" in its computer's record.
  expect(findMark(mark(line("you", 30, "Again")), talk).index).toBe(2);
  // Without a time of its own, the time it came in with says nothing.
  expect(findMark(mark(line("agent", 99, "Late", true)), [...talk, line("agent", 7, "Late", true)]).index).toBe(4);
});
it("says where it lies when it isn't here", () => {
  expect(findMark(mark(line("agent", 5, "Older")), talk)).toEqual({ index: -1, older: true });
  // It changed since, or went: the first from its time on.
  expect(findMark(mark(line("agent", 25, "Gone")), talk)).toEqual({ index: 2, older: false });
  expect(findMark(mark(line("agent", 50, "Newer than all")), talk)).toEqual({ index: -1, older: false });
  expect(findMark(mark(line("agent", 0, "Undated and gone", true)), talk)).toEqual({ index: -1, older: false });
  expect(findMark(mark(talk[0]!), [])).toEqual({ index: -1, older: false });
});
it("takes from the device only what has the right form", () => {
  const good = { host: "h", id: "1", wide: true, mark: { line: "k", at: 1, path: [0, 2], by: -0.5 }, list: true };
  expect(readOpen(good)).toEqual(good);
  expect(readOpen({ ...good, list: "yes", wide: 1, more: 2 })).toEqual({ host: "h", id: "1", wide: false, mark: good.mark });
  for (const bad of [null, 3, {}, { host: "h" }, { host: 1, id: "1" }]) expect(readOpen(bad)).toBeUndefined();
  for (const m of [{ ...good.mark, path: [-1] }, { ...good.mark, path: [0, 0, 0, 0, 0, 0, 0] }, { ...good.mark, by: null }, { line: "k" }, "x"])
    expect(readOpen({ host: "h", id: "1", mark: m })).toEqual({ host: "h", id: "1", wide: false });
});
