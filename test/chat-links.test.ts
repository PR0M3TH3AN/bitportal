import { describe, expect, it } from "vitest";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

// A link someone wrote in a room's chat (kit 0.148.0, `controls.chat.onFollow`; protocol/02-doors.md): a door chosen
// for the visitor by someone else, so through their own Airlock with `ask`, and the whole card.
describe("links in the room's chat", () => {
  it("are followed by the room, through its own Airlock, with ask, at a desk and in a headset", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("controls.chat.onFollow((url) => void followLink(url));");
    const at = room.indexOf("const followLink = async (raw: string) => {");
    const follow = room.slice(at, room.indexOf("controls.chat.onFollow", at));
    expect(follow).toContain('if (url.protocol !== "https:") return void controls.say("Only an https link can be followed.");');
    expect(follow.match(/ask: true/g)?.length).toBe(2);
    expect(follow).toContain("crossInVr(");
  });
  it("make the Airlock show the whole card, flat and in the chamber, and in BitBrowser's headset path", async () => {
    const go = await read("src/go/airlock.ts");
    expect(go).toContain("ask: req.ask === true, held, unmet });");
    expect(go).toContain("atTheDoor(doorsOf(loadSettings()), true, { ask: req.ask === true }) === \"through\"");
    const vr = await read("src/walk/vr-airlock.ts");
    expect(vr).toContain("ask: req.ask === true, held, unmet: going.unmet, store: o.store });");
  });
});
