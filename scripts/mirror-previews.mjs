// Mirrors the starter set's previews onto BitPortal's own site (NSWP spec §5.8).
//
//   npm run previews          copy and check every preview the starter set names
//   npm run previews:check    verify the mirrored files still match their hashes
//   npm run previews -- --prune   the first, and delete the copies that nothing kept here names any more
//
// Nothing is deleted without `--prune`: a copy that no announcement kept here names may still be somebody's door. A saved
// door keeps the announcement it was saved with until a newer one reaches it, and a world's own newest announcement may be
// on the relays and not yet here. Those copies are named instead, so whoever runs this can look before pruning.
//
// A lobby must not fetch a preview from the world's own server while the world
// is merely listed (§5.7), so BitPortal serves a copy itself, named by its
// SHA-256. Each copy is checked against the hash in the world's signed
// announcement before it is kept; the visitor's browser checks it again.
//
// The reference worlds' previews are taken from the sibling NSWP checkout when
// it has them. Anything else is downloaded from the address in the
// announcement. That download happens here, on the maintainer's machine, when
// this script is run. It never happens in a visitor's browser.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkPreviewBytes, parseWorldEvent, verifyEvent } from "../vendor/nswp/nswp-core.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "previews");
const indexPath = join(root, "src", "starter", "previews.json");
const sibling = join(root, "..", "Nostr-Spatial-Web-Protocol--NSWP-", "sites", "previews");
const check = process.argv.includes("--check"), prune = process.argv.includes("--prune");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** Only formats a browser can draw from a blob. The first bytes decide, not the address. */
function sniff(bytes) {
  const b = Buffer.from(bytes.subarray(0, 12));
  if (b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP") return { ext: "webp", mime: "image/webp" };
  if (b[0] === 0xff && b[1] === 0xd8) return { ext: "jpg", mime: "image/jpeg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: "png", mime: "image/png" };
  return null;
}

if (check) {
  const index = JSON.parse(readFileSync(indexPath, "utf8"));
  let bad = 0;
  for (const [hash, entry] of Object.entries(index)) {
    const path = join(outDir, entry.file);
    if (!existsSync(path) || sha256(readFileSync(path)) !== hash) {
      console.error(`MISMATCH public/previews/${entry.file}`);
      bad++;
    }
  }
  for (const f of existsSync(outDir) ? readdirSync(outDir) : []) {
    if (!Object.values(index).some((e) => e.file === f)) {
      console.error(`UNLISTED public/previews/${f}`);
      bad++;
    }
  }
  if (bad) process.exit(1);
  console.log(`previews ok: ${Object.keys(index).length} mirrored files match their hashes`);
  process.exit(0);
}

const bundle = JSON.parse(readFileSync(join(root, "src", "starter", "starter-set.json"), "utf8"));
// And the reference worlds kept here as signed events (src/starter/announcements/), which the set may not name yet:
// their pictures are mirrored before the set is signed again to include them, so they are served from the first day.
const kept = JSON.parse(readFileSync(join(root, "src", "starter", "listings.json"), "utf8"))
  .referenceWorlds.filter((r) => typeof r === "object" && r.event)
  .map((r) => JSON.parse(readFileSync(join(root, r.event), "utf8")));
mkdirSync(outDir, { recursive: true });
const before = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : {};
const index = {};
for (const event of [...bundle.worlds, ...kept.filter((k) => !bundle.worlds.some((w) => w.id === k.id))]) {
  if (!verifyEvent(event)) throw new Error(`bad signature on ${event.id}`);
  const parsed = parseWorldEvent(event);
  if (!parsed.ok) continue;
  const world = parsed.value;
  for (const preview of world.previews) {
    let bytes;
    // BitPortal's own copy first (the pictures it took of the sites it lists, scripts/capture-panos.mjs, are only
    // here until it is deployed), then the NSWP checkout's. Either is checked against the signed hash below.
    const own = ["webp", "jpg", "png"].map((ext) => join(outDir, `${preview.sha256}.${ext}`)).find((p) => existsSync(p));
    const local = own ?? join(sibling, `${preview.sha256}.webp`);
    if (existsSync(local)) bytes = new Uint8Array(readFileSync(local));
    else {
      console.log(`downloading ${preview.url}`);
      const res = await fetch(preview.url, { redirect: "error" });
      if (!res.ok) {
        console.warn(`  skipped: ${world.title} (HTTP ${res.status})`);
        continue;
      }
      bytes = new Uint8Array(await res.arrayBuffer());
    }
    const result = checkPreviewBytes(preview, bytes);
    if (!result.ok) {
      console.warn(`  skipped: ${world.title} (${result.code})`);
      continue;
    }
    const kind = sniff(bytes);
    if (!kind) {
      console.warn(`  skipped: ${world.title} (not a WebP, JPEG or PNG)`);
      continue;
    }
    const file = `${preview.sha256}.${kind.ext}`;
    writeFileSync(join(outDir, file), bytes);
    index[preview.sha256] = { file, mime: kind.mime, bytes: bytes.length, world: world.title };
    console.log(`mirrored ${world.title}: ${preview.type}, ${bytes.length} bytes`);
  }
}
const named = new Set(Object.values(index).map((e) => e.file));
for (const f of readdirSync(outDir)) {
  if (named.has(f)) continue;
  const hash = Object.keys(before).find((h) => before[h].file === f);
  const whose = hash ? before[hash].world : "in no index";
  if (prune) {
    rmSync(join(outDir, f));
    console.log(`deleted ${f} (${whose})`);
  } else if (hash && sha256(readFileSync(join(outDir, f))) === hash) {
    index[hash] = before[hash];
    console.log(`kept ${f} (${whose}): no announcement kept here names it; --prune deletes it`);
  } else {
    console.warn(`  left alone, not in the index: public/previews/${f} (${hash ? "its content isn't what its name says" : whose})`);
  }
}
// In the order it had, so that a run that changes nothing changes nothing in the file.
const inOrder = Object.fromEntries([...Object.keys(before).filter((h) => index[h]), ...Object.keys(index)].map((h) => [h, index[h]]));
writeFileSync(indexPath, `${JSON.stringify(inOrder, null, 2)}\n`);
console.log(`${Object.keys(index).length} previews mirrored to public/previews/`);
