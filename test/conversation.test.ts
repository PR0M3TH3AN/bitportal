import { describe, expect, it } from "vitest";
import { conversationSignals } from "../src/shell/conversation.js";

describe("the framed world's pointer during a conversation", () => {
  function setup() {
    const events: string[] = [];
    const state = { busy: false };
    return { events, state, ...conversationSignals((name) => events.push(name), () => state.busy) };
  }

  it("keeps Send clickable when chat replaces the sheet and returns control once on Escape", async () => {
    const { events, state, signal, settle } = setup();
    signal("menuClose");
    state.busy = true;
    signal("chatOpen");
    await Promise.resolve();
    settle();
    expect(events).toEqual(["chatOpen"]);
    state.busy = false;
    signal("chatClose");
    await Promise.resolve();
    settle();
    expect(events).toEqual(["chatOpen", "chatClose", "menuClose"]);
  });

  it("does not release the pointer into a reopened sheet", async () => {
    const { events, state, signal } = setup();
    signal("menuClose");
    state.busy = true;
    signal("chatOpen");
    await Promise.resolve();
    signal("chatClose");
    signal("menuOpen");
    await Promise.resolve();
    expect(events).toEqual(["chatOpen", "chatClose", "menuOpen"]);
    state.busy = false;
    signal("menuClose");
    await Promise.resolve();
    expect(events.at(-1)).toBe("menuClose");
  });

  it("releases on losing the thread but never closes a sheet for a standalone chat", async () => {
    const { events, state, signal, settle } = setup();
    signal("chatClose");
    await Promise.resolve();
    expect(events).toEqual(["chatClose"]);
    signal("menuClose");
    state.busy = true;
    await Promise.resolve();
    state.busy = false;
    settle();
    expect(events).toEqual(["chatClose", "menuClose"]);
  });
});
