// The stars over the frame while the next place opens (src/shell/over-frame.ts, stars.ts), in a real Chrome, at a desk and
// on a phone: Cyberspace from the menu, and a world the room's door sends to.
//   - they are up at once and moving, the frame takes no press, and they open on a place that can be seen;
//   - a place that never comes: its name and Back are in front of them, and Back goes back;
//   - somebody who goes on again while they open, or presses Back: the frame has its keys and presses again each time;
//   - less motion: they stand still; a browser that can't draw in a worker, or not at all: the place comes up all the same.
// And measured, the same way with and without them (DIST=<another build's dist>, BEFORE=1: nothing is checked but that the
// places come up): the longest time the middle of the screen is dark, from the pictures Chrome itself sends as they change.
// And on a phone whose processor is made four times slower, turn about with and without the drawing: how long Cyberspace's
// own start stands still. Chrome slows the pages' threads for that, not the graphics chip or the worker.
// Every page and the worker come with the live site's own content rules (served.mjs).
// Made up: the other world, the relays, BitLogin. Nothing reaches the network.
//
//   npm run build && GPU=vulkan npm run trial -- trials/stars-between.mjs     (SHOTS=<folder>; ROUNDS=5)
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED_LAUNCH } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", WORLD = "https://forge.bitblocks.network";
const { GPU, SHOTS, BEFORE } = process.env, ROUNDS = Number(process.env.ROUNDS ?? 5);
const DIST = process.env.DIST ? resolve(process.env.DIST) : join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
setTimeout(() => { console.log("stars-between: over thirty minutes, stopped"); process.exit(2); }, 1_800_000).unref();
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(50)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got) return got; if (Date.now() > end) return null; } };

/** A world of another site: here at once, and drawn 700 ms later, as a light one is. */
const PAGE = `<!doctype html><meta charset="utf-8"><title>Made up</title><body style="margin:0;background:#000"><script>parent.postMessage({nswp:"here",at:"/"},"*");setTimeout(()=>{document.body.style.background="linear-gradient(#7fd0a0,#205040)"},700)</script>`;
const drawing = GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const browser = await pw.chromium.launch(SEALED_LAUNCH(pw.chromium, { channel: "chrome", headless: true, args: drawing }));
const DEVICES = { desk: { viewport: { width: 1280, height: 800 } }, phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } };
const judge = await (await browser.newContext()).newPage();
/** How much of the middle of a picture is lit, 0 to 1: the menu's marks are at the edges. */
const lit = (data) => judge.evaluate(async (data) => {
  const image = await createImageBitmap(await (await fetch(`data:image/jpeg;base64,${data}`)).blob());
  const w = 160, h = Math.round((160 * image.height) / image.width), c = new OffscreenCanvas(w, h).getContext("2d");
  c.drawImage(image, 0, 0, w, h);
  const x = Math.round(w * 0.2), y = Math.round(h * 0.25), { data: px } = c.getImageData(x, y, w - 2 * x, h - 2 * y);
  let n = 0;
  for (let i = 0; i < px.length; i += 4) if (Math.max(px[i], px[i + 1], px[i + 2]) > 32) n++;
  return n / (px.length / 4);
}, data);
/** Lit by less than this is dark: the words of the cover alone are. */
const DARK = 0.06;

async function visit(device, { motion = "no-preference", init, hold = false, undrawn = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: motion, ...DEVICES[device] });
  await ctx.addInitScript(() => { if (window === window.top) { localStorage.setItem("bitportal:told-prototype", String(Date.now() - 60_000)); localStorage.setItem("bitportal:fps", "0"); } });
  await ctx.addInitScript(() => {
    window.__long = [];
    try { new PerformanceObserver((l) => window.__long.push(...l.getEntries().map((e) => ({ at: e.startTime, ms: e.duration })))).observe({ type: "longtask", buffered: true }); } catch { /* not told */ }
    // One of our own places, sent on in the very moment the trial picks.
    if (window !== window.top) addEventListener("trial:go", (e) => parent.postMessage({ nswp: "send", to: e.detail, real: e.detail, title: "Made up" }, location.origin));
  });
  if (init) await ctx.addInitScript(init);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (undrawn && u.origin === PORTAL && u.pathname === "/shell/stars.js") return route.abort();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === WORLD && u.pathname === "/") { if (hold && route.request().frame() !== page.mainFrame()) return; await wait(600); return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: PAGE }).catch(() => {}); }
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.abort();
  });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 300)));
  page.on("console", (m) => { if (m.type() === "error" && !/^Failed to load resource|WebSocket connection/.test(m.text())) errors.push(m.text().slice(0, 300)); });
  await page.goto(`${PORTAL}/shell/`, { timeout: 60_000 });
  const frame = (path, origin = PORTAL) => page.frames().find((f) => { try { const u = new URL(f.url()); return f !== page.mainFrame() && u.origin === origin && u.pathname.startsWith(path); } catch { return false; } });
  const drawn = (path) => until(() => frame(path)?.evaluate(() => typeof window.__bitportalTest?.state?.firstPicture?.picture === "number"), 60_000);
  if (!(await drawn("/walk/"))) throw new Error("the room never came up");
  await page.locator(".shell-menu > *").first().waitFor({ state: "attached", timeout: 60_000 });
  await wait(5000);
  // What this page's layer went through, by its own clock.
  await page.evaluate(() => {
    const layer = document.querySelector(".shell-stars"), cover = document.querySelector(".shell-cover"), log = (window.__stars = []);
    const look = () => { const now = { up: !!layer && !layer.hidden, drawn: !!layer?.classList.contains("drawn"), away: !!layer?.classList.contains("away"), inert: document.getElementById("view").inert, words: cover.hidden ? null : cover.innerText }; if (JSON.stringify(now) !== JSON.stringify(log.at(-1)?.now)) log.push({ t: Date.now(), now }); };
    for (const e of [layer, cover]) if (e) new MutationObserver(look).observe(e, { attributes: true, childList: true, subtree: true, characterData: true });
    look();
  });
  const press = async (where) => { const b = await where.boundingBox(); const at = [b.x + b.width / 2, b.y + b.height / 2]; await (device === "phone" ? page.touchscreen.tap(...at) : page.mouse.click(...at)); };
  return {
    ctx, page, errors, frame, drawn, press,
    log: () => page.evaluate(() => window.__stars),
    toCyberspace: () => press(page.locator(".shell-menu").getByRole("button", { name: /^Cyberspace/ }).first()),
    // The word the room's own doors send this page.
    toWorld: () => frame("/walk/").evaluate((to) => parent.postMessage({ nswp: "send", to, real: to, title: "Made up" }, location.origin), `${WORLD}/`),
    // The place has the keys, and a press on it reaches it.
    free: async () => !!(await until(() => page.evaluate(() => { const f = document.getElementById("view"); return !f.inert && document.activeElement === f && document.elementFromPoint(innerWidth / 2, innerHeight * 0.4) === f; }), 3000)),
    gone: () => until(() => page.evaluate(() => { const l = document.querySelector(".shell-stars"); return !l || (l.hidden && !document.getElementById("view").inert); }), 20_000),
    shot: (name) => (SHOTS ? page.screenshot({ path: join(SHOTS, `stars-between-${device}-${name}.png`) }) : null),
  };
}
const there = { cyberspace: (v) => v.drawn("/walk/cyberspace"), world: (v) => until(() => v.frame("/", WORLD)?.evaluate(() => document.body.style.background.includes("gradient")), 30_000) };
const go = { cyberspace: (v) => v.toCyberspace(), world: (v) => v.toWorld() };
const middle = (list) => { const s = [...list].sort((a, b) => a - b); return s.length ? Math.round(s[s.length >> 1]) : null; };

/** The longest the middle of the screen is dark in one crossing, by Chrome's own pictures of the page as they change. */
async function dark(device, what) {
  const v = await visit(device);
  try {
    const cdp = await v.ctx.newCDPSession(v.page), pictures = [];
    cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => { pictures.push({ t: metadata.timestamp * 1000, data }); void cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {}); });
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 60, maxWidth: 480, maxHeight: 480 });
    await wait(500);
    const from = Date.now();
    await go[what](v);
    if (!(await there[what](v)) || !(await v.gone())) return { lost: "the place never came up", log: await v.log() };
    const up = Date.now() - from;
    await wait(1500);
    await cdp.send("Page.stopScreencast");
    const end = Date.now(), seen = [];
    for (const p of pictures) seen.push({ t: p.t, lit: await lit(p.data) });
    let longest = 0, all = 0, began = null;
    for (const p of [...seen, { t: end, lit: 1 }]) {
      if (p.lit < DARK) began ??= Math.max(p.t, from);
      else if (began !== null) { if (p.t > from) { longest = Math.max(longest, p.t - began); all += p.t - began; } began = null; }
    }
    return { longest, all, up, pictures: seen.length, before: seen[0]?.lit, after: seen.at(-1)?.lit, errors: v.errors };
  } finally { await v.ctx.close(); }
}

/** Cyberspace's own start on a slow phone: its longest standstill, all of them together, and how long until it is there. */
async function start(undrawn) {
  const v = await visit("phone", { undrawn });
  try {
    const cdp = await v.ctx.newCDPSession(v.page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const from = Date.now();
    await go.cyberspace(v);
    if (!(await there.cyberspace(v)) || !(await v.gone())) return { lost: "Cyberspace never came up", log: await v.log() };
    const up = Date.now() - from;
    await wait(1000);
    const { long, picture } = await v.frame("/walk/cyberspace").evaluate(() => ({ long: window.__long, picture: window.__bitportalTest.state.firstPicture.picture }));
    const before = long.filter((x) => x.at < picture).map((x) => x.ms);
    return { up, picture, longest: Math.max(0, ...before), all: before.reduce((a, b) => a + b, 0), drawn: (await v.log()).some((x) => x.now.drawn) };
  } finally { await v.ctx.close(); }
}

const cases = async (device) => {
  for (const what of ["cyberspace", "world"]) {
    const name = `${device}, to ${what === "world" ? "another world" : "Cyberspace"}`, v = await visit(device);
    try {
      check(`${name}: their file is ready before the first door`, !!(await until(() => v.page.workers().some((w) => w.url().endsWith("/shell/stars.js")), 5000)), v.page.workers().map((w) => w.url()));
      const t = Date.now();
      await go[what](v);
      const up = await until(async () => (await v.log()).find((x) => x.now.up), 5000);
      check(`${name}: they are up at once, and the frame takes no press`, !!up && up.now.inert && up.t - t < 400, { up, after: up && up.t - t });
      check(`${name}: drawn within a second`, !!(await until(async () => (await v.log()).find((x) => x.now.drawn), 1000)), await v.log());
      check(`${name}: by the worker, which the site's own rules let run`, v.page.workers().some((w) => w.url().endsWith("/shell/stars.js")));
      await v.shot(`${what}-1-up`);
      const seen = !!(await there[what](v)), away = await until(async () => (await v.log()).find((x) => x.now.away), 10_000);
      await v.shot(`${what}-2-opens`);
      check(`${name}: the place comes up, and they open`, seen && !!away && !away.now.inert, await v.log());
      if (what === "cyberspace") check(`${name}: not before the place has been drawn`, (await v.frame("/walk/cyberspace").evaluate(() => performance.timeOrigin + window.__bitportalTest.state.firstPicture.picture)) <= away.t + 50, away);
      check(`${name}: then nothing of them is left, and the keys are the place's`, !!(await v.gone()) && !!(await until(() => v.page.evaluate(() => document.activeElement === document.getElementById("view")), 2000)), await v.page.evaluate(() => document.activeElement?.outerHTML.slice(0, 160)));
      await wait(800);
      await v.shot(`${what}-3-there`);
      const free = await v.page.evaluate(() => document.elementFromPoint(innerWidth / 2, innerHeight * 0.4)?.id);
      check(`${name}: a press on the place reaches it`, free === "view", free);
      check(`${name}: no page errors`, !v.errors.length, v.errors);
    } finally { await v.ctx.close(); }
  }
  {
    const name = `${device}, a world that never comes`, v = await visit(device, { hold: true });
    try {
      await v.toWorld();
      const cover = v.page.locator(".shell-cover"), back = cover.getByRole("button", { name: "Back" });
      check(`${name}: its name, its address and Back are in front of the stars`, !!(await until(async () => (await back.isVisible()) && /Made up/.test(await cover.innerText()) && (await cover.innerText()).includes(new URL(WORLD).host), 4000)), await cover.innerText().catch(() => null));
      await wait(1500);
      const hit = await back.evaluate((b) => { const r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b && !document.querySelector(".shell-stars").hidden; });
      check(`${name}: Back can be pressed, with the stars behind it`, hit);
      const a = await v.page.screenshot(), b = (await wait(300), await v.page.screenshot());
      check(`${name}: they move`, !a.equals(b));
      await v.shot("waiting");
      await v.press(back);
      check(`${name}: Back goes back to the room, and they open on it`, !!(await v.drawn("/walk/")) && !!(await v.gone()) && (await cover.isHidden()), await v.log());
      check(`${name}: and the keys and presses are the room's`, await v.free(), await v.log());
      check(`${name}: no page errors`, !v.errors.length, v.errors);
    } finally { await v.ctx.close(); }
  }
  {
    const name = `${device}, given up on`, v = await visit(device, { hold: true });
    try {
      await v.toWorld();
      check(`${name}: a world that never comes gets the whole tab, stars or not`, !!(await until(() => v.page.url().startsWith(WORLD), 25_000)), v.page.url());
    } finally { await v.ctx.close(); }
  }
  {
    const name = `${device}, on again while they open`, v = await visit(device);
    try {
      await v.page.evaluate((to) => {
        const layer = document.querySelector(".shell-stars");
        const seen = new MutationObserver(() => { if (!layer.classList.contains("away")) return; seen.disconnect(); document.getElementById("view").contentWindow.dispatchEvent(new CustomEvent("trial:go", { detail: to })); });
        seen.observe(layer, { attributes: true });
      }, `${WORLD}/`);
      await v.toCyberspace();
      const twice = await until(async () => { const l = await v.log(), first = l.findIndex((x) => x.now.away); return first >= 0 && l.slice(first).some((x) => x.now.up && !x.now.away && x.now.inert); }, 40_000);
      check(`${name}: they are over the frame again`, !!twice, await v.log());
      check(`${name}: the second place comes up, and nothing of them is left`, !!(await there.world(v)) && !!(await v.gone()), await v.log());
      check(`${name}: the keys and presses are that place's`, await v.free(), await v.log());
      check(`${name}: no page errors`, !v.errors.length, v.errors);
    } finally { await v.ctx.close(); }
  }
  {
    const name = `${device}, less motion`, v = await visit(device, { hold: true, motion: "reduce" });
    try {
      await v.toWorld();
      await until(async () => (await v.log()).find((x) => x.now.drawn), 5000);
      await wait(1500);
      const layer = v.page.locator(".shell-stars canvas"), a = await layer.screenshot(), b = (await wait(400), await layer.screenshot());
      check(`${name}: they stand still`, a.equals(b));
      await v.shot("less-motion");
      check(`${name}: no page errors`, !v.errors.length, v.errors);
    } finally { await v.ctx.close(); }
  }
  for (const [what, init] of [["no drawing in a worker", () => { delete HTMLCanvasElement.prototype.transferControlToOffscreen; }],
    ["no drawing at all", () => { if (window === window.top) { delete HTMLCanvasElement.prototype.transferControlToOffscreen; HTMLCanvasElement.prototype.getContext = () => null; } }]]) {
    const name = `${device}, ${what}`, v = await visit(device, { init });
    try {
      await v.toWorld();
      check(`${name}: they are up all the same`, !!(await until(async () => (await v.log()).find((x) => x.now.up), 3000)));
      check(`${name}: and go when the world is there`, !!(await there.world(v)) && !!(await v.gone()), await v.log());
      check(`${name}: ${what.endsWith("all") ? "in their plain colour" : "drawn by the page"}`, (await v.log()).some((x) => x.now.drawn) === !what.endsWith("all"), await v.log());
      check(`${name}: no page errors`, !v.errors.length, v.errors);
    } finally { await v.ctx.close(); }
  }
};
try {
  for (const device of Object.keys(DEVICES)) {
    if (!BEFORE) await cases(device).catch((e) => check(`${device}: ran to its end`, false, String(e).slice(0, 500)));
    for (const what of ["cyberspace", "world"]) {
      const got = [];
      for (let i = 0; i < ROUNDS; i++) got.push(await dark(device, what).catch((e) => ({ lost: String(e).slice(0, 300) })));
      const well = got.filter((g) => !g.lost);
      check(`${device}, to ${what}, measured: every visit came up, on a place that is lit`, well.length === ROUNDS && well.every((g) => g.before > DARK && g.after > DARK), got);
      console.log(`MEASURED ${BEFORE ? "before" : "with the stars"}, ${device}, to ${what}: longest dark ${middle(well.map((g) => g.longest))} ms (${well.map((g) => Math.round(g.longest)).join(", ")}); dark in all ${middle(well.map((g) => g.all))} ms; from the press until it is there ${middle(well.map((g) => g.up))} ms (${well.map((g) => g.up).join(", ")}); lit ${well.map((g) => `${g.before?.toFixed(2)}/${g.after?.toFixed(2)}`).join(", ")}; pictures ${well.map((g) => g.pictures).join(", ")}`);
    }
  }
  const starts = { with: [], without: [] };
  // Turn about, so that a machine growing busier falls on both alike.
  for (let i = 0; i < ROUNDS; i++) for (const how of BEFORE ? ["without"] : ["with", "without"]) starts[how].push(await start(how === "without").catch((e) => ({ lost: String(e).slice(0, 300) })));
  for (const [how, got] of Object.entries(starts)) {
    if (!got.length) continue;
    const well = got.filter((g) => !g.lost), of = (key) => `${middle(well.map((g) => g[key]))} ms (${well.map((g) => Math.round(g[key])).join(", ")})`;
    check(`slow phone, ${how} the drawing: every visit came up, drawn or not as meant`, well.length === ROUNDS && well.every((g) => g.drawn === (how === "with")), got);
    console.log(`MEASURED ${BEFORE ? "before" : `${how} the stars drawn`}, slow phone, to cyberspace: its longest standstill ${of("longest")}; all of them ${of("all")}; its first picture ${of("picture")}; from the press until it is there ${of("up")}`);
  }
} finally { await browser.close(); }
console.log(fail.length ? `\n${fail.length} of ${total} failed:\n  ${fail.join("\n  ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
