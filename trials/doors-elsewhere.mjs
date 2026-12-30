// Doors saved on another device (src/walk/blank-frames.ts): somebody not signed in finds blank frames on their wall,
// and the first of them says where the doors they saved elsewhere are, with a Sign in button. In a real Chrome:
//   - nobody signed in, at a desk: the first blank frame says it, the next says how a door is saved; a real press on its
//     button brings BitLogin's panel over the room, no window; signed in, that frame is an ordinary blank one again,
//     and the wall itself was not laid out again for it;
//   - a guest: the same words; somebody signed in: never, from the first moment on;
//   - an upright phone, by touch; a made-up headset, by the trigger: the same press, the same panel;
//   - pictures of each to SHOTS, never committed.
// With a door saved here the words stay: trials/room-frames.mjs.
//
// What is real: this checkout's build under its built rules, the kit in it, every press. Made up: the relays (empty but
// for the operators' real lists), BitLogin's signer and panel, the headset (iwer).
//
//   npm run build && npm run trial -- trials/doors-elsewhere.mjs
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;
const ADA = "a".repeat(63) + "1";
const GUEST = "b".repeat(63) + "2";
/** The first blank frame's place on the wall: the one after Cyberspace's. */
const FRAME = "first-blank-sign-in";
const BUTTON = "first-blank-press";

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

/** BitLogin's hidden signer, stood in. `window.as(who)` in its frame says who is signed in from now on. */
const signerPage = (who) => `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const KEYS = { ada: ${JSON.stringify(ADA)}, guest: ${JSON.stringify(GUEST)} };
let who = ${JSON.stringify(who)};
const until = () => Math.floor(Date.now() / 1000) + 86400;
const state = (id) => ({ t: "state", ...(id ? { id } : {}), taken: true, ...(who === "nobody" ? { unlocked: false } : { unlocked: true, pubkey: KEYS[who], until: until(), guest: who === "guest", remembered: who === "ada", ...(who === "ada" ? { name: "Ada" } : {}) }) });
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
window.as = (next) => { who = next; say(state()); };
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say(state(d.id));
});
say({ t: "ready" });
</script>`;
const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title><p>BitLogin's panel, stood in</p><script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
tell({ t: "ready" });
tell({ t: "size", size: "menu", height: 320 });
addEventListener("keydown", (e) => { if (e.key === "Escape") tell({ t: "close", allowed: false }); });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function open(who, options, path = "/walk/") {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  // The casual way at a desk, where what the pointer is on is what is pressed; the notices, seen before.
  await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); localStorage.setItem("bitportal:told-prototype", "1"); localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); } catch { /* a page with no storage */ } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of LISTS) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const asked = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage(who) });
      asked.push(url.pathname);
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname.startsWith("/connect/panel") ? panelPage : "<!doctype html><title>stand-in</title>" });
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  const popups = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  ctx.on("page", (p) => { if (p !== page) popups.push(p.url()); });
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const wall = () => ev(() => { const s = window.__bitportalTest.state; return { says: s.firstBlank ?? null, blank: s.frames?.blank ?? null, laid: s.wallsBuilt ?? 0, saved: s.frames?.saved?.length ?? null }; });
  const says = (what, ms = 15000) => until(async () => { const w = await wall(); return w.says === what ? w : null; }, ms);
  const panelAsked = () => asked.some((p) => p.startsWith("/connect/panel"));
  /** Stood in front of a thing on the wall, `far` of the way out from the middle, looking at it. */
  const standBy = async (name, far) => {
    await ev(([name, far]) => {
      const h = window.__bitportalTest;
      const at = h.thing(name)?.world;
      if (!at) return;
      h.teleport(at[0] * far, at[2] * far);
      const [x, z] = h.where();
      h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI);
    }, [name, far]);
    await page.waitForTimeout(700);
  };
  const { width, height } = options.viewport;
  /**
   * How tall the first line of the frame's words is as it is drawn, from here: read off the picture the words are on (its
   * light rows, from the top of a capital down) and the size it stands at, never from the size it is meant to have. In
   * degrees, and in the picture's own points. Null where the frame's words aren't pictures of their own (before PR 861).
   * `drawnAt` draws them at that much of their size first, to try the measure itself; the next step to or from the frame undoes it.
   */
  const letters = (name, drawnAt = 1) => ev(([name, drawnAt]) => {
    const h = window.__bitportalTest;
    let top = h.console.group;
    while (top.parent) top = top.parent;
    const group = top.getObjectByName(name), at = h.thing(name)?.world, [x, z] = h.where();
    if (!group || !at) return null;
    const seen = [];
    if (drawnAt !== 1) for (const o of group.children) if (!o.name && o.material?.map?.image instanceof HTMLCanvasElement) { o.scale.setScalar(drawnAt); o.updateMatrixWorld(true); }
    for (const o of group.children) {
      const c = o.material?.map?.image;
      // The button has a name of its own, and the frame no picture.
      if (!o.visible || o.name || o.isSprite || !(c instanceof HTMLCanvasElement)) continue;
      const { data } = c.getContext("2d").getImageData(0, 0, c.width, c.height);
      const light = (y) => { let n = 0; for (let i = y * c.width * 4, end = i + c.width * 4; i < end; i += 4) if (data[i + 3] > 200 && data[i] + data[i + 1] + data[i + 2] > 360) n++; return n > 2; };
      let from = 0;
      while (from < c.height && !light(from)) from++;
      let to = from;
      while (to < c.height && light(to)) to++;
      const size = o.geometry.parameters.height, scale = o.getWorldScale(o.position.clone()).y;
      const middle = o.getWorldPosition(o.position.clone()).y, up = (row) => middle + (0.5 - row / c.height) * size * scale;
      seen.push({ high: up(from) - up(to), top: up(from), foot: up(to) });
    }
    const first = seen.sort((a, b) => b.top - a.top)[0];
    if (!first) return null;
    const away = Math.hypot(at[0] - x, at[2] - z), a = h.screenAt(at[0], first.top, at[2]), b = h.screenAt(at[0], first.foot, at[2]);
    return { away: Math.round(away * 10) / 10, metres: Math.round(first.high * 1000) / 1000, degrees: Math.round((Math.atan(first.high / away) * 18000) / Math.PI) / 100, points: a && b ? Math.round(Math.abs(a[1] - b[1]) * 10) / 10 : null, near: h.state.blankNear ?? null };
  }, [name, drawnAt]);
  /** The words' way from the large ones to the whole sentence, drawn picture by drawn picture, as somebody steps up to the frame. */
  const stepUp = (name, far) => ev(async ([name, far]) => {
    const h = window.__bitportalTest, at = h.thing(name).world, seen = [];
    h.teleport(at[0] * far, at[2] * far);
    for (const end = performance.now() + 1500; performance.now() < end; await new Promise((r) => setTimeout(r, 16))) { const k = h.state.blankNear ?? null; if (k !== seen.at(-1)) seen.push(k); }
    return seen;
  }, [name, far]);
  const onScreen = async (name) => { const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name); return at && at[0] > 0 && at[0] < width && at[1] > 0 && at[1] < height ? at : null; };
  const as = async (next) => { for (const f of page.frames()) if (f.url().startsWith(`${SIGN_IN_ORIGIN}/signer/`)) await f.evaluate((n) => window.as(n), next); };
  return { ctx, page, errors, popups, until, ev, wall, says, panelAsked, standBy, onScreen, letters, stepUp, as };
}

try {
  // ---- Nobody signed in, at a desk.
  const d = await open("nobody", { viewport: { width: 1280, height: 800 } });
  const first = await d.says("sign-in", 20000);
  check("nobody signed in: the first blank frame says where doors saved on another device are, and four more stand beside it", !!first && first.blank === 5, await d.wall());
  await d.page.waitForTimeout(800);
  await d.page.screenshot({ path: join(SHOTS, "doors-elsewhere-desk-arriving.png") });
  const deskFar = await d.letters(FRAME);
  console.log(`     MEASURED at a desk, arriving: ${JSON.stringify(deskFar)}`);
  check("at a desk, arriving: only the large words, their first line drawn 11 points tall or more", deskFar?.near === 0 && deskFar.points >= 11, deskFar);
  const third = await d.letters(FRAME, 1 / 3);
  check("the measure is of the words as they are drawn: at a third of their size it says a third", !!third && Math.abs(third.metres / deskFar.metres - 1 / 3) < 0.03, { deskFar, third });
  const way = await d.stepUp(FRAME, 0.66);
  check("stepped up to it, the sentence grows in and doesn't jump", way.at(-1) === 1 && way.filter((k) => k > 0 && k < 1).length >= 3 && way.every((k, i) => !i || k >= way[i - 1]), way);
  await d.standBy(FRAME, 0.66);
  await d.page.screenshot({ path: join(SHOTS, "doors-elsewhere-desk.png") });
  const at = await d.until(() => d.onScreen(BUTTON), 5000);
  if (at) {
    await d.page.mouse.move(at[0], at[1], { steps: 4 });
    await d.until(() => d.ev(() => !!window.__bitportalTest.state.pointed), 5000);
    await d.page.mouse.down();
    await d.page.mouse.up();
  }
  check("a real press on its button brings BitLogin's panel over the room, and no window", !!(await d.until(() => d.panelAsked(), 15000)) && d.popups.length === 0, { at, popups: d.popups, wall: await d.wall() });
  await d.page.waitForTimeout(600);
  await d.page.keyboard.press("Escape");
  const before = await d.wall();
  await d.as("ada");
  const signedIn = await d.says("save", 15000);
  check("once signed in, that frame says how a door is saved, as the others do", !!signedIn && signedIn.blank === 5, await d.wall());
  check("and the wall wasn't laid out again for it", signedIn?.laid === before.laid, { before, signedIn });
  // Out and in, three times over: the one frame is made again each time, on the words the others stand on too.
  const turns = [];
  for (let i = 0; i < 3; i++) {
    await d.as("nobody");
    turns.push((await d.says("sign-in", 20000))?.says ?? null);
    if (i === 2) break;
    await d.as("ada");
    turns.push((await d.says("save", 15000))?.says ?? null);
  }
  await d.standBy(FRAME, 0.66);
  await d.page.waitForTimeout(900);
  await d.page.screenshot({ path: join(SHOTS, "doors-elsewhere-desk-after-in-and-out.png") });
  const lastly = await d.letters(FRAME);
  check("signed out and in three times over, the frame has the right words each time, and all of them at the end", turns.join() === "sign-in,save,sign-in,save,sign-in" && lastly?.near === 1, { turns, lastly });
  check("no page errors at a desk", d.errors.length === 0, d.errors);
  await d.ctx.close();

  // ---- A guest, and somebody signed in.
  const g = await open("guest", { viewport: { width: 1280, height: 800 } });
  check("a guest is told the same", !!(await g.says("sign-in", 20000)), await g.wall());
  check("no page errors as a guest", g.errors.length === 0, g.errors);
  await g.ctx.close();
  const a = await open("ada", { viewport: { width: 1280, height: 800 } });
  // Watched for a while, not looked at once: before the room knows who they are, it says nothing of signing in either.
  let ever = false;
  for (let i = 0; i < 40; i++) { if ((await a.wall()).says === "sign-in") ever = true; await a.page.waitForTimeout(200); }
  const named = await a.wall();
  check("somebody signed in never sees it, from the first moment on", !ever && named.says === "save", { ever, named });
  check("no page errors signed in", a.errors.length === 0, a.errors);
  await a.ctx.close();

  // ---- An upright phone, by touch.
  const p = await open("nobody", { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  await p.says("sign-in", 20000);
  await p.page.waitForTimeout(800);
  await p.page.screenshot({ path: join(SHOTS, "doors-elsewhere-phone-arriving.png") });
  const phoneFar = await p.letters(FRAME);
  console.log(`     MEASURED on a phone, arriving: ${JSON.stringify(phoneFar)}`);
  check("on a phone, arriving: only the large words, their first line drawn 6 points tall or more", phoneFar?.near === 0 && phoneFar.points >= 6, phoneFar);
  await p.standBy(FRAME, 0.66);
  await p.page.screenshot({ path: join(SHOTS, "doors-elsewhere-phone.png") });
  const spot = await p.until(() => p.onScreen(BUTTON), 5000);
  if (spot) await p.page.touchscreen.tap(spot[0], spot[1]);
  check("on a phone, a tap on its button brings BitLogin's panel", !!(await p.until(() => p.panelAsked(), 15000)) && p.popups.length === 0, { spot, popups: p.popups });
  check("no page errors on a phone", p.errors.length === 0, p.errors);
  await p.ctx.close();

  // ---- A made-up headset, by the trigger.
  const h = await open("nobody", { viewport: { width: 1100, height: 700 } }, "/walk/?xr=emulate");
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  await h.until(async () => {
    for (const f of h.page.frames()) {
      const b = f.getByRole("button", { name: /Enter VR/ }).first();
      if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await h.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
    }
    return false;
  }, 15000);
  const presenting = () => h.ev(() => window.__bitportalTest.state.xr === "presenting");
  check("in the made-up headset", !!(await h.until(presenting, 30000)), await h.ev(() => window.__bitportalTest.state.xr));
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(false));
  await h.says("sign-in", 20000);
  // From where they arrive, before a step is taken: whether the words can be read from there.
  await h.page.waitForTimeout(800);
  await h.page.screenshot({ path: join(SHOTS, "doors-elsewhere-headset-arriving.png") });
  const vrFar = await h.letters(FRAME);
  console.log(`     MEASURED in the headset, arriving: ${JSON.stringify(vrFar)}`);
  check("in the headset, arriving: only the large words, their first line drawn over 0.9 degrees tall", vrFar?.near === 0 && vrFar.degrees >= 0.9, vrFar);
  await h.standBy(FRAME, 0.66);
  await h.page.screenshot({ path: join(SHOTS, "doors-elsewhere-headset.png") });
  // Pointed at from just below and beside the eyes, and the trigger held through two drawn frames.
  const frames = (n) => h.ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
  await h.ev((name) => {
    const t = window.__bitportalTest;
    let top = t.console.group;
    while (top.parent) top = top.parent;
    let cam = null;
    top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
    const rig = cam.parent;
    rig.updateMatrixWorld(true);
    const eyes = cam.getWorldPosition(cam.position.clone());
    const target = eyes.clone().fromArray(t.thing(name).world);
    const a = rig.worldToLocal(eyes.clone().set(eyes.x + 0.15, eyes.y - 0.2, eyes.z));
    const v = rig.worldToLocal(target).sub(a).normalize();
    const w = 1 - v.z;
    const len = Math.hypot(v.y, v.x, w) || 1;
    const right = t.device.controllers.right;
    right.position.x = a.x; right.position.y = a.y; right.position.z = a.z;
    right.quaternion.x = v.y / len; right.quaternion.y = -v.x / len; right.quaternion.z = 0; right.quaternion.w = w / len;
  }, BUTTON);
  await h.page.waitForTimeout(400);
  await frames(2);
  await h.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
  await h.page.waitForTimeout(150);
  await frames(2);
  await h.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
  check("the trigger on its button brings BitLogin's panel, out of VR for it, and no window", !!(await h.until(() => h.panelAsked(), 20000)) && !(await presenting()) && h.popups.length === 0, { popups: h.popups, xr: await h.ev(() => window.__bitportalTest.state.xr) });
  check("no page errors in the headset", h.errors.length === 0, h.errors);
  await h.ctx.close();
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
