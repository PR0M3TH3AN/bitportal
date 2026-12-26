import { describe, expect, it } from "vitest";

/**
 * "Back" to the world they came from, pressed in the room in a headset, goes the way a door in the room goes: checked in
 * the chamber with the session held, and never a flat page first (the orchestrator, 2026-12-25: nobody leaves VR except
 * by their own press). The room is a page with a renderer, which a unit test can't run, so this holds where it is
 * written; trials/back-keeps-vr.mjs tries it.
 */
const source = async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8");
};
const part = (text: string, from: string, to: string): string => {
  const at = text.indexOf(from);
  expect(at, from).toBeGreaterThan(-1);
  return text.slice(at, text.indexOf(to, at));
};

describe('"Back" to the world they came from', () => {
  it("in a headset is checked in the chamber, and never ends the session itself", async () => {
    const back = part(await source(), "const goBack = async () => {", "\n  };\n");
    expect(back).toContain("if (renderer.xr.isPresenting) {");
    expect(back).toContain("await crossHeld(airlock(true, departing()), id,");
    expect(back).not.toContain("getSession()");
    // The headset's way returns before the flat one begins.
    expect(back.indexOf("      return;\n    }")).toBeGreaterThan(back.indexOf("crossHeld("));
    expect(back.indexOf("location.assign(")).toBeGreaterThan(back.indexOf("      return;\n    }"));
  });

  it("asks for the same door, spot and room, and ends the offer only as the page moves on", async () => {
    const back = part(await source(), "const goBack = async () => {", "\n  };\n");
    expect(back).toContain("entry: req.entryPoint");
    expect(back).toContain("req.joined ? { joined: true");
    expect(back).toContain("req.blocked ? { blocked: req.blocked }");
    expect(back).toContain("gone: () => forgetWhoDoor(tabStore())");
  });

  it("shares the way with a link in the chat, which leaves VR only for what the card doesn't draw", async () => {
    const text = await source();
    const held = part(text, "const crossHeld = async (", "\n  };\n");
    expect(held).toContain("await moveHeld(...args);");
    expect(held.indexOf("return stayed();")).toBeLessThan(held.indexOf("getSession()?.end()"));
    expect(part(text, "const dispatchLink = async (", "\n  };\n")).toContain("return crossHeld(airlock, id);");
  });

  it("is the way of the home world's frame and of a world they are building, too", async () => {
    const text = await source();
    const home = part(text, "const goHomeWorld = (): void => {", "\n  };\n");
    expect(home.indexOf("return void leaveHeld(")).toBeGreaterThan(home.indexOf("if (renderer.xr.isPresenting) {"));
    expect(home.indexOf("return void leaveHeld(")).toBeLessThan(home.indexOf("location.assign("));
    const held = part(text, "const leaveHeld = async (", "\n  };\n");
    expect(held).toContain("await crossHeld(airlock, id, own ? { own } : {});");
    expect(held).not.toContain("getSession()");
  });

  it("never sends a world they are building through a flat Airlock, nor keeps its address in the page above", async () => {
    const held = part(await source(), "const crossHeld = async (", "\n  };\n");
    expect(held.indexOf("if (own) throw")).toBeLessThan(held.indexOf("location.assign(airlock)"));
    expect(held).toContain('moveHeld(to, "about:blank", { ...args[2], onList: false, verification: null })');
  });
});
