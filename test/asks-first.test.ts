import { describe, expect, it } from "vitest";
import { asksFirst } from "../src/shell/menu.js";

/** A question from BitLogin ("BitLogin asks", `bl-asks`) is drawn first in the shell's menu while it is there. */
describe("BitLogin's question first", () => {
  it("moves bl-asks to the front, keeping the others in their order", () => {
    const v = { sections: [{ id: "travel" }, { id: "you" }, { id: "help" }, { id: "bl-asks" }, { id: "doors" }] };
    expect(asksFirst(v).sections.map((s) => s.id)).toEqual(["bl-asks", "travel", "you", "help", "doors"]);
  });
  it("leaves a view with no question, or with it first already, as it is", () => {
    const none = { sections: [{ id: "travel" }, { id: "you" }] };
    expect(asksFirst(none)).toBe(none);
    const first = { sections: [{ id: "bl-asks" }, { id: "travel" }] };
    expect(asksFirst(first)).toBe(first);
  });
});
