// The two other ways out of the room that used to end VR (src/walk/main.ts, `leaveHeld`; trials/back-keeps-vr.mjs has
// "Back"): the frame of their own home world, and "Go to ..., with your terminals" under Your computers.
//   - the home world's frame, pointed at and pressed: the first-time card in VR, Go, and on with the session never ended;
//   - a world they are building, at an https address: always its card, saying whose terminals it may open; Back stays;
//     Go signs leave for that world alone, puts it on that world's address, and moves with the session never ended;
//   - the same at an address on this device, where nothing can be checked: still the card, then on;
//   - on a headset by itself (its browser says Android), that address leads nowhere: the card says so before they leave.
// At no time is a `/go/` page opened, and the leave for terminals is on no address but the world's own.
// What is made up: the headset (iwer), BitLogin's signer (it says the visitor is signed in), the key that signs for the
// terminals (the room's own test identity), the relays (nothing to say) and the worlds (stand-in pages).
//
//   npm run build && npm run trial -- trials/home-keeps-vr.mjs      (SHOTS=<folder> for pictures)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist");
const SHOTS = process.env.SHOTS;
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const IWER = readFileSync(join(NSWP, "node_modules", "iwer", "build", "iwer.min.js"), "utf8");
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const WORLD = STARTER.worlds.find((e) => tag(e, "d") === "tour");
if (!WORLD) throw new Error("The starter set has no tour world");
const WORLD_URL = tag(WORLD, "r");
const WORLD_ORIGIN = new URL(WORLD_URL).origin;
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
const { nip19 } = await import(`${NSWP}/node_modules/nostr-tools/lib/esm/index.js`);
/** The world by its address on Nostr, as its own page names itself to the kit (`naddr`, with its URL). */
const NADDR = nip19.naddrEncode({ kind: WORLD.kind, pubkey: WORLD.pubkey, identifier: tag(WORLD, "d") });
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("home-keeps-vr: over fifteen minutes, stopped");
  process.exit(2);
}, 15 * 60 * 1000).unref();

/** BitLogin's hidden signer, stood in: the visitor is signed in, as the key that made the stand-in home world. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), unlocked: true, taken: true, pubkey: ${JSON.stringify(WORLD.pubkey)}, permissions: d.permissions ?? { sign: [], read: [], appData: [], proofs: [], peers: [] }, until: 0 });
});
say({ t: "ready" });
</script>`;
const HOST = new URL(WORLD_URL).host;
/** What the visitor is building: one at its own https address (with no manifest), one on this device. */
const { readBrought } = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const { getPublicKey } = await import(`${NSWP}/node_modules/nostr-tools/lib/esm/index.js`);
const KEY = Array.from({ length: 32 }, (_, i) => i + 1);
const OWNER = getPublicKey(Uint8Array.from(KEY));
const COMPUTER = { pubkey: getPublicKey(Uint8Array.from(KEY, (n) => n + 40)), name: "Workbench", owner: OWNER, relays: [], addedAt: 1766000000 };
const mine = (url, name) => ({ url, origin: new URL(url).origin, name, computer: COMPUTER.pubkey, owner: OWNER, addedAt: 1766000000 });
const SITE_WORLD = mine("https://my-own-world.example/build", "Glasshouse");
const HERE_WORLD = mine("http://127.0.0.1:5173/", "Shed");
const HOME = { url: WORLD_URL, origin: WORLD_ORIGIN, owner: WORLD.pubkey, d: tag(WORLD, "d"), title: tag(WORLD, "title"), chosenAt: 1 };
/** What the kit's "BitAgents · opens in your room" row asks for (core `buildAirlockUrl(..., { who: "agents" })`), written out. */
const rowLink = (o) => `${PORTAL}/go/#to=${encodeURIComponent(NADDR)}&url=${encodeURIComponent(WORLD_URL)}${o.spot ? `&entry=${o.spot}` : ""}&who=agents${o.headset ? "&xr=1" : ""}`;
const worldPage = (o) => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>stand-in world</title>
<button id="agents" style="position:fixed;left:40px;top:40px;width:300px;height:80px">BitAgents · opens in your room</button>
<script>document.getElementById("agents").addEventListener("click", () => location.assign(${JSON.stringify(rowLink(o))}));</script>`;
/** What a world is told as they arrive: the payload after `#nswp=`. */
const arrivalSaid = (to) => { try { return JSON.parse(Buffer.from(new URLSearchParams(new URL(to).hash.slice(1)).get("nswp") ?? "", "base64url").toString("utf8")); } catch { return null; } };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** From the world to their room by its row: a page with everything the checks read. `o`: headset, bitbrowser, phone, noted, spot. */
async function visit(o) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", ...(o.agent ? { userAgent: o.agent } : {}), ...(o.phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1100, height: 700 } }) });
  /** How often a headset session was ended, by whomever. */
  const ends = [];
  await ctx.exposeFunction("__trialEnded", () => void ends.push(Date.now()));
  /** How the room stood as it moved on (its test aid's `state.moved`). */
  const moves = [];
  await ctx.exposeFunction("__trialMoved", (m) => void moves.push({ ...m, ends: ends.length }));
  if (o.headset) await ctx.addInitScript(`if (location.origin === ${JSON.stringify(PORTAL)} && location.pathname.startsWith("/walk/")) {
${IWER};
window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false });
window.__xr.installRuntime({ forceInstall: true });
{ const end = XRSession.prototype.end; XRSession.prototype.end = function () { window.__trialEnded(); return end.call(this); }; }
}`);
  if (o.bitbrowser) await ctx.addInitScript(() => { window.nswp = { navigate: () => {} }; });
  await ctx.addInitScript(([portal, noted, home, computers, worlds]) => {
    try {
      if (location.origin !== portal) return;
      localStorage.setItem("bitportal:home", JSON.stringify(home));
      localStorage.setItem("bitportal:computers", JSON.stringify(computers));
      localStorage.setItem("bitportal:my-worlds", JSON.stringify(worlds));
      localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      localStorage.setItem("bitpulse.usage.v1", "off");
      localStorage.setItem("bitpulse.usage.words", "3");
      if (noted && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true }));
    } catch {}
  }, [PORTAL, !!o.noted, HOME, [COMPUTER], [SITE_WORLD, HERE_WORLD]]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const goAsked = [];
  const worldAsked = [];
  const ownAsked = [];
  await ctx.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SITE_WORLD.origin || url.origin === HERE_WORLD.origin) {
      if (req.resourceType() !== "document") return route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
      ownAsked.push(req.url());
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>a world being built</title>" });
    }
    if (url.origin !== WORLD_ORIGIN) return route.abort();
    if (url.pathname === "/.well-known/nswp.json") {
      const worlds = worldsAt(url.origin);
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
    }
    if (req.resourceType() !== "document") return route.fulfill({ status: 404, body: "" });
    worldAsked.push(req.url());
    return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: worldPage(o) });
  });
  const page = await ctx.newPage();
  // Where every page and frame went, fragment and all (a route never sees the fragment).
  const went = [];
  page.on("framenavigated", (f) => went.push(f.url()));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const portalFrame = (path) => page.frames().find((f) => { try { const u = new URL(f.url()); return u.origin === PORTAL && u.pathname.startsWith(path); } catch { return false; } }) ?? null;
  /** Ask the room. A page on its way out answers nothing, so an asking has an end. */
  const ev = async (fn, a) => {
    const r = portalFrame("/walk/");
    if (!r) throw new Error("no room");
    const asked = r.evaluate(fn, a);
    asked.catch(() => {});
    return Promise.race([asked, wait(10000).then(() => { throw new Error("the room didn't answer"); })]);
  };
  const menu = () => ev(() => window.__bitportalTest.console.describe());
  const card = () => ev(() => window.__bitportalTest.card.read());
  const stands = () => ev(() => ({ xr: window.__bitportalTest.state.xr, leaving: window.__bitportalTest.state.leaving, crossing: window.__bitportalTest.crossing(), vr: window.__bitportalTest.state.vrAirlock ?? null }));
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `home-keeps-vr-${name}.png`) }).catch(() => {}); };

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
  /** A button on the chamber's card, pointed at by both hands and pressed with one hand's trigger, once its guard has let go. */
  const pressCard = async (target, hand) => {
    await until(async () => { const c = await card(); return c && c.asking && !c.guarded; }, 10000);
    const at = await ev((t) => window.__bitportalTest.card.whereIs(t), target);
    return at ? pressAt(at, hand) : false;
  };
  /** Both hands pointed at a place, and one hand's trigger pressed. */
  const pressAt = async (at, hand) => {
    await ev((at) => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      let cam = null;
      top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
      const rig = cam.parent;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      for (const [side, dx] of [["left", -0.12], ["right", 0.12]]) {
        const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
        const v = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2])).sub(a).normalize();
        const w = 1 - v.z;
        const len = Math.hypot(v.y, v.x, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = v.y / len; ctl.quaternion.y = -v.x / len; ctl.quaternion.z = 0; ctl.quaternion.w = w / len;
      }
    }, at);
    await wait(400);
    // Pressed and let go by the page itself: the press may send it away, and then it answers nothing.
    await ev((hand) => {
      const trigger = (v) => window.__bitportalTest.device.controllers[hand].updateButtonValue("trigger", v);
      trigger(1);
      setTimeout(() => trigger(0), 150);
    }, hand);
    await wait(450);
    return true;
  };
  /** The frame of their home world: stood before, pointed at and pressed. */
  const pressHome = async () => {
    const find = () => ev((say) => window.__bitportalTest.pressables().find((p) => p.say === say) ?? null, `Go to ${HOME.title}, your home world.`);
    const p = await until(find, 20000);
    if (!p) return false;
    await ev((p) => window.__bitportalTest.teleport(p.at[0] + p.facing[0] * 1.6, p.at[2] + p.facing[2] * 1.6), p);
    await wait(600);
    const now = await find();
    return now ? pressAt(now.at, "right") : false;
  };
  /** The row of a world they are building, on the menu, under Panels: scrolled to if it is further down, and pressed. */
  const pressRow = async (name) => {
    const label = `Go to ${name}, with your terminals`;
    await ev((key) => void window.__bitportalTest.computers.useTestIdentity(Uint8Array.from(key)), KEY);
    await placeHands(null);
    await until(() => ev(() => window.__bitportalTest.console.sheet?.whereIs("Menu") ?? null), 15000);
    await pressOnMenu("Menu").catch(() => false);
    // The menu opened on the tab, as a row elsewhere opens it (`controls.signal`): which tab shows is not what is tried here.
    // In front of them: with the hands down it would wait at the wrist (kit 0.187.0).
    await ev(() => { window.__bitportalTest.console.setOpen(true, "here"); window.__bitportalTest.controls.signal("show:panels"); });
    await wait(600);
    for (let n = 0; n < 25; n++) {
      const at = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
      if (at) return pressOnMenu(label);
      const any = await ev(() => window.__bitportalTest.console.sheet?.whereIs("bar:Menu") ?? null);
      if (any && n === 0) await placeHands([any[0], any[1] + 0.12, any[2]]);
      await ev(() => window.__bitportalTest.device.controllers.right.updateAxes("thumbstick", 0, 1));
      await wait(200);
      await ev(() => window.__bitportalTest.device.controllers.right.updateAxes("thumbstick", 0, 0));
      await wait(150);
    }
    return false;
  };
  const watchMove = () => ev(() => {
    const s = window.__bitportalTest.state;
    let moved = s.moved;
    Object.defineProperty(s, "moved", { configurable: true, get: () => moved, set: (v) => { moved = v; window.__trialMoved({ xr: s.xr, ...v }); } });
  });

  // ---- From the world to the room, by a real press on its row.
  await page.goto(WORLD_URL, { timeout: 60000 });
  const box = await page.locator("#agents").boundingBox();
  if (o.phone) await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  else await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  const ready = await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  check(`${o.name}: in their room, with the way back kept`, !!ready && (await until(() => ev(() => window.__bitportalTest.state.whoDoor), 10000)) === HOST, went);
  if (o.headset) {
    await ev(() => { window.__bitportalTest.device = window.__xr; });
    const inVr = () => ev(() => window.__bitportalTest.state.xr === "presenting");
    if (!(await until(inVr, 20000))) {
      // Where a session isn't had on arriving, by the button they would press.
      console.log(`     ${o.name}: no session on arriving, so Enter VR is pressed`);
      for (const f of page.frames()) for (const b of [f.getByRole("button", { name: /VR/ }).first(), f.locator("#nswp-enter-vr")]) {
        if (await inVr().catch(() => false)) break;
        const at = await b.boundingBox().catch(() => null);
        if (at) { await page.mouse.click(at.x + at.width / 2, at.y + at.height / 2); await wait(1500); }
      }
    }
    check(`${o.name}: in VR`, await until(inVr, 20000), await stands().catch(() => null));
    ends.length = 0;
    await watchMove();
  }
  goAsked.length = 0;
  const from = went.length;
  const worldBefore = worldAsked.length;
  /** The world's address as it was gone to, once it has been. */
  const arrived = async () => {
    await until(() => worldAsked.length > worldBefore, 30000);
    return (await until(() => went.slice(from).find((u) => u.startsWith(WORLD_ORIGIN) && u.includes("nswp=")), 15000)) ?? moves.at(-1)?.to ?? null;
  };
  const done = async () => {
    check(`${o.name}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  };
  return { page, until, wait, ev, card, stands, shot, pressCard, pressHome, pressRow, ownAsked, portalFrame, arrived, done, ends, moves, goAsked, worldAsked, worldBefore, went, from, menu };
}

/** Leave for terminals, wherever it shows in an address: read as the world itself reads it. */
const broughtOn = (to, origin) => { try { const t = new URLSearchParams(new URL(to).hash.slice(1)).get("nswp-bring"); return t ? readBrought(t, origin) : null; } catch { return null; } };
const asking = (v) => v.until(async () => { const c = await v.card(); return c?.title && c.asking ? c : null; }, 40000);
const held = async (v) => (await v.stands()).xr === "presenting" && v.ends.length === 0 && v.goAsked.length === 0;
const gone = (v, m) => m?.presenting === true && m?.carried === true && m?.ends === 0 && v.goAsked.length === 0;

try {
  // ---- Their own home world, by its frame.
  {
    const name = "the home world";
    const v = await visit({ name, headset: true, bitbrowser: true });
    check(`${name}: its frame is pressed`, await v.pressHome(), null);
    const c = await asking(v);
    await v.shot("home");
    check(`${name}: the first-time card stands in VR, naming it and its whole address, no /go/ page, the session not ended`, !!c && c.title === HOME.title && c.address === new URL(WORLD_URL).href && (await held(v)), { c, go: v.goAsked, ends: v.ends.length });
    check(`${name}: Go, pressed`, !!c && (await v.pressCard("button:go", "right")), null);
    const to = arrivalSaid(await v.arrived());
    check(`${name}: on to it, the session held and never ended, told they come from a headset`, gone(v, v.moves.at(-1)) && to?.immersive === true, { m: v.moves.at(-1), to, go: v.goAsked });
    await v.done();
  }
  // ---- A world they are building, at its own address: Back first, then Go.
  // ---- And one on this device, where nothing can be checked.
  for (const world of [SITE_WORLD, HERE_WORLD]) {
    const name = `building, at ${world.origin}`;
    const v = await visit({ name, headset: true, bitbrowser: true, noted: true });
    check(`${name}: its row on the menu is pressed`, await v.pressRow(world.name), await v.menu().catch(() => null));
    const c = await asking(v);
    await v.shot(world === SITE_WORLD ? "building" : "building-here");
    check(`${name}: its card stands in VR, with its name, its whole address and whose terminals`, !!c && c.title === world.name && c.address === world.url && JSON.stringify(c).includes("Workbench") && (await held(v)), { c, go: v.goAsked, ends: v.ends.length });
    check(`${name}: nothing was signed or sent before Go`, v.ownAsked.length === 0 && !v.went.slice(v.from).some((u) => u.includes("nswp-bring")), v.went.slice(v.from));
    if (world === SITE_WORLD) {
      check(`${name}: Back, pressed with the left hand`, !!c && (await v.pressCard("button:back", "left")), null);
      check(`${name}: they stay in the room, in VR`, !!(await v.until(async () => { const s = await v.stands(); return s.crossing === "none" && s.leaving === null && s.xr === "presenting"; }, 15000)) && v.ends.length === 0 && v.ownAsked.length === 0, await v.stands().catch(() => null));
      check(`${name}: the row again`, await v.pressRow(world.name), await v.menu().catch(() => null));
      await asking(v);
    }
    check(`${name}: Go, pressed`, await v.pressCard("button:go", "right"), await v.card().catch(() => null));
    await v.until(() => v.ownAsked.length > 0, 30000);
    const m = v.moves.at(-1);
    const b = broughtOn(m?.to, world.origin);
    check(`${name}: on to it, the session held and never ended`, gone(v, m) && v.ownAsked.length > 0, { m: m && { ...m, to: m.to?.slice(0, 60) }, go: v.goAsked });
    check(`${name}: with leave for its own address and that computer, from a headset`, b?.bridge === COMPUTER.pubkey && b?.immersive === true && broughtOn(m?.to, "https://someone-else.example") === null, b && { bridge: b.bridge, immersive: b.immersive });
    check(`${name}: and on no address but the world's own`, !v.went.some((u) => u.includes("nswp-bring") && new URL(u).origin !== world.origin) && !v.goAsked.length, null);
    await v.done();
  }
  // ---- A headset by itself: an address on "this computer" is said to lead nowhere, before they leave.
  {
    const name = "a headset by itself";
    const v = await visit({ name, headset: true, noted: true, agent: "Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/40.0 Chrome/138.0.0.0 VR Safari/537.36" });
    check(`${name}: the row of the world on this device is pressed`, await v.pressRow(HERE_WORLD.name), await v.menu().catch(() => null));
    const c = await asking(v);
    await v.shot("headset-alone");
    check(`${name}: the card says so, still in VR`, JSON.stringify(c ?? "").includes("the device you are on") && (await held(v)), c);
    check(`${name}: Back, pressed, and they are still in VR`, !!c && (await v.pressCard("button:back", "right")) && !!(await v.until(async () => { const s = await v.stands(); return s.leaving === null && s.xr === "presenting"; }, 15000)) && v.ends.length === 0, await v.stands().catch(() => null));
    await v.done();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
