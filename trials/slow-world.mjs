// A world that is slow to come up, from the room, in the page that keeps the screen (src/shell/main.ts). What the
// visitor is shown while they wait, and that Back works. Before this, a page whose scripts were slow left a blank view
// for 15 seconds with no words (seen on the live site, 2026-12-21). All at once, each its own tab:
//   - scripts slow (its page comes, its script never does): the whole view says it is opening, with Back, which has the
//     keys; Back pressed with Enter brings the room up, in its call as before, and the tab never goes there after;
//   - late: as that, but the world says it is up just after Back is pressed, with the room slow to load: not heard;
//   - server slow (nothing comes), at a desk and on a phone: the room stays in sight under a line near the top, clear of
//     the controls at the bottom, which doesn't take the keys;
//   - someone else's server, slow: the last seconds say the tab is about to go there, with Back still up; at 15 s it
//     goes, and the site isn't noted as refusing to be framed;
//   - silent (it loads and never says it is up): the same words before the tab goes, at 4 s;
//   - quick (it says it came up at once): never covered;
//   - ordinary (its server takes a second): no line is flashed over the place they are leaving;
//   - a real crossing: the Airlock, Continue pressed, to a world three seconds slow: named by its door while it opens, at
//     the head of the menu too, and then it is up.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), a real Chrome, the presses on Back.
// Made up: the worlds, the relays, BitLogin (blank pages). Nothing reaches the network.
//
//   ONLY=scripts-slow runs one of them by itself, for its times.
//   npm run build && npm run trial -- trials/slow-world.mjs      (SHOTS=<folder> keeps pictures)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const NAMED = "https://forge.bitblocks.network";
const STRANGER = "https://slow-world.example";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
// Someone's announced world, its own site vouching for it, for the crossing.
const MOSS = "https://moss-world.example";
const WORLD = core.finalizeEvent(core.buildWorldEvent({ d: "moss", title: "Moss Hollow", summary: "Somewhere to walk about in.", url: `${MOSS}/`, topics: ["walk"], createdAt: Math.floor(Date.now() / 1000) - 600 }), Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 40 : j === 31 ? 3 : 7)));
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLD.pubkey]: { worlds: ["moss"] } }, worlds: { moss: { entry: { url: `${MOSS}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const AIRLOCK = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLD.pubkey, identifier: "moss", relays: ["wss://nos.lol"] }), url: `${MOSS}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("slow-world: over five minutes, stopped");
  process.exit(2);
}, 5 * 60 * 1000).unref();

const html = (body) => ({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>a world</title><body style="margin:0;background:#fff">${body}` });
const never = () => new Promise(() => {});
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-site-isolation-trials"] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1100, height: 700 } };
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
/** At the head of the menu; over the view a world with no name is "a world", with its whole address under it. */
const OPENING = "Opening forge.bitblocks.network…";
const COVER = "Opening a world…";
const ITS_ADDRESS = "forge.bitblocks.network";
/** A tab in the room (or at `start`), with `world` stood in by `answer` (its page) and `script` (its scripts). */
const visit = async (name, world, { answer, script = never, how = DESK, start = "/walk/", also = null }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", ...how });
  const v = { ctx, slowRoom: 0 };
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [...LISTS, WORLD]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) {
      if (v.slowRoom && u.pathname === "/walk/") await sleep(v.slowRoom);
      return portal(route, u.pathname);
    }
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill(html(""));
    if (u.origin === MOSS && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (u.origin === also) return route.request().resourceType() === "document" ? route.fulfill(html('<h1>Forge</h1><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>')) : route.abort();
    if (u.origin === world) return (route.request().resourceType() === "document" ? answer : script)(route);
    return route.abort();
  });
  // Someone else's world is shown in the frame once the Airlock has let them through to it, in this tab.
  await ctx.addInitScript((o) => { try { if (!sessionStorage.getItem("bitportal:shell-shown")) sessionStorage.setItem("bitportal:shell-shown", JSON.stringify(o)); } catch { /* a page with no storage */ } }, [world, also].filter(Boolean));
  // When the page that keeps the screen was told they were leaving, and when it first said so, by its own clock.
  await ctx.addInitScript(() => {
    if (window !== window.top) return;
    addEventListener("message", (e) => { if (e.data?.nswp === "send") { window.__leftAt ??= performance.now(); look(); } });
    // Three moments apart: when the page set the timer for its first words (half a second), when that timer ran and asked
    // for them, and when they were drawn; with what its one thread, the room's too, was kept busy with meanwhile.
    const later = window.setTimeout.bind(window);
    window.__asks = [];
    window.setTimeout = (fn, ms, ...rest) => {
      if (ms !== 500 || window.__leftAt === undefined || typeof fn !== "function") return later(fn, ms, ...rest);
      const ask = { set: performance.now() };
      window.__asks.push(ask);
      return later((...a) => { ask.ran = performance.now(); fn(...a); }, ms, ...rest);
    };
    window.__busy = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__busy.push([Math.round(e.startTime), Math.round(e.duration), e.attribution?.[0]?.containerId || e.name]); }).observe({ type: "longtask", buffered: true });
    const look = () => { const c = document.querySelector(".shell-cover"); if (c && !c.hidden) requestAnimationFrame(() => later(() => { window.__saidAt ??= performance.now(); }, 0)); else later(look, 20); };
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(80); } };
  const room = () => page.frames().find((f) => f !== page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
  const ready = () => room().evaluate(() => window.__bitportalTest?.state?.ready === true);
  const cover = () => page.evaluate(() => {
    const c = document.querySelector(".shell-cover");
    if (!c || c.hidden) return null;
    const b = c.querySelector("button");
    const r = c.getBoundingClientRect();
    return { words: c.querySelector(c.classList.contains("last") && !c.classList.contains("line") ? ".opening-still" : "p").textContent, address: c.querySelector(".shell-cover-address").textContent, line: c.classList.contains("line"), back: !b.hidden, keys: document.activeElement === b, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
  });
  /** The name at the head of the menu, as the shell draws it now. */
  const head = () => page.evaluate(() => { const h = window.__bitportalShell ? document.querySelector(".shell-menu nswp-hud, .shell-menu > *") : null; return (h?.shadowRoot ?? h)?.textContent ?? ""; });
  /** In the room's call, by its own menu: Leave is there where Join was. */
  const inCall = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.flatMap((s) => s.items).some((i) => /^Leave\b/.test(i.label)));
  const shot = (what = "") => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `slow-${name}${what}.png`) }) : null);
  Object.assign(v, { page, errors, until, room, ready, cover, head, inCall, shot });
  v.wentWhole = new Promise((done) => page.on("console", (m) => /shell: the whole tab goes to/.test(m.text()) && done(Date.now())));
  await page.goto(start.startsWith("http") ? start : `${PORTAL}/shell/#to=${encodeURIComponent(start)}`, { timeout: 60000 });
  if (start !== "/walk/") return v;
  if (!(await until(ready, 90000))) throw new Error("the room didn't come up");
  await until(async () => (await cover()) === null, 5000);
  v.calledBefore = await until(inCall, 15000);
  await room().evaluate((to) => parent.postMessage({ nswp: "send", to, real: to }, location.origin), `${world}/`);
  v.t0 = Date.now();
  return v;
};
const backInRoom = async (name, v) => {
  check(`${name}: Back brings the room up, uncovered`, (await v.until(async () => (await v.ready()) && (await v.cover()) === null, 60000)) === true, { at: v.page.url(), cover: await v.cover().catch(() => null) });
};
const cases = {
  "scripts-slow": async (name) => {
    const v = await visit(name, NAMED, { answer: (r) => r.fulfill(html('<script src="/never.js"></script>')) });
    const got = await v.until(async () => { const c = await v.cover(); return c && !c.line ? c : null; }, 6000);
    check(`${name}: the world is named over the whole view, once, with Back, which has the keys`, got?.words === COVER && got.address === ITS_ADDRESS && got.back && got.keys, got);
    await v.until(() => v.page.evaluate(() => window.__saidAt !== undefined), 5000);
    const at = await v.page.evaluate(() => {
      const from = (t) => (t === undefined ? null : Math.round(t - window.__leftAt));
      const ask = window.__asks.find((a) => a.ran !== undefined);
      return { timerSet: from(ask?.set), asked: from(ask?.ran), drawn: from(window.__saidAt), busy: window.__busy.filter(([t, d]) => t + d > window.__leftAt && t < window.__saidAt).map(([t, d, who]) => [from(t), d, who]) };
    });
    console.log(`     ${name}: ms after leaving: timer set ${at.timerSet}, words asked for ${at.asked}, drawn ${at.drawn}; the thread was busy (from, ms, whose) ${JSON.stringify(at.busy)}`);
    // Judged on the asking: drawing them is the machine's.
    check(`${name}: the first word of it was asked for within a moment of leaving, by the page's own clock`, at.asked !== null && at.asked < 2500, at);
    await v.shot();
    await v.page.keyboard.press("Enter");
    await backInRoom(name, v);
    check(`${name}: in the call they were in`, v.calledBefore === true && (await v.until(v.inCall, 20000)) === true, { before: v.calledBefore });
    await sleep(Math.max(0, 17000 - (Date.now() - v.t0)));
    check(`${name}: and the tab isn't sent to the slow world after`, new URL(v.page.url()).origin === PORTAL && !!v.room(), v.page.url());
    return v;
  },
  late: async (name) => {
    let answered = 0;
    const v = await visit(name, NAMED, { answer: (r) => r.fulfill(html('<script src="/late.js"></script>')), script: async (r) => { await v2; answered = Date.now(); await r.fulfill({ status: 200, contentType: "text/javascript", body: 'parent.postMessage({ nswp: "here", at: "/" }, "*");' }).catch(() => {}); } });
    v.slowRoom = 4000;
    await v.until(async () => { const c = await v.cover(); return c && !c.line; }, 6000);
    await v.page.locator(".shell-cover button").click();
    letGo();
    await v.until(() => answered > 0, 3000);
    await sleep(1200);
    const after = await v.cover();
    check(`${name}: the world answering after Back isn't heard: the view says the room is opening`, answered > 0 && after?.words === "Opening your room…", { answered: answered > 0, after });
    v.slowRoom = 0;
    await backInRoom(name, v);
    return v;
  },
  "server-slow": (name) => serverSlow(name, DESK),
  "server-slow-phone": (name) => serverSlow(name, PHONE),
  "strangers-slow": async (name) => {
    const v = await visit(name, STRANGER, { answer: never });
    const said = await v.until(async () => { const c = await v.cover(); return c && /taking a while/.test(c.words) ? c : null; }, 20000);
    const at = Date.now() - v.t0;
    check(`${name}: said before the tab goes, with Back still there`, said?.words === "slow-world.example is taking a while. Opening it on its own…" && said.back && at > 11000 && at < 14500, { said, at });
    const gone = (await Promise.race([v.wentWhole, sleep(9000)])) ?? 0;
    check(`${name}: after 15 s the whole tab goes there, as before`, gone - v.t0 > 14000 && gone - v.t0 < 20000, gone && gone - v.t0);
    const refuses = (await v.ctx.storageState()).origins.find((o) => o.origin === PORTAL)?.localStorage.find((i) => i.name === "bitportal:shell-refuses")?.value;
    check(`${name}: and it isn't noted as refusing to be framed`, !refuses?.includes(STRANGER), refuses);
    return v;
  },
  silent: async (name) => {
    const v = await visit(name, NAMED, { answer: (r) => r.fulfill(html("")) });
    const said = await v.until(async () => { const c = await v.cover(); return c && /taking a while/.test(c.words) ? c : null; }, 8000);
    check(`${name}: said before the tab goes, over the whole view, with Back`, !!said && !said.line && said.back, said);
    await v.shot();
    const gone = (await Promise.race([v.wentWhole, sleep(8000)])) ?? 0;
    check(`${name}: then the tab goes, at about 4 s`, gone - v.t0 > 3500 && gone - v.t0 < 9000, gone && gone - v.t0);
    return v;
  },
  quick: async (name) => {
    const v = await visit(name, NAMED, { answer: (r) => r.fulfill(html('<script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>')) });
    let whole = null;
    while (Date.now() - v.t0 < 5000) { const c = await v.cover(); if (c && !c.line) whole ??= c; await sleep(60); }
    check(`${name}: never covered, and nothing left over it`, whole === null && (await v.cover()) === null && v.page.frames().some((f) => f.url().startsWith(NAMED)), { whole, now: await v.cover(), frames: v.page.frames().map((f) => f.url()) });
    return v;
  },
  ordinary: async (name) => {
    const v = await visit(name, NAMED, { answer: async (r) => { await sleep(1000); await r.fulfill(html('<script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>')).catch(() => {}); } });
    const up = await v.until(() => v.page.frames().some((f) => f.url().startsWith(NAMED)), 15000);
    await sleep(800);
    const seen = await v.page.evaluate(() => ({ ms: window.__saidAt === undefined ? null : Math.round(window.__saidAt - window.__leftAt) }));
    check(`${name}: a world a second away comes up with no line flashed by`, !!up && seen.ms === null && (await v.cover()) === null, { up: !!up, ...seen });
    return v;
  },
  crossing: async (name) => {
    const v = await visit(name, MOSS, { start: AIRLOCK, answer: async (r) => { await sleep(3000); await r.fulfill({ ...html(`<h1>Moss Hollow</h1><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>`), headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` } }).catch(() => {}); } });
    // Continue is pressed once, and then only the page that keeps the screen is asked: the Airlock's page is leaving, and
    // Chrome answers nothing asked of it until it has gone; pressed again, it would set off again from the start.
    const go = await v.until(async () => { for (const f of v.page.frames()) { const b = f.locator("#continue"); if (await b.isVisible().catch(() => false)) return b; } return null; }, 60000);
    void go?.click({ timeout: 10000 }).catch(() => {});
    const got = await v.until(async () => { const c = await v.cover(); return c?.words.includes("Moss Hollow") ? c : null; }, 15000);
    check(`${name}: a line names the world as its door does, with its address`, got?.words === "Opening Moss Hollow…" && got.address === "moss-world.example" && got.line === true && got.back, got);
    await v.shot();
    const up = await v.until(async () => v.page.frames().some((f) => f.url().startsWith(MOSS)) && (await v.cover()) === null, 10000);
    check(`${name}: then the world is up, with nothing over it`, up === true, { cover: await v.cover(), frames: v.page.frames().map((f) => f.url().slice(0, 60)) });
    return v;
  },
  // Back from a slow world to the one they were in, which then takes its own frame to the slow one, now quick: it comes up.
  "sent-again": async (name) => {
    let slow = true;
    const v = await visit(name, MOSS, { start: "/walk/?plain=0", also: NAMED, answer: (r) => (slow ? never(r) : r.fulfill({ ...html('<h1>Moss Hollow</h1><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>') })) });
    const at = (o) => v.page.frames().find((f) => f !== v.page.mainFrame() && f.url().startsWith(o));
    const clear = async () => (await v.cover()) === null;
    await v.until(v.ready, 90000);
    await v.room().evaluate((to) => parent.postMessage({ nswp: "send", to, real: to }, location.origin), `${NAMED}/`);
    await v.until(async () => at(NAMED) && (await clear()), 15000);
    // From there to the Airlock, as a world's own door goes, and on.
    await at(NAMED).evaluate((to) => { setTimeout(() => (location.href = to), 0); }, AIRLOCK);
    const go = await v.until(async () => { const b = at(`${PORTAL}/go/`)?.locator("#continue"); return b && (await b.isVisible()) ? b : null; }, 60000);
    void go?.click({ timeout: 10000 }).catch(() => {});
    await v.until(async () => (await v.cover())?.words.includes("Moss Hollow"), 15000);
    await v.page.locator(".shell-cover button").click();
    check(`${name}: Back is the world they were in`, !!(await v.until(async () => at(NAMED) && (await clear()), 15000)), v.page.frames().map((f) => f.url().slice(0, 60)));
    slow = false;
    await sleep(500);
    await at(NAMED).evaluate((to) => { setTimeout(() => (location.href = to), 0); }, `${MOSS}/`);
    await v.until(() => at(MOSS), 10000);
    // Longer than a page has to say where it is: one that isn't heard is cleared by then.
    await sleep(6000);
    check(`${name}: and the slow one, gone to again by that world itself, comes up and stays`, !!at(MOSS) && (await clear()), { cover: await v.cover(), frames: v.page.frames().map((f) => f.url().slice(0, 60)) });
    return v;
  },
};
let letGo = () => {};
const v2 = new Promise((done) => (letGo = done));
const serverSlow = async (name, how) => {
  const v = await visit(name, NAMED, { answer: never, how });
  const got = await v.until(v.cover, 6000);
  const height = how.viewport.height;
  check(`${name}: a line names the world, with Back, and doesn't take the keys`, got?.words === COVER && got.address === ITS_ADDRESS && got.line === true && got.back && !got.keys, got);
  check(`${name}: it is near the top, on the screen, clear of the controls at the bottom`, !!got && got.top > 40 && got.bottom < height / 3 && got.left >= 0 && got.right <= how.viewport.width, got);
  const head = await v.head();
  check(`${name}: the head of the menu says what is opening, and not where they were`, head.trim().startsWith(OPENING), head.slice(0, 160));
  await v.shot();
  await (how.hasTouch ? v.page.locator(".shell-cover button").tap() : v.page.locator(".shell-cover button").click());
  await backInRoom(name, v);
  const after = await v.until(async () => { const h = await v.head(); return h.includes("Your room") && !h.includes("Opening") ? h : null; }, 10000);
  check(`${name}: and the head of the menu says Your room again`, !!after, (await v.head()).slice(0, 160));
  return v;
};
try {
  const one = async ([name, run]) => {
    const v = await run(name).catch((e) => void check(`${name}: ran to its end`, false, String(e).slice(0, 300)));
    if (v) check(`${name}: no page errors`, v.errors.length === 0, v.errors);
    await v?.ctx.close().catch(() => {});
  };
  // Every tab draws its room in software: with all of them at once one tab's thread was held for six seconds (desktop,
  // 2026-12-21). The two that judge a time or draw most go by themselves first, then the rest, three at a time.
  const asked = Object.entries(cases).filter(([name]) => !process.env.ONLY || process.env.ONLY.split(",").includes(name));
  const alone = asked.filter(([name]) => name === "scripts-slow" || name === "silent");
  for (const c of alone) await one(c);
  const rest = asked.filter((c) => !alone.includes(c));
  await Promise.all([0, 1, 2].map(async () => { while (rest.length) await one(rest.shift()); }));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
