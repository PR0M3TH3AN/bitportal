import { afterAll, describe, expect, it } from "vitest";

// The build reads the operators' block lists from relays (scripts/blocked-lists.mjs). One that never answers the closing
// of its connection kept the finished build standing, with the machine's one lock in hand (2026-12-25).
type Ran = { code: number | null; out: string; ms: number };
type Node = {
  spawn(file: string, args: string[], o: object): { stdout: { on(e: "data", f: (b: unknown) => void): void }; stderr: { on(e: "data", f: (b: unknown) => void): void }; on(e: "close", f: (code: number | null) => void): void };
  cpSync(from: string, to: string, o: object): void; mkdtempSync(at: string): string; rmSync(at: string, o: object): void; symlinkSync(to: string, at: string): void; existsSync(at: string): boolean;
  tmpdir(): string;
};
const node = async (name: string) => (await import(/* @vite-ignore */ ["node", name].join(":"))) as unknown as Node;
const root = decodeURIComponent(new URL("..", import.meta.url).pathname);
const made: string[] = [];

/** Run a script whose relays never close, and stop it if it is still there after `most` ms (then its code is null). */
async function run(script: string, most: number): Promise<Ran> {
  const { spawn } = await node("child_process");
  const from = Date.now();
  return new Promise((done) => {
    const p = spawn("node", ["--import", `${root}test/stand-ins/relay-never-closes.mjs`, script], { timeout: most, killSignal: "SIGKILL" });
    let out = "";
    p.stdout.on("data", (b) => void (out += String(b)));
    p.stderr.on("data", (b) => void (out += String(b)));
    p.on("close", (code) => done({ code, out, ms: Date.now() - from }));
  });
}
/** This repository with a dist/ of its own: the one beside it may be in use. */
async function elsewhere(): Promise<string> {
  const { cpSync, mkdtempSync, symlinkSync } = await node("fs");
  const at = mkdtempSync(`${(await node("os")).tmpdir()}/bitportal-build-`);
  made.push(at);
  for (const name of ["scripts", "public", "package.json", "tsconfig.json"]) cpSync(root + name, `${at}/${name}`, { recursive: true });
  for (const name of ["src", "vendor", "node_modules", "docs", "LICENSE", "THIRD-PARTY-NOTICES.md"]) symlinkSync(root + name, `${at}/${name}`);
  return at;
}
afterAll(async () => {
  const { rmSync } = await node("fs");
  for (const at of made) rmSync(at, { recursive: true, force: true });
});

describe("a relay that never closes its connection", () => {
  it("doesn't keep the finished build standing", async () => {
    const at = await elsewhere();
    const { code, out } = await run(`${at}/scripts/build.mjs`, 60_000);
    expect(out).toContain("relay: asked to close, and doesn't");
    expect(out).toContain("built dist/");
    expect(code, out).toBe(0);
    expect((await node("fs")).existsSync(`${at}/dist/nswp-build.json`)).toBe(true);
    expect((await node("fs")).existsSync(`${at}/dist/lists/blocked.json`)).toBe(true);
  }, 70_000);

  it("doesn't keep the hourly look at the block lists standing, and it says what it found", async () => {
    const { code, out } = await run(`${root}scripts/check-blocked-lists.mjs`, 20_000);
    expect(out).toContain("relay: asked to close, and doesn't");
    expect(out).toContain("a deploy is wanted, the live file is missing");
    expect(code, out).toBe(3);
  }, 30_000);
});
