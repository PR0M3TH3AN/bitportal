// DIAGNOSTIC, not for merging (trials/zz-menu-settle.mjs, branch diag/menu-settle): how the arm menu settles after the arch press.
// "Already have a BitLogin account?" in a headset (the orchestrator, 2026-12-10: "never hide the line"), in the
// portal's own room in a made-up Quest 3 (iwer, the room's `?xr=emulate`), nobody signed in, at a sign-in address that
// isn't bitlogin.network (login.bitportal.network). Three made-up headsets, each fresh:
//   1. a browser that shows windows in VR (`nswp.can("windows")`, as BitBrowser says): the row opens BitLogin's sign-in
//      window, and the session is kept (kit 1461);
//   2. the Quest's own browser (no `windows`): the row opens BitLogin's phone page (`/headset/`), out of VR for a
//      moment, and the visitor stays in the room;
//   3. the same, with a BitLogin client too old to sign in from a phone: no window, and the room says what to do.
//
// Every press is real input at a place: Enter VR is a mouse press at its button; in the headset the left palm is turned
// up, which shows the menu's arch on its wrist, and the arch, the tab and the row are pointed at and pressed with the
// right hand's trigger. The hands are placed from the camera's world position, never the head's (iwer's camera sits
// 3.15 cm off the head).
//
// What is real: this checkout's build of the room and its shell, the kit in it, BitLogin's client as vendored. Made up:
// the headset, BitLogin's signer (it says nobody is signed in) and blank stand-ins for its windows, `nswp.can` in case
// 1, and in case 3 the client handed over without its phone ways. Nothing is fetched from anywhere else.
//
//   npm run build && npm run trial -- trials/headset-bring.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = "https://login.bitportal.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const ROW = "Already have a BitLogin account?";

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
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
/** BitLogin's client handed over without its phone ways: what a client too old to have them is. */
const oldClient = `import * as real from "/vendor/bitlogin/bitlogin-client.real.js";
export * from "/vendor/bitlogin/bitlogin-client.real.js";
export function createBitLoginClient(o) {
  const c = real.createBitLoginClient(o);
  return new Proxy(c, { get: (t, k) => (k === "signInFromPhone" || k === "createFromPhone" ? undefined : typeof t[k] === "function" ? t[k].bind(t) : t[k]) });
}`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** One made-up headset: `windows`, whether the browser says it shows windows in VR; `old`, the client without phone ways. */
async function headset(name, { windows = false, old = false }) {
  const n = (t) => `${name}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  if (windows) await ctx.addInitScript(() => { globalThis.nswp = { ...(globalThis.nswp ?? {}), can: (what) => what === "windows" }; });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  const opened = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      opened.push(url.pathname);
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>stand-in BitLogin ${url.pathname}</title>` });
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) { elsewhere.add(url.origin); return route.abort(); }
    if (old && url.pathname === "/vendor/bitlogin/bitlogin-client.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: oldClient });
    if (old && url.pathname === "/vendor/bitlogin/bitlogin-client.real.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: readFileSync(join(DIST, "vendor/bitlogin/bitlogin-client.js")) });
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const popups = [];
  ctx.on("page", (p) => { if (p !== page) popups.push(p); });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const ev = (fn, a) => room().evaluate(fn, a);
  const presenting = () => ev(() => window.__bitportalTest.state.xr === "presenting");

  await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 90000 });
  await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  await ev(() => { window.__said = []; window.__bitportalTest.controls.onSay((t) => window.__said.push(t)); });
  const roomAt = room().url();

  // Enter VR: a real mouse press at its button, wherever it is drawn.
  const pressEnter = async () => {
    for (const f of [page.mainFrame(), room()]) {
      for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      }
    }
    return false;
  };
  await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  await until(() => pressEnter(), 15000);
  check(n("a real press on Enter VR starts a session"), await until(presenting, 30000), await ev(() => window.__bitportalTest.state.xr));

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
  const pointAndPress = async (at) => {
    await placeHands(at);
    await wait(400);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
    await wait(150);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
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
  const pressOnMenu = async (label) => {
    const at = await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label), 8000);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };

  // The left palm turned up: the arch on its wrist; pointed at with the right and its trigger pressed: the menu.
  // The arch is pressed once it stands still on the wrist (the same place twice, a moment apart), again if the menu
  // didn't come: on a busy machine it can still be settling there when first seen.
  await placeHands(null);
  let arch = null;
  let up = false;
  for (let tries = 0; tries < 3 && !up; tries++) {
    let was = "";
    arch = await until(async () => { const at = await archAt(); const here = at ? at.map((v) => v.toFixed(3)).join(",") : ""; const still = at && here === was; was = here; return still ? at : null; }, 8000);
    if (arch) {
      await placeHands(arch);
      await wait(400);
      // From the press on, every ~16 ms, until 2 s after it opens: the menu group, the sheet mesh (its world place and scale: the scale's y
      // is the drawn sheet's height, which the kit's menuFoot() follows) and the You tab's spot (whereIs).
      await ev(() => {
        const c = window.__bitportalTest.console;
        let top = c.group; while (top.parent) top = top.parent;
        const out = []; window.__settle = out; const t0 = performance.now();
        const r = (v) => +v.toFixed(4);
        const tick = () => {
          const g = c.group; g.updateMatrixWorld(true);
          const gp = g.getWorldPosition(g.position.clone());
          const sh = top.getObjectByName("nswp-menu-sheet");
          const sp = sh ? sh.getWorldPosition(sh.position.clone()) : null;
          const ss = sh ? sh.getWorldScale(sh.scale.clone()) : null;
          const you = c.sheet?.whereIs("You") ?? null;
          out.push({ ms: Math.round(performance.now() - t0), open: c.describe().open, group: [gp.x, gp.y, gp.z].map(r), sheet: sp ? [sp.x, sp.y, sp.z].map(r) : null, sheetScale: ss ? [ss.x, ss.y].map(r) : null, you: you ? you.map(r) : null });
          // Until 2 s after the menu is first seen open (or 6 s in all): the shift is in the first second after it opens.
          const opened = out.find((x) => x.open);
          if ((opened ? performance.now() - t0 - opened.ms < 2000 : true) && performance.now() - t0 < 6000) setTimeout(tick, 16);
        };
        tick();
      });
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
      await wait(150);
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
      await until(async () => (await ev(() => { const o = window.__settle; const f = o.find((x) => x.open); return f ? o.at(-1).ms - f.ms >= 1900 : o.at(-1).ms >= 5900; })) || null, 8000);
      console.log("SETTLE " + JSON.stringify(await ev(() => window.__settle)));
    }
    up = !!(await until(async () => (await menu()).open, 4000));
    if (up) { await ctx.close(); return; }
  }
  check(n("the menu comes up: the left palm turned up, its arch pressed with the right trigger"), up, { arch, menu: await menu() });
  const tab = await pressOnMenu("You");
  const onYou = await until(async () => ((await menu()).section === "you" ? true : null), 8000);
  check(n("the You tab, pointed at and pressed with the trigger"), tab && !!onYou, await menu());
  const shown = await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, ROW), 8000);
  check(n(`"${ROW}" is on You, in the headset, for nobody signed in`), !!shown, await menu());
  const before = popups.length;
  opened.length = 0;
  await pressOnMenu(ROW);
  await until(() => (popups.length > before ? true : null), 8000);
  await wait(800);
  const win = popups.at(-1);
  if (win) await until(() => (new URL(win.url()).origin === SIGN_IN ? true : null), 8000);
  const said = await ev(() => window.__said.slice());
  const where = win ? new URL(win.url()) : null;
  if (windows) {
    check(n("its press opens BitLogin's sign-in window at the new address"), popups.length === before + 1 && where?.origin === SIGN_IN && where.pathname === "/connect/", { popups: popups.map((p) => p.url()), opened });
    check(n("and the session is kept (kit 1461)"), await presenting(), await ev(() => window.__bitportalTest.state.xr));
  } else if (!old) {
    check(n("its press opens BitLogin's phone page at the new address, /headset/"), popups.length === before + 1 && where?.origin === SIGN_IN && where.pathname === "/headset/", { popups: popups.map((p) => p.url()), opened });
    check(n("out of VR for a moment, as the phone's way is on the Quest's own browser"), !(await presenting()), await ev(() => window.__bitportalTest.state.xr));
  } else {
    check(n("its press opens no window"), popups.length === before && !opened.length, { popups: popups.map((p) => p.url()), opened });
    check(n("and says what to do, never nothing"), said.some((t) => /can't bring your BitLogin account from a phone just now\. At a screen, press Sign in and then "Already have a BitLogin account\?"\./.test(t)), said);
    check(n("the session is kept"), await presenting(), await ev(() => window.__bitportalTest.state.xr));
  }
  check(n("the visitor stays in the room"), room().url() === roomAt, room().url());
  check(n("nothing went wrong on the page"), errors.length === 0, errors);
  check(n("nothing was asked of anywhere else"), elsewhere.size === 0, [...elsewhere]);
  await ctx.close();
}

try {
  await headset("the Quest's own browser", {});
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
