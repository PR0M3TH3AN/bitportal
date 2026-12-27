import { expect, it } from "vitest";

/**
 * The most code the room's page (Cyberspace's too) may ask for as it starts, in packed KB. Weighed on 2026-12-27: 1074.
 * It was 1034 on 2026-12-25; the kit since 0.184.0 brought about 21 KB of the difference, the BitAgents tab about 17.
 * This isn't the new normal: 95 KB of it are the BitAgents tab, which nobody needs for the first step. Once that is loaded
 * when it is first used, this goes back to 1040 or below. Lower it with every change that makes it less.
 */
const MOST_KB = 1080;

it(`the room and Cyberspace ask for at most ${MOST_KB} KB of code before the first step`, async () => {
  const { execFileSync } = (await import(/* @vite-ignore */ ["node", "child_process"].join(":"))) as { execFileSync(file: string, args: string[], o: { encoding: string }): string };
  const run = (globalThis as unknown as { process: { execPath: string } }).process.execPath;
  const said = JSON.parse(execFileSync(run, [decodeURIComponent(new URL("../scripts/build.mjs", import.meta.url).pathname), "--weigh"], { encoding: "utf8" })) as Record<string, number>;
  expect(
    said["walk/main.js"],
    `Everybody's first visit waits for this code before they can walk; on a slow phone line 195 KB are a second. Load what isn't needed for the first step when it is first used (\`askAgain(() => import("./file.js"), import.meta.url)\`, src/shared/ask-again.ts). If it is needed, raise MOST_KB and say in the PR what for.`,
  ).toBeLessThanOrEqual(MOST_KB);
}, 60_000);
