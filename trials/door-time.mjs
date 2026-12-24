// How long a visitor waits at a door, counted (src/shared/tell-outcome.ts, `tellDoorTime`): from their press on it in the
// room until they set off for the world, as a step of time and the kind of device, sent by the page that keeps the screen.
//   - at a desk as it starts, the mouse held: a click on the door opens nothing and counts nothing; walked into with W and
//     gone straight through: one, no quicker than the world's site answered, and nothing more in it;
//   - at a desk the casual way, where a click opens a door: one as well;
//   - the first door ever, which stops at the card: none, however long the card is read, though the crossing is counted;
//   - a door page come to by a link, with no press in the room: none, though it goes straight through;
//   - somebody who switched counting off: nothing at all;
//   - in the made-up headset, by the trigger, a door gone straight through in the crossing chamber: one.
//
//   npm run build && npm run trial -- trials/door-time.mjs
//
// Real: this checkout's build under its built rules, BitPulse's script in it, a real Chrome, the click, the key, the trigger. Made
// up: the collector (it only writes down what it is sent), the relays, the saved doors, the worlds' sites (0.8 seconds
// to answer), BitLogin (a blank page), the headset (iwer), and where the visitor stands (the room's test aid).
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const COLLECTOR = "https://collect.relay.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const SITE_MS = 800;
/** The steps a wait of over 0.8 seconds can be. */
const STEPS = ["300ms-1s", "1-3s", "3-8s", "over-8s"];
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const idOf = (e) => `${e.kind}:${e.pubkey}:${tag(e, "d")}`;
const originOf = (e) => new URL(tag(e, "r")).origin;
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];
const SAVED = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d")));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("door-time: over nine minutes, stopped"); process.exit(2); }, 9 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (to, { noted = true, off = false, casual = false } = {}) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const kept = {
    "bitpulse.usage.words": "3",
    // The casual way at a desk, as a visitor who chose it has it kept: a click opens a door. A desk starts the other way.
    ...(casual ? { "bitportal:fps": "0" } : {}),
    ...(off ? { "bitpulse.usage.v1": "off" } : {}),
    "bitportal:settings": JSON.stringify({ doors: "through", ...(noted ? { doorsNoted: true } : {}) }),
    "bitportal:saved": JSON.stringify(SAVED.map((event, slot) => ({ id: idOf(event), event, savedAt: 1, slot }))),
  };
  await ctx.addInitScript((kept) => {
    try {
      if (location.origin === "https://portal.bitblocks.network" && window === window.top && !localStorage.getItem("bitportal:saved")) for (const [k, v] of Object.entries(kept)) localStorage.setItem(k, v);
    } catch {}
  }, kept);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const sent = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === COLLECTOR) {
      sent.push(JSON.parse(req.postData() ?? "null"));
      return route.fulfill({ status: 204, headers: { "access-control-allow-origin": PORTAL } });
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = STARTER.worlds.filter((e) => originOf(e) === url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      await new Promise((r) => setTimeout(r, SITE_MS));
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])) };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) }).catch(() => {});
    }
    if (worlds.length && req.resourceType() === "document") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    return worlds.length ? route.fulfill({ status: 404, body: "" }) : route.abort();
  });
  const page = await ctx.newPage();
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(100); } };
  const at = (path) => page.frames().find((f) => { try { const u = new URL(f.url()); return u.origin === PORTAL && u.pathname.startsWith(path); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => at("/walk/"))).evaluate(fn, a);
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(to)}`, { timeout: 120000 });
  /** In the room, 1.6 m in front of the first saved door and facing it, with nothing over the room. */
  const standAtDoor = async () => {
    await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.doors().length > 0), 90000);
    const door = (await ev(() => window.__bitportalTest.doors())).find((d) => SAVED.some((e) => idOf(e) === d.id));
    if (!door) return null;
    // The pointer in the middle first: before the mouse is held, a move turns the view.
    await page.mouse.move(640, 400);
    await wait(300);
    const [x, , z] = door.position;
    const len = Math.hypot(x, z) || 1;
    const [sx, sz] = [x - (x / len) * 1.6, z - (z / len) * 1.6];
    await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [sx, sz, (Math.atan2(-(x - sx), -(z - sz)) * 180) / Math.PI]);
    await until(() => ev(() => window.__bitportalTest.crossing() === "none"), 20000);
    await wait(1000);
    return door;
  };
  const counted = (name) => sent.filter((b) => b?.count === name);
  /** In a world: the frame, or the whole page, is on one of the worlds' sites. */
  const inWorld = () => until(() => page.frames().some((f) => { try { return SAVED.some((e) => originOf(e) === new URL(f.url()).origin); } catch { return false; } }), 40000);
  return { ctx, page, ev, until, wait, at, sent, counted, standAtDoor, inWorld };
};
const one = (v) => v.counted("door-time").length === 1 && STEPS.includes(v.counted("door-time")[0].a) && Object.keys(v.counted("door-time")[0]).sort().join() === "a,app,b,count,v";
const frames = (v) => v.page.frames().map((f) => f.url().slice(0, 90));
/** Where they stand in the room and what it says, for a check that failed; null once they have left it. */
const room = (v) => v.at("/walk/")?.evaluate(() => { const t = window.__bitportalTest; return { where: t.where(), crossing: t.crossing(), atDoor: t.state.atDoor ?? null, said: t.state.said ?? null, held: !!document.pointerLockElement }; }).catch(() => null) ?? null;
const counts = async (v, how) => {
  await v.wait(1500);
  console.log(`     sent: ${JSON.stringify(v.counted("door-time"))}`);
  check(`${how}: one wait is counted, over 0.8 seconds, on a desktop, and nothing else in it`, one(v) && v.counted("door-time")[0].b === "desktop", v.sent);
  check(`${how}: beside the crossing, as before`, v.counted("crossing").length === 1 && v.counted("crossing")[0].b === "went", v.sent);
};

try {
  const desk = await visit("/walk/");
  check("at a desk: in front of a saved door", !!(await desk.standAtDoor()));
  await desk.page.mouse.click(640, 400);
  await desk.wait(2000);
  check("with the mouse held, a click on it opens nothing and counts no wait", !!desk.at("/walk/") && (await desk.ev(() => window.__bitportalTest.crossing())) === "none" && desk.counted("door-time").length === 0, { frames: frames(desk), sent: desk.sent });
  await desk.page.keyboard.down("w");
  const walked = await desk.inWorld();
  await desk.page.keyboard.up("w");
  check("walked into with W, they go straight through to the world", !!walked, { frames: frames(desk), room: await room(desk) });
  await counts(desk, "walked into");
  await desk.ctx.close();

  const click = await visit("/walk/", { casual: true });
  check("the casual way: in front of a saved door", !!(await click.standAtDoor()));
  await click.page.mouse.click(640, 400);
  check("clicked, they go straight through to the world", !!(await click.inWorld()), { frames: frames(click), room: await room(click) });
  await counts(click, "clicked");
  await click.ctx.close();

  const first = await visit("/walk/", { noted: false, casual: true });
  await first.standAtDoor();
  await first.page.mouse.click(640, 400);
  const go = await first.until(async () => { const f = first.at("/go/"); const b = f?.locator("#continue"); return (await b?.isVisible()) ? b : null; }, 30000);
  check("the first door ever: the card is shown", !!go);
  await first.wait(1500);
  const box = await go?.boundingBox();
  if (box) await first.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  check("and its button takes them there", !!(await first.inWorld()));
  await first.wait(1500);
  check("that crossing is counted, and no wait", first.counted("crossing").length === 1 && first.counted("door-time").length === 0, first.sent);
  await first.ctx.close();

  const e = SAVED[0];
  const door = new URL(core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: e.kind, pubkey: e.pubkey, identifier: tag(e, "d"), relays: [] }), url: tag(e, "r") }, {}));
  const link = await visit(door.pathname + door.search + door.hash);
  check("come to by a link: they go straight through", !!(await link.inWorld()));
  await link.wait(1500);
  check("that crossing is counted, and no wait: nobody pressed a door here", link.counted("crossing").length === 1 && link.counted("door-time").length === 0, link.sent);
  await link.ctx.close();

  const off = await visit("/walk/", { off: true, casual: true });
  await off.standAtDoor();
  await off.page.mouse.click(640, 400);
  check("somebody who switched counting off goes through as well", !!(await off.inWorld()));
  await off.wait(1500);
  check("and nothing at all is sent", off.sent.length === 0, off.sent);
  await off.ctx.close();

  const vr = await visit("/walk/?xr=emulate");
  await vr.until(() => vr.ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  await vr.until(async () => {
    for (const f of vr.page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await vr.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  });
  check("in the made-up headset: presenting", !!(await vr.until(() => vr.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));
  const ahead = await vr.standAtDoor();
  // Both controllers just below the eyes, pointed at the door; then the right one's trigger.
  if (ahead) await vr.ev((at) => {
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
      const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
      const v = b.clone().sub(a).normalize();
      const w = 1 - v.z;
      const len = Math.hypot(v.y, -v.x, w) || 1;
      const ctl = h.device.controllers[side];
      Object.assign(ctl.position, { x: a.x, y: a.y, z: a.z });
      Object.assign(ctl.quaternion, { x: v.y / len, y: -v.x / len, z: 0, w: w / len });
    }
  }, [ahead.position[0], 1.3, ahead.position[2]]);
  // The arrival's line hangs before the door for up to ten seconds, and would take the press.
  await vr.wait(12000);
  await vr.ev(() => { const t = (v) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", v); t(1); setTimeout(() => t(0), 150); });
  await vr.until(() => vr.counted("crossing").length, 40000);
  await vr.wait(1500);
  console.log(`     sent: ${JSON.stringify(vr.counted("door-time"))}`);
  check("by the trigger: one wait is counted, over 0.8 seconds", one(vr), vr.sent);
  check("beside the crossing, from the headset", vr.counted("crossing").length === 1 && vr.counted("crossing")[0].a === "headset" && vr.counted("crossing")[0].b === "went", vr.sent);
  await vr.ctx.close();
} catch (e) {
  check("ran to the end", false, String(e).slice(0, 600));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
