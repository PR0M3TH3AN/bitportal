// The room behind Cyberspace: opened at Cyberspace's own address, the room's sky, ground and city are not built until the
// room is to be shown (2026-12-22: about 0.4 s of a slow device's arrival, for something hidden before it was seen). In a
// real Chrome, a guest, through BitPortal's own page, at a desk and on a phone:
//   - in Cyberspace, they are not there yet, after thirty seconds (the desk) or at once (the phone);
//   - Home, really pressed: the room comes with them, and no frame shows the room without them;
//   - they are the same, number for number, as in a room opened by its own address;
//   - the longest stop of the way back is under the stars, not in sight;
//   - a second time there and back builds nothing again;
//   - Cyberspace's own file missing: the visitor is in the room, and it is whole.
// It prints the longest stop between two frames after arriving and on the way back: run it on the build before too
// (BEHIND_DIST), where only the stops are said. A stop here is a gap between frames, drawn by whatever draws this browser.
//
// What is real: the build under its built rules, the kit in it, every press. Made up: the relays (empty), BitLogin (blank).
//
// In a made-up headset (iwer), Home is pressed on the menu's own Travel tab with the trigger: under the stars a stop isn't
// seen there, but it is felt, as the stars stand still while the head moves (the orchestrator, 2026-12-22: at most about
// 100 ms at normal speed). A real headset's speed, and how it feels, are not tried here.
//
//   npm run build && SLOW=6 GPU=vulkan npm run trial -- trials/room-behind-cyberspace.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { openArmMenu, pointRight, trigger, whereIs } from "./arm-menu.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.BEHIND_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SLOW = Number(process.env.SLOW ?? 1);
const SHOTS = process.env.SHOTS ?? "/tmp";
const TAG = process.env.BEHIND_TAG ?? "after";
mkdirSync(SHOTS, { recursive: true });
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540000).unref();

let failed = 0;
const check = (name, ok, got) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };

/** Every frame of the room's page: when, whether the crossing covers it, which place it is, and whether the surroundings stand. */
const watch = () => {
  if (!location.pathname.startsWith("/walk/")) return;
  const frames = (window.__frames = []);
  const look = (t) => {
    const h = window.__bitportalTest;
    if (h?.state?.ready && h.crossing) frames.push({ t, open: ["none", "opening"].includes(h.crossing()), place: h.state.place ?? null, stands: h.surroundings ? !!h.surroundings() : null });
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};
/** The longest gap between two frames, and whether the crossing covered it at both ends. */
const longest = (frames) => {
  let most = { ms: 0, covered: null };
  for (let i = 1; i < frames.length; i++) { const ms = Math.round(frames[i].t - frames[i - 1].t); if (ms > most.ms) most = { ms, covered: !frames[i].open && !frames[i - 1].open }; }
  return most;
};
const inSight = (frames) => { let most = 0; for (let i = 1; i < frames.length; i++) if (frames[i].open && frames[i - 1].open) most = Math.max(most, Math.round(frames[i].t - frames[i - 1].t)); return most; };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });
try {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  console.log(`${TAG}: the page's work slowed ${SLOW} times; drawn by: ${card}`);
  if (process.env.GPU && /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card)) throw new Error("GPU was asked for, but the page draws in software: nothing measured");

  const open = async (options, path, without = null) => {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await ctx.addInitScript(watch);
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    let refused = 0;
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      if (without?.test(url.pathname)) { refused++; return route.abort(); }
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    if (SLOW > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
    await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
    const until = async (ask, ms = 60000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(100); } };
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = async (fn, a) => (await until(room)).evaluate(fn, a);
    /** In that place, with nothing over it. */
    const stands = (place) => until(() => ev((p) => { const h = window.__bitportalTest; return h?.state?.ready === true && h.crossing() === "none" && !!h.cyberspace?.()?.inside === (p === "cyberspace"); }, place));
    return { ctx, page, errors, until, ev, stands, refused: () => refused, marked: () => ev(() => window.__frames.length), since: (n) => ev((n) => window.__frames.slice(n), n), whole: () => ev(() => window.__bitportalTest.surroundings?.(true) ?? null) };
  };
  const press = async (v, name) => {
    const key = v.page.locator(".shell-menu").getByRole("button", { name }).first();
    await key.waitFor({ state: "visible", timeout: 60000 });
    const box = await key.boundingBox();
    if (v.touch) await v.page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    else await v.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };

  for (const [device, options] of [["desk", { viewport: { width: 1280, height: 800 } }], ["phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
    const own = await open(options, "/walk/");
    check(`${device}: the room opens by its own address`, await own.stands("room"));
    const usual = await own.whole();
    await own.ctx.close();

    const v = await open(options, "/walk/cyberspace/");
    v.touch = !!options.hasTouch;
    check(`${device}: Cyberspace opens by its own address`, await v.stands("cyberspace"));
    // At the desk, thirty seconds of standing there: work put off until later must not stop the picture now. On the phone,
    // Home is pressed at once instead.
    if (device === "desk") {
      const arrived = await v.marked();
      await v.page.waitForTimeout(30000);
      console.log(`     ${device}: the longest stop in the 30 s after arriving: ${longest(await v.since(arrived)).ms} ms`);
    }
    const knows = usual !== null;
    if (knows) check(`${device}: in Cyberspace, the room's surroundings are not built yet`, (await v.whole()) === null);

    for (const time of ["first", "second"]) {
      const from = await v.marked();
      await press(v, /^Home/);
      check(`${device}: Home, pressed, leads to the room (${time} time)`, await v.stands("room"));
      await v.page.waitForTimeout(1500);
      const frames = await v.since(from);
      const most = longest(frames);
      console.log(`     ${device}, ${time} way back: the longest stop ${most.ms} ms, ${most.covered ? "under the stars" : "in sight"}; in sight at most ${inSight(frames)} ms`);
      if (knows) {
        const bare = frames.filter((f) => f.open && f.place === "room" && !f.stands).length;
        check(`${device}: no frame shows the room without them (${time} time)`, frames.length > 0 && bare === 0, { bare, frames: frames.length });
        const now = await v.whole();
        check(`${device}: they are the usual ones, number for number (${time} time)`, !!now && now.points > 90000 && now.points === usual.points && now.sum === usual.sum, { now, usual });
      }
      await v.page.screenshot({ path: join(SHOTS, `behind-${TAG}-${device}-${time}.png`) });
      if (time === "first") {
        await press(v, /Cyberspace/);
        check(`${device}: and in again`, await v.stands("cyberspace"));
      }
    }
    check(`${device}: no errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- The made-up headset.
  {
    const v = await open({ viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/?xr=emulate");
    const wait = (ms) => v.page.waitForTimeout(ms);
    check("headset: Cyberspace opens by its own address", await v.until(() => v.ev(() => window.__bitportalTest?.state?.ready === true && !!window.__bitportalTest.cyberspace?.()?.inside)));
    await v.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const enter = async () => {
      for (const f of v.page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
        const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
        if (box) { await v.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
      }
      return false;
    };
    await v.until(enter, 20000);
    check("headset: a real press on Enter VR starts a session", !!(await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));
    await v.stands("cyberspace");
    await wait(1500);
    const menu = await openArmMenu(v.ev, wait, v.until);
    check("headset: the Menu on the arm, pressed, opens", !!menu && !!(await v.until(() => v.ev(() => window.__bitportalTest.console.open), 8000)), { menu });
    await wait(700);
    // Its Travel tab, and Home on it, each pointed at and pressed.
    const pressRow = async (labels) => {
      const at = await v.until(async () => { for (const l of labels) { const p = await whereIs(v.ev, l); if (p) return p; } return null; }, 8000);
      if (!at) return false;
      await pointRight(v.ev, at, [0.15, -0.25]);
      await wait(400);
      await trigger(v.ev, wait);
      return true;
    };
    if (!(await whereIs(v.ev, "Home: your room"))) await pressRow(["Travel"]);
    const from = await v.marked();
    const pressed = await pressRow(["Home: your room", "Home"]);
    const there = pressed && (await v.stands("room"));
    check("headset: Home, pressed with the trigger, leads to the room, still in the headset", !!there && (await v.ev(() => window.__bitportalTest.state.xr)) === "presenting", { pressed, there, menu: await v.ev(() => window.__bitportalTest.console.describe()) });
    await wait(1500);
    const frames = await v.since(from);
    const most = longest(frames);
    console.log(`     headset, first way back: the longest stop ${most.ms} ms (${Math.round(most.ms / SLOW)} ms at normal speed), ${most.covered ? "under the stars" : "in sight"}; in sight at most ${inSight(frames)} ms`);
    const now = await v.whole();
    if (now !== null || TAG === "after") {
      const bare = frames.filter((f) => f.open && f.place === "room" && !f.stands).length;
      check("headset: no frame shows the room without them, and they stand", bare === 0 && now?.points > 90000, { bare, now });
    }
    await v.page.screenshot({ path: join(SHOTS, `behind-${TAG}-headset.png`) });
    check("headset: no errors", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  const lost = await open({ viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/", /\/chunks\/cyberspace-/);
  const fell = await lost.stands("room");
  check("Cyberspace's own file missing: the visitor is in the room", !!fell && lost.refused() > 0, { fell, refused: lost.refused() });
  if ((await lost.whole()) !== null || TAG === "after") check("and it is whole", (await lost.whole())?.points > 90000, await lost.whole());
  await lost.page.screenshot({ path: join(SHOTS, `behind-${TAG}-without.png`) });
  await lost.ctx.close();
} finally {
  await browser.close();
}
console.log(failed ? `\n${failed} FAILED` : "\nall as it should be");
process.exit(failed ? 1 : 0);
