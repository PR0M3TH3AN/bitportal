// The front page, Cyberspace first (the owner, 2026-12-04: "lets update the site to focus on this as the selling point
// entry into BitPortal"). At a desk and on an upright phone, every press real:
//   - what the page loads before anything is pressed, and how much: light, and no 3D room (no three.js);
//   - its picture: the still shown at once; the loop playing over it; with motion turned down, the still alone;
//   - "Enter Cyberspace" takes the visitor into Cyberspace in the page that keeps the screen, and their first press
//     there fills the screen (where a screen can be filled); at a desk, a press on the menu's own bar before it
//     doesn't, nor one of the menu's own keys (a world's control pressed there, Enter VR above all, keeps the press
//     for itself), and an ordinary key ("w") as the first press does;
//   - no page errors.
// Pictures of the page, whole, to SHOTS, never committed.
//
// What is real: the build under its built rules (trials/served.mjs), every press. Made up: the relays (nothing but the
// starter set), BitLogin (a guest).
//
//   npm run build && npm run trial -- trials/landing.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp/landing";
mkdirSync(SHOTS, { recursive: true });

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
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
try {
  for (const [device, options, reduced] of [
    ["desk", DESK, false],
    ["upright phone", PHONE, false],
    ["desk, motion down", DESK, true],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options, ...(reduced ? { reducedMotion: "reduce" } : {}) });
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
    const loaded = [];
    let loadedAt = Infinity;
    page.on("load", () => { loadedAt = Date.now(); });
    const onResponse = async (r) => { const at = Date.now(); try { const b = await r.body(); loaded.push({ path: new URL(r.url()).pathname, bytes: b.length, first: at <= loadedAt }); } catch {} };
    page.on("response", onResponse);
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    const tag = device.replace(/\W+/g, "-");

    await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
    const still = await until(() => page.evaluate(() => { const i = document.getElementById("hero-shot"); return i && i.complete && i.naturalWidth > 0 ? i.naturalWidth : null; }), 10000);
    const loop = await until(() => page.evaluate(() => { const v = document.querySelector(".hero-loop"); return v && !v.paused && v.currentTime > 0.3 && v.classList.contains("on") ? true : null; }), reduced ? 3000 : 10000);
    await page.waitForTimeout(800);
    page.off("response", onResponse);
    const kb = (ls) => Math.round(ls.reduce((n, l) => n + l.bytes, 0) / 1024);
    const first = loaded.filter((l) => l.first && !l.path.endsWith(".mp4"));
    const total = loaded.reduce((n, l) => n + l.bytes, 0);
    const before = { firstKb: kb(first), allKb: kb(loaded), first: first.map((l) => `${l.path} ${Math.round(l.bytes / 1024)} KB`), after: loaded.filter((l) => !first.includes(l)).map((l) => `${l.path} ${Math.round(l.bytes / 1024)} KB`) };
    seen[`${device}: what the page loads before a press`] = before;
    const three = loaded.some((l) => /three|hero/i.test(l.path));
    if (reduced) check(`${device}: the still alone, no loop`, !!still && !loop && !loaded.some((l) => l.path.endsWith(".mp4")), { still, loop, before });
    else check(`${device}: the still at once, and the loop playing over it`, !!still && !!loop, { still, loop });
    // What the page needs to show itself (until its load: the page, its style, its script, the still) apart from what
    // follows once it is up (the loop, your doors and who is signed in).
    // The site's two fonts are every page's, kept by the browser for all of them, and never hold the words back
    // (`font-display: swap`): counted apart.
    const fonts = first.filter((l) => l.path.startsWith("/fonts/"));
    const own = first.filter((l) => !fonts.includes(l));
    check(`${device}: quick to show (what it needs to show itself under 150 KB, apart from the site's fonts), and no 3D room loaded at all`, !three && kb(own) < 150, before);
    seen[`${device}: weight`] = { toShowKb: kb(own), fontsKb: kb(fonts), allKb: Math.round(total / 1024) };

    const file = join(SHOTS, `landing-${tag}.png`);
    await page.screenshot({ path: file, fullPage: true });
    seen[`${device}: picture`] = file;

    if (!reduced) {
      // "Enter Cyberspace": a real press (a tap on a phone).
      const b = await page.locator("#walk-in").boundingBox();
      if (options.hasTouch) await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      else await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      await page.waitForURL((u) => u.pathname.startsWith("/shell/"), { timeout: 20000 }).catch(() => null);
      const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
      const inside = await until(() => room()?.evaluate(() => (window.__bitportalTest?.cyberspace?.()?.inside ? true : null)), 120000);
      const enabled = await page.evaluate(() => document.fullscreenEnabled);
      const filledBefore = await page.evaluate(() => !!document.fullscreenElement);
      // At a desk, a press on the menu's own bar first (Chat): it doesn't fill the screen, so a world's control pressed
      // there (Enter VR) keeps the press for itself (src/shell/main.ts, fillAtFirstPress). Its box read once it stands
      // still; the press real, nothing run in the page before it.
      if (!options.hasTouch) {
        const chat = page.locator(".shell-menu").getByRole("button", { name: /^Chat/ }).first();
        let box = null;
        for (let i = 0, was = null; i < 60 && !box; i++) {
          const now = await chat.boundingBox().catch(() => null);
          if (now && was && now.x === was.x && now.y === was.y) box = now;
          was = now;
          await page.waitForTimeout(300);
        }
        if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(1000);
        const filledByBar = await page.evaluate(() => !!document.fullscreenElement);
        seen[`${device}: a press on the bar`] = { pressed: !!box, filled: filledByBar };
        check(`${device}: a press on the menu's own bar (Chat) doesn't fill the screen`, !!box && !filledByBar, seen[`${device}: a press on the bar`]);
        // Nor one of the menu's own keys: Chat's number on the bar (it puts Chat away again), read from the bar as it
        // stands, then the key, real.
        const keys = await page.locator(".shell-menu .hotbar button").allTextContents();
        const num = keys.map((t) => t.replace(/\s+/g, "")).find((t) => /^Chat\d$/.test(t))?.slice(-1) ?? null;
        if (num) await page.keyboard.press(num);
        await page.waitForTimeout(1000);
        const filledByDigit = await page.evaluate(() => !!document.fullscreenElement);
        seen[`${device}: a menu digit`] = { keys, num, filled: filledByDigit };
        check(`${device}: one of the menu's own keys (Chat's number on the bar) doesn't fill the screen`, !!num && !filledByDigit, seen[`${device}: a menu digit`]);
      }
      // Their first press there: on the floor in front of them, in the frame.
      await page.waitForTimeout(1500);
      if (options.hasTouch) await page.touchscreen.tap(options.viewport.width / 2, options.viewport.height * 0.62);
      else await page.mouse.click(options.viewport.width / 2, options.viewport.height * 0.62);
      const filled = await until(() => page.evaluate(() => (document.fullscreenElement ? true : null)), 5000);
      seen[`${device}: Enter Cyberspace`] = { at: new URL(page.url()).pathname, inside, enabled, filledBefore, filled };
      check(`${device}: "Enter Cyberspace" lands in Cyberspace in the page that keeps the screen, and the first press there fills the screen (where it can be)`, new URL(page.url()).pathname.startsWith("/shell/") && !!inside && !filledBefore && (!enabled || !!filled), seen[`${device}: Enter Cyberspace`]);
    }
    if (reduced) {
      // Any other key fills, as a press on the view does: into Cyberspace, then "w" (walking forward), the first key.
      const b = await page.locator("#walk-in").boundingBox();
      await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      await page.waitForURL((u) => u.pathname.startsWith("/shell/"), { timeout: 20000 }).catch(() => null);
      const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
      const inside = await until(() => room()?.evaluate(() => (window.__bitportalTest?.cyberspace?.()?.inside ? true : null)), 120000);
      const filledBefore = await page.evaluate(() => !!document.fullscreenElement);
      await page.waitForTimeout(3000);
      await page.keyboard.press("w");
      const filled = await until(() => page.evaluate(() => (document.fullscreenElement ? true : null)), 5000);
      seen[`${device}: an ordinary key`] = { inside, filledBefore, filled };
      check(`${device}: in Cyberspace from the landing, an ordinary key ("w"), the first, fills the screen`, !!inside && !filledBefore && !!filled, seen[`${device}: an ordinary key`]);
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
