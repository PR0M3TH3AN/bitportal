// What a visitor sees from a page's first moment until the place it opens is drawn (scripts/opening.mjs): no black view
// in between, on a phone and a slow line. Sealed: this checkout's build under its own rules, nobody signed in.
//   - Cyberspace, the room and an invited room by a link: the words are drawn within a second, one or other of the pages
//     shows the sign at every look until the place is drawn, at one spot; then nothing of it is left;
//   - by a link, filmed: no frame the browser draws has the sign small, across the change of page either;
//   - a file held back: each line comes at its time (3, 10 and 25 s), and nothing moves as it does;
//   - a fault as the page's code starts, and one while the place is built: said as that, not as the connection's;
//   - a file that doesn't come, on the place's own page, and in the frame: said at once, and "Try again" opens it;
//   - a world by a link, with a long address: all of it, and not how one moves there; Back is there;
//   - "Try again" on the place's own sign, and its page loads itself again in the frame: 6 s without a word are waited for,
//     and after 15 s without one it is said that it didn't load; another site's page that does the same is cleared after 4;
//   - the first time too, and at "Try again" on the page around: 6 s without a word are waited for, and with no word at all
//     the whole tab goes to the room as a page of its own, 15 s after it was asked for;
//   - no connection at "Try again", and the browser says so: that it didn't load, as often as it is pressed, until it does;
//     where the browser says it is connected, the same error is cleared as a page that isn't ours;
//   - the browser's own error in the frame, and "Try again" pressed at once: the place that comes stays in sight;
//   - less motion: nothing grows, and the lines still come; a screen reader is told once.
// Real: the pages, their rules, a phone's size, real taps. Made up: the line (a wait for each file and one shared speed).
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/first-moment.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:https";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { film, litBox } from "./film.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "opening.js"))) throw new Error("Build first: npm run build");
// SERVER=1: the build comes from a real server on this machine, and the browser's own name lookup leads there. A file a
// route doesn't catch then arrives as it would live, instead of meeting a closed lookup.
const viaServer = process.env.SERVER === "1" ? await (async () => {
  const dir = mkdtempSync(join(tmpdir(), "first-moment-"));
  execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", "/CN=portal.bitblocks.network", "-keyout", join(dir, "k.pem"), "-out", join(dir, "c.pem")], { stdio: "ignore" });
  const from = servedFrom(DIST), got = [];
  const server = createServer({ key: readFileSync(join(dir, "k.pem")), cert: readFileSync(join(dir, "c.pem")) }, (req, res) => {
    const path = new URL(req.url, "https://x").pathname;
    got.push([Date.now(), path]);
    from({ fulfill: ({ status, contentType, headers = {}, body }) => { res.writeHead(status, { "content-type": contentType, ...headers }); res.end(body); } }, path);
  });
  await new Promise((up) => server.listen(0, "127.0.0.1", up));
  rmSync(dir, { recursive: true, force: true });
  return { port: server.address().port, got, close: () => server.close() };
})() : null;
const portal = viaServer ? (route) => route.continue() : servedFrom(DIST);
setTimeout(() => { console.log("FAIL the trial took more than fifteen minutes"); process.exit(1); }, 900_000).unref();
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 6000)}`}`);
};
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED().map((a) => (viaServer ? a.replace("--host-resolver-rules=", `--host-resolver-rules=MAP portal.bitblocks.network 127.0.0.1:${viaServer.port}, `) : a)), ...drawing] });
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 };
const SLOW_4G = { wait: 150, mbps: 1.6 };
const sizeOf = (path) => { const on = join(DIST, path.endsWith("/") ? `${path}index.html` : path); return existsSync(on) ? gzipSync(readFileSync(on)).length : 300; };

/** In every page: when its first words were drawn, and each thing a screen reader is told. */
const watch = () => {
  const say = (what) => console.info(`[trial] ${JSON.stringify(what)}`);
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "first-contentful-paint") say({ drew: Math.round(e.startTime), at: location.pathname, top: window === window.top }); }).observe({ type: "paint", buffered: true });
  const heard = new Set();
  new MutationObserver(() => { for (const e of document.querySelectorAll('[role="status"], [aria-live]')) { const t = e.textContent.trim(); if (/^(Opening|Still)/.test(t) && !heard.has(t)) { heard.add(t); say({ heard: t, at: location.pathname }); } } }).observe(document, { childList: true, subtree: true, characterData: true });
};
/** What is seen of the sign in one page: its words, where they stand, how the arches move. */
const sign = () => {
  const box = document.getElementById("opening");
  const ready = window.__bitportalTest?.state?.ready === true;
  if (!box || box.hidden || box.classList.contains("gone")) return { up: false, ready };
  // Its style isn't here yet, so the browser draws nothing of the page.
  if (getComputedStyle(box).position !== "fixed") return { up: false, ready, undrawn: true };
  const seen = (e) => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  const lines = {};
  for (const part of ["name", "at", "lead", "how", "still", "slow", "failed", "again"]) {
    const e = box.querySelector(`.opening-${part}`);
    if (e && seen(e) && e.textContent.trim()) lines[part] = [part === "how" ? [...e.children].filter(seen).map((c) => c.textContent).join(" ") : e.textContent.trim(), Math.round(e.getBoundingClientRect().top)];
  }
  const back = [...box.querySelectorAll("button")].some(seen);
  return { up: true, ready, wide: innerWidth, scale: visualViewport.scale, line: box.classList.contains("line"), lines, back, arch: Math.round(box.querySelector(".opening-door").getBoundingClientRect().top), moves: getComputedStyle(box.querySelector(".opening-door i")).animationName };
};

async function visit(name, path, { line = null, hold = () => false, how = {}, world = null, says = null, late = 0, waited = 0, breaks = false, before = null } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...PHONE, ...how });
  await ctx.addInitScript(() => { try { localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now())); } catch { /* a page with no storage */ } });
  // They have waited so long already, on the pages before (`keepSince`, src/opening/words.ts).
  if (waited) await ctx.addInitScript((ms) => { try { if (window === window.top && !sessionStorage.getItem("trial:waited")) { sessionStorage.setItem("trial:waited", "1"); sessionStorage.setItem("bitportal:opening", JSON.stringify([Date.now() - ms, true])); } } catch { /* as above */ } }, waited);
  if (world) await ctx.addInitScript((o) => { try { sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([o])); } catch { /* as above */ } }, world);
  // The place's own building meets a fault, once: something it asks of the browser throws.
  if (breaks) await ctx.addInitScript(() => { try { if (window === window.top || !location.pathname.startsWith("/walk/") || sessionStorage.getItem("trial:broke")) return; sessionStorage.setItem("trial:broke", "1"); document.fonts.load = () => { throw new Error("a fault of the trial's own"); }; } catch { /* a page with no storage */ } });
  await ctx.addInitScript(watch);
  // Only watched: each time the page in the frame reaches for the page around it (to say `here`, or to ask whether it is framed), and from where in its code.
  await ctx.addInitScript(() => {
    if (window === window.top || !location.pathname.startsWith("/walk/")) return;
    const real = window.parent;
    window.__reached = [["init", Math.round(performance.timeOrigin), real !== window]];
    try {
      Object.defineProperty(window, "parent", { configurable: true, get() { if (window.__reached.length < 60) window.__reached.push([Math.round(performance.now()), document.readyState, (new Error().stack ?? "").split("\n").slice(2, 5).map((l) => l.trim().slice(-90)).join(" < ")]); return real; } });
    } catch (e) { window.__reached.push(["can't be watched", String(e)]); }
  });
  // Made up: what the place in the frame says is heard only so long after its page has loaded (`__hold`, in ms).
  await ctx.addInitScript((late) => {
    if (window !== window.top) return;
    window.__hold = late;
    window.__loads = [];
    let kept = [];
    window.__heard = [];
    addEventListener("message", (e) => window.__heard.push([Math.round(performance.now()), e.origin, e.source === document.querySelector("iframe")?.contentWindow, JSON.stringify(e.data)?.slice(0, 120)]));
    const frame = () => document.querySelector("iframe");
    // On the document: a frame's "load" goes no higher than that, so a listener on the window never hears it.
    document.addEventListener("load", (e) => {
      if (e.target !== frame()) return;
      // The empty page a frame begins with, and is cleared to, is no page of a place. (Another site's can't be read: null.)
      if (frame().contentDocument?.URL === "about:blank") return;
      window.__loads.push(Date.now());
      if (window.__hold) setTimeout(() => { window.__hold = 0; const said = kept; kept = []; for (const m of said) dispatchEvent(new MessageEvent("message", m)); }, window.__hold);
    }, true);
    addEventListener("message", (e) => {
      if (!window.__hold || e.source !== frame()?.contentWindow) return;
      e.stopImmediatePropagation();
      kept.push({ data: e.data, origin: e.origin, source: e.source });
    });
  }, late);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const v = { ctx, told: [], hold };
  const had = new Set();
  let free = 0;
  await ctx.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === world) return says ? route.fulfill({ status: 200, contentType: "text/html", body: says() }) : undefined; // without a page it never answers
    if (url.origin !== PORTAL) return route.abort();
    const inFrame = (() => { try { return request.frame() !== v.page.mainFrame(); } catch { return false; } })();
    const what = v.hold(url.pathname, inFrame);
    if (what === "never") return;
    if (what === "gone") return route.abort("failed");
    if (what === "offline") return route.abort("internetdisconnected");
    if (what === "throws") return route.fulfill({ status: 200, contentType: "text/javascript", body: 'throw new Error("a fault of the trial\'s own");' });
    if (line && !had.has(url.pathname)) {
      had.add(url.pathname);
      const now = Date.now();
      free = Math.max(free, now + line.wait) + (sizeOf(url.pathname) * 8) / (line.mbps * 1000);
      await sleep(free - now);
    }
    return portal(route, url.pathname).catch(() => {});
  });
  v.page = await ctx.newPage();
  v.errors = [];
  v.page.on("pageerror", (e) => v.errors.push(String(e).slice(0, 200)));
  v.page.on("console", (m) => { const t = m.text(); if (t.startsWith("[trial] ")) v.told.push(JSON.parse(t.slice(8))); if (t.includes("the whole tab goes to")) v.leaves.push({ at: Date.now(), said: t }); });
  v.leaves = [];
  v.said = [];
  v.page.on("console", (m) => { if (!m.text().startsWith("[trial]")) v.said.push([Date.now() - v.t0, m.type(), m.text().slice(0, 200), m.location().url?.slice(-60)]); });
  v.asked = [];
  v.framed = [];
  for (const what of ["request", "requestfinished", "requestfailed"]) v.page.on(what, (q) => { if (q.isNavigationRequest() && q.frame() !== v.page.mainFrame() && q.url().startsWith(PORTAL)) v.framed.push([Date.now() - v.t0, what, q.url().slice(PORTAL.length)]); });
  v.page.on("request", (q) => { if (q.isNavigationRequest() && q.frame() === v.page.mainFrame()) v.asked.push({ at: Date.now(), url: q.url() }); });
  const quick = (f) => Promise.race([f.evaluate(sign).catch(() => null), sleep(1500).then(() => null)]);
  /** The page on top's, and the framed one's (this site's own). */
  v.look = async () => {
    const framed = v.page.frames().find((f) => f !== v.page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
    const [top, inner] = await Promise.all([quick(v.page.mainFrame()), framed ? quick(framed) : null]);
    return { top, inner, seen: top?.up ? top : inner?.up ? inner : null, ready: !!(top?.ready || inner?.ready) };
  };
  v.until = async (ask, ms = 30000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(60); } };
  v.shot = (what) => (process.env.SHOTS ? v.page.screenshot({ path: join(process.env.SHOTS, `first-moment-${name}-${what}.png`) }).catch(() => {}) : null);
  await before?.(ctx, v.page);
  v.t0 = Date.now();
  await v.page.goto(`${PORTAL}${path}`, { waitUntil: "commit", timeout: 60000 });
  return v;
}
const over = async (name, v) => {
  check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  await v.ctx.close();
};
const FAULT = "Cyberspace didn't open. Try again.";
const HOW = "Drag to look. Tap the floor to walk. Tap a door to walk to it, and again to go in.";

/** By a link on a slow line, looked at again and again from the first word to the place. */
const byLink = async (name, path, words, how) => {
  // Its pictures are frames the browser drew by itself: a screenshot taken as one page gives way to the next may show it small.
  let run = null, began = 0;
  const v = await visit(name, path, { line: SLOW_4G, how, before: process.env.SHOTS ? async (ctx, page) => { began = Date.now(); run = await film(ctx, page); } : null });
  const looks = [];
  for (const end = Date.now() + 90000; Date.now() < end; ) {
    const got = await v.look();
    const at = Date.now() - v.t0;
    looks.push({ at, ...got });
    if (got.ready && !got.seen) break;
    await sleep(70);
  }
  await sleep(500);
  if (run) {
    const frames = await run.stop();
    // The first, and then what stood there at each second.
    for (let n = 0; n * 1000 < Date.now() - began; n++) {
      const f = frames.filter((x) => x.at <= Math.max(n * 1000, 600)).at(-1);
      if (f) writeFileSync(join(process.env.SHOTS, `first-moment-${name}-${String(n).padStart(2, "0")}.png`), Buffer.from(f.png, "base64"));
    }
  }
  await v.shot("there");
  const last = looks.at(-1);
  const first = v.told.find((t) => t.drew !== undefined);
  const from = looks.findIndex((l) => l.seen);
  // Between two pages the browser keeps the last one's picture up, so a look that finds no page yet is no gap. A page
  // that is there, with neither the sign nor the place, is.
  const gaps = looks.slice(from, -1).filter((l) => !l.seen && l.top && !l.top.undrawn && !l.ready);
  const names = [...new Set(looks.filter((l) => l.seen).map((l) => l.seen.lines.name?.[0]).filter(Boolean))];
  const spots = [...new Set(looks.filter((l) => l.seen).map((l) => l.seen.arch))];
  console.log(`     MEASURED ${name}: first words drawn at ${first?.drew} ms, the place at ${last.at} ms; pages that drew: ${JSON.stringify(v.told.filter((t) => t.drew !== undefined))}`);
  check(`${name}: the words are drawn within a second`, first?.drew < 1000, first);
  check(`${name}: at every look the sign is there until the place is`, last.ready && !last.seen && gaps.length === 0, { last, gaps: gaps.slice(0, 5) });
  check(`${name}: every page says "${words}"`, names.length === 1 && names[0] === words, names);
  const small = looks.filter((l) => l.top?.up && (l.top.scale !== 1 || l.top.wide !== 390));
  check(`${name}: at the phone's own width at every look`, small.length === 0, small.slice(0, 3));
  check(`${name}: the sign stands at one spot through all of them`, spots.length === 1, spots);
  const heard = v.told.filter((t) => t.heard);
  check(`${name}: a screen reader is told once`, heard.length === 1 && `${heard[0].heard}…` === words, heard);
  await over(name, v);
};

const cases = {
  cyberspace: (name) => byLink(name, "/walk/cyberspace/", "Opening Cyberspace…"),
  room: (name) => byLink(name, "/walk/", "Opening your room…"),
  invited: (name) => byLink(name, "/walk/#room=Buy_sats_here", "Opening the room…"),
  // Every frame drawn across the change of page, with no screenshot taken beside it: is it ever drawn small? Then the same
  // with screenshots beside it, only measured: one that is small where the film never is comes from the taking of it.
  film: async (name) => {
    for (let round = 1; round <= Number(process.env.FILMS ?? 5); round++) for (const [what, path] of [["cyberspace", "/walk/cyberspace/"], ["room", "/walk/"]]) {
      let run;
      const v = await visit(`${name}-${what}-${round}`, path, { line: SLOW_4G, before: async (ctx, page) => { run = await film(ctx, page); } });
      await v.until(async () => new URL(v.page.url()).pathname === "/shell/" && (await v.look()).top?.up);
      await sleep(1500);
      const frames = await run.stop();
      const boxes = await litBox(v.ctx, frames);
      // The words are over 200 wide at their own size, and under 120 at a computer's width. What comes before them isn't dark: the empty page.
      const from = boxes.findIndex((b) => b && b.h < 600);
      const drawn = frames.map((f, i) => ({ at: f.at, scale: f.scale, ...boxes[i], png: f.png })).slice(from).filter((f) => f.w);
      const small = drawn.filter((f) => f.scale !== 1 || f.w < 200);
      console.log(`     MEASURED ${name} ${what} ${round}: ${drawn.length} frames with the sign from ${drawn[0]?.at} to ${drawn.at(-1)?.at} ms, ${small.length} small${small.length ? ` from ${small[0].at} to ${small.at(-1).at} ms` : ""}`);
      if (process.env.SHOTS && small.length) writeFileSync(join(process.env.SHOTS, `first-moment-film-${what}-${round}-small.png`), Buffer.from(small[0].png, "base64"));
      check(`${name}: ${what}, round ${round}: no frame is drawn small`, from >= 0 && drawn.length > 5 && small.length === 0, small.slice(0, 3).map(({ png, ...f }) => f));
      await over(`${name}: ${what}, round ${round}`, v);
    }
    for (let round = 1; round <= 3; round++) {
      let run;
      const taken = [], waiting = [];
      const v = await visit(`${name}-beside-${round}`, "/walk/cyberspace/", { line: SLOW_4G, before: async (ctx, page) => { run = await film(ctx, page); } });
      const beside = setInterval(() => { const at = Date.now() - v.t0; waiting.push(v.page.screenshot().then((png) => taken.push({ at, png: png.toString("base64") }), () => {})); }, 200);
      await v.until(async () => new URL(v.page.url()).pathname === "/shell/" && (await v.look()).top?.up);
      await sleep(1500);
      clearInterval(beside);
      await Promise.all(waiting);
      const count = async (list) => { const boxes = await litBox(v.ctx, list); return list.map((f, i) => ({ at: f.at, scale: f.scale, ...boxes[i] })).filter((f) => f.w && f.h < 600 && (f.w < 200 || (f.scale ?? 1) !== 1)); };
      const frames = await run.stop();
      console.log(`     MEASURED ${name} with screenshots ${round}: small in the film ${JSON.stringify((await count(frames)).slice(0, 4))} of ${frames.length}, small in the screenshots ${JSON.stringify((await count(taken)).slice(0, 4))} of ${taken.length}`);
      await v.ctx.close();
    }
  },
  "from-front": (name) => byLink(name, "/shell/#to=%2Fwalk%2Fcyberspace%2F&fill=1", "Opening Cyberspace…"),
  "less-motion": async (name) => {
    await byLink(name, "/walk/cyberspace/", "Opening Cyberspace…", { reducedMotion: "reduce" });
    const v = await visit(`${name}-held`, "/walk/cyberspace/", { hold: (p) => p === "/walk/main.js" && "never", how: { reducedMotion: "reduce" } });
    await sleep(3800);
    const got = (await v.look()).seen;
    check(`${name}: nothing grows, and the line on how one moves still comes`, got?.moves === "opening-breathes" && got.lines.how?.[0] === HOW, got);
    await v.shot("4s");
    await v.ctx.close();
  },
  held: async (name) => {
    const v = await visit(name, "/walk/cyberspace/", { hold: (p) => p === "/walk/main.js" && "never" });
    const at = async (ms) => { await sleep(Math.max(0, v.t0 + ms - Date.now())); const got = (await v.look()).seen; await v.shot(`${Math.round(ms / 1000)}s`); return got; };
    const one = await at(1500), four = await at(4200), eleven = await at(11500), late = await at(26500);
    const has = (s, ...parts) => s && JSON.stringify(Object.keys(s.lines).sort()) === JSON.stringify(parts.sort());
    check(`${name}: at first the name and what it is`, has(one, "name", "lead"), one);
    check(`${name}: after 3 s how one moves, in a phone's words`, has(four, "name", "lead", "how") && four.lines.how[0] === HOW, four);
    check(`${name}: after 10 s that it is still loading`, has(eleven, "name", "lead", "how", "still"), eleven);
    check(`${name}: after 25 s that the line is slow, in its place, with "Try again"`, has(late, "name", "lead", "how", "slow", "again") && late.lines.slow[1] === eleven.lines.still[1], late);
    check(`${name}: nothing moved as they came`, [four, eleven, late].every((s) => s.arch === one.arch && s.lines.name[1] === one.lines.name[1] && s.lines.lead[1] === one.lines.lead[1]), { one, late });
    await over(name, v);
  },
  "own-page-fails": (name) => fails(name, (p, inFrame) => p === "/walk/main.js" && !inFrame && "gone"),
  "frame-fails": (name) => fails(name, (p, inFrame) => p === "/walk/main.js" && inFrame && "gone"),
  "code-throws": (name) => fails(name, (p, inFrame) => p === "/walk/main.js" && !inFrame && "throws", { words: FAULT }),
  "place-throws": (name) => fails(name, () => false, { words: FAULT, breaks: true }),
  // The place's own building meets a fault once it has said that it is up, so "Try again" loads its page again in the frame.
  "own-again-slow": (name) => again(name, 6000),
  "own-again-silent": (name) => again(name, 40_000),
  "first-slow": async (name) => {
    const v = await visit(name, "/shell/#to=%2Fwalk%2Fcyberspace%2F", { late: 6000 });
    await comesUp(name, v, await v.until(() => v.page.mainFrame().evaluate(() => window.__loads[0] ?? null), 60_000));
  },
  "cover-again-slow": async (name) => {
    const v = await visit(name, "/shell/#to=%2Fwalk%2Fcyberspace%2F", { hold: (p, inFrame) => p === "/walk/main.js" && inFrame && "gone" });
    const top = v.page.mainFrame();
    await v.until(async () => (await words(v)).includes(DIDNT), 20_000);
    v.hold = () => false;
    // The page that failed has finished loading: the next one counted is the new one's.
    await v.until(() => top.evaluate(() => window.__loads.length >= 1), 10_000);
    const before = await top.evaluate(() => { window.__hold = 6000; return window.__loads.length; });
    await top.locator(".shell-cover .opening-again").tap();
    await comesUp(name, v, await v.until(() => top.evaluate((n) => window.__loads[n] ?? null, before), 60_000));
  },
  // "Try again" comes after 25 s of waiting, whatever has come: here just as the browser's own error stands in the frame.
  "error-again-fast": async (name) => {
    const v = await visit(name, "/shell/#to=%2Fwalk%2Fcyberspace%2F", { waited: 26_000, hold: (p, inFrame) => p === "/walk/cyberspace/" && inFrame && "offline" });
    const top = v.page.mainFrame();
    const loaded = await v.until(() => top.evaluate(() => window.__loads[0] ?? null), 20_000);
    v.hold = () => false;
    await top.locator(".shell-cover .opening-again").tap({ timeout: 3000 });
    const pressed = Date.now() - loaded;
    const state = [];
    // What the page inside does after the press: is its code there, did it run, whom does it take for the page around?
    for (const wait of [1500, 4000]) {
      await sleep(wait);
      const f = inFrame(v);
      console.log(`     LOOK inside, ${Date.now() - v.t0} ms: ${JSON.stringify(await Promise.race([sleep(3000).then(() => "no answer in 3 s"), f ? f.evaluate(() => ({ at: location.href, reached: window.__reached, origin: self.origin, readyState: document.readyState, framed: parent !== self, sees: (() => { try { return top.location.href; } catch (e) { return String(e); } })(), sandboxed: (() => { try { sessionStorage.getItem("x"); return false; } catch (e) { return String(e); } })(), sign: document.getElementById("opening")?.className, ready: window.__bitportalTest?.state?.ready, scripts: [...document.scripts].map((e) => [e.src, e.type]), files: performance.getEntriesByType("resource").map((e) => [e.name.slice(-60), Math.round(e.startTime), Math.round(e.duration), e.responseStatus]) })).catch((e) => String(e).slice(0, 300)) : "no page of ours in the frame"]))}`);
      console.log(`     LOOK heard by the page around: ${JSON.stringify(await top.evaluate(() => window.__heard))}`);
    }
    console.log(`     LOOK console: ${JSON.stringify(v.said)}`);
    if (viaServer) console.log(`     LOOK served: ${viaServer.got.length} files, ${viaServer.got.filter(([at]) => at >= v.t0).length} of them in this visit`);
    for (let i = 0; i < 24; i++) { state.push([Date.now() - v.t0, await top.evaluate(() => [document.querySelector(".shell-cover")?.className, window.__loads?.length, document.querySelector("iframe")?.getAttribute("src")]).catch((e) => String(e).slice(0, 80)), v.page.frames().map((f) => f.url().slice(0, 70))]); await sleep(250); }
    check(`${name}: pressed within the four seconds`, !!loaded && pressed < 3500, { loaded, pressed });
    const up = await v.until(async () => { const l = await v.look(); return l.ready && !l.seen && !(await words(v)); }, 90_000);
    console.log(`     MEASURED ${name}: from the visit's beginning: loaded ${loaded - v.t0} ms, pressed ${loaded + pressed - v.t0} ms, decided to go ${JSON.stringify(v.leaves.map((l) => [l.at - v.t0, l.said]))}, the tab asked for ${JSON.stringify(v.asked.map((a) => [a.at - v.t0, a.url]))}, in the frame ${JSON.stringify(v.framed)}, first told ${JSON.stringify(state)}`);
    check(`${name}: it opens`, up === true && (await top.evaluate(() => window.__loads.length)) >= 2, { look: await v.look(), words: await words(v) });
    const over_ = [];
    for (const end = Date.now() + 18_000; Date.now() < end; await sleep(200)) { const w = await words(v); if (w || new URL(v.page.url()).pathname !== "/shell/") over_.push(w || v.page.url()); }
    check(`${name}: and nothing comes over it afterwards`, over_.length === 0, over_.slice(0, 2));
    await v.shot("there");
    await over(name, v);
  },
  "first-silent": async (name) => {
    const v = await visit(name, "/shell/#to=%2Fwalk%2Fcyberspace%2F", { late: 60_000 });
    const loaded = await v.until(() => v.page.mainFrame().evaluate(() => window.__loads[0] ?? null), 60_000);
    const left = await v.until(() => (new URL(v.page.url()).pathname === "/walk/" ? Date.now() : null), 20_000);
    console.log(`     MEASURED ${name}: from the visit's beginning: the page loaded ${loaded - v.t0} ms, the page around decided to go ${JSON.stringify(v.leaves.map((l) => [l.at - v.t0, l.said]))}, asked for ${JSON.stringify(v.asked.map((a) => [a.at - v.t0, a.url]))}, was there ${left - v.t0} ms`);
    console.log(`     MEASURED ${name}: the tab went on ${left - loaded} ms after the page's load, ${left - v.t0} ms after the visit began`);
    check(`${name}: not hurried once it had loaded, and out by 15 s`, !!loaded && !!left && left - loaded > 5000 && left - loaded < 16_000 && left - v.t0 > 14_000, { loaded, left, began: v.t0 });
    check(`${name}: the room, as a page of its own`, new URL(v.page.url()).search === "?plain=1", v.page.url());
    check(`${name}: which opens`, (await v.until(async () => { const l = await v.look(); return l.ready && !l.seen; }, 90_000)) === true, await v.look());
    await over(name, v);
  },
  "offline-again": async (name) => {
    const v = await visit(name, "/walk/cyberspace/", { breaks: true });
    const top = v.page.mainFrame();
    const again = await ownSign(name, v);
    await v.ctx.setOffline(true);
    v.hold = () => "offline";
    check(`${name}: the browser says it is offline`, (await top.evaluate(() => navigator.onLine)) === false);
    await again.tap();
    for (const time of ["at first", "pressed again, still offline"]) {
      const said = await v.until(async () => ((await words(v)).includes(DIDNT) ? words(v) : null), 20_000);
      check(`${name}: ${time}: that it didn't load, with "Try again"`, !!said && !said.includes(NOT_OURS) && (await top.locator(".shell-cover .opening-again").isVisible()), said ?? (await words(v)));
      check(`${name}: ${time}: the frame is cleared, and the tab hasn't gone anywhere`, new URL(v.page.url()).pathname === "/shell/" && (await top.evaluate(() => document.querySelector("iframe").getAttribute("src"))) === "about:blank", v.page.url());
      await sleep(5000);
      check(`${name}: ${time}: and it stays said`, (await words(v)).includes(DIDNT) && new URL(v.page.url()).pathname === "/shell/", await words(v));
      await v.shot(time.split(" ")[0]);
      if (time !== "at first") break;
      await top.locator(".shell-cover .opening-again").tap();
      check(`${name}: "Try again" asks again`, (await v.until(async () => !(await words(v)).includes(DIDNT), 2000)) === true, await words(v));
    }
    await v.ctx.setOffline(false);
    v.hold = () => false;
    await top.locator(".shell-cover .opening-again").tap();
    const up = await v.until(async () => { const l = await v.look(); return l.ready && !l.seen && !(await words(v)); }, 90_000);
    check(`${name}: connected again, "Try again" opens it`, up === true, { look: await v.look(), words: await words(v) });
    await v.shot("there");
    v.errors = v.errors.filter((e) => !e.includes("the trial's own"));
    await over(name, v);
  },
  // The same error while the browser says it is connected: it can't be told from somebody else's page.
  "online-error": async (name) => {
    const v = await visit(name, "/walk/cyberspace/", { breaks: true });
    const again = await ownSign(name, v);
    v.hold = () => "offline";
    await again.tap();
    const said = await v.until(async () => ((await words(v)).includes(NOT_OURS) ? words(v) : null), 15_000);
    check(`${name}: cleared, in the words for a page that isn't ours`, !!said && !said.includes(DIDNT), said ?? (await words(v)));
    v.errors = v.errors.filter((e) => !e.includes("the trial's own"));
    await over(name, v);
  },
  // Somebody else's page does the same: it was up, loads itself again and says nothing more.
  "stranger-silent": async (name) => {
    let served = 0;
    const v = await visit(name, `/shell/#to=${encodeURIComponent("https://a-world.example/")}`, { world: "https://a-world.example", says: () => `<!doctype html><title>a world</title><p>page ${++served}</p>${served === 1 ? '<script>parent.postMessage({ nswp: "here", at: "/" }, "*"); setTimeout(() => location.reload(), 3000);</script>' : ""}` });
    const top = v.page.mainFrame();
    const up = await v.until(() => top.evaluate(() => document.querySelector(".shell-cover").hidden), 10_000);
    check(`${name}: it came up first`, up === true && served === 1, { up, served });
    const loaded = await v.until(() => (served === 2 ? top.evaluate(() => window.__loads[1]) : null), 10_000);
    const said = await v.until(async () => ((await words(v)).includes(NOT_OURS) ? Date.now() : null), 12_000);
    console.log(`     MEASURED ${name}: cleared ${said - loaded} ms after it loaded again`);
    check(`${name}: cleared 4 s after it loaded again, and said`, !!loaded && said - loaded > 3500 && said - loaded < 6000, { loaded, said });
    check(`${name}: nothing of it is left in the frame`, !v.page.frames().some((f) => f.url().includes("a-world.example")), v.page.frames().map((f) => f.url()));
    await v.shot("cleared");
    await over(name, v);
  },
  world: async (name) => {
    const host = "a-world-with-a-very-long-name-of-its-own.somebody-elses-site.example";
    const v = await visit(name, `/shell/#to=${encodeURIComponent(`https://${host}/`)}`, { world: `https://${host}` });
    const got = await v.until(async () => { const s = (await v.look()).seen; return s?.back ? s : null; }, 10000);
    await sleep(Math.max(0, v.t0 + 4500 - Date.now()));
    const later = (await v.look()).seen;
    await v.shot("4s");
    check(`${name}: said as a world, with its whole address, and Back`, later?.lines.name[0] === "Opening a world…" && later.lines.at?.[0] === host && got !== null, later);
    const middle = await v.page.locator(".shell-cover button").evaluate((b) => { const r = b.getBoundingClientRect(); return (r.left + r.right) / 2; });
    check(`${name}: Back stands in the middle`, Math.abs(middle - 195) < 1, middle);
    check(`${name}: not how one moves, nor what BitPortal's worlds are`, !!later && !later.lines.how && !later.lines.lead, later);
    await over(name, v);
  },
};
const NOT_OURS = "somewhere BitPortal doesn't show";
/** What the page on top says over the frame, as it stands there to be read. */
const words = (v) => v.page.mainFrame().evaluate(() => { const c = document.querySelector(".shell-cover"); return c && !c.hidden ? c.innerText : ""; });
const DIDNT = "Cyberspace didn't load. Check your connection.";
const inFrame = (v) => v.page.frames().find((f) => f !== v.page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
/** The place's own building has met its fault: "Try again" on its own sign, under nothing of the page around. */
async function ownSign(name, v) {
  const failed = await v.until(async () => (await inFrame(v)?.locator(".opening-again").isVisible()) && !(await words(v)), 30_000);
  check(`${name}: its own sign says it, under nothing of the page around`, failed === true, await v.look());
  return inFrame(v).locator(".opening-again");
}
/** Its page loaded at `loaded` and is heard 6 s later: it is waited for here, and opens here. */
async function comesUp(name, v, loaded) {
  const pages = new Set();
  const up = await v.until(async () => { pages.add(new URL(v.page.url()).pathname); const l = await v.look(); return Date.now() - loaded > 6000 && l.ready && !l.seen && !(await words(v)); }, 90_000);
  check(`${name}: waited for, and it opens in the page that keeps the screen`, !!loaded && up === true && pages.size === 1 && pages.has("/shell/"), { loaded, pages: [...pages], look: await v.look() });
  check(`${name}: Cyberspace, as asked for`, !!inFrame(v) && new URL(inFrame(v).url()).pathname === "/walk/cyberspace/", v.page.frames().map((f) => f.url()));
  await v.shot("there");
  await over(name, v);
}
/** "Try again" on the place's own sign, pressed for real; its page then says nothing for `hold` ms after it has loaded. */
async function again(name, hold) {
  const v = await visit(name, "/walk/cyberspace/", { breaks: true });
  const top = v.page.mainFrame();
  const button = await ownSign(name, v);
  await v.until(() => top.evaluate(() => window.__loads.length >= 1), 10_000);
  const before = await top.evaluate((ms) => { window.__hold = ms; return window.__loads.length; }, hold);
  await button.tap();
  const loaded = await v.until(() => top.evaluate((n) => window.__loads[n] ?? null, before), 60_000);
  check(`${name}: its page was loaded again, in the frame`, !!loaded && new URL(v.page.url()).pathname === "/shell/", v.page.url());
  const seen = [];
  const looked = async (until) => { while (Date.now() < loaded + until) { seen.push({ at: Date.now() - loaded, words: await words(v), page: new URL(v.page.url()).pathname, frame: !!inFrame(v) }); await sleep(150); } };
  await looked(Math.min(hold, 14_000) - 300);
  check(`${name}: never called somebody else's, nor cleared, nor opened on its own`, seen.length > 10 && seen.every((s) => !s.words.includes(NOT_OURS) && !s.words.includes("on its own") && s.page === "/shell/" && s.frame), seen.find((s) => s.words.includes(NOT_OURS) || s.words.includes("on its own") || s.page !== "/shell/" || !s.frame));
  check(`${name}: "Opening Cyberspace…" all the while`, seen.filter((s) => s.at > 300).every((s) => s.words.includes("Opening Cyberspace…")), seen.filter((s) => s.at > 300 && !s.words.includes("Opening Cyberspace…")).slice(0, 2));
  await v.shot("waits");
  if (hold > 15_000) {
    const said = await v.until(async () => ((await words(v)).includes("Cyberspace didn't load. Check your connection.") ? Date.now() - loaded : null), 8000);
    console.log(`     MEASURED ${name}: said ${said} ms after it loaded again`);
    check(`${name}: after 15 s that it didn't load`, said > 14_000 && said < 18_000, said);
    await v.shot("said");
    await top.evaluate(() => { window.__hold = 0; });
    await top.locator(".shell-cover .opening-again").tap();
  }
  const up = await v.until(async () => { const l = await v.look(); return l.ready && !l.seen && !(await words(v)); }, 90_000);
  check(`${name}: and then it opens`, up === true, { look: await v.look(), words: await words(v) });
  await v.shot("there");
  v.errors = v.errors.filter((e) => !e.includes("the trial's own"));
  await over(name, v);
}
async function fails(name, hold, { words = "Cyberspace didn't load. Check your connection.", breaks = false } = {}) {
  const v = await visit(name, "/walk/cyberspace/", { hold, breaks });
  const got = await v.until(async () => { const s = (await v.look()).seen; return s?.lines.failed ? s : null; }, 20000);
  check(`${name}: said, with "Try again"`, got?.lines.failed[0] === words && !!got.lines.again && !got.lines.how, got);
  await sleep(600);
  const aloud = (await Promise.all(v.page.frames().map((f) => f.evaluate(() => document.getElementById("opening-aloud")?.textContent ?? "").catch(() => "")))).filter((t) => t === words);
  check(`${name}: a screen reader is told, once`, aloud.length === 1, aloud);
  await v.shot("said");
  await sleep(2500);
  check(`${name}: and it stays said`, !!(await v.look()).seen?.lines.failed, await v.look());
  v.hold = () => false;
  for (const f of v.page.frames()) { const again = f.locator(".opening-again"); if (await again.isVisible().catch(() => false)) { await again.tap(); break; } }
  const up = await v.until(async () => { const l = await v.look(); return l.ready && !l.seen; }, 90000);
  check(`${name}: "Try again", pressed, opens it`, up === true, await v.look());
  await v.shot("there");
  if (words === FAULT) {
    // It is still a fault for the log: said once, and it is the only one.
    check(`${name}: the fault itself still reaches the log`, v.errors.length === 1 && v.errors[0].includes("the trial's own"), v.errors);
    v.errors.length = 0;
  }
  await over(name, v);
}

const only = process.env.ONLY?.split(",");
for (const [name, run] of Object.entries(cases)) {
  if (only && !only.includes(name)) continue;
  await run(name).catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 1500)));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${count} failed:\n  ${fail.join("\n  ")}` : `\nall ${count} passed`);
process.exit(fail.length ? 1 : 0);
