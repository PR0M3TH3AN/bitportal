import { describe, expect, it } from "vitest";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("signing out from You in the room", () => {
  it("is one row of the room's own, and the page above adds none beside it", async () => {
    expect(await read("src/walk/you.ts")).toContain('label: "Sign out here and be a guest"');
    expect(await read("src/shell/menu.ts")).toMatch(/signInRows\(below.*hidden: \(\) => filledBelow\("you"\) \|\|/);
  });
  it("is done by the room where the page above asks for it, too", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("signOut: () => facts.signOut?.(),");
    expect(room).toContain("facts.signOut = () => void signOutHere();");
  });
});
