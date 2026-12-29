// A key of the menu's bar pressed with the trigger in a made-up headset, by the rule the flat bar has (2026-12-29,
// src/shell/same-key.ts and the controllers in src/walk/main.ts): it counts where the key still means the same.
//   - down and up on "Leave the room": they leave;
//   - down on "Join the room", and by the time it is let go they are in it, and the bar, longer now, has the microphone's
//     key under the hand: nothing (the kit's own rule: a key that wasn't there when the trigger went down);
//   - the same, with the hand kept on the key as it moves, which now says "Leave the room": nothing, they stay (ours);
//   - and after each, the next pull, down and up on "Leave the room", leaves.
// While the trigger is held the room is joined by the page itself, as a join under way would come through.
//
// What is real: a build under its built rules (trials/served.mjs), the kit, its menu on the arm, the hand's ray and the
// trigger. Made up: the headset (iwer), the relays (say yes, keep nothing), BitLogin (blank pages: a guest).
//
//   npm run build && npm run trial -- trials/bar-trigger.mjs        (DIST= another build, SHOTS= pictures)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { whereIs } from "./arm-menu.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
setTimeout(() => { console.error("bar-trigger: over six minutes, stopped: something waited with no end"); process.exit(2); }, 360000).unref();

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    else if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(100); } };
  const place = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = (fn, a) => place().evaluate(fn, a);
  await page.goto(`${PORTAL}/walk/cyberspace/?xr=emulate`, { timeout: 120000 });
  check("they come to be in the room", !!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true && !!window.__bitportalTest.state.room?.name), 120000)));

  const enter = async () => {
    for (const f of page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  };
  await until(enter, 30000);
  check("a real press on Enter VR starts a session", !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));
  await wait(1500);
  /** The made-up hands (trials/arrive-in-vr.mjs's): the left palm up before the eyes; the right pointed at a place. */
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
  const frames = (n) => ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
  const menu = () => ev(() => window.__bitportalTest.console.describe());
  const pull = (v) => ev((v) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", v), v);
  const pointAndPress = async (at) => {
    await placeHands(at);
    await wait(400);
    await frames(2);
    await pull(1);
    await wait(150);
    await frames(2);
    await pull(0);
    await frames(2);
    await wait(400);
  };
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
  /**
   * The menu, up: it is as they arrive, and it is put away once the arm that wears it is turned from them (to point at
   * the card, say). Then the arch on the wrist brings it back. A menu that is away still says where its rows would be.
   */
  const menuUp = async () => {
    await placeHands(null);
    for (let tries = 0; tries < 3; tries++) {
      if (await until(async () => (await menu()).open, tries ? 4000 : 1500)) return true;
      let was = "";
      const at = await until(async () => { const got = await archAt(); const here = got ? got.map((v) => v.toFixed(3)).join(",") : ""; const still = !!got && here === was; was = here; return still ? got : null; }, 8000);
      if (at) await pointAndPress(at);
    }
    return !!(await menu()).open;
  };
  check("the Menu on the arm, pressed, opens", await menuUp(), await menu().catch(() => null));
  await wait(1000);

  const KEY = "bar:act:room-join";
  const says = () => ev(() => window.__bitportalTest.controls.view().hotbar.find((k) => k.id === "room-join")?.label ?? null);
  const joined = () => ev(() => !!window.__bitportalTest.state.room?.name);
  /** What the hand lights, by the menu's own name for it. */
  const lit = () => ev(() => window.__bitportalTest.pointing?.().on ?? null);
  /** The hand on the key, from in front of the menu's own face as trials/back-keeps-vr.mjs has it, and the key lit. */
  const onKey = async () => {
    if (!(await menuUp())) return "the menu is away";
    return follow();
  };
  /** The hand moved to where the key is now, whatever its trigger does meanwhile. */
  const follow = async () => {
    for (let i = 0; i < 4; i++) {
      let was = "";
      const at = await until(async () => {
        let here = null;
        for (const l of ["bar:Leave room", "bar:Join room"]) here ??= await whereIs(ev, l);
        const now = here ? here.map((v) => v.toFixed(3)).join(",") : "";
        const still = !!here && now === was;
        was = now;
        return still ? here : null;
      }, 8000);
      if (!at) return "no such key on the bar";
      await placeHands(at);
      await wait(400);
      await frames(6);
      if ((await lit()) === KEY) return KEY;
    }
    return lit();
  };
  const shot = (name) => process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `bar-trigger-${name}.png`) }).catch(() => {}) : null;

  const first = { on: await onKey(), says: await says(), joined: await joined() };
  await shot("on-the-key");
  await pull(1);
  await wait(200);
  await frames(3);
  await pull(0);
  const left = await until(async () => !(await joined()) && /^Join the room/.test((await says()) ?? ""), 10000);
  check('down and up on "Leave the room": they leave', first.on === KEY && /^Leave the room/.test(first.says ?? "") && first.joined && !!left, { first, says: await says(), joined: await joined() });

  await wait(800);
  // Joined, the bar has two keys more, and stands in the middle: another key comes under a hand that stays where it was.
  const said = () => ev(() => window.__said);
  await ev(() => { window.__said = []; window.__bitportalTest.controls.onSay((text) => window.__said.push(text)); });
  /** The trigger goes down on "Join the room", and the page itself joins while it is held. */
  const joinHeld = async () => {
    const began = { on: await onKey(), says: await says() };
    await pull(1);
    await wait(200);
    await frames(3);
    await ev(() => void window.__bitportalTest.controls.run("room-join"));
    const changed = await until(async () => (await joined()) && /^Leave the room/.test((await says()) ?? ""), 20000);
    await wait(800);
    return { ok: began.on === KEY && /^Join the room/.test(began.says ?? "") && !!changed, began };
  };
  const letGo = async () => { const n = (await said()).length; await pull(0); await wait(2500); await frames(3); return { joined: await joined(), says: await says(), said: (await said()).slice(n) }; };

  const second = await joinHeld();
  second.held = await lit();
  await shot("another-key");
  second.after = await letGo();
  // The microphone's key, pressed, asks for it or says why it stays off.
  check("down on \"Join the room\", let go where the microphone's key has come: nothing", second.ok && second.held === "bar:act:room-mic" && second.after.joined && /^Leave the room/.test(second.after.says ?? "") && !second.after.said.some((x) => /microphone/i.test(x)), second);

  const pullOnce = async () => { await pull(1); await wait(200); await frames(3); await pull(0); };
  const third = { on: await onKey(), says: await says() };
  await pullOnce();
  check("the next pull, down and up on \"Leave the room\", leaves", third.on === KEY && /^Leave the room/.test(third.says ?? "") && !!(await until(async () => !(await joined()), 10000)), { third, says: await says(), joined: await joined() });

  await wait(800);
  const fourth = await joinHeld();
  fourth.held = await follow();
  fourth.saysThen = await says();
  await shot("the-same-key");
  fourth.after = await letGo();
  check("down on \"Join the room\", the hand kept on it, let go as it says \"Leave the room\": nothing, they stay", fourth.ok && fourth.held === KEY && /^Leave the room/.test(fourth.saysThen ?? "") && fourth.after.joined, fourth);

  const last = { on: await onKey(), says: await says() };
  await pullOnce();
  check("and the pull after that leaves", last.on === KEY && /^Leave the room/.test(last.says ?? "") && !!(await until(async () => !(await joined()), 10000)), { last, says: await says(), joined: await joined() });
  check("still in the headset, and no error on the page", (await ev(() => window.__bitportalTest.state.xr)) === "presenting" && errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
