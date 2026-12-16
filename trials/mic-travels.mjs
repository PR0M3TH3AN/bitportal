// A microphone that was on travels as it was, on this site's own record only (the owner, 2026-12-04: "if the user
// turned microphone on, it should carry between worlds"; the orchestrator's ruling of the same day). In a real Chrome,
// a desk, a guest, BitPortal's own Airlock sending them on to The Grove with a link that says "joined, microphone on":
//   - no record (a link anyone could write): "stay in the room" is shown, the microphone's box isn't, and the arrival
//     The Grove is given says joined and no microphone;
//   - the record held: the box is shown, ticked; Continue, pressed, gives an arrival with the microphone;
//   - the record held and the box unticked with a press: no microphone, and the answer is kept, so the next door's box
//     starts unticked;
//   - a record older than two minutes: as no record.
// The record itself (what the shell saw of the room as the frame left a place) is written in place of the shell here,
// in the tab's own storage before the page loads: its writing is test/room-record.test.ts and test/shell-menu.test.ts.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), The Grove as it is live (GET only),
// every press. Made up: the relays (the starter set, nothing else; whatever is sent is answered and dropped),
// BitLogin (blank pages: a guest), the record. Nothing is signed or sent.
//
//   npm run build && npm run trial -- trials/mic-travels.mjs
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
const WORLD = "https://grove.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const GROVE = STARTER.worlds.find((w) => w.tags.some((t) => t[0] === "r" && t[1].startsWith(WORLD)));
const naddr = core.encodeNaddr({ kind: GROVE.kind, pubkey: GROVE.pubkey, identifier: GROVE.tags.find((t) => t[0] === "d")[1], relays: ["wss://nos.lol"] });
const LINK = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr, url: `${WORLD}/` }, { joined: true, mic: true });

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** One visit through the Airlock: `record` is the age of the shell's record in ms (null for none), `kept` this browser's earlier answer. */
async function visit(name, { record = null, kept = null, untick = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript(([portal, record, kept]) => {
    if (location.origin !== portal) return;
    try {
      if (record !== null && !sessionStorage.getItem("trial:seeded")) {
        sessionStorage.setItem("bitportal:arriving-room", JSON.stringify({ joined: true, mic: true, at: Date.now() - record }));
        sessionStorage.setItem("trial:seeded", "1");
      }
      if (kept !== null) localStorage.setItem("bitportal:travel-mic", kept);
    } catch {}
  }, [PORTAL, record, kept]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of STARTER.worlds) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === WORLD) return ["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort();
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  // Every address The Grove is opened at, as it is opened: the arrival is in its fragment, read before the world takes it.
  const worldUrls = [];
  page.on("framenavigated", (f) => { try { if (new URL(f.url()).origin === WORLD) worldUrls.push(f.url()); } catch {} });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(200); } };
  const pressIn = async (selector) => {
    for (const f of page.frames()) {
      const l = f.locator(selector);
      if (await l.isVisible().catch(() => false)) { const b = await l.boundingBox(); if (b) { await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await wait(300); return true; } }
    }
    return false;
  };
  const airlockHas = async (selector) => { for (const f of page.frames()) if (await f.locator(selector).count().catch(() => 0)) return f.locator(selector); return null; };
  await page.goto(LINK, { timeout: 120000 });
  const stay = await until(() => airlockHas("#stay-joined"), 30000);
  const micBox = await airlockHas("#stay-mic");
  const shown = { stay: !!stay, mic: !!micBox, micTicked: micBox ? await micBox.isChecked() : null };
  // What goes is said on the Airlock in plain words before anything is pressed.
  shown.said = await (async () => { for (const f of page.frames()) { const t = await f.locator("body").innerText().catch(() => ""); const m = t.match(/Going [^\n]*?\./); if (m) return m[0]; } return null; })();
  // Unticked as a visitor does: "Change", pressed, opens the choices; then a press on the box.
  if (untick && micBox) {
    for (const f of page.frames()) { const c = f.getByText("Change", { exact: true }); if (await c.isVisible().catch(() => false)) { const b = await c.boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await wait(600); break; } }
    if (!(await pressIn("#stay-mic"))) await pressIn('label[for="stay-mic"]');
    shown.afterPress = await micBox.isChecked();
  }
  const worldFrame = () => page.frames().find((f) => { try { return new URL(f.url()).origin === WORLD; } catch { return false; } });
  for (let i = 0; i < 40 && !worldFrame(); i++) { await pressIn("#continue"); await wait(1000); }
  await until(() => worldUrls.some((u) => /[#&]nswp=/.test(u)), 20000);
  const arrival = (() => { for (const u of worldUrls) { const m = u.match(/(?:#|&)nswp=([^&]*)/); if (m) try { return JSON.parse(Buffer.from(decodeURIComponent(m[1]), "base64url").toString("utf8")); } catch {} } return null; })();
  // This browser's kept answer, read on this site in a page of its own.
  const own = await ctx.newPage();
  await own.goto(`${PORTAL}/doors/`, { timeout: 60000 }).catch(() => null);
  const keptNow = await own.evaluate(() => { try { return localStorage.getItem("bitportal:travel-mic"); } catch { return "unreadable"; } }).catch(() => "unread");
  const got = { shown, arrived: !!worldFrame(), urls: worldUrls.map((u) => u.slice(0, 160)), joined: arrival?.joined ?? null, mic: arrival?.mic ?? null, keptNow, errors };
  seen[name] = got;
  await ctx.close();
  return got;
}

try {
  const none = await visit("no record");
  check("a link saying \"microphone on\", with no record: \"stay in the room\" is shown, the microphone's box isn't, and the words say no microphone", none.shown.stay && !none.shown.mic && !/microphone on/.test(none.shown.said ?? ""), none);
  check("and The Grove is told joined, and no microphone", none.arrived && none.joined === true && !none.mic, none);

  const held = await visit("the record held", { record: 5000 });
  check("with this site's record that the microphone was on: the box is shown, ticked, and the Airlock says so in words", held.shown.mic && held.shown.micTicked === true && /microphone on/.test(held.shown.said ?? ""), held);
  check("and Continue, pressed, gives The Grove an arrival with the microphone", held.arrived && held.joined === true && held.mic === true, held);

  const unticked = await visit("the record held, unticked", { record: 5000, untick: true });
  check("unticked with a press: no microphone goes", unticked.arrived && unticked.joined === true && !unticked.mic, unticked);
  check("and the answer is kept in this browser", unticked.keptNow === "0", unticked);
  const again = await visit("the next door, after no", { record: 5000, kept: "0" });
  check("so the next door's box starts unticked, and nothing goes", again.shown.mic && again.shown.micTicked === false && !again.mic, again);

  const old = await visit("a record older than two minutes", { record: 3 * 60 * 1000 });
  check("a record older than two minutes is as none: no box, no microphone", !old.shown.mic && !old.mic, old);

  check("no page errors", Object.values(seen).every((v) => v.errors.length === 0), Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, v.errors])));
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
