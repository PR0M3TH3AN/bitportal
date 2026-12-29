// Builds src/starter/starter-set.json: the listings the starter set's curator wrote for existing WebXR sites, the
// reference worlds' own announcements, and the NIP-51 curation set (kind 30004) that puts them in order (spec §5.4,
// §14).
//
// The set and its listings are signed by BitPortal's official key (npub123he77g6…, hex 546f9f79…), which also
// announces the reference worlds. This script never reads a key. Signing is the owner's, by NSWP's
// scripts/sign-as.mjs (the kit's `nswp sign-world` and `nswp sign-list`), between its two steps:
//
//   node scripts/make-starter-set.mjs --inputs <dir> --curator <hex> [--list-only]
//       writes what is to be signed: <d>.world-input.json for each listing (a WorldInput, as `nswp sign-world` takes
//       it) and set.list-input.json (as `nswp sign-list` takes it: { d, title, description, worlds, createdAt }, the
//       worlds as coordinates in the set's order, the listings under --curator). With --list-only, the list alone:
//       the listings stay as the bundle has them signed (for a change to the order or the reference worlds only).
//   (the owner signs each into the same folder: <d>.world.event.json and set.list.event.json)
//   node scripts/make-starter-set.mjs --from-signed <dir>
//       checks every signature, that the list and its listings share one key, that each listing signed anew is its
//       input as written (one with no input in the folder is the bundle's, unchanged, and must still be what
//       listings.json says), and that the list's worlds are the input's in the same order, then writes the bundle:
//       { curator, set, worlds, listings }.
//
//   node scripts/make-starter-set.mjs --reference-only
//       takes the reference worlds' newest announcements and changes nothing else.
//
// A listing taken off the list moves to listings.json's `retired`, with a summary that says so: `--inputs` writes it to be
// signed once more, with the status `retired` (left off the list alone, its old announcement would still stand on the
// relays, as a world like any other), and `--from-signed` checks it and keeps it in src/starter/retired/. It is never in
// the bundle. It keeps its picture, for whoever saved its door (scripts/mirror-previews.mjs).
//
// A reference world in listings.json is either a name, whose announcement is read from NSWP's sites/announcements
// (NSWP_ANNOUNCEMENTS, or, left out, the NSWP checkout beside this one), or { "event": "<path in this repo>" }: its
// signed announcement, kept here as it was published (src/starter/announcements/, for a world made elsewhere).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { coordinate, CURATION_SET_KIND, parseListEvent, parseWorldEvent, verifyEvent, WORLD_KIND } from "../vendor/nswp/nswp-core.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const bundlePath = join(root, "src/starter/starter-set.json");
const nswpAnnouncements = process.env.NSWP_ANNOUNCEMENTS ? resolve(process.env.NSWP_ANNOUNCEMENTS) : join(root, "..", "Nostr-Spatial-Web-Protocol--NSWP-", "sites", "announcements");
const input = JSON.parse(readFileSync(join(root, "src/starter/listings.json"), "utf8"));
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const dOf = (e) => e.tags.find((t) => t[0] === "d")?.[1];
const worldCoordinate = (pubkey, d) => coordinate({ kind: WORLD_KIND, pubkey, identifier: d });
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const fail = (why) => {
  console.error(`make-starter-set: ${why}`);
  process.exit(1);
};

/**
 * The reference worlds announce themselves: their published events, each checked, in listings.json's order. Writing
 * the list's input (`--inputs`) needs only each world's coordinate, its key and `d`, so a world whose announcement is
 * still to be signed by the same hand may be named in it (`unsigned`: said, never bundled). Assembling the bundle
 * (`--from-signed`) and `--reference-only` check every signature.
 */
function referenceWorlds({ unsigned = false } = {}) {
  return input.referenceWorlds.map((ref) => {
    const name = typeof ref === "string" ? ref : ref.event;
    const event = readJson(typeof ref === "string" ? join(nswpAnnouncements, `${ref}.event.json`) : join(root, ref.event));
    if (unsigned && !event.sig && event.kind === WORLD_KIND && /^[0-9a-f]{64}$/.test(event.pubkey ?? "") && dOf(event)) {
      console.log(`  ${name}: not signed yet; named in the list by its coordinate, to be signed before --from-signed`);
      return event;
    }
    if (!verifyEvent(event)) fail(`${name}: bad signature`);
    if (event.kind !== WORLD_KIND || !parseWorldEvent(event, { requireSigned: true }).ok) fail(`${name}: not a world's announcement`);
    return event;
  });
}

/** Whether a signed listing still says what listings.json says of it: what it is, where, and its picture. */
function listingIsAsListed(event, l) {
  const parsed = parseWorldEvent(event, { requireSigned: true });
  if (!parsed.ok) return false;
  const w = parsed.value;
  const pictures = (list) => JSON.stringify((list ?? []).map((p) => [p.type, p.sha256]));
  return w.d === l.d && w.title === l.title && w.url === l.url && w.summary === l.summary && JSON.stringify(w.modes) === JSON.stringify(l.modes) && pictures(w.previews) === pictures(l.previews);
}

/** The listing as the curator signs it: one rule for its description and date, kept from when this script signed. */
const listingInput = (l, createdAt) => ({ ...l, createdAt, description: `${l.summary} Listed by the BitPortal starter set; this site has not announced itself.` });

/** A listing taken off the list, as the curator signs it for the last time. */
const retiredInput = (l, createdAt) => ({ ...l, status: "retired", createdAt, description: l.summary });
const retiredPath = (l) => join(root, "src/starter/retired", `${l.d}.event.json`);
/** Those still to be signed. */
const toRetire = (input.retired ?? []).filter((l) => !existsSync(retiredPath(l)));
for (const l of input.retired ?? []) if (input.listings.some((x) => x.d === l.d)) fail(`${l.d} is both listed and retired in listings.json`);

if (args.includes("--reference-only")) {
  // The curator's list and listings stay exactly as signed.
  const bundle = readJson(bundlePath);
  let changed = 0;
  for (const event of referenceWorlds()) {
    const i = bundle.worlds.findIndex((w) => w.pubkey === event.pubkey && dOf(w) === dOf(event));
    if (i < 0) fail(`${dOf(event)} is not in the starter set; sign the set again to add it`);
    if (bundle.worlds[i].id !== event.id) {
      if (event.created_at < bundle.worlds[i].created_at) fail(`${dOf(event)}: the announcement on disk is older than the bundled one`);
      bundle.worlds[i] = event;
      changed++;
    }
  }
  writeFileSync(bundlePath, `${JSON.stringify(bundle, null, 2)}\n`);
  console.log(`starter set: ${changed} reference announcement${changed === 1 ? "" : "s"} updated; the curator's list is unchanged`);
} else if (flag("--inputs")) {
  const dir = resolve(flag("--inputs"));
  const curator = flag("--curator");
  if (!/^[0-9a-f]{64}$/.test(curator ?? "")) fail("--curator must be the signing key's 64-character hex public key");
  mkdirSync(dir, { recursive: true });
  const now = Math.floor(Date.now() / 1000);
  const listOnly = args.includes("--list-only");
  if (listOnly) {
    // The listings stay as signed: each must still be what listings.json says, under the key that will sign the list.
    const bundle = readJson(bundlePath);
    for (const l of input.listings) {
      const signed = bundle.worlds.find((w) => w.pubkey === curator && dOf(w) === l.d);
      if (!signed || !listingIsAsListed(signed, l)) fail(`${l.d}: the bundle's signed listing isn't what listings.json says; sign it anew (leave out --list-only)`);
    }
  } else for (const l of input.listings) writeFileSync(join(dir, `${l.d}.world-input.json`), `${JSON.stringify(listingInput(l, now), null, 2)}\n`);
  for (const l of toRetire) writeFileSync(join(dir, `${l.d}.world-input.json`), `${JSON.stringify(retiredInput(l, now), null, 2)}\n`);
  const worlds = [...referenceWorlds({ unsigned: true }).map((e) => worldCoordinate(e.pubkey, dOf(e))), ...input.listings.map((l) => worldCoordinate(curator, l.d))];
  writeFileSync(join(dir, "set.list-input.json"), `${JSON.stringify({ ...input.set, worlds, createdAt: now }, null, 2)}\n`);
  console.log(`ready to sign, in ${dir}:`);
  if (!listOnly) for (const l of input.listings) console.log(`  ${l.d}.world-input.json  →  sign-world, --out ${l.d}.world.event.json`);
  for (const l of toRetire) console.log(`  ${l.d}.world-input.json  →  sign-world, --out ${l.d}.world.event.json  (retired)`);
  console.log(`  set.list-input.json  →  sign-list, --out set.list.event.json  (${worlds.length} worlds, ${input.listings.length} under ${curator.slice(0, 12)}…)`);
} else if (flag("--from-signed")) {
  const dir = resolve(flag("--from-signed"));
  const listInput = readJson(join(dir, "set.list-input.json"));
  const set = readJson(join(dir, "set.list.event.json"));
  if (!verifyEvent(set)) fail("set.list.event.json: bad signature");
  const list = parseListEvent(set, { requireSigned: true });
  if (set.kind !== CURATION_SET_KIND || !list.ok) fail("set.list.event.json is not a list of worlds");
  if (list.value.d !== input.set.d || list.value.title !== input.set.title || list.value.description !== input.set.description) fail("set.list.event.json: its d, title or description isn't listings.json's");
  if (set.created_at !== listInput.createdAt) fail("set.list.event.json: its date isn't its input's");
  const curator = set.pubkey;

  const reference = referenceWorlds();
  const before = existsSync(bundlePath) ? readJson(bundlePath) : { worlds: [] };
  const listings = [];
  for (const l of input.listings) {
    const at = join(dir, `${l.d}.world.event.json`);
    if (!existsSync(join(dir, `${l.d}.world-input.json`))) {
      // Not signed anew: the bundle's own, unchanged, by the list's key and still as listings.json says.
      const kept = before.worlds.find((w) => w.pubkey === curator && dOf(w) === l.d);
      if (!kept || !verifyEvent(kept) || !listingIsAsListed(kept, l)) fail(`${l.d}: no new signing of it in the folder, and the bundle's isn't what listings.json says under ${curator.slice(0, 12)}…`);
      listings.push(kept);
      continue;
    }
    if (!existsSync(at)) fail(`${l.d}.world.event.json is missing`);
    const event = readJson(at);
    if (!verifyEvent(event)) fail(`${l.d}: bad signature`);
    if (event.pubkey !== curator) fail(`${l.d} is signed by ${event.pubkey.slice(0, 12)}…, the list by ${curator.slice(0, 12)}…: the list and its listings must share one key`);
    const parsed = parseWorldEvent(event, { requireSigned: true });
    if (event.kind !== WORLD_KIND || !parsed.ok) fail(`${l.d}: ${parsed.ok ? "not a world" : parsed.errors.map((e) => e.message).join(" ")}`);
    const want = readJson(join(dir, `${l.d}.world-input.json`));
    const got = parsed.value;
    const same = got.d === want.d && got.title === want.title && got.url === want.url && got.summary === want.summary && got.description === want.description && got.createdAt === want.createdAt && JSON.stringify(got.modes) === JSON.stringify(want.modes);
    if (!same) fail(`${l.d}: the signed event isn't its input as written`);
    listings.push(event);
  }

  // Those taken off the list: each signed as retired, by the same key, newer than the announcement it takes the place of.
  const retired = toRetire.map((l) => {
    const at = join(dir, `${l.d}.world.event.json`);
    if (!existsSync(at)) fail(`${l.d}.world.event.json is missing (retired)`);
    const event = readJson(at);
    if (!verifyEvent(event) || event.kind !== WORLD_KIND || event.pubkey !== curator) fail(`${l.d}: not signed by the list's key`);
    const want = readJson(join(dir, `${l.d}.world-input.json`));
    const parsed = parseWorldEvent(event, { requireSigned: true });
    if (!parsed.ok || parsed.value.status !== "retired" || parsed.value.createdAt !== want.createdAt || !listingIsAsListed(event, l)) fail(`${l.d}: the signed event isn't its input as written`);
    const was = before.worlds.find((w) => w.pubkey === curator && dOf(w) === l.d);
    if (was && event.created_at <= was.created_at) fail(`${l.d}: not newer than the announcement it takes the place of`);
    return { l, event };
  });

  // The list's worlds: exactly the input's, in its order, with the listings under the key that signed it.
  const order = [...reference.map((e) => worldCoordinate(e.pubkey, dOf(e))), ...input.listings.map((l) => worldCoordinate(curator, l.d))];
  const named = set.tags.filter((t) => t[0] === "a").map((t) => t[1]);
  if (JSON.stringify(named) !== JSON.stringify(order)) fail("set.list.event.json: its worlds aren't the reference worlds then the listings, in order, under its own key");
  if (JSON.stringify(listInput.worlds) !== JSON.stringify(order)) fail("set.list-input.json was written for another key than the one that signed it");

  // The reference worlds as today, never older than the copy already bundled.
  for (const e of reference) {
    const was = before.worlds.find((w) => w.pubkey === e.pubkey && dOf(w) === dOf(e));
    if (was && e.created_at < was.created_at) fail(`${dOf(e)}: the announcement on disk is older than the bundled one`);
  }

  const bundle = { curator, set, worlds: [...reference, ...listings], listings: listings.map((e) => worldCoordinate(curator, dOf(e))) };
  writeFileSync(bundlePath, `${JSON.stringify(bundle, null, 2)}\n`);
  if (retired.length) mkdirSync(join(root, "src/starter/retired"), { recursive: true });
  for (const { l, event } of retired) writeFileSync(retiredPath(l), `${JSON.stringify(event, null, 2)}\n`);
  console.log(`starter set assembled: signed by ${curator.slice(0, 12)}…, ${bundle.worlds.length} worlds, ${listings.length} of them listings`);
} else {
  fail("say --inputs <dir> --curator <hex>, --from-signed <dir>, or --reference-only (see the top of this file)");
}
