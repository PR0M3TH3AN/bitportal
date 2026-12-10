import { describe, expect, it } from "vitest";

/** What the lobby's page offers that a headset couldn't reach, brought into the room (docs/plans/everything-in-vr-portal.md). */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the lobby's Doors setting in the room's menu", () => {
  it("is a row in Travel with the kit's own words, as the lobby says them, shown in a headset, on as the setting is", async () => {
    const room = await read("src/walk/main.ts");
    const lobby = await read("src/lobby/main.ts");
    // The kit's own words for it, the same in every client (`ASK_AT_EACH_DOOR`).
    expect(lobby).toContain("airlockBox, ` ${ASK_AT_EACH_DOOR}`),");
    const at = room.indexOf('id: "airlock-straight",');
    expect(at).toBeGreaterThan(0);
    const row = room.slice(at, room.indexOf("    },", at));
    expect(row).toContain('section: "travel",');
    expect(row).toContain('on: () => loadSettings().doors === "ask",');
    expect(row).toContain("label: ASK_AT_EACH_DOOR,");
    // Never hidden: a headset is where it was missing.
    expect(row).not.toContain("hidden:");
  });

  it("keeps it as the lobby does, read afresh each time", async () => {
    const room = await read("src/walk/main.ts");
    const at = room.indexOf('id: "airlock-straight",');
    const row = room.slice(at, room.indexOf("    },", at));
    expect(row).toContain("const now = loadSettings();");
    expect(row).toContain('saveSettings({ ...now, doors: now.doors === "ask" ? "through" : "ask" });');
  });
});
