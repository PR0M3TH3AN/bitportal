import { describe, expect, it } from "vitest";

/**
 * Your room is its own place, apart from Cyberspace (the owner, 2026-12-16: "We can remove that door behind the spawn
 * area in cyber space. And the "your room" should be its own level."; NSWP docs/backlog/your-room-its-own-level.md).
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("your room, its own place", () => {
  it("Cyberspace has no way back behind the arrival: no doorway, no sign, nothing walked into or pressed that leaves", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    expect(cyber).not.toMatch(/cyberspace-way-back|cyberspace-sign-back|Back to your room|deps\.leave/);
    expect(cyber).not.toMatch(/^\s*leave\(\): void;/m);
  });

  it("the walk ends a couple of steps behind the arrival, in the way in's wall", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    const spawn = Number(/const SPAWN = new THREE\.Vector3\(0, 0, ([\d.]+)\)/.exec(cyber)![1]);
    const end = Number(/const WAY_IN_END = ([\d.]+);/.exec(cyber)![1]);
    expect(end - spawn).toBeGreaterThan(1.5);
    expect(end - spawn).toBeLessThan(3.5);
  });

  it("your room is one press away by name: Home: your room, in Cyberspace and over any world", async () => {
    const room = await read("src/walk/main.ts");
    const shell = await read("src/shell/menu.ts");
    expect(room).toMatch(/id: "home",[\s\S]{0,120}label: "Home: your room",[\s\S]{0,200}hidden: \(\) => !cyber && !towardsCyber,[\s\S]{0,60}act: \(\) => leaveCyber\(\)/);
    expect(shell).toContain('id: "home", section: "travel", icon: "home", label: "Home: your room"');
  });
});
