import { describe, expect, it } from "vitest";
import { chatBesideTab } from "../src/walk/chat-beside-tab.js";

/**
 * The kit's menu in a headset, as far as this goes (0.183.0, console-sheet.ts): a side of the chat, drawn only as it is
 * asked for, never as the tab changes, and not drawn while the BitAgents tab is up.
 */
function menu(section: string, side = "") {
  const m = { section, side, drawn: "", sent: [] as string[] };
  const kit = (name: string) => {
    if (name === "show:room") m.section = "room";
    const asked = name === "toggle:chat" ? "room" : name === "toggle:feed" ? "feed" : "";
    if (!asked) return;
    m.side = m.side === asked ? "" : asked;
    m.drawn = m.section === "agents" ? "" : m.side;
  };
  const filled = () => m.section === "agents";
  const seen = () => m.drawn;
  const signal = (name: string) => {
    m.sent.push(name);
    kit(name);
    ours(name);
  };
  const ours = chatBesideTab({ filled, seen, signal });
  return { m, seen, signal };
}

describe("Chat, pressed on the BitAgents tab in a headset", () => {
  it("goes to the Room tab, with the chat beside it", () => {
    const { m, seen, signal } = menu("agents");
    signal("toggle:chat");
    expect(m.section).toBe("room");
    expect(seen()).toBe("room");
  });
  it("is seen too where the chat had been left up, unseen", () => {
    const { seen, signal } = menu("agents", "room");
    signal("toggle:chat");
    expect(seen()).toBe("room");
  });
  it("does the same for their posts", () => {
    const { seen, signal } = menu("agents", "room");
    signal("toggle:feed");
    expect(seen()).toBe("feed");
  });
  it("leaves every other tab as it is: pressed again, the chat is put away", () => {
    const { m, seen, signal } = menu("travel");
    signal("toggle:chat");
    expect(seen()).toBe("room");
    signal("toggle:chat");
    expect(seen()).toBe("");
    expect(m.section).toBe("travel");
    expect(m.sent).toEqual(["toggle:chat", "toggle:chat"]);
  });
});
