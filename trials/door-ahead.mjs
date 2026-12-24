// A door's check begun as the visitor stands at it, in the made-up headset (src/shared/door-ahead.ts), and what it saves:
// the time from the trigger until the room moves to the world, where the world's site takes 0.8 seconds to answer.
//   - passing a door for a moment, or walking slowly past it, asks its site nothing;
//   - standing at it asks once, with no referrer, and stepping away and back asks nothing more;
//   - pressing it then leaves with nothing more asked of the site, and sooner than a door pressed at once;
//   - at a desk, standing at a door asks nothing.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, a real Chrome, the trigger.
// Made up: the relays (nothing to say), the saved doors, the worlds' sites, the headset (iwer), and where the visitor
// stands (the room's test aid). The times are this machine's, not a Quest's: the difference between the two is what counts.
//
//   npm run build && npm run trial -- trials/door-ahead.mjs
//
// BEFORE=1 with DOOR_AHEAD_DIST=<a build without it> only measures, for the same figures of the build before.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DOOR_AHEAD_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const BEFORE = process.env.BEFORE === "1";
const ROUNDS = Number(process.env.ROUNDS ?? 3);
const SITE_MS = 800;
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const idOf = (e) => `${e.kind}:${e.pubkey}:${tag(e, "d")}`;
const originOf = (e) => new URL(tag(e, "r")).origin;
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("door-ahead: over nine minutes, stopped: something waited with no end"); process.exit(2); }, 9 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** One visit with nothing kept but the saved doors: its page, what each world's site was asked for, and how it is driven. */
const visit = async () => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => { window.nswp = { navigate: () => {} }; });
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: idOf(event), event, savedAt: 1, slot }));
  await ctx.addInitScript((saved) => {
    try {
      if (location.origin !== "https://portal.bitblocks.network" || localStorage.getItem("bitportal:saved")) return;
      localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true }));
      localStorage.setItem("bitportal:saved", saved);
    } catch {}
  }, JSON.stringify(saved));
  const left = [];
  await ctx.exposeFunction("__trialLeft", (ms) => void left.push(ms));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  /** Every asking of a world's site for its manifest: which site, and the page it says it comes from. */
  const asked = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = STARTER.worlds.filter((e) => originOf(e) === url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      asked.push({ site: url.origin, from: req.headers().referer ?? null });
      await new Promise((r) => setTimeout(r, SITE_MS));
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) }).catch(() => {});
    }
    if (worlds.length && req.resourceType() === "document") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    return worlds.length ? route.fulfill({ status: 404, body: "" }) : route.abort();
  });
  const page = await ctx.newPage();
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(100); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 15000)).evaluate(fn, a);
  /** The room, in the made-up headset, presenting: by a real press on Enter VR. */
  const intoVr = async (address) => {
    await page.goto(address, { timeout: 120000 });
    await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.doors().length > 0), 90000);
    const pressEnter = async () => {
      for (const f of page.frames()) {
        for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
      }
      return false;
    };
    await until(() => pressEnter(), 15000);
    return !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000));
  };
  /** Both controllers just below the eyes, pointed at a place in the world. */
  const point = async (at) => {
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
        const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
        const v = b.clone().sub(a).normalize();
        const vq = { x: v.y, y: -v.x, z: 0 };
        const w = 1 - v.z;
        const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = vq.x / len; ctl.quaternion.y = vq.y / len; ctl.quaternion.z = vq.z / len; ctl.quaternion.w = w / len;
      }
    }, at);
    await wait(400);
  };
  const askedOf = (door) => asked.filter((x) => x.site === door.site);
  /** The saved doors on the walls, by site, no two of one site. */
  const doorsHere = async () => {
    const seen = new Set();
    const here = await ev(() => window.__bitportalTest.doors());
    return here.map((d) => ({ ...d, site: STARTER.worlds.filter((e) => idOf(e) === d.id).map(originOf)[0] })).filter((d) => d.site && !seen.has(d.site) && seen.add(d.site));
  };
  /** 1.6 m in front of a door, facing it. */
  const before = (door) => {
    const [x, , z] = door.position;
    const len = Math.hypot(x, z) || 1;
    const [sx, sz] = [x - (x / len) * 1.6, z - (z / len) * 1.6];
    return [sx, sz, (Math.atan2(-(x - sx), -(z - sz)) * 180) / Math.PI];
  };
  const stand = (door) => ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, before(door));
  /** The trigger on a door, and how long until the room moves to the world (said by the room itself as it moves). */
  const press = async (door) => {
    left.length = 0;
    await ev(() => {
      const t = window.__bitportalTest;
      let moved = t.state.moved;
      Object.defineProperty(t.state, "moved", { configurable: true, get: () => moved, set: (v) => { moved = v; window.__trialLeft(Math.round(performance.now() - window.__pressedAt)); } });
    });
    await point([door.position[0], 1.3, door.position[2]]);
    await ev(() => {
      const trigger = (v) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", v);
      window.__pressedAt = performance.now();
      trigger(1);
      setTimeout(() => trigger(0), 150);
    });
    return until(() => left[0] ?? null, 30000);
  };
  return { ctx, page, ev, until, wait, asked, askedOf, intoVr, doorsHere, before, stand, press, stood: () => ev(() => window.__bitportalTest.state.atDoor) };
};

const middle = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const times = { "at once": [], "after standing there": [] };
try {
  if (!BEFORE) {
    const v = await visit();
    check("Enter VR, by a real press: presenting in the made-up headset", await v.intoVr(`${PORTAL}/walk/?xr=emulate`));
    const doors = await v.doorsHere();
    await v.stand(doors[0]);
    await v.wait(1500);
    const passed = doors.find((d) => d !== doors[0] && !v.askedOf(d).length);
    check("two doors to different sites are on the walls", !!passed, doors);
    // There and back within the page itself, so nothing outside it stretches the moment.
    await v.ev(([there, back]) => { const t = window.__bitportalTest; t.teleport(there[0], there[1]); setTimeout(() => t.teleport(back[0], back[1]), 200); }, [v.before(passed), v.before(doors[0])]);
    await v.wait(2500);
    check("passing a door for a moment asks its site nothing", v.askedOf(passed).length === 0, v.asked);
    // And walked past in front of it, two metres in about two seconds: at that door all the while, and never still.
    const along = await v.ev(([x, z, a]) => new Promise((done) => {
      const t = window.__bitportalTest;
      const [ux, uz] = [Math.cos((a * Math.PI) / 180), -Math.sin((a * Math.PI) / 180)];
      const from = performance.now();
      let at = 0;
      const step = () => {
        const s = (performance.now() - from) / 1000;
        if (s > 2) { t.teleport(0, 0); return done(at); }
        t.teleport(x + ux * (s - 1), z + uz * (s - 1));
        if (t.state.atDoor) at++;
        setTimeout(step, 30);
      };
      step();
    }), v.before(passed));
    await v.wait(2500);
    check("walking slowly past a door asks its site nothing", along > 10 && v.askedOf(passed).length === 0, { along, asked: v.asked });
    await v.stand(passed);
    await v.until(() => v.askedOf(passed).length, 5000);
    check("standing at it asks its site, with no referrer", (await v.stood()) === passed.id && v.askedOf(passed).length === 1 && v.askedOf(passed)[0].from === null, { stood: await v.stood(), asked: v.asked });
    for (let n = 0; n < 3; n++) { await v.stand(doors[0]); await v.wait(900); await v.stand(passed); await v.wait(900); }
    check("stepping away and back three times asks nothing more", v.askedOf(passed).length === 1, v.askedOf(passed));
    const ms = await v.press(passed);
    check("pressing it leaves for the world, still with one asking of its site", ms !== null && v.askedOf(passed).length === 1, { ms, asked: v.askedOf(passed) });
    await v.ctx.close();

    const desk = await visit();
    await desk.page.goto(`${PORTAL}/walk/?plain=1`, { timeout: 120000 });
    await desk.until(() => desk.ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.doors().length > 0), 90000);
    const [first] = await desk.doorsHere();
    await desk.stand(first);
    const stood = await desk.until(async () => (await desk.stood()) === first.id, 5000);
    await desk.wait(2500);
    check("at a desk, standing at a door asks its site nothing", stood && desk.askedOf(first).length === 0, { stood, asked: desk.asked });
    await desk.ctx.close();
  }
  for (let n = 1; n <= ROUNDS; n++)
    for (const kind of Object.keys(times)) {
      const v = await visit();
      if (!(await v.intoVr(`${PORTAL}/walk/?xr=emulate`))) { check(`round ${n}, ${kind}: presenting`, false); await v.ctx.close(); continue; }
      const doors = await v.doorsHere();
      // One door for every figure, in this build and in the one before: the first of the list by its name.
      const door = [...doors].sort((a, b) => (a.id < b.id ? -1 : 1))[0];
      // At once: pointed at and pressed before the 0.4 seconds are over isn't to be had here, so its site is one the
      // visitor stands too far from to have asked: pressed from the middle of the room.
      if (kind === "at once") await v.ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [0, 0, v.before(door)[2]]);
      else await v.stand(door);
      await v.wait(2500);
      const askedFirst = v.askedOf(door).length;
      const ms = await v.press(door);
      check(`round ${n}, a door pressed ${kind}: they leave for the world`, ms !== null && (BEFORE || askedFirst === (kind === "at once" ? 0 : 1)), { ms, askedFirst });
      if (ms !== null) times[kind].push(ms);
      console.log(`     ${ms} ms from the trigger to leaving; the door to ${door.site}, asked ${askedFirst} times before the press`);
      await v.ctx.close();
    }
  const [once, ahead] = [middle(times["at once"]), middle(times["after standing there"])];
  console.log(`\n${BEFORE ? "BEFORE" : "now"}: middle of ${ROUNDS}, a site that takes ${SITE_MS} ms: pressed from further off ${once} ms, after standing at the door ${ahead} ms`);
  if (!BEFORE) check("a door they stood at leaves at least half the site's time sooner", once - ahead >= SITE_MS / 2, { once, ahead });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} failed:\n${fail.join("\n")}` : `\nall ${total} passed`);
process.exit(fail.length ? 1 : 0);
