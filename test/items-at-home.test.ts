import { describe, expect, it } from "vitest";
import { ITEM_BOX_CSP } from "@nswp/core";

/**
 * What an item does of its own runs in the room as it does in every world: in the kit's locked box, a page of this
 * site served under the kit's own rules. The room frames that page and the sign-in address, and nothing else.
 */
const read = async (path: string) => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("items at home", () => {
  it("the box is the kit's own page, under the kit's own rules and no others", async () => {
    const build = await read("scripts/build.mjs");
    expect(build).toContain('writeFileSync(join(out, "item-box/index.html"), ITEM_BOX_HTML);');
    expect(build).toContain('{ source: "/item-box(/.*)?", headers: [{ key: "Content-Security-Policy", value: ITEM_BOX_CSP }');
    // It reaches nothing, and only this site may be above it.
    expect(ITEM_BOX_CSP).toMatch(/default-src 'none'/);
    expect(ITEM_BOX_CSP).toMatch(/frame-ancestors 'self'$/);
  });

  it("the room runs an item's own logic there, and frames no other page of this site", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('itemScripts: { url: "/item-box/" }');
    // The room makes no frame of its own: the box is made by the kit, at that address, and the sign-in address's frame by BitLogin's client.
    for (const file of ["src/walk/main.ts", "src/walk/you.ts", "src/walk/door-list.ts", "src/walk/computers.ts", "src/walk/notes.ts"]) expect(await read(file), file).not.toMatch(/createElement\(["']iframe["']\)/);
  });

  it("what is in hand is pressed the kit's way, as in every world", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("itemControls = addItemControls(controls, {");
    // Every press goes through the kit's one rule (`pressOf`, @nswp/core): the held thing's first press is the item's
    // tap or trigger only where it says so.
    expect(room).toContain("let does = pressOf(way, hit);");
    expect(room).toContain('press(e.pointerType === "touch" ? "touch" : "click", { heldMs: performance.now() - downAt, pointerType: e.pointerType });');
    expect(room).toContain("itemControls?.tap(raycaster.ray, o.heldMs ?? 0, o.pointerType);");
    // A press the held thing didn't take is what it would be with nothing in hand, as on the kit's own page.
    expect(room).toContain("delete hit.item;");
    // A drag looks all ways, as in every world: the kit's, not the room's own turn.
    expect(room).toContain("const dragLook = createDragLook({ rig, camera, scale: lookScale });");
    expect(room).toContain("dragLook.drag(e.clientX - lastX, e.clientY - lastY);");
    expect(room).not.toMatch(/rig\.rotation\.y \+= \(e\.clientX - lastX\)/);
    expect(room).toContain('const does = press("trigger", { hand: i });');
    expect(room).toContain("itemControls?.trigger(o.hand ?? -1)");
  });

  it("no longer says an item's own logic doesn't run at home", async () => {
    expect(await read("src/walk/main.ts")).not.toMatch(/doesn't run at home/);
  });
});
