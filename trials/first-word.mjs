// What the page that keeps the screen says to a world in its first word (kit 0.130.0): the microphone's carry, this
// page's own record (protocol/02-doors.md, "Staying joined"), and the visitor's look (protocol/05-looks.md, "Your look
// goes with you"). In a real Chrome, a desk, a guest, every press real:
//   1. one of BitPortal's own worlds (The Grove's address; a stand-in page there that writes down what it is told), with
//      this page's record "joined, microphone on" and a kept look: its `has` says the room and the look, and the record
//      is taken (said once);
//   2. the visitor going plain: the look is said as `null`;
//   3. someone else's world, with the visitor's microphone on: it is lent the microphone (one switch for all of
//      BitPortal), and told the room and the look, and the record is taken.
// The record and the kept look are written in the tab's own storage before the page loads, in place of the room that
// writes them (test/room-record.test.ts holds their writing). Made up: the relays, the worlds' pages, BitLogin.
//
//   npm run build && npm run trial -- trials/first-word.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const T = Math.floor(Date.now() / 1000) - 600;
const keyOf = (n) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? n : j === 31 ? 5 : 9));
const SITES = { grove: "https://grove.bitblocks.network", moss: "https://moss-world.example" };
const WORLDS = Object.fromEntries(Object.entries(SITES).map(([name, origin], i) => [name, core.finalizeEvent(core.buildWorldEvent({ d: name, title: name === "grove" ? "Grove stand-in" : "Moss Hollow", summary: "Somewhere to walk about in.", url: `${origin}/`, topics: ["walk"], createdAt: T - i }), keyOf(60 + i))]));
const manifestFor = (name) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLDS[name].pubkey]: { worlds: [name] } }, worlds: { [name]: { entry: { url: `${SITES[name]}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });
const airlockTo = (name) => core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLDS[name].pubkey, identifier: name, relays: ["wss://nos.lol"] }), url: `${SITES[name]}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
/** A world's page that speaks the menu and writes down every `has` it is told. */
const worldPage = (title) => `<!doctype html><meta charset="utf-8"><title>${title}</title><h1>${title}</h1><script>
  window.told = [];
  addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.has === true) window.told.push({ room: e.data.room ?? null, look: "look" in e.data ? e.data.look : "unsaid" }); });
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
</script>`;
const LOOK_SEED = "k7x2m9q4w8e5r1t6";

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-site-isolation-trials"] });
async function visit(name, { record = true, plain = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(([portal, record, plain, seed]) => {
    if (location.origin !== portal) return;
    try {
      if (record && !sessionStorage.getItem("trial:seeded")) {
        sessionStorage.setItem("bitportal:arriving-room", JSON.stringify({ joined: true, mic: true, at: Date.now() }));
        sessionStorage.setItem("trial:seeded", "1");
      }
      localStorage.setItem("bitportal:look", JSON.stringify({ seed, choices: {} }));
      if (plain) { localStorage.setItem("bitportal:go-as", "plain"); localStorage.setItem("bitportal:go-plain", "1"); }
    } catch {}
  }, [PORTAL, record, plain, LOOK_SEED]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of [...LISTS, ...Object.values(WORLDS)]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    const site = Object.keys(SITES).find((k) => SITES[k] === url.origin);
    if (site && url.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifestFor(site)) });
    if (site) return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` }, body: worldPage(site) });
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(airlockTo(name), { timeout: 120000 });
  const frameOn = () => page.frames().find((f) => { try { return new URL(f.url()).origin === SITES[name]; } catch { return false; } });
  for (let i = 0; i < 40 && !frameOn(); i++) {
    for (const f of page.frames()) {
      const go = f.locator("#continue");
      if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    }
    await page.waitForTimeout(700);
  }
  await page.waitForTimeout(3000);
  const told = (await frameOn()?.evaluate(() => window.told).catch(() => null)) ?? null;
  const recordLeft = await page.evaluate(() => sessionStorage.getItem("bitportal:arriving-room"));
  await ctx.close();
  return { framed: !!told, told, recordLeft: !!recordLeft, errors };
}

try {
  const grove = await visit("grove");
  seen["BitPortal's own world"] = grove;
  const first = grove.told?.[0];
  check("one of BitPortal's own worlds is told the room, \"joined, microphone on\", in its first word", !!first && first.room?.joined === true && first.room?.mic === true, grove);
  check("and every word it is told says the same: the record taken once, for that place", (grove.told ?? []).length > 0 && grove.told.every((t) => t.room?.mic === true) && grove.recordLeft === false, grove);
  check("and it is told the visitor's look, inline", (grove.told ?? []).some((t) => typeof t.look === "string" && t.look.length > 0), grove.told);
  const plain = await visit("grove", { record: false, plain: true });
  seen["going plain"] = plain;
  check("going plain, the look is said as null, and no room without a record", (plain.told ?? []).some((t) => t.look === null) && (plain.told ?? []).every((t) => t.room === null), plain.told);
  const moss = await visit("moss");
  seen["someone else's world"] = moss;
  // The microphone is one switch for all of BitPortal (the owner, 2026-12-04: "if a user turns on their mic, it should
  // not matter what world they go to"; docs/plans/full-screen-in-every-world.md, step 3): with it on, someone else's
  // world is lent it, and told the room as ours are, and the record is taken.
  check("someone else's world, with the visitor's microphone on, is told the room and the look, and the record is taken", moss.framed && (moss.told ?? []).length > 0 && moss.told.every((t) => t.room?.joined === true && t.room?.mic === true) && (moss.told ?? []).some((t) => typeof t.look === "string") && moss.recordLeft === false, moss);
  check("no page errors", [grove, plain, moss].every((v) => v.errors.length === 0), [grove.errors, plain.errors, moss.errors]);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 3000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
