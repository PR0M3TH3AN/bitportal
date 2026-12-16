// The pool's question, let run out, is asked again (the orchestrator's brief, 2026-12-08: "Don't count a timed-out or
// empty answer as fresh; ask again on the next visit, or after a short backoff, not after an hour").
//
// What did it: the room asked the pool, and however the question ended it kept the pool as asked for the hour. A busy
// phone asks late; the kit gives a relay a moment from then (`queryRelays`, `RELAY_ANSWER_MS`); the question ends with
// nothing, and the visitor had no strangers' worlds for an hour, on this visit and the next.
//
// At a desk and on a phone, a guest, arriving as the owner does (/shell/#to=/walk/cyberspace/). The stand-in relays let
// the first round of the pool's question run out (no answer, no end), as a relay too slow for a busy phone does. Then:
//   - the pool kept on the device is not marked asked (its time stays 0), once the page has closed that question;
//   - the page asks the pool again by itself, soon (watched for until a limit, never waited out by a time);
//   - that round is answered, and the worlds it brings are counted (`pool` grows, `poolAnswered`);
//   - a second visit, in a tab whose first round ran out: the pool is asked on arrival.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, the IndexedDB the page
// keeps the pool in. Made up: the relays (this script) and BitLogin (blank pages: a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/pool-asked-again.mjs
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
const DIST = process.env.POOL_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const DEVICES = (process.env.POOL_DEVICES ?? "desk,phone").split(",").map((s) => s.trim()).filter(Boolean);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("pool-asked-again: over eight minutes, stopped: something waited with no end");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const T = Math.floor(Date.now() / 1000);
const keys = Array.from({ length: 40 }, (_, i) => new Uint8Array(32).fill(0).map((_, j) => (j === 0 ? 1 + i : j === 31 ? 9 : 5)));
const POOL = Array.from({ length: 60 }, (_, i) =>
  core.finalizeEvent(core.buildWorldEvent({ d: `p${i}`, title: `Asked again ${i}`, summary: "Somewhere to walk about in.", url: `https://p${i}.example/`, topics: ["walk"], createdAt: T - i * 60 }), keys[i % keys.length]),
);
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
const isPoolQuestion = (f) => !!f.kinds?.includes(37300) && !f.authors && !f.ids && !f["#d"];

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const device of DEVICES) {
    const phone = device === "phone";
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } }) });
    // The pool's questions, by round (one REQ to each relay at once), and the CLOSEs the page sent. `answer` says whether
    // a round is answered: the first is let run out.
    const pool = [];
    const closed = new Set();
    let answer = false;
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
        if (m[0] === "CLOSE") return void closed.add(m[1]);
        if (m[0] !== "REQ") return;
        const send = (x) => { try { ws.send(JSON.stringify(x)); } catch {} };
        const filters = m.slice(2);
        if (filters.some(isPoolQuestion)) {
          pool.push({ at: Date.now(), sub: m[1], answered: answer });
          if (!answer) return; // let run out: no events, no end
          for (const e of POOL) send(["EVENT", m[1], e]);
          return send(["EOSE", m[1]]);
        }
        for (const f of filters) for (const e of listsFor(f)) send(["EVENT", m[1], e]);
        send(["EOSE", m[1]]);
      });
    });
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    const cyber = () => ev(() => window.__bitportalTest?.cyberspace?.() ?? null).catch(() => null);
    const kept = () => ev(() => new Promise((done) => {
      const open = indexedDB.open("bitportal-cyberspace");
      open.onerror = () => done(null);
      open.onsuccess = () => { try { const get = open.result.transaction("pool", "readonly").objectStore("pool").get("worlds"); get.onsuccess = () => done(get.result ? { at: get.result.at, worlds: get.result.events.length } : null); get.onerror = () => done(null); } catch { done(null); } };
    })).catch(() => null);
    const arrive = async () => {
      await page.goto(`${PORTAL}/shell/#to=/walk/cyberspace/`, { timeout: 120000 });
      return until(async () => ((await cyber())?.inside ? true : null), 120000);
    };

    // ---- The first round, let run out.
    check(`${device}: arrived in Cyberspace`, !!(await arrive()));
    const first = await until(() => (pool.length ? pool.slice() : null), 30000);
    // The question has ended when the page has kept what it decided (the kit may ask backup relays inside the same
    // question first: those REQs are part of it, not a second asking).
    const keptAfter = await until(async () => { const k = await kept(); return k ? k : null; }, 45000);
    const endedAt = Date.now();
    const gaveUp = pool.every((r) => closed.has(r.sub));
    check(`${device}: the pool's first question, let run out, is not kept as asked (its time stays 0)`, !!first && !!keptAfter && keptAfter.at === 0, { asked: pool.length, closed: gaveUp, kept: keptAfter });

    // ---- Asked again by itself, soon; and answered this time.
    answer = true;
    const firstCount = pool.length;
    const again = await until(() => (pool.length > firstCount ? pool[firstCount] : null), 45000);
    check(`${device}: the page asks the pool again by itself, soon`, !!again, { asked: pool.length, afterMs: again ? again.at - endedAt : null });
    const counted = await until(async () => { const c = await cyber(); const s = await ev(() => window.__bitportalTest.state.poolAnswered ?? null).catch(() => null); return c && c.pool >= POOL.length && s === true ? { pool: c.pool, answered: s } : null; }, 30000);
    check(`${device}: that round is answered, and its worlds are counted`, !!counted, { counted, pool: (await cyber())?.pool ?? null });
    const keptNow = await kept();
    check(`${device}: now the pool is kept as asked`, !!keptNow && keptNow.at > 0 && keptNow.worlds >= POOL.length, keptNow);
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();

    // ---- The next visit, after a round that ran out: asked on arrival.
    const ctx2 = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } }) });
    const pool2 = [];
    await ctx2.routeWebSocket(/^wss?:\/\//, (ws) => {
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] !== "REQ") return;
        if (m.slice(2).some(isPoolQuestion)) return void pool2.push({ at: Date.now(), sub: m[1] }); // never answered
        for (const f of m.slice(2)) for (const e of listsFor(f)) ws.send(JSON.stringify(["EVENT", m[1], e]));
        ws.send(JSON.stringify(["EOSE", m[1]]));
      });
    });
    await ctx2.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
      return portal(route, url.pathname);
    });
    const p2 = await ctx2.newPage();
    const until2 = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await p2.waitForTimeout(150); } };
    const inside2 = async () => { const f = p2.frames().find((x) => { try { return new URL(x.url()).pathname.startsWith("/walk/"); } catch { return false; } }); return f && (await f.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true)) ? true : null; };
    await p2.goto(`${PORTAL}/shell/#to=/walk/cyberspace/`, { timeout: 120000 });
    await until2(inside2, 120000);
    const r1 = await until2(() => (pool2.length ? pool2.slice() : null), 30000);
    const kept2 = () => p2.frames().find((x) => { try { return new URL(x.url()).pathname.startsWith("/walk/"); } catch { return false; } })?.evaluate(() => new Promise((done) => {
      const open = indexedDB.open("bitportal-cyberspace");
      open.onerror = () => done(null);
      open.onsuccess = () => { try { const get = open.result.transaction("pool", "readonly").objectStore("pool").get("worlds"); get.onsuccess = () => done(get.result ?? null); get.onerror = () => done(null); } catch { done(null); } };
    }));
    await until2(async () => ((await kept2()) ? true : null), 45000);
    // Its retry is let be: the next visit comes before it (a reload, the way a visitor comes back).
    const beforeVisit = pool2.length;
    const visitAt = Date.now();
    await p2.reload({ timeout: 120000 });
    await until2(inside2, 120000);
    const onArrival = await until2(() => pool2.find((r, i) => i >= beforeVisit && r.at >= visitAt) ?? null, 9000);
    check(`${device}: the next visit, after a round that ran out, asks the pool on arrival`, !!r1 && !!onArrival, { firstRound: r1?.length ?? 0, askedOnArrival: !!onArrival, msAfterReload: onArrival ? onArrival.at - visitAt : null });
    await ctx2.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
