// Vendors BitPortal's dependencies from sibling checkouts, and records exactly
// what was taken (BitBlocks convention D7: pin a build, record its hash).
//
//   npm run vendor          rebuild vendor/ from ../<repo> checkouts
//   npm run vendor -- --only nswp   one of them, leaving the others as recorded
//   npm run vendor:check    verify vendor/ still matches vendor/integrity.json
//
// Vendored files are committed, so BitPortal builds without the sibling repos.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { sdkEntries } from "./sdk-entries.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siblings = join(root, "..");
const manifestPath = join(root, "vendor", "integrity.json");
const check = process.argv.includes("--check");

const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const git = (repo, ...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" }).trim();

function listFiles(dir, base = dir) {
  return readdirSync(dir)
    .flatMap((name) => {
      const p = join(dir, name);
      return statSync(p).isDirectory() ? listFiles(p, base) : [relative(base, p)];
    })
    .sort();
}

function hashDir(dir) {
  return Object.fromEntries(listFiles(dir).map((f) => [f, sha256(join(dir, f))]));
}

function sourceInfo(repo) {
  const dirty = git(repo, "status", "--porcelain") !== "";
  if (dirty) throw new Error(`${repo} has uncommitted changes; vendor only from a clean checkout`);
  return { commit: git(repo, "rev-parse", "HEAD"), remote: git(repo, "remote", "get-url", "origin") };
}

if (check) {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  let bad = 0;
  for (const [name, entry] of Object.entries(manifest.packages)) {
    const dir = join(root, entry.path);
    const actual = hashDir(dir);
    for (const f of new Set([...Object.keys(actual), ...Object.keys(entry.files)])) {
      if (actual[f] !== entry.files[f]) {
        console.error(`MISMATCH ${name}: ${entry.path}/${f}`);
        bad++;
      }
    }
  }
  if (bad) {
    console.error("Vendored files differ from vendor/integrity.json. Re-run `npm run vendor` or restore them.");
    process.exit(1);
  }
  console.log(`vendor ok: ${Object.keys(manifest.packages).length} packages match integrity.json`);
  process.exit(0);
}

const packages = {};
// `--only <name>` takes one of them afresh (nswp, bitfeed, bitlogin, fonts, bitgate) and leaves the rest exactly as they
// were recorded. So one block can be brought up to date while another's checkout has work in progress: nothing is
// ever taken from a checkout with uncommitted changes, and what isn't taken isn't touched.
const onlyAt = process.argv.indexOf("--only");
const only = onlyAt >= 0 ? process.argv[onlyAt + 1] : null;
if (onlyAt >= 0 && !["nswp", "bitfeed", "bitlogin", "fonts", "bitgate", "chimera"].includes(only)) throw new Error("--only takes one of: nswp, bitfeed, bitlogin, fonts, bitgate, chimera");
const recorded = only ? JSON.parse(readFileSync(manifestPath, "utf8")).packages : {};
function take(name, key) {
  if (!only || only === name) return true;
  if (!recorded[key]) throw new Error(`${key} has never been vendored, so it can't be left as it was; run without --only`);
  packages[key] = recorded[key];
  return false;
}

// --- NSWP core: one ESM file plus type declarations -------------------------
if (take("nswp", "@nswp/core")) {
  // Beside this repo, or wherever NSWP_CHECKOUT says (a clean clone at the commit a kit version was cut from, when
  // the checkout beside this one has moved on or has work in progress). Whichever it is, it is taken the same way.
  const repo = process.env.NSWP_CHECKOUT || join(siblings, "Nostr-Spatial-Web-Protocol--NSWP-");
  const src = sourceInfo(repo);
  const out = join(root, "vendor", "nswp");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const esbuild = join(repo, "node_modules", ".bin", "esbuild");
  const tsc = join(repo, "node_modules", ".bin", "tsc");
  if (!existsSync(esbuild)) throw new Error(`run npm install in ${repo} first`);
  // Run from the kit's own folder: a bundle names each source file in a comment, by its path from where the bundler
  // ran. From there the names are the same wherever the checkout is, so the same commit gives the same bytes.
  execFileSync(esbuild, [join(repo, "packages/core/src/index.ts"), "--bundle", "--format=esm", "--target=es2022", `--outfile=${join(out, "nswp-core.js")}`, "--legal-comments=inline", "--log-level=warning"], { stdio: "inherit", cwd: repo });
  execFileSync(tsc, ["-p", join(repo, "packages/core"), "--emitDeclarationOnly", "--declaration", "--outDir", join(out, "types")], { stdio: "inherit" });
  // The SDK's Three.js parts: presence (avatars, voice, room controls), the
  // home renderer, and the terminal panel (with its emulator, which only the
  // room loads, and only when a terminal is opened). Built together so they share one copy of what both use.
  // Core and three stay external so BitPortal's own build supplies one of each.
  // With them, the visitor's menu as a client carries it (`nswp-sdk/menu`: the page that keeps the screen draws it
  // above a framed world) and a world's end of that (`nswp-sdk/menu-above`: what this site's own pages say to it).
  // Neither loads Three.js. Nor does the visitor's Bag for such a page (`nswp-sdk/bag`, the kit's bag-entry.ts).
  const entries = sdkEntries(JSON.parse(readFileSync(join(repo, "packages/sdk/package.json"), "utf8")).exports);
  // The shared files' names have no hyphen: where the kit loads one late, the portal's build names its own file after it,
  // and what is kept for good may have only letters, digits and _ before its hash (scripts/kept-for-good.mjs).
  execFileSync(esbuild, [...entries.map((file) => join(repo, "packages/sdk", file)), "--bundle", "--splitting", "--format=esm", "--target=es2022", "--external:@nswp/core", "--external:three", `--outdir=${join(out, "sdk")}`, "--chunk-names=shared_[hash]", "--legal-comments=inline", "--log-level=warning"], { stdio: "inherit", cwd: repo });
  execFileSync(tsc, ["-p", join(repo, "packages/sdk"), "--noEmit", "false", "--emitDeclarationOnly", "--declaration", "--rootDir", join(repo, "packages/sdk/src"), "--outDir", join(out, "sdk-types")], { stdio: "inherit" });
  // Its licence, and the notices for the libraries built into these files, travel with them.
  for (const name of ["LICENSE", "THIRD-PARTY-NOTICES.md"]) cpSync(join(repo, name), join(out, name));
  // How to make a world: the kit's one starting document, which BitPortal shows at /start/ and serves at /start.md.
  mkdirSync(join(out, "docs"), { recursive: true });
  cpSync(join(repo, "docs", "start.md"), join(out, "docs", "start.md"));
  // The sounds every place starts with: recorded cues and a room's hum, with a note of where each came from.
  cpSync(join(repo, "packages", "sdk", "sounds"), join(out, "sounds"), { recursive: true });
  // The Docent (kit 0.116.0: everyone's body where they wear no model of their own), its model and the faces its eye
  // shows: the kit loads them from the page's own /docent/kit/, which the build serves from here.
  cpSync(join(repo, "packages", "sdk", "assets", "docent"), join(out, "docent"), { recursive: true });
  // The kit's held hands for a headset's controllers (from kit 0.93.0), served beside the room as the sounds are, with
  // their licence and a note of where each came from.
  if (existsSync(join(repo, "packages", "sdk", "assets", "hands"))) cpSync(join(repo, "packages", "sdk", "assets", "hands"), join(out, "hands"), { recursive: true });
  // The kit's early listener (kit 0.159.1): a plain script, first in a page's head before any module, so a headset
  // session the browser grants before the page's modules have loaded is still heard. A file, not inline, so
  // `script-src 'self'` runs it; the build serves it at the site's root as /early.js.
  cpSync(join(repo, "packages", "sdk", "assets", "early.js"), join(out, "sdk", "early.js"));
  // How a site is deployed: laid out as Vercel's Build Output here and sent prebuilt (the owner, 2026-12-15: "send
  // vercel only the publish version"). The NSWP repo's own, which release:all deploys BitPortal with too, so there is
  // one way and one check: scripts/deploy.mjs takes it from here. Not served: it is no file of the site's.
  if (existsSync(join(repo, "scripts", "prebuilt.mjs"))) cpSync(join(repo, "scripts", "prebuilt.mjs"), join(out, "prebuilt.mjs"));
  const version = JSON.parse(readFileSync(join(repo, "packages/core/package.json"), "utf8")).version;
  packages["@nswp/core"] = { path: "vendor/nswp", version, license: "MIT", source: src, files: hashDir(out) };
}

// --- BitFeed: the standalone single-file build -----------------------------
if (take("bitfeed", "bitfeed")) {
  // BitFeed by a named release, never "whatever is there" (the owner's word of 2026-12-02, as BitLogin is taken): its
  // release folder, built from the commit its checkout is at, each file checked against the release's own record.
  const repo = process.env.BITFEED_CHECKOUT || join(siblings, "BitFeed");
  const src = sourceInfo(repo);
  const version = process.env.BITFEED_VERSION;
  if (!version) throw new Error("set BITFEED_VERSION to the release to take (e.g. 0.2.0)");
  const rel = join(repo, "release", `bitfeed-v${version}`);
  if (!existsSync(join(rel, "integrity.json"))) throw new Error(`No release folder for BitFeed ${version} in ${repo}: run \`npm run release:artifacts\` there first`);
  const upstream = JSON.parse(readFileSync(join(rel, "integrity.json"), "utf8"));
  if (upstream.name !== "bitfeed" || upstream.version !== version) throw new Error(`BitFeed's release folder is not version ${version}`);
  if (upstream.commit !== src.commit) throw new Error(`BitFeed's release folder was built from ${upstream.commit}, and its checkout is at ${src.commit}: take the release from the commit it was built from`);
  const out = join(root, "vendor", "bitfeed");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  // The engine and its access lists, side by side: `bitfeed-access.js` imports `./bitfeed.js`, so there is one engine.
  // Their type declarations come with them (since 0.3.0), and tsconfig.json reads them from here.
  // Since 0.4.0, `bitfeed-nostr.js` too (`@bitfeed/nostr`: the Feed's friends and ratings sorts); it imports `./bitfeed.js`.
  for (const name of ["bitfeed.js", "bitfeed-access.js", "bitfeed-nostr.js", "bitfeed.d.ts", "bitfeed-access.d.ts", "bitfeed-nostr.d.ts"]) {
    const sum = createHash("sha256").update(readFileSync(join(rel, name))).digest("hex");
    if (sum !== upstream.files?.[name]?.sha256) throw new Error(`BitFeed ${version}'s ${name} does not match its release's integrity.json`);
    cpSync(join(rel, name), join(out, name));
  }
  for (const name of ["LICENSE", "integrity.json"]) cpSync(join(rel, name), join(out, name));
  packages["bitfeed"] = { path: "vendor/bitfeed", version, engineVersion: upstream.engineVersion, license: "MIT", source: src, files: hashDir(out) };
}

// --- BitLogin: the sign-in widget, served as static same-origin files ---------
// The widget finds its worker and chunks relative to its own URL, so the files
// are deployed side by side under /vendor/bitlogin/ and never bundled. It runs
// same-origin with BitPortal, so it is part of what BitPortal must trust: the
// copy is checked against BitLogin's own integrity manifest before it is taken.
if (take("bitlogin", "@bitlogin/widget")) {
  // Beside this repo, or wherever BITLOGIN_CHECKOUT says: someone may be working in the checkout beside this one,
  // and a copy is only ever taken from a clean checkout at the commit its release was built from. Whichever it
  // is, everything below is checked the same way.
  const repo = process.env.BITLOGIN_CHECKOUT || join(siblings, "bitlogin");
  const src = sourceInfo(repo);
  const version = JSON.parse(readFileSync(join(repo, "packages/widget/package.json"), "utf8")).version;
  const rel = join(repo, "release", `bitlogin-widget-v${version}`);
  if (!existsSync(join(rel, "integrity.json"))) throw new Error(`run \`npm run release:artifacts\` in ${repo} first`);
  const upstream = JSON.parse(readFileSync(join(rel, "integrity.json"), "utf8"));
  if (upstream.commit !== src.commit) throw new Error("BitLogin's release folder was built from a different commit than its checkout; re-run its release:artifacts");
  const out = join(root, "public", "vendor", "bitlogin");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const [name, f] of Object.entries(upstream.files)) {
    if (sha256(join(rel, name)) !== f.sha256) throw new Error(`BitLogin ${name} does not match its integrity manifest`);
    cpSync(join(rel, name), join(out, name));
  }
  for (const name of ["LICENSE", "integrity.json"]) cpSync(join(rel, name), join(out, name));
  // And against what BitLogin's own site serves, file by file: the release's integrity.json describes the build that was
  // made, and a build made on a damaged disk is described faithfully (2026-12-04: one flipped bit in an installed
  // package reached every release built there, and every check above passed). bitlogin.network serves the same files
  // at /vendor/bitlogin/, and so does whichever sign-in address BitPortal names: it is read there, as what BitPortal's
  // visitors are served. The address follows the instance's own `signer` (src/shared/instance.ts, read as the build
  // reads it), so it moves with the switch to login.bitportal.network and never ahead of it (the orchestrator,
  // 2026-12-10). Nothing is taken where one differs. BITLOGIN_LIVE names another site to compare with.
  const signer = /^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(root, "src/shared/instance.ts"), "utf8"))?.[1];
  if (!signer && !process.env.BITLOGIN_LIVE) throw new Error("src/shared/instance.ts names no signer to compare BitLogin's release with; set BITLOGIN_LIVE");
  const live = (process.env.BITLOGIN_LIVE || `${new URL(signer).origin}/vendor/bitlogin/`).replace(/\/?$/, "/");
  const differ = [];
  for (const [name, f] of Object.entries(upstream.files)) {
    const res = await fetch(new URL(name, live), { redirect: "error", cache: "no-store" });
    const got = res.ok ? createHash("sha256").update(Buffer.from(await res.arrayBuffer())).digest("hex") : `HTTP ${res.status}`;
    if (got !== f.sha256) differ.push(`${name}: ${got}`);
  }
  if (differ.length) {
    rmSync(out, { recursive: true, force: true });
    throw new Error(`BitLogin's release differs from ${live} in ${differ.length} of ${Object.keys(upstream.files).length} files, so nothing was taken:\n${differ.join("\n")}`);
  }
  console.log(`BitLogin: all ${Object.keys(upstream.files).length} files match ${live} (0 differ)`);
  const compared = { site: live, files: Object.keys(upstream.files).length, differ: 0 };
  packages["@bitlogin/widget"] = { path: "public/vendor/bitlogin", version, license: "MIT", source: src, live: compared, files: hashDir(out) };
}

// --- Fonts: the BitBlocks family typefaces ----------------------------------
if (take("fonts", "bitblocks-fonts")) {
  const repo = join(siblings, "bitblocks");
  const src = sourceInfo(repo);
  const out = join(root, "public", "fonts");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const f of ["UbuntuSans-var.woff2", "UbuntuSansMono-var.woff2"]) cpSync(join(repo, "assets", "fonts", f), join(out, f));
  // The Ubuntu Font Licence asks for its text to go wherever the fonts go.
  writeFileSync(
    join(out, "LICENCE.txt"),
    `Ubuntu Sans and Ubuntu Sans Mono, in WOFF2 form.\nCopyright Canonical Ltd. https://design.ubuntu.com/font\nLicensed under the Ubuntu Font Licence 1.0, which follows.\n\n${readFileSync(join(root, "scripts", "licences", "ubuntu-font-licence-1.0.txt"), "utf8")}`,
  );
  // And each cut to what nearly every page needs, beside the whole one (that script says how, and under which name).
  execFileSync("python3", [join(root, "scripts", "cut-letters.py")], { stdio: "inherit" });
  packages["bitblocks-fonts"] = { path: "public/fonts", license: "Ubuntu Font Licence 1.0", source: src, files: hashDir(out) };
}

// --- BitGate: its readers, for the operator's shadow comparison (scripts/shadow-bitgate.mjs) only ----------------
// Nothing BitPortal serves uses it: BitGate in visitors' pages (its runtime, `setViewer`) is the owner's switch, never
// this step's (BitGate docs/shadow-comparison.md, "BitPortal"; the orchestrator, 2026-12-11). Built from BitGate's
// committed tree at a pinned commit, read with `git archive`, which changes nothing in the checkout it reads: beside
// this repo that is BitGate's session's, read only, so BITGATE_CHECKOUT names a clean clone instead. The pin is the
// release, v0.1.0 (78803ee). BITGATE_COMMIT takes another commit; it must contain ace04a7 (the readers the shadow plan
// names).
const BITGATE_COMMIT = process.env.BITGATE_COMMIT || "78803ee6cb25fe02a31532c456532bfad6b3f46f";
if (take("bitgate", "@bitgate/readers")) {
  const repo = process.env.BITGATE_CHECKOUT || join(siblings, "bitgate");
  const commit = git(repo, "rev-parse", "--verify", `${BITGATE_COMMIT}^{commit}`);
  try {
    git(repo, "merge-base", "--is-ancestor", "ace04a7", commit);
  } catch {
    throw new Error(`BitGate ${commit.slice(0, 7)} doesn't contain ace04a7; vendor a newer commit`);
  }
  const tree = join(root, "vendor", ".bitgate-tree");
  rmSync(tree, { recursive: true, force: true });
  mkdirSync(tree, { recursive: true });
  const archive = execFileSync("git", ["-C", repo, "archive", "--format=tar", commit, "LICENSE", "packages/core/src", "packages/core/package.json", "packages/nostr/src"], { maxBuffer: 64 * 1024 * 1024 });
  execFileSync("tar", ["-x", "-C", tree], { input: archive });
  const out = join(root, "vendor", "bitgate");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const esbuild = join(root, "node_modules", ".bin", "esbuild");
  execFileSync(esbuild, [join(tree, "packages/core/src/index.js"), "--bundle", "--format=esm", "--target=es2022", `--outfile=${join(out, "core.js")}`, "--legal-comments=inline", "--log-level=warning"], { stdio: "inherit" });
  // The readers, sharing that one copy of the core.
  execFileSync(esbuild, [join(tree, "packages/nostr/src/index.js"), "--bundle", "--format=esm", "--target=es2022", "--external:@bitgate/core", `--outfile=${join(out, "nostr.js")}`, "--legal-comments=inline", "--log-level=warning"], { stdio: "inherit" });
  cpSync(join(tree, "LICENSE"), join(out, "LICENSE"));
  const version = JSON.parse(readFileSync(join(tree, "packages/core/package.json"), "utf8")).version;
  rmSync(tree, { recursive: true, force: true });
  packages["@bitgate/readers"] = { path: "vendor/bitgate", version, license: "MIT", source: { commit, remote: git(repo, "remote", "get-url", "origin") }, files: hashDir(out) };
}

// The existing kit player talks to a dedicated worker. Bundle it separately from the sign-in pages.
if (take("chimera", "chimera")) {
  const repo = process.env.NSWP_CHECKOUT || join(siblings, "Nostr-Spatial-Web-Protocol--NSWP-");
  const src = sourceInfo(repo);
  if (src.commit !== packages["@nswp/core"].source.commit) throw Error("Use the same NSWP commit for CHIMERA and its player");
  const dir = "vendor/chimera";
  const out = join(root, dir);
  const from = join(repo, "packages/sdk/assets/chimera/60ae9f9");
  const { hashes, commit } = JSON.parse(readFileSync(join(from, "provenance.json"), "utf8"));
  mkdirSync(out, { recursive: true });
  for (const file of ["chimera.wasm", "cmudict.txt.gz", "CHIMERA-LICENSE.txt", "CMUDICT-LICENSE.txt"]) {
    if (sha256(join(from, file)) !== hashes[file]) throw Error("CHIMERA checksum mismatch");
    cpSync(join(from, file), join(out, file));
  }
  execFileSync(join(root, "node_modules/.bin/esbuild"), ["packages/sdk/src/chimera-worker.ts", "--bundle", "--format=esm",
    "--target=es2022", "--legal-comments=inline", `--outfile=${join(out, "worker.js")}`], { cwd: repo });
  packages.chimera = { path: dir, version: commit, license: "MIT and CMUdict", source: src, files: hashDir(out) };
}
writeFileSync(manifestPath, `${JSON.stringify({ note: "Generated by scripts/vendor.mjs. Do not edit by hand.", packages }, null, 2)}\n`);
for (const [name, p] of Object.entries(packages)) console.log(`${only && recorded[name] === p ? "left as it was" : "vendored"} ${name} @ ${p.source.commit.slice(0, 7)} (${Object.keys(p.files).length} files)`);
