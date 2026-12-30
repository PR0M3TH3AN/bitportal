import { expect, it } from "vitest";

/**
 * The most code the room's page (Cyberspace's too) may ask for as it starts, in packed KB. Weighed on 2026-12-28: 976.
 * It was 1076 before BitAgents' tab came to be fetched later (src/shared/agents-later.ts). Lower it with every change
 * that makes it less. 2026-12-30: 981 with kit 0.188.0, once the account's copy no longer brought the agents' format
 * along (src/shared/agent-words.ts).
 */
const MOST_KB = 985;

it(`the room and Cyberspace ask for at most ${MOST_KB} KB of code before the first step`, async () => {
  const { execFileSync } = (await import(/* @vite-ignore */ ["node", "child_process"].join(":"))) as { execFileSync(file: string, args: string[], o: { encoding: string }): string };
  const run = (globalThis as unknown as { process: { execPath: string } }).process.execPath;
  const said = JSON.parse(execFileSync(run, [decodeURIComponent(new URL("../scripts/build.mjs", import.meta.url).pathname), "--weigh"], { encoding: "utf8" })) as Record<string, number>;
  expect(
    said["walk/main.js"],
    `Everybody's first visit waits for this code before they can walk; on a slow phone line 195 KB are a second. Load what isn't needed for the first step when it is first used (\`askAgain(() => import("./file.js"), import.meta.url)\`, src/shared/ask-again.ts). If it is needed, raise MOST_KB and say in the PR what for.`,
  ).toBeLessThanOrEqual(MOST_KB);
}, 60_000);
