// The site's letters (scripts/cut-letters.py): a first visit asks only for the small files, and a door whose name is in
// Greek has the site's own Greek on its plate in the room all the same. Sealed: this checkout's build, nobody signed in.
//   - doors with Latin names (accents too): only the two small files are asked for;
//   - a saved door with a Greek name: the whole file is asked for, and the name is never drawn before it is here;
//   - the whole file held back past its time, and gone: the plate is drawn all the same, with the device's letters;
//   - the 2D list of the same doors, on the front page of doors: the same.
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/letters.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
// A picture otherwise waits until every font has come, and one visit here never answers the whole file.
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = "1";
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const CUT = JSON.parse(readFileSync(join(ROOT, "scripts", "letters.json"), "utf8"));
const SMALL = Object.keys(CUT).map((f) => `/fonts/${f}`).sort();
const WHOLE = "/fonts/UbuntuSans-var.woff2";
setTimeout(() => { console.log("FAIL the trial took more than eight minutes"); process.exit(1); }, 480_000).unref();
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};

const GREEK = "Ελλάδα και Ωμέγα";
const LATIN = "Łódź Café „Größe“ — İzmir…";
// Throwaway keys, made for this trial.
const door = (d, title, n) => {
  const event = core.finalizeEvent(core.buildWorldEvent({ d, title, summary: title, url: `https://${d}-world.example/`, topics: ["walk"], createdAt: Math.floor(Date.now() / 1000) - 600 }), Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 40 : j === 31 ? n : 7)));
  return { id: `37300:${event.pubkey}:${d}`, event, savedAt: Math.floor(Date.now() / 1000) - 300, slot: n };
};
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function visit(path, saved, whole = "comes") {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  await ctx.addInitScript((saved) => {
    try {
      localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      localStorage.setItem("bitportal:saved", JSON.stringify(saved));
    } catch { /* a page with no storage */ }
    // Each time text is drawn by hand in the site's letters: whether its letters were here.
    window.__drawn = [];
    const real = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, ...at) {
      if (/Ubuntu Sans/.test(this.font)) window.__drawn.push({ text: String(text), here: document.fonts.check(this.font, String(text)), ms: Math.round(performance.now()) });
      return real.call(this, text, ...at);
    };
  }, saved);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const asked = [];
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    if (url.pathname.startsWith("/fonts/")) asked.push(url.pathname);
    if (url.pathname === WHOLE) {
      if (whole === "gone") return route.abort("failed");
      if (whole === "never") return;
      await sleep(1200);
    }
    return portal(route, url.pathname).catch(() => {});
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(150); } };
  await page.goto(`${PORTAL}${path}`, { timeout: 90000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const drawn = () => room().evaluate(() => window.__drawn);
  const shot = (name) => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `letters-${name}.png`) }) : null);
  return { ctx, page, asked, errors, until, room, drawn, shot };
}
const inRoom = async (name, saved, whole) => {
  const v = await visit("/walk/?plain=1", saved, whole);
  const up = await v.until(() => v.room().evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  check(`${name}: the room comes up`, up === true);
  return v;
};
const over = async (name, v) => { check(`${name}: no page errors`, v.errors.length === 0, v.errors); await v.ctx.close(); };
/** A title may be on more than one line of its plate. */
const ofName = (drawn, name) => drawn.filter((d) => d.text.length > 1 && name.split(" ").some((w) => d.text.includes(w)));

try {
  const latin = await inRoom("Latin names", [door("lodz", LATIN, 1)]);
  await sleep(3000);
  const asked = [...new Set(latin.asked)].sort();
  check("Latin names: only the two small files are asked for", JSON.stringify(asked) === JSON.stringify(SMALL), asked);
  const ours = ofName(await latin.drawn(), LATIN);
  check("Latin names: the door's name is drawn, its letters here", ours.length > 0 && ours.every((d) => d.here), ours);
  await latin.shot("latin");
  await over("Latin names", latin);

  const greek = await inRoom("a Greek name", [door("ellada", GREEK, 1), door("lodz", LATIN, 2)]);
  const name = await greek.until(async () => { const got = ofName(await greek.drawn(), GREEK); return got.length ? got : null; });
  check("a Greek name: the whole file is asked for", greek.asked.includes(WHOLE), greek.asked);
  check("a Greek name: drawn, and never before its letters are here", !!name && name.every((d) => d.here), name);
  await sleep(1500);
  await greek.shot("greek");
  await over("a Greek name", greek);

  for (const whole of ["never", "gone"]) {
    const v = await inRoom(`the whole file ${whole === "gone" ? "gone" : "never comes"}`, [door("ellada", GREEK, 1)], whole);
    const got = await v.until(async () => { const g = ofName(await v.drawn(), GREEK); return g.length ? g : null; }, 10000);
    check(`the whole file ${whole === "gone" ? "gone" : "never comes"}: the plate is drawn all the same`, !!got, got);
    await sleep(500);
    await v.shot(`whole-${whole}`);
    await over(`the whole file ${whole}`, v);
  }

  const list = await visit("/doors/", [door("ellada", GREEK, 1), door("lodz", LATIN, 2)]);
  await list.until(() => list.page.evaluate((t) => document.body.innerText.includes(t), GREEK));
  await sleep(2500);
  check("the 2D list: the whole file is asked for where a Greek name stands", list.asked.includes(WHOLE), list.asked);
  await list.shot("list");
  await over("the 2D list", list);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} failed:\n  ${fail.join("\n  ")}` : `\nall ${count} passed`);
process.exit(fail.length ? 1 : 0);
