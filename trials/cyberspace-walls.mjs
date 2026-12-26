// Cyberspace's glowing walls and detail (the owner, 2026-12-04; NSWP docs/backlog/cyberspace-glowing-walls-and-detail.md,
// src/walk/cyberspace-walls.ts). At a desk, an upright phone and the made-up headset, a search a real press on the box
// and the keys:
//   - the walls stand where walking ends: never inside where a visitor can stand, never in front of a door (every
//     standing door is nearer the hall's middle than its walls), and nothing of them can be pointed at;
//   - a hall's walls follow its end arch: short while the search hall is empty, long once what is found has arrived;
//   - the traces move with motion on; with motion turned down (the browser's reduced motion) they stop, the glow stays;
//   - what they cost: frames a second on a phone-sized view, the walls shown against hidden (today), the same page;
//   - no page errors.
// Pictures from where a visitor arrives, at the box and down a hall, and a film of walking the way in and the search
// hall, to SHOTS, never committed.
//
// What is real: the build under its built rules (trials/served.mjs), the kit, every press and key. Made up: the relays
// (nothing but the starter set), BitLogin (blank pages: a guest), the headset (iwer). The graphics are SwiftShader, the
// machine's processor drawing everything: a frame time here is not a phone's or a Quest's; only shown against hidden
// means anything.
//
//   npm run build && npm run trial -- trials/cyberspace-walls.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp/cyberspace-walls";
mkdirSync(SHOTS, { recursive: true });
/** The kit's door rows stand this far out from a hall's middle (door-hall.ts SIDE). */
const DOOR_SIDE = 2.2;
/** And a visitor may walk this far out (FLOOR_HALF). */
const WALK_HALF = 2.05;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const DESK = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const [device, options, path, reduced] of [
    ["desk", DESK, "/walk/cyberspace/", false],
    ["upright phone", PHONE, "/walk/cyberspace/", false],
    ["headset", DESK, "/walk/cyberspace/?xr=emulate", false],
    ["desk, motion down", DESK, "/walk/cyberspace/", true],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options, ...(reduced ? { reducedMotion: "reduce" } : {}) });
    // The casual way at a desk, where what the pointer is on is what is pressed. A desk starts the other way.
    await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    await until(async () => ((await ev(() => window.__bitportalTest.cyberspace?.()))?.inside ? true : null), 30000);
    await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
    const cy = () => ev(() => window.__bitportalTest.cyberspace());
    const settled = (arm, ms = 20000) => until(async () => { const h = (await cy())?.halls?.[arm]; return h?.settled ? h : null; }, ms);
    const tag = device.replace(/\W+/g, "-");
    const shoot = async (what) => {
      const file = join(SHOTS, `walls-${tag}-${what}.png`);
      await page.screenshot({ path: file });
      seen[`${device}: picture, ${what}`] = file;
    };
    const stand = async (x, z, face = 0) => { await ev(([x, z, f]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(f); }, [x, z, face]); await page.waitForTimeout(700); };
    const search = async (words) => {
      await stand(0, 602.4);
      const box = await until(() => ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null), 8000);
      if (!box) return false;
      if (options.hasTouch) await page.touchscreen.tap(box[0], box[1]);
      else { await page.mouse.move(box[0], box[1], { steps: 3 }); await page.mouse.down(); await page.mouse.up(); }
      await page.waitForTimeout(300);
      await page.keyboard.type(words);
      await page.keyboard.press("Enter");
      return true;
    };
    const spawn = await ev(() => window.__bitportalTest.where());

    await settled("search", 30000);
    const empty = (await cy()).walls;
    seen[`${device}: walls, nothing searched`] = empty;

    // Where they stand: none of them a thing to point at, and every standing door nearer its hall's middle than the
    // walls, where walking ends inside them.
    seen[`${device}: placed`] = { walls: empty?.walls, pointable: empty?.pointable };
    if (device === "desk") {
      check("the walls stand: every arm's two sides, the way in's far end and the crossing's corners' eight (17), none a thing to point at", empty?.walls === 17 && empty?.pointable === 0, seen[`${device}: placed`]);
    }

    if (device === "headset") {
      await search("the");
      const done = await settled("search");
      await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      const pressEnter = async () => {
        for (const f of [page.mainFrame(), ...page.frames()]) {
          const b = f.getByRole("button", { name: /Enter VR/ }).first();
          if (await b.isVisible().catch(() => false)) { const bb = await b.boundingBox(); if (bb) { await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
        }
        return false;
      };
      await until(() => pressEnter(), 10000);
      const presenting = await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
      await ev(() => window.__bitportalTest.hud?.setOpen?.(false));
      for (const [how, y] of [["standing", 1.6], ["seated", 1.2]]) {
        await ev((y) => { window.__bitportalTest.device.position.y = y; }, y);
        await stand(spawn[0], spawn[1]);
        await shoot(`arriving-${how}`);
        await stand(0, 596);
        await shoot(`in-the-hall-${how}`);
      }
      check(`${device}: presenting, the search hall settled, the walls standing`, !!presenting && !!done && (await cy()).walls.walls === 17, { presenting, done });
    } else {
      await stand(spawn[0], spawn[1]);
      await shoot("arriving");
      await stand(0, 602.4);
      await shoot("at-the-box-empty");
      const t0 = (await cy()).walls.time;
      await page.waitForTimeout(1500);
      const t1 = (await cy()).walls.time;
      if (reduced) check(`${device}: the traces stand still, the glow stays`, t1 === t0 && (await cy()).walls.moving === false && (await cy()).walls.walls === 17, { t0, t1 });
      else check(`${device}: the traces move`, t1 > t0, { t0, t1 });

      if (!reduced) {
        await search("the");
        const first = await settled("search");
        await page.waitForTimeout(800);
        const after = (await cy()).walls;
        seen[`${device}: walls, "the" searched`] = after;
        // Every standing door, in every hall, nearer its hall's middle than the walls.
        const doorsOut = await ev(() => window.__bitportalTest.cyberspace().doorsAt.map((d) => ({ arm: d.arm, out: d.arm === "search" ? Math.abs(d.x) : Math.abs(d.z - 600) })));
        seen[`${device}: doors' distance out`] = { doors: doorsOut.length, most: Math.max(0, ...doorsOut.map((d) => d.out)), arms: [...new Set(doorsOut.map((d) => d.arm))] };
        if (device === "desk") check(`every standing door nearer its hall's middle (≤ ${DOOR_SIDE + 0.05} m) than the walls (2.75 m), and walking ends inside them (${WALK_HALF} m)`, doorsOut.length > 3 && doorsOut.every((d) => d.out <= DOOR_SIDE + 0.05) && WALK_HALF < 2.75, seen[`${device}: doors' distance out`]);
        check(`${device}: the search hall's walls follow its end arch, short while empty, long once what is found has arrived`, !!first && after.lengths[0] > empty.lengths[0] + 8 && Math.abs(after.lengths[0] - (first.end.at + 2.5)) < 0.6, { empty: empty.lengths, after: after.lengths, end: first?.end });
        await stand(0, 602.4);
        await shoot("at-the-box-searched");
        await stand(0, 594);
        await shoot("in-the-search-hall");
        await stand(0, 600, -90);
        await shoot("toward-the-feed");

        if (device === "desk") {
          // A film: the way in from where one arrives, the crossing, and on down the search hall.
          const frames = join(SHOTS, "frames-walls");
          mkdirSync(frames, { recursive: true });
          for (let i = 0; i < 60; i++) {
            await ev((z) => { window.__bitportalTest.teleport(0, z); window.__bitportalTest.face(0); }, spawn[1] - i * 0.35);
            await page.waitForTimeout(120);
            await page.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`) });
          }
          const out = join(SHOTS, `walls-${tag}-walking.mp4`);
          try {
            execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "8", "-i", join(frames, "%04d.png"), "-pix_fmt", "yuv420p", out]);
            seen[`${device}: film`] = out;
          } catch (e) {
            seen[`${device}: film`] = `not made: ${String(e).slice(0, 120)}`;
          }
          rmSync(frames, { recursive: true, force: true });
        }

        if (device === "upright phone") {
          // What they cost, on a phone-sized view: the same page, the walls hidden (today) and shown, each drawn for 8 s
          // from the box looking down the found doors, twice.
          const fps = async () => ev(() => new Promise((res) => { let n = 0; const end = performance.now() + 8000; const tick = () => { n++; if (performance.now() < end) requestAnimationFrame(tick); else res(n / 8); }; requestAnimationFrame(tick); }));
          await stand(0, 602.4);
          const runs = [];
          for (let r = 0; r < 2; r++) {
            await ev(() => window.__bitportalTest.cyberWalls(false));
            await page.waitForTimeout(800);
            const off = await fps();
            await ev(() => window.__bitportalTest.cyberWalls(true));
            await page.waitForTimeout(800);
            const on = await fps();
            runs.push({ today: Math.round(off * 10) / 10, walls: Math.round(on * 10) / 10 });
          }
          seen["frame cost, phone-sized view (frames a second)"] = runs;
          console.log("frame cost, phone-sized view:", JSON.stringify(runs));
        }
      }
    }
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
