// The scripts a browser may keep for good (asked of the owner on 2026-12-08: "Yes to all"): the build's own
// chunks, `/chunks/*.js`, are named by esbuild with a hash of what is in them (`chunkNames: "chunks/[name]-[hash]"`),
// so a changed script is a new name, and the page that names it is still asked for each time (no-cache). Their
// licence files beside them (`*.js.LEGAL.txt`) carry their script's name, but that hash does not cover the licence's
// own words (tried: two builds differing only in a licence comment gave one name, two texts), so they are asked for
// each time like every other file.
//
// The build stops (scripts/build.mjs) if anything under /chunks/ that the written rules keep for good has no
// content hash in its name, or if a file is there that neither rule covers: so nothing unhashed is ever kept for good.
//
//   node scripts/kept-for-good.mjs     the built dist/, after npm run build
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

/** The rule's own words, for scripts/build.mjs to write, and for the check below to find again in what was written. */
export const KEPT_FOR_GOOD = "public, max-age=31536000, immutable";
export const CHUNK_SCRIPTS = "/chunks/(.*)\\.js";
export const CHUNK_LICENCES = "/chunks/(.*)\\.txt";
/** A name esbuild gave: `<name>-<8 characters of hash>.js`. */
const HASHED = /^\/chunks\/[A-Za-z0-9_]+-[A-Z0-9]{8}\.js$/;
/**
 * What a fault says a name kept for good must be, so a name that only looks hashed is plain (the orchestrator,
 * 2026-12-08, on 413: an entry named with a hyphen would stop the build with a confusing error).
 */
export const HASHED_WORDS = `expected /chunks/<name>-<hash>.js, the name only letters, digits and _ (no hyphen), the hash 8 capitals or digits: ${HASHED.source}`;

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const files = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? files(join(dir, name)) : [join(dir, name)]));

/** What is wrong under a build's /chunks/: each file kept for good with no hash in its name, each file under no rule. */
export function keptForGoodFaults(dir = dist) {
  const served = join(dir, "vercel.json");
  if (!existsSync(served)) return ["dist/vercel.json is missing: run npm run build"];
  const rules = (JSON.parse(readFileSync(served, "utf8")).headers ?? []).map((r) => ({
    fits: new RegExp(`^${r.source}$`),
    cache: (r.headers ?? []).find((h) => /^cache-control$/i.test(h.key))?.value ?? null,
  }));
  const chunks = join(dir, "chunks");
  if (!existsSync(chunks)) return [];
  const faults = [];
  for (const file of files(chunks)) {
    const path = `/${relative(dir, file).split("\\").join("/")}`;
    const caches = rules.filter((r) => r.cache && r.fits.test(path)).map((r) => r.cache);
    if (caches.length === 0) faults.push(`${path} is under no caching rule`);
    else if (caches.length > 1) faults.push(`${path} is under two caching rules: ${caches.join("; ")}`);
    else if (/immutable/.test(caches[0]) && !HASHED.test(path)) faults.push(`${path} is kept for good with no content hash in its name (${HASHED_WORDS})`);
  }
  return faults;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const faults = keptForGoodFaults();
  for (const f of faults) console.error(f);
  if (faults.length) process.exit(1);
  console.log("every file kept for good under /chunks/ is named by its content");
}
