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
