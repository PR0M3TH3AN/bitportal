// Hourly, on the owner's desktop runner: does the live /lists/blocked.json still say what the relays say? It never
// deploys. It prints one line, for the runner to send to the BitPortal Orchestrator, who deploys (a build writes the
// file afresh: scripts/build.mjs).
//
//   node scripts/check-blocked-lists.mjs [--site=https://portal.bitblocks.network]
//
// Exit 0: the same, and fresh. Exit 3: a deploy is wanted (the lists changed, the file is missing, or it is over five
// days old: readers say a file over seven days old may be out of date). Exit 2: no relay answered; nothing is known.
import { BLOCKED_PATH, idsOf, readBlocked } from "./blocked-lists.mjs";

const site = process.argv.find((a) => a.startsWith("--site="))?.slice(7) ?? "https://portal.bitblocks.network";
const STALE_S = 5 * 24 * 3600;

const now = await readBlocked();
if (!now) {
  console.log("block lists: no relay answered; nothing to compare.");
  process.exit(2);
}
const live = await fetch(`${site}${BLOCKED_PATH}`, { signal: AbortSignal.timeout(10000) })
  .then((r) => (r.ok ? r.json() : null))
  .catch(() => null);
const was = new Set(idsOf(live));
const is = new Set(idsOf(now));
const added = [...is].filter((id) => !was.has(id));
const gone = [...was].filter((id) => !is.has(id));
const ageS = live?.updated ? now.updated - live.updated : null;
const why = !live ? "the live file is missing" : added.length || gone.length ? "the lists changed" : ageS !== null && ageS > STALE_S ? `the live file is ${Math.floor(ageS / 86400)} days old` : null;
if (!why) {
  console.log(`block lists: live file current (${is.size} signed events, updated ${Math.floor((ageS ?? 0) / 3600)} h ago).`);
  process.exit(0);
}
console.log(
  `block lists: a deploy is wanted, ${why}. ${site}${BLOCKED_PATH}: new events ${added.length ? added.join(", ") : "none"}; gone ${gone.length ? gone.join(", ") : "none"}. Now ${now.worlds.length} world(s), ${now.makers.length} maker(s).`,
);
process.exit(3);
