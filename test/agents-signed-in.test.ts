import { describe, expect, it } from "vitest";
import { onSignedInChange } from "../src/shared/session.js";

/**
 * Every tab learns of a sign-in and a sign-out the moment it happens (the owner, 2026-12-16: "after logging in and
 * going over to the agents tab i still see "Sign in to see the Claude Code and Codex sessions on your computers."").
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("who is signed in, told at once", () => {
  it("another page's change to the note is told to everyone listening here, and nothing else is", () => {
    const heard: ((e: { key: string | null }) => void)[] = [];
    const g = globalThis as unknown as { addEventListener?: unknown };
    const before = g.addEventListener;
    g.addEventListener = (type: string, fn: (e: { key: string | null }) => void) => void (type === "storage" && heard.push(fn));
    try {
      let told = 0;
      const stop = onSignedInChange(() => told++);
      for (const fn of heard) fn({ key: "bitportal:signed-in" });
      for (const fn of heard) fn({ key: "bitportal:guest" });
      for (const fn of heard) fn({ key: "bitportal:agent-hosts" });
      expect(told).toBe(2);
      stop();
      for (const fn of heard) fn({ key: "bitportal:signed-in" });
      expect(told).toBe(2);
    } finally {
      g.addEventListener = before;
    }
  });

  it("this page's own change to the note is told too: a page never hears its own storage event", async () => {
    const session = await read("src/shared/session.ts");
    const keep = session.slice(session.indexOf("function keepRecord("), session.indexOf("function keepRecord(") + 900);
    expect(keep).toMatch(/const before = /);
    expect(keep).toMatch(/!== before\) tellRecordChanged\(\);/);
  });

  it("Agents listens for it, and asks the sign-in address on every page that shows it, with computers saved or not", async () => {
    const home = await read("src/shared/agents-home.ts");
    expect(home).toMatch(/onSignedInChange\(\(\) => \{\s*agents\.start\(\);\s*tab\.refresh\(\);/);
    expect(home).toMatch(/\n  void readSignedIn\(\)\.then\(\(\) => \{/);
    expect(home).not.toMatch(/if \(loadAgentHosts\(\)\.length\)/);
  });

  it("the shell, the room and the Agents page read who Agents is for the one way", async () => {
    for (const path of ["src/shell/menu.ts", "src/walk/main.ts", "src/agents/main.ts"]) expect(await read(path)).toMatch(/agentsMe\(goesAsGuest\(\)\)/);
  });

  it("the Agents page's title says whether they are signed in, and follows it", async () => {
    const page = await read("src/agents/main.ts");
    expect(page).toContain('document.title = me() ? "BitAgents" : "BitAgents · Sign in";');
    expect(page).toContain("onSignedInChange(titled);");
  });
});
