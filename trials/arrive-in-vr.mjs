// Arriving in VR at once, and VR in the room and in Cyberspace as before (PR 502; the owner, 2026-12-15: travel from
// site to site stays in VR). Sealed, in the made-up headset (iwer, bundled in the room), every press a real one:
//   - the room, and Cyberspace: a real press on Enter VR starts a session; the menu on the left wrist, and its bar's
//     Leave VR key pressed with the right trigger, end it. The kit's arriveImmersive, called first thing, changes nothing
//     where nothing is granted.
//   - the room, and Cyberspace, carried in (the made-up headset granting at DOMContentLoaded): in VR with no press; each
//     hand's trigger and squeeze heard by three.js's controllers; then the menu by the trigger, and Leave VR.
//   - the room, and Cyberspace, granted before any module has loaded (the grant at the moment the kit's early listener,
//     /early.js, has run: kit 0.159.1): heard by it, the session asked for when the kit loads, in VR with no press, and
//     the trigger, squeeze, menu and Leave VR as above. Without the early listener nothing hears that grant.
//   - the room carried in from another site (a stand-in headset that grants, as BitBrowser does): the session is asked
//     for once, at the grant, before the room is ready, with no press, and the room is still made.
//   - the room come home from a headset (`#back&xr=1`) with no grant (kit 0.159.3, `immersive`): the made-up headset is
//     asked on the arrival alone, in VR with no press, and its presses, menu and Leave VR as above. A stand-in that
//     refuses: asked once, before the room is ready, and the room still made; and with a grant after the refusal, asked
//     again at the grant (the kit's own fallback), the arrival's the only ask before it. And come home with no word of a headset
//     (`#back`) and no grant: nothing is asked.
// /go/ with a grant dispatched is trials/go-straight-through.mjs and trials/way-home-carried.mjs.
// Run: npm run build && npm run trial -- trials/arrive-in-vr.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const IWER = readFileSync(join(NSWP, "node_modules", "iwer", "build", "iwer.min.js"), "utf8");

const fail = [];
const check = (name, ok, got) => {
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};

/** BitLogin's hidden signer, stood in: nobody is signed in here. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), unlocked: false, taken: true });
});
say({ t: "ready" });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function context(init) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  if (init) await init(ctx);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  return ctx;
}

/**
 * In and out of VR with real presses, at `path`. Carried: the made-up headset is installed by the trial before the
 * page's code (as the kit's trials/arrive-immersive.mjs does) and grants the room a session as BitBrowser does, at
 * DOMContentLoaded: the room is in VR with no press, and its trigger and squeeze must reach three.js's controllers
 * (three r180 connects only controllers that come after setSession: kit 0.159.2, the builder).
 */
async function inAndOut(name, path, { carried = false, early = false, grant = true } = {}) {
  const n = (t) => `${name}: ${t}`;
  const ctx = await context(carried ? async (c) => {
    await c.addInitScript(`if (location.pathname.startsWith("/walk/")) {
${IWER};
window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false });
window.__xr.installRuntime({ forceInstall: true });
${early || !grant ? "" : 'document.addEventListener("DOMContentLoaded", () => navigator.xr.dispatchEvent(new Event("sessiongranted")));'}
}`);
  } : undefined);
  // Granted before any module: the moment the kit's early listener has run, as the page's parser reaches it. The
  // listener as served, with the grant after it (a route of the trial's own, over the site's).
  if (early) await ctx.route(`${PORTAL}/early.js`, (route) => route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: `${readFileSync(join(DIST, "early.js"), "utf8")}\nnavigator.xr.dispatchEvent(new Event("sessiongranted"));\n` }));
  const page = await ctx.newPage();
  // What the page is loading at any moment, for the press on Enter VR below.
  const loading = new Map();
  page.on("request", (q) => loading.set(q, Date.now()));
  for (const over of ["requestfinished", "requestfailed"]) page.on(over, (q) => loading.delete(q));
  const moved = [];
  page.on("framenavigated", (f) => moved.push({ to: f.url().slice(0, 120), at: Date.now() }));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const ev = (fn, a) => room().evaluate(fn, a);
  const presenting = () => ev(() => window.__bitportalTest.state.xr === "presenting");
  await page.goto(`${PORTAL}${path}${carried ? "" : "?xr=emulate"}`, { timeout: 90000 });
  check(n("the page is made"), await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000), null);
  /** Each hand's trigger and squeeze, through the made-up headset: heard by three.js's own controllers? */
  const pressesReachThree = async () => {
    // three.js's own controller spaces (WebXRController: `hasLinearVelocity`), heard for the trigger and the squeeze.
    const heard = await until(() => ev(() => {
      let top = window.__bitportalTest.console.group;
      while (top.parent) top = top.parent;
      const spaces = [];
      top.traverse((o) => { if ("hasLinearVelocity" in o && !spaces.includes(o)) spaces.push(o); });
      if (!spaces.length) return null;
      window.__heard = [];
      for (const o of spaces) for (const t of ["selectstart", "squeezestart", "connected"]) o.addEventListener(t, (e) => window.__heard.push(`${t} ${e.data?.handedness ?? ""}`));
      return spaces.length;
    }), 15000);
    check(n("three.js's controller spaces are in the scene"), !!heard, heard);
    // Pressed only once three.js has connected both hands and drawn them where they are (a space is visible only after
    // connect() and a pose: WebXRController). Pressed sooner, a trigger can come before its hand is connected, and is
    // heard by nothing: the desktop run of PR 506, where the right trigger, pressed first, was missed while the
    // right hand's "connected" came after it.
    const tracked = await until(() => ev(() => {
      let top = window.__bitportalTest.console.group;
      while (top.parent) top = top.parent;
      const spaces = [];
      top.traverse((o) => { if ("hasLinearVelocity" in o) spaces.push(o); });
      return spaces.length > 0 && spaces.every((o) => o.visible);
    }), 15000);
    check(n("both hands connected and tracked by three.js before a press"), !!tracked, tracked);
    const frames = (k) => ev((k) => new Promise((done) => { const next = (j) => (j ? requestAnimationFrame(() => next(j - 1)) : done(true)); next(k); }), k);
    for (const hand of ["right", "left"]) {
      for (const b of ["trigger", "squeeze"]) {
        await ev(([hand, b]) => window.__bitportalTest.device.controllers[hand].updateButtonValue(b, 1), [hand, b]);
        await frames(3);
        await wait(200);
        await ev(([hand, b]) => window.__bitportalTest.device.controllers[hand].updateButtonValue(b, 0), [hand, b]);
        await frames(3);
      }
    }
    const got = await ev(() => window.__heard);
    for (const hand of ["right", "left"]) {
      check(n(`the ${hand} trigger reaches three.js's controller (selectstart)`), got.includes(`selectstart ${hand}`), got);
      check(n(`the ${hand} squeeze reaches three.js's controller (squeezestart)`), got.includes(`squeezestart ${hand}`), got);
    }
  };
  if (carried) {
    await ev(() => { window.__bitportalTest.device = window.__xr; });
    if (early) check(n("the early listener heard the grant, before any module"), (await ev(() => window.nswpGranted)) === 1, await ev(() => window.nswpGranted ?? null));
    check(n("in VR with no press: the carried session, taken over"), await until(presenting, 30000), await ev(() => window.__bitportalTest.state.xr));
    await pressesReachThree();
  } else {
    check(n("nothing granted: no session before a press"), !(await presenting()), await ev(() => window.__bitportalTest.state.xr));
  const pressEnter = async () => {
    for (const f of [page.mainFrame(), room()]) {
      for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      }
    }
    return false;
  };
    await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    // A press that starts nothing says why (one did on the desktop, 2026-12-28, and the log only had "idle"): what the
    // press landed on, whether it still counted as a press, each ask with its answer, and what the page was busy with.
    // Watched only: nothing is changed in what the page does. Written down on a green run too, to compare.
    const watch = () => {
      if (window.__pressLog) return;
      const log = (window.__pressLog = []);
      const t0 = performance.now();
      const put = (o) => void log.push({ ms: Math.round(performance.now() - t0), counts: navigator.userActivation?.isActive ?? null, ...o });
      for (const t of ["pointerdown", "click"]) addEventListener(t, (e) => {
        const el = e.composedPath()[0];
        put({ what: t, late: Math.round(performance.now() - e.timeStamp), on: `${el?.tagName ?? "?"}#${el?.id ?? ""} ${(el?.getAttribute?.("aria-label") ?? el?.textContent ?? "").trim().slice(0, 40)}` });
      }, true);
      try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.duration > 300) put({ what: "busy", for: Math.round(e.duration), since: Math.round(e.startTime - t0) }); }).observe({ entryTypes: ["longtask"] }); } catch { /* not told here */ }
      const xr = navigator.xr;
      const ask = xr?.requestSession;
      if (!ask) return;
      xr.requestSession = function (...a) {
        put({ what: "asked" });
        const answer = ask.apply(this, a);
        answer.then(() => put({ what: "given" }), (e) => put({ what: "refused", error: `${e?.name}: ${e?.message}`.slice(0, 200) }));
        return answer;
      };
    };
    for (const f of new Set([page.mainFrame(), room()])) await f.evaluate(watch);
    const pressed = await until(() => pressEnter(), 15000);
    const pressedAt = Date.now();
    const loadingThen = [...loading].map(([q, since]) => `${q.url().slice(0, 100)} for ${pressedAt - since} ms`);
    const started = await until(presenting, 30000);
    const why = { pressed: !!pressed, xr: await ev(() => window.__bitportalTest.state.xr).catch(String), loadingThen: loadingThen.slice(0, 12), moved: moved.filter((m) => m.at >= pressedAt - 1000).map((m) => ({ to: m.to, ms: m.at - pressedAt })) };
    for (const f of new Set([page.mainFrame(), room()])) {
      const seen = await f.evaluate(() => ({
        log: window.__pressLog ?? "a new page since the press",
        // The kit's own sheet: "Launch VR in ..." is what a press that no longer counts brings up instead of a session.
        sheet: document.getElementById("nswp-enter")?.getAttribute("aria-label") ?? null,
        visible: document.visibilityState, focused: document.hasFocus(), loaded: document.readyState,
      })).catch(String);
      why[f === page.mainFrame() ? "page" : "room"] = seen;
    }
    console.log(`     ${n("the press on Enter VR")} ${JSON.stringify(why)}`);
    if (!started && process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `no-session-${name.replace(/\W+/g, "-")}.png`) }).catch(() => {});
    check(n("a real press on Enter VR starts a session"), started, why.xr);
    await pressesReachThree();
  }
  /**
   * The made-up hands, placed from the camera's world position, never the head's (iwer's camera sits 3.15 cm off the
   * head). The left: held before the eyes, palm up (its grip's +X up: the kit's `palmOf`), which puts the menu's arch on
   * its wrist and keeps an open wrist menu up. The right: just below and beside the eyes, pointed at a place, and its
   * trigger pressed and let go.
   */
  const placeHands = async (at) => {
    await ev((at) => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      let cam = null;
      top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
      const rig = cam.parent;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      const ahead = cam.getWorldDirection(cam.position.clone()).setY(0).normalize();
      const left = h.device.controllers.left;
      const l = rig.worldToLocal(eyes.clone().addScaledVector(ahead, 0.35).setY(eyes.y - 0.18));
      left.position.x = l.x; left.position.y = l.y; left.position.z = l.z;
      left.quaternion.x = 0; left.quaternion.y = 0; left.quaternion.z = Math.SQRT1_2; left.quaternion.w = Math.SQRT1_2;
      if (!at) return;
      const right = h.device.controllers.right;
      // A press on the arm, from out in front of the face it is drawn on, straight at it: since kit 0.153.0 the arch,
      // and the menu opened from it, lie flat on the forearm (its arm-up.ts \`armPlace\`), small, and a ray from the
      // height of the hands grazes them and misses. Anything else (a door, out in the room) is pointed at as before.
      const target = eyes.clone().set(at[0], at[1], at[2]);
      let face = null;
      for (const name of ["nswp-menu-sheet", "nswp-arch"]) {
        let o = null;
        h.console.group.traverse((n) => { if (n.name === name && n.visible) o = n; });
        if (!o || o.getWorldPosition(eyes.clone()).distanceTo(target) > 0.4) continue;
        face = eyes.clone().set(0, 0, 1).applyQuaternion(o.getWorldQuaternion(top.quaternion.clone())).normalize();
        if (face.dot(eyes.clone().sub(target)) < 0) face.negate();
        break;
      }
      const a = rig.worldToLocal(face ? target.clone().addScaledVector(face, 0.3) : eyes.clone().set(eyes.x + 0.15, eyes.y - 0.2, eyes.z));
      const b = rig.worldToLocal(target.clone());
      const v = b.clone().sub(a).normalize();
      const vq = { x: v.y, y: -v.x, z: 0 };
      const w = 1 - v.z;
      const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
      right.position.x = a.x; right.position.y = a.y; right.position.z = a.z;
      right.quaternion.x = vq.x / len; right.quaternion.y = vq.y / len; right.quaternion.z = vq.z / len; right.quaternion.w = w / len;
    }, at ?? null);
  };
  // The kit reads a controller once a frame, and a busy machine with software drawing gives a frame every 170 ms to 1 s
  // (the desktop runner's measure, 2026-12-14): a trigger let go 150 ms after it was pulled can fall between two
  // frames and never be seen. So each step waits for frames, not for time: the aim, drawn; the trigger held through two
  // frames; let go, and drawn again. iwer draws the session's frames on the page's own.
  const frames = (n) => ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
  const pointAndPress = async (at) => {
    await placeHands(at);
    await wait(400);
    await frames(2);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
    await wait(150);
    await frames(2);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
    await frames(2);
    await wait(400);
  };
  /** Where the menu's arch is drawn now, on the wrist of the hand turned up; null while it isn't shown. */
  const archAt = () => ev(() => {
    let top = window.__bitportalTest.console.group;
    while (top.parent) top = top.parent;
    const arch = top.getObjectByName("nswp-arch");
    let shown = !!arch;
    for (let o = arch; o && shown; o = o.parent) shown = o.visible;
    if (!shown) return null;
    const p = arch.getWorldPosition(arch.position.clone());
    return [p.x, p.y, p.z];
  });
  const menu = () => ev(() => window.__bitportalTest.console.describe());
  // Pressed once its place on the menu stands still (the same twice running): just after the menu opens its tab bar is
  // still being laid out, and the You tab is told 4 cm from where it comes to rest, within the next 0.5-0.8 s; a press
  // aimed there lands beside it (headset-bring, 2026-12-14: 4 of 28 failed on the You tab, now and then).
  const pressOnMenu = async (label) => {
    let was = "";
    const at = await until(async () => {
      const here = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
      const key = here ? here.map((v) => v.toFixed(3)).join(",") : "";
      const still = !!here && key === was;
      was = key;
      return still ? here : null;
    }, 8000);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };

  await placeHands(null);
  let up = false;
  for (let tries = 0; tries < 3 && !up; tries++) {
    let was = "";
    const arch = await until(async () => { const at = await archAt(); const here = at ? at.map((v) => v.toFixed(3)).join(",") : ""; const still = at && here === was; was = here; return still ? at : null; }, 8000);
    if (arch) await pointAndPress(arch);
    up = !!(await until(async () => (await menu()).open, 4000));
  }
  check(n("the menu comes up on the left wrist, its arch pressed with the right trigger"), up, await menu());
  // Leave VR is on the menu's bar (the kit's VR key, `hotbar`), as on the View tab: the bar's key, where it is shown.
  const key = await until(async () => {
    for (const k of ["bar:Leave VR", "bar:VR"]) if (await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, k)) return k;
    return null;
  }, 8000);
  check(n("Leave VR is on the menu's bar"), !!key, await ev(() => ["bar:Leave VR", "bar:VR", "Leave VR"].map((l) => [l, window.__bitportalTest.console.sheet?.whereIs(l) ?? null])));
  const left = key ? await pressOnMenu(key) : false;
  check(n("Leave VR, pointed at and pressed with the trigger, ends the session"), left && (await until(async () => !(await presenting()), 15000)), { left, xr: await ev(() => window.__bitportalTest.state.xr), menu: await menu() });
  check(n("no error on the page"), errors.length === 0, errors);
  await ctx.close();
}

/** Carried in from another site: a headset that grants the room a session once it listens, as BitBrowser does. */
async function carriedIn({ name = "room carried in with a grant", hash = "#back", grant = true, asks = 1 } = {}) {
  const n = (t) => `${name}: ${t}`;
  const log = [];
  const t0 = Date.now();
  const ctx = await context(async (c) => {
    await c.exposeFunction("__trialSaw", (what) => void log.push({ what, ms: Date.now() - t0 }));
    await c.addInitScript((grant) => {
      const xr = new EventTarget();
      // As BitBrowser does (patches/chromium/0001): a grant that came before the page listened is told again when it does.
      let granted = false;
      const listen = xr.addEventListener.bind(xr);
      xr.addEventListener = (type, ...rest) => {
        listen(type, ...rest);
        // Whether it is still unused is looked at when the telling comes, as there (its `DispatchSessionGranted`): one
        // queued before the first ask, and come to after it, tells nothing.
        if (type === "sessiongranted" && granted) setTimeout(() => { if (granted) xr.dispatchEvent(new Event("sessiongranted")); else window.__trialSaw("a used grant, not told again"); }, 0);
      };
      xr.isSessionSupported = async () => true;
      let asked = 0;
      xr.requestSession = async (mode) => {
        window.__trialSaw(`session ${mode}`);
        // The grant is used up by the first ask, as in BitBrowser (its patch 0001, `session_granted_`): a page that
        // begins to listen after that isn't told again.
        granted = false;
        // Granted only after the first ask (the arrival's), and refused: what the kit does with a grant that comes then.
        if (grant === "after" && ++asked === 1 && location.pathname.startsWith("/walk/")) setTimeout(() => { granted = true; window.__trialSaw("grant"); xr.dispatchEvent(new Event("sessiongranted")); }, 50);
        // A session that ends at once: what is checked is when, and how often, it was asked for.
        return Promise.reject(new DOMException("stood in", "NotSupportedError"));
      };
      Object.defineProperty(navigator, "xr", { value: xr, configurable: true });
      if (grant === true && location.pathname.startsWith("/walk/")) { granted = true; xr.dispatchEvent(new Event("sessiongranted")); }
    }, grant);
  });
  const page = await ctx.newPage();
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  await page.goto(`${PORTAL}/walk/${hash}`, { timeout: 90000 });
  const ready = await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  if (ready) log.push({ what: "room ready", ms: Date.now() - t0 });
  const asked = log.filter((l) => l.what.startsWith("session "));
  if (asks === 0) check(n("nothing is asked of the headset"), asked.length === 0, log);
  else if (grant === "after") {
    // This stand-in refuses every ask, even after its grant, as no browser that grants does: so after the kit's ask at
    // the grant is refused, the room's view asks once itself, as before (kit three.ts, addViewControls), if it was up
    // by then. What matters: the arrival's ask alone came before the grant, and the grant was asked on again.
    const at = log.find((l) => l.what === "grant")?.ms ?? Infinity;
    check(n("asked on the arrival alone, once, before the grant"), asked.filter((l) => l.ms < at).length === 1, log);
    check(n("asked again at the grant, after the refusal"), asked.some((l) => l.ms >= at), log);
    check(n("never more than the kit's two asks and the view's own"), asked.length <= 3, log);
    check(n("asked before the room is ready: first thing"), !!ready && asked.length > 0 && asked[0].ms < log.find((l) => l.what === "room ready").ms, log);
  } else {
    check(n("the session is asked for, with no press"), asked.length >= 1, log);
    check(n(asks === 1 ? "asked once, never twice" : `asked ${asks} times, no more`), asked.length === asks, log);
    check(n("asked before the room is ready: first thing"), !!ready && asked.length > 0 && asked[0].ms < log.find((l) => l.what === "room ready").ms, log);
  }
  check(n("the room is still made, where the session can't be had"), !!ready, log);
  await ctx.close();
}

try {
  await inAndOut("the room", "/walk/");
  await inAndOut("Cyberspace", "/walk/cyberspace/");
  await inAndOut("the room, carried in", "/walk/#back&xr=1", { carried: true });
  await inAndOut("Cyberspace, carried in", "/walk/cyberspace/", { carried: true });
  // At #back, with no word of a headset: the grant, heard early, is the only way in (xr=1 would ask on the arrival alone).
  await inAndOut("the room, granted before any module", "/walk/#back", { carried: true, early: true });
  await inAndOut("Cyberspace, granted before any module", "/walk/cyberspace/", { carried: true, early: true });
  await carriedIn();
  await inAndOut("the room, come home from a headset with no grant", "/walk/#back&xr=1", { carried: true, grant: false });
  await carriedIn({ name: "room come home from a headset, refused, no grant", hash: "#back&xr=1", grant: false });
  await carriedIn({ name: "room come home from a headset, refused, then granted", hash: "#back&xr=1", grant: "after" });
  // The control: come home with no word of a headset (no xr=1) and no grant, nothing is asked.
  await carriedIn({ name: "room come home, not from a headset, no grant", hash: "#back", grant: false, asks: 0 });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} failed` : "\nall ok");
process.exit(fail.length ? 1 : 0);
