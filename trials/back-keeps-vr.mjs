// "Back" to the world they came from, pressed in the room in a headset, keeps VR (src/walk/main.ts, `goBack`): it goes
// the way a door in the room goes, with the check and its card in the chamber (src/walk/vr-airlock.ts). Until 2026-12-25
// it ended the headset session and opened the Airlock as a flat page.
//   - in BitBrowser (stood in: `window.nswp`), the first door ever: the card stands in VR, says what a first door says,
//     and names the world and its whole address. Its Back leaves them in the room, in VR, with "Back" still offered;
//     pressed again, they go straight through. The session is never ended, and no `/go/` page is opened;
//   - the same with the left hand's trigger on the card, and a door back that names a spot in the world;
//   - in a headset's own browser, which carries no session: what a door does there, the session held until the page moves;
//   - a link in the room's chat, pressed in the headset: the same way, always with its card (at a desk: chat-link.mjs);
//   - at a desk and on a phone: the Airlock as a page, asked for the same door, as before.
// What is made up: the headset (iwer), BitLogin's signer (nobody signed in), the relays (nothing to say) and the world
// (one of the starter set's, its own manifest vouching for it, a stand-in page). Where the world puts them back is the
// world's own (the kit's `createStay().cameBack`): this checks that it is asked for the same door, spot and headset.
//
//   npm run build && npm run trial -- trials/back-keeps-vr.mjs      (SHOTS=<folder> for pictures; DIST=<folder> for another build)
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
  console.error("back-keeps-vr: over fifteen minutes, stopped");
  process.exit(2);
}, 15 * 60 * 1000).unref();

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
const HOST = new URL(WORLD_URL).host;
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
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", ...(o.phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1100, height: 700 } }) });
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
  await ctx.addInitScript(([portal, noted]) => {
    try {
      if (location.origin !== portal) return;
      localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      localStorage.setItem("bitpulse.usage.v1", "off");
      localStorage.setItem("bitpulse.usage.words", "3");
      if (noted && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true }));
    } catch {}
  }, [PORTAL, !!o.noted]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const goAsked = [];
  const worldAsked = [];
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
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `back-keeps-vr-${name}.png`) }).catch(() => {}); };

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
    if (!at) return false;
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
  /** "Back", on the menu's bar, pressed with the trigger. */
  const pressBack = async () => {
    if (!(await menuUp())) return false;
    const key = await until(async () => {
      for (const k of [`bar:Back to ${HOST}`, "bar:Back"]) if (await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, k)) return k;
      return null;
    }, 20000);
    return key ? pressOnMenu(key).catch(() => false) : false;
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
  return { page, until, wait, ev, card, stands, shot, pressCard, pressBack, pressOnMenu, menuUp, portalFrame, arrived, done, ends, moves, goAsked, worldAsked, worldBefore, went, from, menu };
}

try {
  // ---- BitBrowser, the first door ever: the card in VR, its Back, and then straight through.
  {
    const name = "BitBrowser, right hand";
    const v = await visit({ name, headset: true, bitbrowser: true });
    check(`${name}: "Back" is pressed on the menu's bar`, await v.pressBack(), await v.menu().catch(() => null));
    const c = await v.until(async () => { const c = await v.card(); return c?.title && c.asking ? c : null; }, 30000);
    await v.shot("first-card");
    check(`${name}: the first-time card stands in VR, no /go/ page, the session not ended`, !!c && v.goAsked.length === 0 && v.ends.length === 0 && (await v.stands()).xr === "presenting", { c, go: v.goAsked, ends: v.ends.length, went: v.went.slice(v.from) });
    check(`${name}: the menu it was pressed on doesn't stand behind the card`, (await v.menu()).open === false, await v.menu().catch(() => null));
    check(`${name}: it names the world and its whole address`, c?.title === tag(WORLD, "title") && c?.address === new URL(WORLD_URL).href, { title: c?.title, address: c?.address });
    check(`${name}: Back on the card, pressed`, !!c && (await v.pressCard("button:back", "right")), c?.buttons);
    const stayed = await v.until(async () => { const s = await v.stands(); return s.vr === "back" && s.crossing === "none" && s.leaving === null ? s : null; }, 15000);
    check(`${name}: they stay in the room, in VR, the session never ended`, stayed?.xr === "presenting" && v.ends.length === 0 && v.worldAsked.length === v.worldBefore, stayed ?? (await v.stands().catch(() => null)));
    check(`${name}: "Back" is still there, and pressed again`, await v.pressBack(), await v.menu().catch(() => null));
    const to = arrivalSaid(await v.arrived());
    // Nobody moved: what stands there instead.
    if (!v.moves.length) { console.log(`     ${name}: still here: ${JSON.stringify({ stands: await v.stands().catch(() => null), card: await v.card().catch(() => null) })}`); await v.shot("second-press"); }
    const m = v.moves.at(-1);
    check(`${name}: straight through this time, the page moved while the session is held, never ended`, m?.presenting === true && m?.carried === true && m?.ends === 0 && v.goAsked.length === 0, { m, go: v.goAsked });
    check(`${name}: the world is told they come from a headset`, to?.immersive === true, to);
    // The offer of the way back ends as they take it, as at the Airlock's own page.
    await v.page.goto(`${PORTAL}/version.json`, { timeout: 60000 });
    check(`${name}: the way back is offered no more`, (await v.page.evaluate(() => sessionStorage.getItem("bitportal:who-door"))) === null, null);
    await v.done();
  }
  // ---- The left hand, and a door back that names a spot.
  {
    const name = "BitBrowser, left hand";
    const v = await visit({ name, headset: true, bitbrowser: true, spot: "garden" });
    await v.pressBack();
    const c = await v.until(async () => { const c = await v.card(); return c?.title && c.asking ? c : null; }, 30000);
    await v.shot("card-left");
    check(`${name}: Go on the card, pressed with the left trigger`, !!c && (await v.pressCard("button:go", "left")), c);
    const to = arrivalSaid(await v.arrived());
    const m = v.moves.at(-1);
    check(`${name}: on to the world, the session held and never ended, no /go/ page`, m?.presenting === true && m?.ends === 0 && v.goAsked.length === 0, { m, go: v.goAsked });
    check(`${name}: to the spot the door named, from a headset`, to?.immersive === true && to?.entry === "garden", to);
    await v.done();
  }
  // ---- A link someone wrote in the room's chat, pressed in the headset (src/walk/main.ts, `followLink`): the same way.
  // Someone else chose that door, so its card stands though this visitor goes straight through doors that check out.
  {
    const name = "a link in the chat";
    const v = await visit({ name, headset: true, bitbrowser: true, noted: true });
    // Joining gives the menu its chat, empty: nobody's line comes sooner.
    const chat = () => v.ev(() => { const c = window.__bitportalTest.controls.chat.view(); return { ready: c.ready, lines: c.lines.map((l) => l.text), panel: window.__bitportalTest.console.sheet?.state?.chat ?? null, tab: window.__bitportalTest.console.section }; });
    check(`${name}: the room is joined`, !!(await v.until(async () => (await chat()).ready, 60000)), await chat().catch(() => null));
    const up = await v.menuUp();
    // They came by a world's BitAgents row, so that tab is up. It fills the menu: no chat could stand beside it.
    check(`${name}: the menu is up, on its BitAgents tab`, up && (await chat()).tab === "agents", await chat().catch(() => null));
    const opened = await v.pressOnMenu("bar:Chat");
    check(`${name}: "Chat", pressed on the menu's bar, shows the chat`, opened && !!(await v.until(async () => (await chat()).panel === "room", 5000)), { opened, ...(await chat().catch(() => null)) });
    await v.ev((text) => window.__bitportalTest.controls.chat.add({ who: "Alex", text }), `Come and see ${WORLD_URL} with me`);
    const drawn = await v.until(() => v.ev(() => window.__bitportalTest.console.sheet?.whereIs("chat:link:0") ?? null), 8000);
    await v.shot("chat-link");
    check(`${name}: it is drawn as a link, and pressed`, !!drawn && (await v.pressOnMenu("chat:link:0")), await chat().catch(() => null));
    const c = await v.until(async () => { const c = await v.card(); return c?.title && c.asking ? c : null; }, 30000);
    await v.shot("chat-link-card");
    check(`${name}: the card stands in VR, naming its whole address, no /go/ page, the session not ended`, c?.address === new URL(WORLD_URL).href && v.goAsked.length === 0 && v.ends.length === 0 && (await v.stands()).xr === "presenting", { c, go: v.goAsked, ends: v.ends.length });
    check(`${name}: Go, pressed`, !!c && (await v.pressCard("button:go", "right")), c?.buttons);
    const to = arrivalSaid(await v.arrived());
    const m = v.moves.at(-1);
    check(`${name}: on to the world, the session held and never ended`, m?.presenting === true && m?.ends === 0 && to?.immersive === true && v.goAsked.length === 0, { m, to, go: v.goAsked });
    await v.done();
  }
  // ---- A headset's own browser: nothing carries a session, so the room holds it until the page moves, as at a door.
  {
    const name = "a headset's own browser";
    const v = await visit({ name, headset: true, noted: true });
    check(`${name}: "Back" is pressed`, await v.pressBack(), await v.menu().catch(() => null));
    const to = arrivalSaid(await v.arrived());
    const m = v.moves.at(-1);
    check(`${name}: what a door does there: checked in VR, the session held until the page moves, no /go/ page`, m?.presenting === true && m?.carried === false && m?.ends === 0 && v.goAsked.length === 0, { m, go: v.goAsked });
    check(`${name}: the world offers VR again (told they come from a headset)`, to?.immersive === true, to);
    await v.done();
  }
  // ---- At a desk and on a phone: the Airlock as a page, as before.
  for (const phone of [false, true]) {
    const name = phone ? "a phone" : "a desk";
    const v = await visit({ name, phone });
    const press = async (b) => {
      const at = await b.boundingBox();
      if (!at) return false;
      if (phone) await v.page.touchscreen.tap(at.x + at.width / 2, at.y + at.height / 2);
      else await v.page.mouse.click(at.x + at.width / 2, at.y + at.height / 2);
      return true;
    };
    const button = async (find) => v.until(async () => { for (const f of v.page.frames()) { const b = find(f).first(); if (await b.isVisible().catch(() => false)) return b; } return null; }, 20000);
    const back = await button((f) => f.getByRole("button", { name: `Back to ${HOST}` }));
    await v.shot(phone ? "phone" : "desk");
    check(`${name}: "Back to ${HOST}" is there, and pressed`, !!back && (await press(back)), null);
    const go = await v.until(() => v.went.slice(v.from).find((u) => u.startsWith(`${PORTAL}/go/#`)) ?? null, 30000);
    check(`${name}: the Airlock's page, for the same door, with no headset on it`, !!go && go.includes(`to=${encodeURIComponent(NADDR)}`) && !go.includes("xr=1") && !go.includes("who="), v.went.slice(v.from));
    const on = await button((f) => f.locator("#continue"));
    check(`${name}: the first-time card on it, and Continue, pressed`, !!on && !!(await button((f) => f.locator("#doors-note"))) && (await v.until(() => on.isEnabled(), 10000)) && (await press(on)), null);
    const to = arrivalSaid(await v.arrived());
    check(`${name}: on to the world`, !!to && !to.immersive, to);
    await v.done();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
