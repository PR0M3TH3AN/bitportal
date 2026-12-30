// A release keeps the scripts of the releases before it: a tab that was open goes on finding its own files, and nothing is
// loaded again and nothing is said to anybody. For a deploy, between the build and `npm run deploy`:
//
//   node scripts/keep-chunks.mjs <the folder that was deployed before> <the new build>
//
// "The folder that was deployed before" is that folder as it was sent, with what it had kept itself. The build empties
// dist/, so it is copied aside before `npm run build`.
//
//   - Only `/chunks/<name>-<hash>.js` (HASHED, scripts/kept-for-good.mjs): a name that says what is in it. Never a page, a
//     list, a worker or anything else whose name stays while its words change.
//   - It never replaces or removes a file of the new build. Two files of one name that differ stop it, and nothing is copied.
//   - A script falls away seven days after the release that no longer had it. When that was is in `kept-chunks.json`, which
//     goes out with the site and so comes along to the next release.
//   - The browser asks about a kept one each time: the build's own rules name its own scripts only. The number in
//     nswp-build.json is the build's own as well, and isn't changed.
//
// Leave it out of a release that open tabs must not go on without.
import { constants, copyFileSync, existsSync, lstatSync, readdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { HASHED, keptForGoodFaults, rulesNaming } from "./kept-for-good.mjs";

export const KEPT_LIST = "kept-chunks.json";
export const KEPT_DAYS = 7;

const scriptsOf = (build) => {
  const folder = join(build, "chunks");
  for (const need of [folder, join(build, "vercel.json"), join(build, "index.html")]) if (!existsSync(need)) throw new Error(`${need} is missing: not a built BitPortal`);
  const names = readdirSync(folder).filter((name) => HASHED.test(`/chunks/${name}`)).sort();
  const odd = names.find((name) => !lstatSync(join(folder, name)).isFile());
  if (odd) throw new Error(`${join(folder, odd)} is not a plain file`);
  if (!names.length) throw new Error(`${folder} has no scripts: not a built BitPortal`);
  return { folder, names };
};
/** Since when each script a folder had kept itself was no longer in a release: name → the time, in ms. */
const leftOf = (build) => {
  const list = join(build, KEPT_LIST);
  if (!existsSync(list)) return new Map();
  return new Map(Object.entries(JSON.parse(readFileSync(list, "utf8"))).map(([name, at]) => {
    const ms = Date.parse(at);
    if (Number.isNaN(ms)) throw new Error(`${list}: no time for ${name}`);
    return [name, ms];
  }));
};

/** Copies into `next` each script that only `before` has and that left less than KEPT_DAYS ago. Counts and sizes of what it did. */
export function keepChunks(before, next, now = Date.now()) {
  const from = scriptsOf(before);
  const to = scriptsOf(next);
  if (realpathSync(from.folder) === realpathSync(to.folder)) throw new Error("The folder deployed before and the new build are one folder");
  if (existsSync(join(next, KEPT_LIST))) throw new Error(`${next} has kept scripts already: build it again first`);
  const own = new Set(to.names);
  const differ = from.names.filter((n) => own.has(n) && !readFileSync(join(from.folder, n)).equals(readFileSync(join(to.folder, n))));
  if (differ.length) throw new Error(`One name, two files: ${differ.join(", ")}. Nothing was copied.`);
  const left = leftOf(before);
  const kept = {};
  let bytes = 0, gone = 0;
  for (const name of from.names) {
    if (own.has(name)) continue;
    // In the release before and not in this one: it leaves now. (One it had kept has its own time.)
    const at = Math.min(left.get(name) ?? now, now);
    if (now - at > KEPT_DAYS * 86_400_000) { gone++; continue; }
    // Fails if a file of that name has come meanwhile.
    copyFileSync(join(from.folder, name), join(to.folder, name), constants.COPYFILE_EXCL);
    bytes += lstatSync(join(to.folder, name)).size;
    kept[name] = new Date(at).toISOString();
  }
  const names = Object.keys(kept);
  // Every script is under one rule: these are asked about each time.
  const served = join(next, "vercel.json");
  const rules = JSON.parse(readFileSync(served, "utf8"));
  rules.headers = [...(rules.headers ?? []), ...rulesNaming("chunks", names, "no-cache")];
  writeFileSync(served, `${JSON.stringify(rules, null, 2)}\n`);
  writeFileSync(join(next, KEPT_LIST), `${JSON.stringify(kept, null, 2)}\n`);
  const faults = keptForGoodFaults(next);
  if (faults.length) throw new Error(`The caching rules don't hold with the kept scripts:\n${faults.join("\n")}`);
  return { kept: names.length, bytes, gone, own: to.names.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [before, next, ...more] = process.argv.slice(2);
  if (!before || !next || more.length) {
    console.error("node scripts/keep-chunks.mjs <the folder that was deployed before> <the new build>");
    process.exit(2);
  }
  const { kept, bytes, gone, own } = keepChunks(before, next);
  console.log(`kept ${kept} scripts of the releases before (${(bytes / 1e6).toFixed(2)} MB) beside this build's ${own}; ${gone} older than ${KEPT_DAYS} days fell away`);
}
