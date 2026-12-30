import { expect, it } from "vitest";
import { landWords } from "../src/agents/land-words.js";

it("puts what they wrote into its box, also where that was sent, cleared or the same meanwhile", () => {
  expect(landWords("", "", "Move the arch")).toEqual({ words: "Move the arch", both: false });
  expect(landWords("Move", "Move", "Move the arch")).toEqual({ words: "Move the arch", both: false });
  expect(landWords(" ", "Move", "Move the arch")).toEqual({ words: "Move the arch", both: false });
  expect(landWords("Move the arch", "Move", "Move the arch")).toEqual({ words: "Move the arch", both: false });
  expect(landWords("Move", "Move", "")).toEqual({ words: "", both: false });
});

it("loses neither side's words", () => {
  expect(landWords("From the phone", "Move", "Move the arch")).toEqual({ words: "From the phone\n\nMove the arch", both: true });
  expect(landWords("From the phone", "Move", "")).toEqual({ words: "From the phone", both: false });
});

it("keeps both independent edits even when one is a substring, and respects a later deliberate deletion", () => {
  const was = "Send to Jo and Pat", short = "Send to Jo", long = was + " today";
  for (const [now, edit] of [[short, long], [long, short]]) {
    expect(landWords(now, was, edit)).toMatchObject({ words: now + "\n\n" + edit, both: true });
  }
  expect(landWords(long, long, short)).toEqual({ words: short, both: false });
  expect(landWords(long, was, was).words).toBe(long);
});

it("keeps the edit with a warning after sending and distinguishes an unexplained clear", () => {
  const edit = "Move the arch east";
  expect(landWords("", "Move", edit, true)).toEqual({ words: edit, both: false, notice: "Already sent. Your edit is here." });
  expect(landWords("", "Move", edit).notice).toMatch(/^What stood here was sent or cleared/);
  expect(landWords("", "", edit).notice).toBeUndefined();
});
