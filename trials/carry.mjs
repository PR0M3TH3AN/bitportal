// The move's hand-over (docs/plans/move-to-bitportal-network.md, "The carry"; the owner, 2026-12-05: "bitportal.network
// is the main one going forward"), in a real Chrome, at a desk and on an upright phone. One build serves both addresses,
// built with the switch on (`BITPORTAL_MOVED_TO=https://bitportal.network`, as it will be at the switch):
//   1. a visitor with saved doors, settings, a look and a guest at the old address goes there, and arrives at the new
//      address, in Cyberspace, by three quick loads of /carry/ and no press;
//   2. everything carried is there at the new address, what fills itself again isn't, and what was already kept there
//      isn't written over;
//   3. their guest is the same guest at the new address (BitLogin's frames carry it), and still kept at the old;
//   4. the address ends with no key and no box in it;
//   5. the old address again: straight on to the same place at the new, with no hand-over;
//   6. where BitLogin can't carry a guest yet, a visitor with one stays at the old address, everything as it was, and
//      the next visit tries again;
//   7. a visitor with no guest is carried all the same;
//   9. then once through each of our worlds' own carries: the Agent Playground and the Starter Home each on its own, then
//      the kit's chain through the rest, and back, inside the kit's 20 s;
//  10. a world's own save, kept at its old name, is at its new one (the Grove's and the Starter Home's, here; the others
//      have nothing);
//   8. no page errors.
// What is real: the build under its built rules (trials/served.mjs) at both addresses, the browser's own storage, kept
// apart by address and BitLogin's by the top site, as a browser keeps them. Made up: the relays (nothing but the starter
// set), BitLogin's signer (a stand-in that speaks the three carry asks as BitLogin's beta does, PR 105: `carryReady`,
// `carrySeal`, `carryOpen`, with their refusals), and a probe page the trial serves to read and write each address's storage.
//
//   BITPORTAL_MOVED_TO=https://bitportal.network npm run build && npm run trial -- trials/carry.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { CARRY_CSP, CARRY_HTML, carryScript } from "../vendor/nswp/nswp-core.js";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const OLD = "https://portal.bitblocks.network";
const NEW = "https://bitportal.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "carry", "index.html"))) throw new Error("Build first: BITPORTAL_MOVED_TO=https://bitportal.network npm run build");
// The switch is set when the site is built: a build without it hands nobody over.
// The switch is where `movedTo` (src/shared/moved.ts) tests it: a plain build tests "" there. The new address alone is in
// every build (the addresses this site knows as its own), so it says nothing of the switch.
const builtWith = [join(DIST, "carry", "main.js"), ...readdirSync(join(DIST, "chunks")).map((f) => join(DIST, "chunks", f))].some((f) => readFileSync(f, "utf8").includes(`.test("${NEW}")`));
if (!builtWith) throw new Error("This build has no switch: BITPORTAL_MOVED_TO=https://bitportal.network npm run build");
const portal = servedFrom(DIST);
// Our worlds at both their names, each with the kit's own carry (kit 0.138.0, `carryScript`), built as the switch builds
// them: moved from its old name to its new, chained through every one of them, and going back to the portal.
const WORLDS = ["tour", "gallery", "grove", "arcade", "observatory", "workshop", "library", "cathedral"];
const worldNew = (n) => `https://${n}.bitportal.network`;
const worldOld = (n) => `https://${n}.bitblocks.network`;
const CHAIN = Object.fromEntries(WORLDS.map((n) => [n, worldNew(n)]));
// And the Agent Playground and the Starter Home, each carried on its own: their own chain is empty, and they come back
// to the portal (the orchestrator, 2026-12-07).
const ON_THEIR_OWN = ["playground", "starter"];
const ALL = [...WORLDS, ...ON_THEIR_OWN];
const carryJs = Object.fromEntries([
  ...WORLDS.map((n) => [n, carryScript({ to: worldNew(n), from: [worldOld(n)], chain: CHAIN, home: [NEW, "https://www.bitportal.network"] })]),
  ...ON_THEIR_OWN.map((n) => [n, carryScript({ to: worldNew(n), from: [worldOld(n)], chain: {}, home: [NEW, "https://www.bitportal.network"] })]),
]);
const worldOf = (origin) => ALL.find((n) => origin === worldNew(n) || origin === worldOld(n)) ?? null;
/** A world's own save, kept at its old name: the kit carries saves (`CARRY_SAVES`). */
const GROVE_SAVE = { key: "nswp:save:grove", value: JSON.stringify({ level: 3, found: ["a lantern"] }) };
/** And one at the Starter Home's old name, carried on its own hop. */
const STARTER_SAVE = { key: "nswp:save:starter", value: JSON.stringify({ chair: "by the window" }) };

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

/**
 * BitLogin's signer, stood in: it keeps its guest by the top site, as browsers keep a framed site's storage (storage
 * partitioning, which is why a guest needs carrying at all). The stand-in keeps it so itself, by the top site's last two
 * labels, since this trial's browser, as Playwright starts it, doesn't. `carries` false: a sign-in address that doesn't
 * know the carry (it never answers those asks).
 */
const signerPage = ({ carries, seedGuest }) => `<!doctype html><meta charset="utf-8"><title>signer stand-in</title><script>
  const site = location.ancestorOrigins?.[0] ?? "";
  const topSite = new URL(location.ancestorOrigins?.[location.ancestorOrigins.length - 1] ?? "https://none").hostname.split(".").slice(-2).join(".");
  const store = { getItem: (k) => localStorage.getItem(topSite + "|" + k), setItem: (k, v) => localStorage.setItem(topSite + "|" + k, v), removeItem: (k) => localStorage.removeItem(topSite + "|" + k) };
  const FROM = ${JSON.stringify([OLD])}, TO = ${JSON.stringify([NEW, "https://www.bitportal.network"])};
  const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, site);
  const hex = () => Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  if (${seedGuest ? "true" : "false"} && site === ${JSON.stringify(OLD)} && !store.getItem("guest")) store.setItem("guest", "guest-" + hex().slice(0, 16));
  addEventListener("message", (e) => {
    if (e.source !== parent || e.origin !== site) return;
    const a = e.data;
    if (!a || a.nswp !== "nswp-signer" || a.v !== 1) return;
    if (a.t === "probe") return say({ t: "probed", id: a.id, guest: store.getItem("guest") });
    if (!${carries ? "true" : "false"}) return;
    const no = (why) => say({ t: "refused", id: a.id, why });
    if (a.t === "carryReady") { if (!TO.includes(site)) return no("address"); const to = hex(); store.setItem("carry-to", to); return say({ t: "carryTo", id: a.id, to }); }
    if (a.t === "carrySeal") { if (!FROM.includes(site)) return no("address"); const g = store.getItem("guest"); if (!g) return no("none"); return say({ t: "carrySealed", id: a.id, sealed: { senderPublicKey: hex(), payload: btoa(JSON.stringify({ to: a.to, guest: g })) } }); }
    if (a.t === "carryOpen") {
      if (!TO.includes(site)) return no("address");
      let p; try { p = JSON.parse(atob(a.sealed.payload)); } catch { return no("box"); }
      if (!p || p.to !== store.getItem("carry-to")) return no("box");
      if (store.getItem("guest")) return no("taken");
      store.setItem("guest", p.guest); store.removeItem("carry-to");
      return say({ t: "carried", id: a.id, pubkey: p.guest });
    }
  });
  say({ t: "ready" });
</script>`;

/** The trial's own probe, at either address: writes what it is given, reads every key, and asks the signer for its guest. */
const probePage = `<!doctype html><meta charset="utf-8"><title>probe</title><body><script>
  window.probe = async (set) => {
    for (const [k, v] of Object.entries(set ?? {})) localStorage.setItem(k, v);
    const keys = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); keys[k] = localStorage.getItem(k); }
    const f = document.createElement("iframe"); f.src = ${JSON.stringify(`${SIGN_IN}/signer/`)};
    const guest = await new Promise((done) => {
      const t = setTimeout(() => done("no answer"), 8000);
      addEventListener("message", (e) => { if (e.source !== f.contentWindow) return; if (e.data?.t === "ready") f.contentWindow.postMessage({ nswp: "nswp-signer", v: 1, t: "probe", id: "p" }, ${JSON.stringify(SIGN_IN)}); if (e.data?.t === "probed") { clearTimeout(t); done(e.data.guest); } });
      document.body.append(f);
    });
    f.remove();
    return { keys, guest };
  };
</script>`;

const DESK = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function visitor(options, { carries = true, seedGuest = true } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN && url.pathname.startsWith("/signer")) return route.fulfill({ status: 200, contentType: "text/html", body: signerPage({ carries, seedGuest }) });
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if ((url.origin === OLD || url.origin === NEW) && url.pathname === "/__probe/") return route.fulfill({ status: 200, contentType: "text/html", body: probePage });
    const world = worldOf(url.origin);
    if (world && url.pathname === "/carry/") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": CARRY_CSP }, body: CARRY_HTML });
    if (world && url.pathname === "/carry/carry.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: carryJs[world] });
    if (world && url.pathname === "/__probe/") return route.fulfill({ status: 200, contentType: "text/html", body: probePage });
    if (world) return route.fulfill({ status: 200, contentType: "text/html", body: `<!doctype html><title>${world}</title><h1>${world}</h1>` });
    if (url.origin !== OLD && url.origin !== NEW) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  // Pages loaded in the tab itself (not a change of the address by the page's own script).
  const went = [];
  const hopTimes = [];
  page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === page.mainFrame()) { went.push(r.url()); if (worldOf(new URL(r.url()).origin)) hopTimes.push(Date.now()); } });
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(250); } };
  /** Read (and write) an address's storage, by the trial's probe page there. */
  const probe = async (origin, set) => {
    await page.goto(`${origin}/__probe/`);
    return page.evaluate((s) => window.probe(s), set ?? null);
  };
  const inCyberspace = (origin) => until(() => page.frames().some((f) => { try { return new URL(f.url()).origin === origin && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) && page.frames().find((f) => { try { return new URL(f.url()).origin === origin && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }).evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
  return { ctx, page, errors, went, hopTimes, until, probe, inCyberspace };
}

const THINGS = {
  "bitportal:saved": JSON.stringify(["naddr1-a-saved-door", "naddr1-another"]),
  "bitportal:look": JSON.stringify({ seed: "k7x2m9q4w8e5r1t6", choices: {} }),
  "nswp:unseen": "1",
  "bitportal:follows": JSON.stringify(["a".repeat(64)]),
};
const CACHE = { "bitportal:profiles": JSON.stringify({ x: { name: "cached" } }) };

try {
  for (const [device, options] of [["desk", DESK], ["upright phone", PHONE]]) {
    // ---- A visitor with things and a guest at the old address. At a desk, something already kept at the new one too.
    const v = await visitor(options);
    const before = await v.probe(OLD, { ...THINGS, ...CACHE });
    await v.probe(worldOld("grove"), { [GROVE_SAVE.key]: GROVE_SAVE.value });
    await v.probe(worldOld("starter"), { [STARTER_SAVE.key]: STARTER_SAVE.value });
    const already = device === "desk" ? { "bitportal:look": JSON.stringify({ seed: "already-here", choices: {} }) } : {};
    const fresh = await v.probe(NEW, already);
    check(`${device} 0. BitLogin's storage is kept apart by the top site (the stand-in's, as a browser's): no guest at the new address before any carry`, typeof before.guest === "string" && !fresh.guest, { old: before.guest, new: fresh.guest });
    v.went.length = 0;
    v.hopTimes.length = 0;
    await v.page.goto(`${OLD}/walk/cyberspace/`, { timeout: 120000 });
    const inside = await v.inCyberspace(NEW);
    const url = new URL(v.page.url());
    const carryLoads = v.went.filter((u) => new URL(u).pathname === "/carry/" && [OLD, NEW].includes(new URL(u).origin)).map((u) => new URL(u).origin);
    const hops = v.went.filter((u) => worldOf(new URL(u).origin));
    const chainMs = v.hopTimes.length ? v.hopTimes.at(-1) - v.hopTimes[0] : null;
    seen[`${device}: arriving`] = { at: url.origin + url.pathname, inside: !!inside, carryLoads, worldsVisited: [...new Set(hops.map((u) => worldOf(new URL(u).origin)))], hops: hops.length, chainMs };
    // BitPortal's own three, then one back here after each world carried on its own, for the next.
    check(`${device} 1. by the old address, they arrive at the new one, in Cyberspace, by three loads of /carry/ (and one more after each world on its own) and no press`, url.origin === NEW && url.pathname === "/shell/" && !!inside && carryLoads.join() === [NEW, OLD, NEW, ...ON_THEIR_OWN.map(() => NEW)].join(), seen[`${device}: arriving`]);
    check(`${device} 9. then once through each of our worlds' own carries (the playground and the Starter Home on their own, then the chain), and back here, inside the kit's 20 s`, ALL.every((n) => seen[`${device}: arriving`].worldsVisited.includes(n)) && seen[`${device}: arriving`].worldsVisited.slice(0, 2).join() === ON_THEIR_OWN.join() && typeof chainMs === "number" && chainMs < 20000, seen[`${device}: arriving`]);
    const groveNew = await v.probe(worldNew("grove"));
    const groveOld = await v.probe(worldOld("grove"));
    const starterNew = await v.probe(worldNew("starter"));
    seen[`${device}: the Grove`] = { save: groveNew.keys[GROVE_SAVE.key] ?? null, markedOld: groveOld.keys["nswp:carried-to"] ?? null, starterSave: starterNew.keys[STARTER_SAVE.key] ?? null };
    check(`${device} 10. the Grove's own save, kept at its old name, is at its new one, and its old name is marked handed over; the Starter Home's save too, on its own hop`, groveNew.keys[GROVE_SAVE.key] === GROVE_SAVE.value && groveOld.keys["nswp:carried-to"] === worldNew("grove") && starterNew.keys[STARTER_SAVE.key] === STARTER_SAVE.value, seen[`${device}: the Grove`]);
    check(`${device} 4. the address ends with no key and no box in it`, !/[#&](k|box|guest|bl)=/.test(v.page.url()), v.page.url());

    const atNew = await v.probe(NEW);
    const atOld = await v.probe(OLD);
    const got = Object.fromEntries(Object.keys(THINGS).map((k) => [k, atNew.keys[k] === (already[k] ?? THINGS[k])]));
    seen[`${device}: at the new address`] = { got, cache: atNew.keys["bitportal:profiles"] ?? null, guestNew: atNew.guest, guestOld: atOld.guest, guestBefore: before.guest, carriedMark: atOld.keys["bitportal:carried"] ? "set" : null };
    check(`${device} 2. everything carried is there, what fills itself again isn't, and what was kept there already isn't written over`, Object.values(got).every(Boolean) && atNew.keys["bitportal:profiles"] === undefined, seen[`${device}: at the new address`]);
    check(`${device} 3. their guest is the same guest at the new address, and still kept at the old`, typeof before.guest === "string" && before.guest.startsWith("guest-") && atNew.guest === before.guest && atOld.guest === before.guest, seen[`${device}: at the new address`]);

    // The old address again: straight on.
    v.went.length = 0;
    await v.page.goto(`${OLD}/doors/?q=grove#x`, { timeout: 60000 });
    await v.until(() => new URL(v.page.url()).origin === NEW, 20000);
    const again = new URL(v.page.url());
    const loads = v.went.map((u) => new URL(u).pathname);
    seen[`${device}: again`] = { at: again.href, loads };
    check(`${device} 5. the old address again: straight on to the same place at the new, no hand-over`, again.origin === NEW && again.pathname === "/doors/" && again.search === "?q=grove" && again.hash === "#x" && !loads.includes("/carry/"), seen[`${device}: again`]);
    check(`${device} 8. no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- 6. BitLogin that can't carry a guest yet, and a visitor with one: they stay at the old address.
  const stay = await visitor(DESK, { carries: false });
  const was = await stay.probe(OLD, THINGS);
  await stay.page.goto(`${OLD}/walk/cyberspace/`, { timeout: 120000 });
  const stayedIn = await stay.inCyberspace(OLD);
  const at = new URL(stay.page.url());
  const oldNow = await stay.probe(OLD);
  const newNow = await stay.probe(NEW);
  seen["6. stays"] = { at: at.origin + at.pathname, inside: !!stayedIn, guest: was.guest, carriedMark: oldNow.keys["bitportal:carried"] ?? null, newKeys: Object.keys(newNow.keys).filter((k) => k in THINGS), newGuest: newNow.guest };
  check("6. where BitLogin can't carry a guest yet, a visitor with one stays at the old address, in Cyberspace, nothing marked or carried", at.origin === OLD && !!stayedIn && typeof was.guest === "string" && oldNow.keys["bitportal:carried"] === undefined && seen["6. stays"].newKeys.length === 0 && !newNow.guest, seen["6. stays"]);
  // The next visit (a new tab) tries again.
  const tab = await stay.ctx.newPage();
  const tried = [];
  tab.on("framenavigated", (f) => { if (f === tab.mainFrame()) tried.push(new URL(f.url()).origin + new URL(f.url()).pathname); });
  await tab.goto(`${OLD}/walk/`, { timeout: 120000 }).catch(() => {});
  await tab.waitForTimeout(8000);
  seen["6. next visit"] = tried;
  check("6. and the next visit, in a new tab, tries again", tried.includes(`${NEW}/carry/`), tried);
  check("6. no page errors", stay.errors.length === 0, stay.errors);
  await stay.ctx.close();

  // ---- 7. No guest at the old address: carried all the same.
  const plain = await visitor(DESK, { seedGuest: false });
  await plain.probe(OLD, THINGS);
  await plain.page.goto(`${OLD}/walk/cyberspace/`, { timeout: 120000 });
  const plainIn = await plain.inCyberspace(NEW);
  const plainNew = await plain.probe(NEW);
  seen["7. no guest"] = { at: new URL(plain.page.url()).origin, inside: !!plainIn, carried: Object.keys(THINGS).every((k) => plainNew.keys[k] === THINGS[k]), guest: plainNew.guest };
  check("7. a visitor with no guest is carried all the same", !!plainIn && seen["7. no guest"].carried && !plainNew.guest, seen["7. no guest"]);
  check("7. no page errors", plain.errors.length === 0, plain.errors);
  await plain.ctx.close();
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 5000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
