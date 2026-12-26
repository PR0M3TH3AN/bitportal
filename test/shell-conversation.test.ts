import { describe, expect, it } from "vitest";
import { conversationSignals } from "../src/shell/conversation.js";

describe("the room is told the menu closed only once this page is done with the mouse", () => {
  it("waits for a sheet of this page's own, opened as the menu goes down", async () => {
    const heard: string[] = [];
    let sheet = false;
    const c = conversationSignals((name) => void heard.push(name), () => sheet);
    c.signal("menuClose");
    sheet = true;
    await Promise.resolve();
    c.settle();
    expect(heard).toEqual([]);
    sheet = false;
    c.settle();
    c.settle();
    expect(heard).toEqual(["menuClose"]);
  });
});
