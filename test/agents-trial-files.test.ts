// The Agents hosts the sealed trial runs (trials/stand-ins/agents/SOURCE.md): each file as nswp-agents has it at the
// commit named there, so the trial tests the panel against the real hosts and nothing changed here.
import { describe, expect, it } from "vitest";

const node = async () => (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e?: string): string & Uint8Array };
const DIR = new URL("../trials/stand-ins/agents/", import.meta.url);
const hex = async (bytes: Uint8Array) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(bytes)))].map((b) => b.toString(16).padStart(2, "0")).join("");

describe("the Agents hosts in the sealed trial", () => {
  it("are nswp-agents' own files, unchanged, as SOURCE.md records them", async () => {
    const fs = await node();
    const table = [...fs.readFileSync(new URL("SOURCE.md", DIR), "utf8").matchAll(/^\| ([a-z-]+\.mjs) \| ([0-9a-f]{64}) \|$/gm)];
    expect(table.map((m) => m[1]).sort()).toEqual(["agents-format.mjs", "host.mjs", "relay.mjs", "seal.mjs", "stand-in-agent.mjs", "thread.mjs"]);
    for (const [, file, hash] of table) expect(await hex(fs.readFileSync(new URL(file!, DIR))), file).toBe(hash);
  });
});
