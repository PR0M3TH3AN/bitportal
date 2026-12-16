// Cyberspace's doors coming to be seen (the owner, 2026-12-04: "the search hall be empty until the user searches for
// something? The have them materialize in? … The empty door frame at the end can be up close to the user until they
// search and it moves back to allow the hall to expand and fill with results", and "rely more on the water ripple
// effect over the door … with the image getting blured and lower resolution for faster loading"). Kit 0.135.0's hall
// (NSWP docs/plans/doors-come-to-be-seen.md §5a), as Cyberspace stands it. At a desk, an upright phone and the made-up
// headset, every search a real press on the box and the keys:
//   - nothing searched: the search hall empty and settled, its arch up close under "Search above";
//   - a search: the doors arrive (some still arriving, the arch travelling back), then settle, every door water with
//     its world's soft picture;
//   - always soft (the owner's choice, 2026-12-04: "always soft seems to load in better"): walking the whole hall, no
//     full picture is fetched for any world that announces a soft one, at any distance, and every one of their soft
//     pictures is; a door whose world announces none shows its full one near (the kit's rule), counted and said;
//   - a second search: the same hall starts over (`again()`), and settles on what was found;
//   - motion turned down (the browser's reduced motion): in place at once, nothing ever arriving;
//   - no page errors.
// Pictures, and a film of walking down the hall, to SHOTS, never committed.
//
// What is real: the build under its built rules (trials/served.mjs), the kit, the nine reference worlds' signed
// announcements and BitPortal's copies of their pictures, every press and key. Made up: the relays (nothing but the
// starter set), BitLogin (blank pages: a guest), the headset (iwer).
//
//   npm run build && npm run trial -- trials/cyberspace-arriving.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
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
const SHOTS = process.env.SHOTS ?? "/tmp/cyberspace-arriving";
mkdirSync(SHOTS, { recursive: true });
/**
 * From the announcements bundled here: the full pictures of worlds that announce a soft one (never to be fetched by a
 * hall door), their soft pictures (each to be fetched), and the full pictures of worlds that announce none.
 */
const ANNOUNCED = (() => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const events = [...JSON.parse(readFileSync(join(root, "src/starter/starter-set.json"), "utf8")).worlds, JSON.parse(readFileSync(join(root, "src/starter/announcements/cathedral.event.json"), "utf8"))];
  const fullWithSoft = new Set();
  const softs = new Set();
  const fullAlone = new Set();
  for (const e of events) {
    const previews = e.tags.filter((t) => t[0] === "preview");
    const soft = previews.find((t) => t[2] === "pano-soft");
    const full = previews.find((t) => t[2] === "pano");
    if (soft) softs.add(soft[3]);
    if (full) (soft ? fullWithSoft : fullAlone).add(full[3]);
  }
  return { fullWithSoft, softs, fullAlone };
})();
/** A word most of the reference worlds' titles hold ("The Grove", "The Gallery", …): a hall of many doors. */
const MANY = "the";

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
  for (const [device, options, path, film, reduced] of [
    ["desk", DESK, "/walk/cyberspace/", true, false],
    ["upright phone", PHONE, "/walk/cyberspace/", true, false],
    ["headset", DESK, "/walk/cyberspace/?xr=emulate", false, false],
    ["desk, motion down", DESK, "/walk/cyberspace/", false, true],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options, ...(reduced ? { reducedMotion: "reduce" } : {}) });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    const fetched = new Set();
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith("/previews/")) fetched.add(url.pathname.slice("/previews/".length).replace(/\.[a-z]+$/, ""));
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
    const hall = () => ev(() => window.__bitportalTest.cyberspace()?.halls?.search ?? null);
    const settled = (ms = 20000) => until(async () => { const h = await hall(); return h?.settled ? h : null; }, ms);
    const shoot = async (what) => {
      const file = join(SHOTS, `arriving-${device.replace(/\W+/g, "-")}-${what}.png`);
      await page.screenshot({ path: file });
      seen[`${device}: picture, ${what}`] = file;
    };
    /** Stand at the box, facing down the search hall. */
    const atBox = async () => { await ev(() => { window.__bitportalTest.teleport(0, 602.4); window.__bitportalTest.face(0); }); await page.waitForTimeout(400); };
    /** A search as a visitor makes it: a real press (a tap on a phone) on the box, the keys, Enter. */
    const search = async (words) => {
      await atBox();
      const box = await until(() => ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null), 8000);
      if (!box) return false;
      if (options.hasTouch) await page.touchscreen.tap(box[0], box[1]);
      else { await page.mouse.move(box[0], box[1], { steps: 3 }); await page.mouse.down(); await page.mouse.up(); }
      await page.waitForTimeout(300);
      await page.keyboard.press("Control+A");
      await page.keyboard.type(words);
      await page.keyboard.press("Enter");
      return true;
    };
    /** What the hall does in the first moments after a search: the most still arriving, and the arch's travel. */
    const watch = async (ms, frames) => {
      let most = 0;
      let travelling = false;
      const end = Date.now() + ms;
      let i = 0;
      while (Date.now() < end) {
        const h = await hall();
        if (h) {
          most = Math.max(most, h.arriving);
          if (Math.abs(h.end.at - h.end.to) > 0.25) travelling = true;
        }
        if (frames) await page.screenshot({ path: join(frames, `${String(i++).padStart(4, "0")}.png`) });
        else await page.waitForTimeout(120);
      }
      return { most, travelling };
    };
    /** A film from PNG frames, then the frames gone. */
    const filmOf = (frames, name) => {
      const out = join(SHOTS, `arriving-${device.replace(/\W+/g, "-")}-${name}.mp4`);
      try {
        execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "8", "-i", join(frames, "%04d.png"), "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-pix_fmt", "yuv420p", out]);
        seen[`${device}: film, ${name}`] = out;
      } catch (e) {
        seen[`${device}: film, ${name}`] = `not made: ${String(e).slice(0, 120)}`;
      }
      rmSync(frames, { recursive: true, force: true });
    };
    /** Walk down the search hall from the box, a step at a time, filming. */
    const walkDown = async (name) => {
      const frames = join(SHOTS, `frames-${name}`);
      mkdirSync(frames, { recursive: true });
      for (let i = 0; i < 70; i++) {
        await ev((z) => { window.__bitportalTest.teleport(0, z); window.__bitportalTest.face(0); }, 600 - i * 0.35);
        await page.waitForTimeout(180);
        await page.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`) });
      }
      filmOf(frames, name);
    };

    // Nothing searched.
    const empty = await settled(30000);
    seen[`${device}: empty`] = empty;
    check(`${device}: nothing searched, the search hall is empty and settled, its arch up close under "Search above"`, !!empty && empty.doors === 0 && empty.says === "Search above" && empty.end.to < 4, empty);

    if (device === "headset") {
      // The search made at the desk the emulator stands in for, then into the headset to see it.
      await search(MANY);
      const done = await settled();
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
        await atBox();
        await page.waitForTimeout(1200);
        await shoot(`searched-${how}`);
      }
      const h = await hall();
      seen[`${device}: searched`] = h;
      const fullWithSoft = [...ANNOUNCED.fullWithSoft].filter((x) => fetched.has(x));
      check(`${device}: in the made-up headset, the found doors stand settled, each water with its soft picture, no full one fetched for a world with a soft one`, !!presenting && !!done && h.doors > 3 && h.softs > 0 && fullWithSoft.length === 0, { presenting, done, h, fullWithSoft });
    } else {
      await atBox();
      await shoot("empty");
      // A search: the doors arrive.
      await search(MANY);
      let frames = null;
      if (film) {
        frames = join(SHOTS, "frames-arriving");
        mkdirSync(frames, { recursive: true });
      }
      const watched = await watch(reduced ? 1500 : 3500, frames);
      if (frames) filmOf(frames, "arriving");
      const first = await settled();
      seen[`${device}: "${MANY}" searched`] = { watched, first };
      if (reduced) {
        check(`${device}: in place at once, nothing ever arriving`, watched.most === 0 && !!first && first.doors > 3, { watched, first });
      } else {
        check(`${device}: "${MANY}" searched, its doors arrive (some seen arriving, the arch seen travelling back), then settle`, watched.most > 0 && watched.travelling && !!first && first.doors > 3 && first.end.to > (empty?.end.to ?? 0) + 3, { watched, first });
        // Always soft: walk the whole hall, then see what was fetched.
        await atBox();
        await shoot("searched");
        if (film) await walkDown("soft");
        else for (let i = 0; i < 40; i++) { await ev((z) => { window.__bitportalTest.teleport(0, z); window.__bitportalTest.face(0); }, 600 - i * 0.6); await page.waitForTimeout(150); }
        await page.waitForTimeout(2000);
        const now = await hall();
        const got = { fullWithSoft: [...ANNOUNCED.fullWithSoft].filter((h) => fetched.has(h)), softs: [...ANNOUNCED.softs].filter((h) => fetched.has(h)).length, softsAnnounced: ANNOUNCED.softs.size, fullAlone: [...ANNOUNCED.fullAlone].filter((h) => fetched.has(h)).length, hall: now };
        seen[`${device}: always soft, the whole hall walked`] = got;
        check(`${device}: always soft, the whole hall walked: no full picture fetched for a world with a soft one, every soft one fetched`, got.fullWithSoft.length === 0 && got.softs === got.softsAnnounced && now.softs > 0, got);

        // A second search: the same hall starts over.
        await search("grove");
        const again = await settled();
        const shown = await ev(() => window.__bitportalTest.cyberspace().shown);
        seen[`${device}: "grove" searched`] = { again, shown };
        check(`${device}: a second search starts the hall over, and it settles on what was found`, !!again && again.doors >= 1 && again.doors < (first?.doors ?? 0) && shown.some((s) => /Grove/.test(s)), { again, shown });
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
