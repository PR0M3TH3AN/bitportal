// Sign in, pressed in a headset (the orchestrator, 2026-12-10: a trial that presses Sign in in the made-up headset and
// reaches the after-sign-in step), in the portal's own room in a made-up Quest 3 (iwer, the room's `?xr=emulate`),
// nobody signed in. The You row "Sign in, at login.bitportal.network", pressed: the kit says why they're leaving VR, holds a
// moment, ends the session and brings BitLogin's panel over the room (its `outOfVr`; PR 538); the panel, closed with nobody signed in,
// and the room says so plainly: the step after sign-in. Before PR 464 the press threw ("Cannot read properties of null
// (reading 'done')", asideFor reading what the kit hadn't started yet) and that step never came.
//
// Every press is real input at a place: Enter VR is a mouse press at its button; in the headset the left palm is turned
// up, which shows the menu's arch on its wrist, and the arch, the tab and the row are pointed at and pressed with the
// right hand's trigger. The hands are placed from the camera's world position, never the head's (iwer's camera sits
// 3.15 cm off the head). The helpers are trials/headset-bring.mjs's (the login switch branch).
//
// What is real: this checkout's build of the room and its shell, the kit in it, BitLogin's client as vendored. Made up:
// the headset, BitLogin's signer (it says nobody is signed in) and a blank stand-in for its window. Nothing is fetched
// from anywhere else.
//
//   npm run build && npm run trial -- trials/headset-sign-in-press.mjs
// AS=guest: the same as a guest (trials/visitor.mjs). Run both.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { NOT_SIGNED_IN, VISITOR } from "./visitor.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
// The sign-in address the instance names (src/shared/instance.ts, `signer`, read as the build reads it).
const SIGN_IN = new URL(/^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src/shared/instance.ts"), "utf8"))[1]).origin;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const ROW = `Sign in, at ${new URL(SIGN_IN).host}`;
const SIGN_IN_RE = new URL(SIGN_IN).host.replace(/\./g, "\\.");

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};

/** BitLogin's hidden signer, stood in: nobody is signed in here. */
const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title><script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
tell({ t: "ready" });
tell({ t: "size", size: "menu", height: 320 });
addEventListener("keydown", (e) => { if (e.key === "Escape") tell({ t: "close", allowed: false }); });
</script>`;
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), ${NOT_SIGNED_IN} });
});
say({ t: "ready" });
</script>`;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** One made-up headset: the Quest's own browser. */
async function headset(name) {
  const n = (t) => `${name}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  const opened = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      opened.push(url.pathname);
      // BitLogin's panel, stood in as far as the shell hears it (src/shell/panel.ts): up, and closed with nobody
      // allowed at Escape.
      if (url.pathname.startsWith("/connect/panel")) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: panelPage });
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>stand-in BitLogin ${url.pathname}</title>` });
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) { elsewhere.add(url.origin); return route.abort(); }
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
  await ev(() => { window.__said = []; window.__bitportalTest.controls.onSay((t, more) => window.__said.push(more ? `${t} | ${more}` : t)); });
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
  /** Pressed once its place stands still (the same place twice, a moment apart): just after a tab is pressed, the sheet
   * can still be settling, and a press there lands nowhere. */
  const pressOnMenu = async (label) => {
    let was = "";
    const at = await until(async () => {
      const got = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
      const here = got ? got.map((v) => v.toFixed(3)).join(",") : "";
      const still = got && here === was;
      was = here;
      if (!still) await wait(250);
      return still ? got : null;
    }, 8000);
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
    if (arch) await pointAndPress(arch);
    up = !!(await until(async () => (await menu()).open, 4000));
  }
  check(n("the menu comes up: the left palm turned up, its arch pressed with the right trigger"), up, { arch, menu: await menu() });
  const tab = await pressOnMenu("You");
  const onYou = await until(async () => ((await menu()).section === "you" ? true : null), 8000);
  check(n("the You tab, pointed at and pressed with the trigger"), tab && !!onYou, await menu());
  const shown = await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, ROW), 8000);
  check(n(`"${ROW}" is on You, in the headset, for ${VISITOR}`), !!shown, await menu());
  const before = popups.length;
  opened.length = 0;
  await pressOnMenu(ROW);
  // The kit holds a moment first (VR_ASIDE_HOLD: 2.5 s the first time), then ends the session; under the page that
  // keeps the screen, BitLogin's panel comes over the room, as in every world (PR 538): never a window, never /headset/.
  await until(() => (opened.some((p) => p.startsWith("/connect/panel")) ? true : null), 15000);
  check(n("its press brings BitLogin's panel over the room: no window, never /headset/"), opened.some((p) => p.startsWith("/connect/panel")) && popups.length === before && !opened.some((p) => p.startsWith("/headset/")), { popups: popups.map((p) => p.url()), opened });
  check(n("out of VR for it"), !(await presenting()), await ev(() => window.__bitportalTest.state.xr));
  check(n("no page error from the press"), errors.length === 0, errors);
  // The panel closed with nobody allowed: the step after sign-in says so, and what to do next, on the line itself
  // (the kit's one line with More: what a visitor just taken out of VR reads first); why, behind its More.
  await page.waitForTimeout(800);
  await page.keyboard.press("Escape");
  const after = await until(async () => { const s = await ev(() => window.__said.slice()); return s.some((w) => new RegExp(`^You weren't signed in\\. Press Sign in to try again\\. \\| ${SIGN_IN_RE} was closed before you allowed BitPortal`).test(w)) ? s : null; }, 15000);
  check(n("closed with nobody signed in, the room says so and what to do next, why behind More: the step after sign-in is reached"), !!after, await ev(() => window.__said.slice()));
  check(n("the visitor stays in the room"), room().url() === roomAt, room().url());
  check(n("nothing went wrong on the page"), errors.length === 0, errors);
  check(n("nothing was asked of anywhere else"), elsewhere.size === 0, [...elsewhere]);
  await ctx.close();
}

try {
  await headset("the Quest's own browser");
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
