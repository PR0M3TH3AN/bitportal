// What the page that keeps the screen says to a world in its first word (kit 0.130.0): the microphone's carry, this
// page's own record (protocol/02-doors.md, "Staying joined"), and the visitor's look (protocol/05-looks.md, "Your look
// goes with you"). In a real Chrome, a desk, a guest, every press real:
//   1. one of BitPortal's own worlds (The Grove's address; a stand-in page there that writes down what it is told), with
//      this page's record "joined, microphone on" and a kept look: its `has` says the room and the look, and the record
//      is taken (said once);
//   2. the visitor going plain: the look is said as `null`;
//   3. someone else's world, with the visitor's microphone on: it is lent the microphone (one switch for all of
//      BitPortal), and told the room and the look, and the record is taken;
//   4. through the Airlock from a room, their microphone on: told so with the box left ticked; with it unticked by a
//      press, or "stay in the room" unticked, no world is told their microphone is on, and the record is gone.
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
const airlockTo = (name, from) => core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLDS[name].pubkey, identifier: name, relays: ["wss://nos.lol"] }), url: `${SITES[name]}/` }, ...(from ? [from] : []));
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
/** A world's page that speaks the menu and writes down every `has` it is told. */
const worldPage = (title) => `<!doctype html><meta charset="utf-8"><title>${title}</title><h1>${title}</h1><script>
  window.told = [];
  addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.has === true) window.told.push({ room: e.data.room ?? null, look: "look" in e.data ? e.data.look : "unsaid" }); });
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
</script>`;
const LOOK_SEED = "k7x2m9q4w8e5r1t6";

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-site-isolation-trials"] });
async function visit(name, { record = true, plain = false, from = null, untick = null } = {}) {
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
  await page.goto(airlockTo(name, from), { timeout: 120000 });
  const frameOn = () => page.frames().find((f) => { try { return new URL(f.url()).origin === SITES[name]; } catch { return false; } });
  // Unticked as a visitor does: "Change", pressed, opens the choices; then a press on the box.
  let unticked = null;
  if (untick) {
    const press = async (l) => { await l.scrollIntoViewIfNeeded().catch(() => {}); const b = await l.boundingBox().catch(() => null); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(600); return !!b; };
    for (let i = 0; i < 60 && unticked === null; i++) {
      for (const f of page.frames()) {
        const box = f.locator(untick);
        if (!(await box.count().catch(() => 0))) continue;
        if (!(await box.isVisible())) await press(f.getByText("Change", { exact: true }));
        await press(box);
        unticked = !(await box.isChecked());
        break;
      }
      if (unticked === null) await page.waitForTimeout(500);
    }
  }
  for (let i = 0; i < 40 && !frameOn(); i++) {
    for (const f of page.frames()) {
      const go = f.locator("#continue");
      if (await go.isVisible().catch(() => false)) { await go.scrollIntoViewIfNeeded().catch(() => {}); const b = await go.boundingBox(); if (b) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    }
    await page.waitForTimeout(700);
  }
  await page.waitForTimeout(3000);
  const told = (await frameOn()?.evaluate(() => window.told).catch(() => null)) ?? null;
  const recordLeft = await page.evaluate(() => sessionStorage.getItem("bitportal:arriving-room"));
  await ctx.close();
  return { framed: !!told, unticked, told, recordLeft: !!recordLeft, errors };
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
  const from = { joined: true, mic: true };
  const heardMic = (v) => (v.told ?? []).some((t) => t.room?.mic === true);
  const ticked = await visit("grove", { from });
  seen["from a room, left ticked"] = ticked;
  check("from a room with the microphone on, the box left ticked: the next world is told it is on", ticked.framed && heardMic(ticked), ticked);
  const off = await visit("grove", { from, untick: "#stay-mic" });
  seen["from a room, the microphone unticked"] = off;
  check("with the microphone's box unticked, the next world is never told it is on, and the record is gone", off.unticked === true && off.framed && off.told.length > 0 && !heardMic(off) && !off.recordLeft, off);
  const alone = await visit("grove", { from, untick: "#stay-joined" });
  seen["from a room, not staying"] = alone;
  check("nor with \"stay in the room\" unticked", alone.unticked === true && alone.framed && alone.told.length > 0 && !heardMic(alone) && !alone.recordLeft, alone);
  const all = [grove, plain, moss, ticked, off, alone];
  check("no page errors", all.every((v) => v.errors.length === 0), all.map((v) => v.errors));
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 3000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
