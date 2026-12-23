// "Sign In using Phone" in a headset, in a browser that shows a page's windows in VR (`nswp.can("windows")`, as
// BitBrowser is to say; the kit's `windowsShownInVr`, NSWP 1461), and in one that doesn't. The owner's Quest,
// 2026-12-10, BitBrowser: the phone page opened as a panel over the world, and 9 ms later the world ended its own VR
// session, so the panel went and the phone could never finish. In the portal's own room in a made-up Quest 3 (iwer,
// `?xr=emulate`), nobody signed in:
//   1. the browser says it shows windows, and its window.open gives the window it opened: the phone page opens at the
//      press and the session goes on, four seconds on, with nothing said about leaving VR;
//   2. a browser that doesn't say it (the Quest's own): the kit's way out of VR for a moment, said first, then the phone
//      page, and the session ends, as it must for the page to be seen.
//   3. as 2, and the phone signs them in: the room reads itself again and says who is signed in, on You.
//   4. as 3, for less than BitPortal asks (what a phone gives: BitLogin's needsMore; the owner's Quest, 2026-12-11, came
//      back with nobody): the row for the one more press is first in You; back in VR the menu is up on it by itself, and
//      the room says that one press is left.
//   4b. as 4, a guest who chose BitLogin inside VR on the phone: the kit's world signer knows the account at once, so the
//      room says "You are … here." and, until 2026-12-22, nothing of the press that is left.
//   5. as 3, for a guest, as everyone is who comes here first: the same row, and the phone signs them in. (Until
//      2026-12-22 this trial had only nobody signed in, and a guest had no such row since kit 0.169.0.)
// On the owner's Quest the session ended as in 2: BitBrowser either didn't say `windows` or gave the page nothing back
// for the panel it drew (a page that can't see its window can't tell it stayed up, so the kit leaves VR). That is
// BitBrowser's to answer (the orchestrator, 2026-12-10); this trial keeps BitPortal's half as it is.
//
// Every press is real input at a place (headset-bring.mjs's way): Enter VR by the mouse at its button; the left palm up
// shows the menu's arch on its wrist; the arch, the You tab and the row are pointed at with the right hand and pressed
// with its trigger.
//
// What is real: this checkout's build of the room and its shell, the kit in it, BitLogin's client as vendored. Made up:
// the headset, `nswp.can`, BitLogin's signer (nobody is signed in) and a blank stand-in for its /headset/ page.
//
// The right hand points at the arch or a row from out in front of the face it is drawn on: since kit 0.153.0 the arch and
// the menu lie flat on the forearm, and a ray from the height of the hands grazes them (main at kit 0.153.0 failed 21 of
// 32 for it).
//
//   npm run build && npm run trial -- trials/headset-phone-windows.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const ROW = "Sign In using Phone";

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};

/**
 * BitLogin's hidden signer, stood in: nobody is signed in here, until the trial says the phone finished (`__phoneDone`,
 * asked of the trial): then an account, holding what BitPortal asked for in its "want", as a phone pairing that gave it.
 */
const ACCOUNT = "a1".repeat(32);
const GUEST = "b2".repeat(32);
const signerPage = (less, guest, world) => `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
let wanted = null, application = false, told = false;
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "want") application = !!d.permissions;
  if (d.t === "want" && d.permissions) { wanted = d.permissions; try { sessionStorage.setItem("wanted", JSON.stringify(wanted)); } catch {} }
  if (!wanted) { try { wanted = JSON.parse(sessionStorage.getItem("wanted") || "null"); } catch {} }
  const done = (await window.__phoneDone?.()) === true && wanted;
  say(done
    ? { t: "state", ...(d.id ? { id: d.id } : {}), unlocked: true, pubkey: ${JSON.stringify(ACCOUNT)}, name: "Phone Person", until: Math.floor(Date.now() / 1000) + 86400, remembered: true, taken: true, permissions: ${less ? "[]" : "wanted"} }
    : ${guest} ? { t: "state", ...(d.id ? { id: d.id } : {}), unlocked: true, pubkey: ${JSON.stringify(GUEST)}, guest: true, remembered: false, taken: true }
    : { t: "state", ...(d.id ? { id: d.id } : {}), unlocked: false, taken: true });
});
say({ t: "ready" });
// BitLogin inside VR, chosen on the phone: the world signer's frame says by itself who is signed in, with no set.
if (${world}) setInterval(async () => {
  if (told || application || (await window.__phoneDone?.()) !== true) return;
  told = true;
  say({ t: "state", unlocked: true, pubkey: ${JSON.stringify(ACCOUNT)}, name: "Phone Person", until: Math.floor(Date.now() / 1000) + 86400, remembered: true, taken: true });
}, 300);
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** One made-up headset: `windows`, whether the browser says it shows windows in VR. */
async function headset(name, { windows = true, phoneSignsIn = false, less = false, guest = false, world = false, busy = false }) {
  const n = (t) => `${name}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  let phoneDone = false;
  await ctx.exposeFunction("__phoneDone", () => phoneDone);
  if (windows) await ctx.addInitScript(() => { globalThis.nswp = { ...(globalThis.nswp ?? {}), can: (what) => what === "windows" }; });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  const opened = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage(less, guest, world) });
      opened.push(url.pathname);
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>stand-in BitLogin ${url.pathname}</title>` });
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) { elsewhere.add(url.origin); return route.abort(); }
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  // The room's own word of who it chose (src/walk/main.ts, `chooseWho`): "[bitportal] who (why): …; the room chose …".
  const whoLines = [];
  page.on("console", (m) => { if (m.text().startsWith("[bitportal] who (")) whoLines.push(m.text()); });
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
      // From out in front of the face it is drawn on, straight at it: since kit 0.153.0 the arch, and the menu opened
      // from it, lie flat on the forearm (its arm-up.ts \`armPlace\`), small, and a ray from the height of the hands
      // grazes them and misses (main at kit 0.153.0 failed 21 of 32 for it). The face's normal, toward the eyes.
      const target = eyes.clone().set(at[0], at[1], at[2]);
      let face = null;
      for (const name of ["nswp-menu-sheet", "nswp-arch"]) {
        let o = null;
        h.console.group.traverse((n) => { if (n.name === name && n.visible) o = n; });
        if (!o) continue;
        face = eyes.clone().set(0, 0, 1).applyQuaternion(o.getWorldQuaternion(top.quaternion.clone())).normalize();
        break;
      }
      if (!face) face = eyes.clone().sub(target).normalize();
      if (face.dot(eyes.clone().sub(target)) < 0) face.negate();
      const a = rig.worldToLocal(target.clone().addScaledVector(face, 0.3));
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
  // A row is pressed once its place stands still (the same place twice, a moment apart): just after a tab is pressed the
  // sheet can still be settling, and a press there misses the row (headset-sign-in-press.mjs).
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
  if (guest) check(n("they are a guest: their card on You says so"), (await ev(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you")?.card?.tag)) === "Guest", await menu());
  const shown = await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, ROW), 8000);
  const there = await ev((l) => window.__bitportalTest.controls.view().sections.flatMap((s) => s.items).filter((i) => i.label === l).length, ROW);
  check(n(`"${ROW}" is on You, in the headset, once, for ${guest ? "a guest" : "nobody signed in"}`), !!shown && there === 1, { there, menu: await menu() });
  if (guest && process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "phone-row-guest.png") });
  const before = popups.length;
  opened.length = 0;
  // When the session ends, against the row's press: looked at every few milliseconds from just before it.
  await ev(() => { window.__ended = null; window.__pressedAt = performance.now(); const look = setInterval(() => { if (window.__bitportalTest.state.xr !== "presenting") { window.__ended = performance.now(); clearInterval(look); } }, 5); });
  await pressOnMenu(ROW);
  await until(() => (popups.length > before ? true : null), 8000);
  const win = popups.at(-1);
  if (win) await until(() => (new URL(win.url()).origin === SIGN_IN ? true : null), 8000);
  const where = win ? new URL(win.url()) : null;
  check(n("its press opens BitLogin's phone page at the sign-in address, /headset/"), popups.length === before + 1 && where?.origin === SIGN_IN && where.pathname === "/headset/", { popups: popups.map((p) => p.url()), opened });
  await wait(4000);
  const xr = await ev(() => window.__bitportalTest.state.xr);
  const endedAfterMs = await ev(() => (window.__ended === null ? null : Math.round(window.__ended - window.__pressedAt)));
  const said = await ev(() => window.__said.slice());
  const LEAVING = "Taking you out of VR to finish on your phone.";
  if (windows) {
    check(n("four seconds on, the session goes on: the phone page stays, and the phone can finish"), xr === "presenting", { xr, endedAfterMs });
    check(n("nothing is said about leaving VR"), !said.some((t) => t.startsWith("Taking you out of VR")), said);
    check(n("the phone page is still open"), !!win && !win.isClosed(), { closed: win?.isClosed() ?? null });
  } else {
    check(n("out of VR, as the page must be seen: the session has ended"), xr !== "presenting", { xr, endedAfterMs });
    check(n(`and the way out was said first: "${LEAVING}"`), said.some((t) => t.startsWith(LEAVING)), said);
  }
  check(n("never said it can't sign them in from a phone, as the page opens"), !said.some((t) => /can't sign you in from a phone/.test(t)), said);
  // The phone page closed with nobody signed in: the room heard how it ended, so it is waiting on it and would take
  // who they are again had the phone signed them in.
  if (phoneSignsIn) {
    // The phone finished: the signer now holds an account with BitPortal's set, and the phone page closes. The room
    // takes whoever is signed in now, in place, and says who that is on You.
    phoneDone = true;
    if (win) await win.close().catch(() => {});
    // The room takes who they are now in place (PR 538): it chooses again, and says so on its console, with no reload,
    // which in a headset would leave VR and come back by a crossing.
    const seen = whoLines.length;
    const again = await until(() => (whoLines.slice(seen).some((l) => /^\[bitportal\] who \(after a press of theirs\)/.test(l)) ? true : null), 30000);
    const reloaded = await ev(() => performance.getEntriesByType("navigation")[0]?.type).catch(() => null);
    check(n("the phone signed them in: the room chooses who they are again, in place, with no reload"), !!again && reloaded !== "reload", { who: whoLines.slice(seen), navigation: reloaded });
    // Who they are, on You: read from the menu's own model (the kit's `controls.view()`), what the menu draws.
    const view = () => ev(() => JSON.stringify(window.__bitportalTest.controls.view())).catch(() => "");
    if (!less) {
      const you = await until(async () => { const v = await view(); return /Phone Person/.test(v) && /Sign out/.test(v) && !/Sign In using Phone/.test(v) ? true : null; }, 20000);
      check(n("and says who is signed in: their name on You, with Sign out, and no Sign In using Phone"), !!you, (await view()).slice(0, 600));
    } else {
      // Signed in at BitLogin for less than BitPortal asks: nobody here until one more press, which stays in sight.
      const ALLOW = `Allow BitPortal at ${new URL(SIGN_IN).host}: one more press`;
      const first = await until(async () => { const v = await view(); const at = v.indexOf(ALLOW); return at >= 0 && at < v.indexOf("Change how you look") ? true : null; }, 20000);
      check(n(`for less than BitPortal asks: "${ALLOW}" is the first row of You`), !!first, (await view()).slice(0, 600));
      await ev(() => { window.__said = []; window.__bitportalTest.controls.onSay((t, more) => window.__said.push(more ? `${t} | ${more}` : t)); });
      // Back into VR by a real press, and the menu brought up on the wrist as before: the line is said again.
      // Pressed in the room's own time, on its first frames back: a slow machine's trial would come too late for that second.
      if (busy) await ev(() => { window.__hand = 0; const look = setInterval(() => { if (window.__bitportalTest.state.xr !== "presenting") return; clearInterval(look); window.__hand = 1; window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1); }, 10); });
      await until(() => pressEnter(), 15000);
      check(n("back in VR by a real press on Enter VR"), await until(presenting, 30000), await ev(() => window.__bitportalTest.state.xr));
      if (busy) {
        // They press the trigger at nothing as they come back: the words come, and the menu stays away.
        const hand = await until(() => ev(() => window.__hand === 1), 5000);
        const heard = await until(async () => ((await ev(() => window.__said.slice())).some((t) => t.includes("One press is left: Allow BitPortal")) ? true : null), 10000);
        await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
        await wait(1500);
        check(n("a press as they come back: the words are said, and no menu opens over what they began"), !!hand && !!heard && !(await menu()).open, { hand, menu: await menu(), said: await ev(() => window.__said.slice()) });
        await ctx.close();
        return;
      }
      // With nothing pressed: the menu on You, and the words for the press that is left, once they are back.
      const onYou2 = await until(async () => { const m = await menu(); return m.open && m.section === "you" ? true : null; }, 10000);
      check(n("back in VR, the menu is up on You with nothing pressed"), !!onYou2, await menu());
      const LEFT = "Your phone signed you in. One press is left: Allow BitPortal, first in You | ";
      const said2 = await until(async () => ((await ev(() => window.__said.slice())).some((t) => t.startsWith(LEFT)) ? true : null), 6000);
      check(n("and the room says one press is left, and which"), !!said2, await ev(() => window.__said.slice()));
      if (world) check(n("the room knows them already, by the world signer"), whoLines.some((l) => /account \(world signer\)/.test(l)), whoLines);
      const bright = await ev(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you").items.filter((i) => i.tone === "primary" && !i.hidden).map((i) => i.label));
      check(n("Allow is the one bright row on You"), bright.length === 1 && bright[0] === ALLOW, bright);
      if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `allow-left${world ? "-world" : ""}.png`) });
      const row = onYou2 && (await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, ALLOW), 8000));
      check(n("and the row is there on You, in the headset, to be pressed"), !!row, await menu());
    }
    check(n("no page errors"), errors.length === 0, errors);
    await ctx.close();
    return;
  }
  if (win) await win.close().catch(() => {});
  const heard = await until(async () => ((await ev(() => window.__said.slice())).some((t) => /^Nobody was signed in from a phone( \| The page at .+ was closed first\.|: the page at .+ was closed first\.)/.test(t)) ? true : null), 6000);
  check(n("the phone page closed: the room heard how it ended (nobody was signed in from a phone)"), !!heard, await ev(() => window.__said.slice()));
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
}

try {
  await headset("a browser that shows windows in VR", {});
  await headset("the Quest's own browser", { windows: false });
  await headset("the Quest's own browser, the phone signs them in", { windows: false, phoneSignsIn: true });
  await headset("the Quest's own browser, the phone signs them in for less than BitPortal asks", { windows: false, phoneSignsIn: true, less: true });
  await headset("the Quest's own browser, a guest, BitLogin inside VR chosen on the phone", { windows: false, phoneSignsIn: true, less: true, guest: true, world: true });
  await headset("the Quest's own browser, busy as they come back into VR", { windows: false, phoneSignsIn: true, less: true, guest: true, world: true, busy: true });
  await headset("the Quest's own browser, a guest, the phone signs them in", { windows: false, phoneSignsIn: true, guest: true });
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
