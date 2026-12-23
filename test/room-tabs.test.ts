import { describe, expect, it } from "vitest";
import { MENU_LIMITS } from "@nswp/core";
import { VR_WAY_TABS } from "nswp-sdk/three";

/**
 * A place says at most `MENU_LIMITS.sections` tabs to the menu above it (twelve to kit 0.93.0, sixteen from 0.94.0,
 * which says in the console what it drops), and the rest are dropped. On 0.92.0 live, a guest's room or an
 * account's had fourteen, and Doors and Your computers were never in the menu. The door list is under Travel and the
 * computers under Panels: twelve with a guest's Bag and Rate, which was a tab then (it is in a door's details since). From kit 0.94.0 (sixteen), Doors is a tab of its own
 * again: thirteen, within the kit's limit whatever it is.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the room's tabs fit the menu above it", () => {
  /** The room's tabs as the menu above it gets them, for a guest or an account: the kit's ten, and the room's own. */
  // "your-look" is the kit's own section now (`addLookEditor`, the Docent's phase 3, slice 8), where "figure" was the room's.
  const ROOM_TABS = ["travel", "you", "your-look", "room", "people", "bag", "camera", "panels", "view", "moving", "sound", "doors"];
  it("are within the kit's limit, whatever it is, with a guest's or an account's Bag", () => {
    expect(ROOM_TABS.length).toBeLessThanOrEqual(MENU_LIMITS.sections);
  });
  it("leave room for the VR way's three, at worst, within the limit", () => {
    expect(ROOM_TABS.length + VR_WAY_TABS).toBeLessThanOrEqual(MENU_LIMITS.sections);
  });
  it("lists every door on Doors, its own tab, and opens it for 'Every door, as a list'", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toMatch(/controls\.addSection\(\{ id: "doors", label: "Doors"/);
    expect(room).toContain('const doorMenu = addDoorControls(controls, {\n    section: "doors",');
    expect(room).toContain('openList = () => (renderer.xr.isPresenting ? everyDoor?.open() : hud.setOpen(true, "doors"));');
  });
  it("rates a place in its door's own details under Doors, and only the door they stand at", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).not.toMatch(/section: "rate"|setOpen\(true, "rate"\)/);
    expect(room).toContain("return entry ? aboutDoor(entry) : [];");
    expect(room).toContain("if (atDoor) openRating(atDoor.entry.id);");
    // In a headset, where the menu has only that door, the row after it opens the panel with every door.
    expect(room).toContain('if (renderer.xr.isPresenting && doorMenu.chosen()) controls.add({ id: "door-back", section: "doors", icon: "list", label: "Every door, as a list", act: () => openList() });');
    expect(room.match(/doorMenu\.refresh\(\)/g)).toHaveLength(1);
    expect(room).toContain("if (standsAt(entry)) void rateDoor(entry, n);");
    expect(room).toContain("hidden: () => !signedInKey || !standsAt(entry),");
  });
  it("puts the visitor's computers under Panels, where a terminal opens", async () => {
    const computers = await read("src/walk/computers.ts");
    expect(computers).not.toMatch(/id: "computers"/);
    expect(computers).not.toContain('section: "computers"');
    // The room names no tab for them: its rows go where `section` says, Panels unless told (the /computers/ page has its own).
    expect(computers).toContain('const section = o.section ?? "panels";');
    // Six rows, the three that ask to add a computer in a headset, and the tab named for it where it has one of its own.
    expect(computers.match(/\bsection,/g)?.length).toBe(10);
  });
  it("makes no tab of its own beyond those it had, in the room, You, or its computers", async () => {
    const files = await Promise.all(["src/walk/main.ts", "src/walk/you.ts", "src/walk/computers.ts"].map(read));
    const own = files.flatMap((src) => [...src.matchAll(/controls\.addSection\(\{\s*id: "([a-z-]+)"/g)].map((m) => m[1]));
    // Beside the kit's own (Travel, Room, People, Bag, Camera, Panels, View, Moving, Sound): who they are, their look,
    // Doors, and Help (which the menu above has its own of). A new tab here must keep a guest's room within the
    // kit's limit (ROOM_TABS, above).
    expect(own.sort()).toEqual(["doors", "help", "you"]);
    // Their look is the kit's tab (`addLookEditor`), made in the room with BitPortal's store.
    expect(files[0]).toContain("const lookEditor = addLookEditor(controls, {");
  });
});
