// Home stays where it is first seen (kit 0.140.0, NSWP 1311: room-controls.ts keeps `room-join` on the bar while the
// arrival joins, faint, "Joining…"). Before, Join/Leave was hidden while a visitor was joined and came back as Leave:
// the centred bar grew by one key and every key moved half a key, so a press on Home where it was first seen missed
// (trials/cyberspace-address.mjs pressed where Home had been).
//
// At a desk and on an upright phone, a guest, arriving in Cyberspace through the page that keeps the screen. From the
// bar's first sight (its keys risen into place), every 50 ms for 4 s, the bar's keys and where each stands:
//   - Home's box at first sight is its box 3 s later;
//   - the same keys in the same places all along, while the arrival joins (a key's words may change);
//   - Join/Leave is on the bar from its first sight.
//
// What is real: this checkout's build under its built rules (trials/served.mjs) and the kit. Made up: the relays (say
// yes, keep nothing) and BitLogin (blank pages: a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/home-box-stays-put.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.HOME_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("home-box-stays-put: over five minutes, stopped: something waited with no end");
  process.exit(2);
}, 5 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const [device, options] of [
    ["desk", { viewport: { width: 1280, height: 800 } }],
    ["phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      else if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
    }));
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
    // The bar the visitor sees: the page that keeps the screen draws it (its `.shell-menu`), over the room's frame.
    const bar = () => page.evaluate(() => {
      const hud = document.querySelector(".shell-menu nswp-hud");
      const root = hud?.shadowRoot ?? hud;
      const keys = [...(root?.querySelectorAll(".hotbar button") ?? [])].filter((b) => b.checkVisibility());
      const still = keys.every((b) => b.getAnimations({ subtree: true }).every((a) => a.playState !== "running"));
      return { still, keys: keys.map((b) => { const r = b.getBoundingClientRect(); return { label: (b.getAttribute("aria-label") ?? b.textContent ?? "").trim(), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width) }; }) };
    }).catch(() => null);

    await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
    let first = null;
    const t0 = Date.now();
    while (!first && Date.now() - t0 < 90000) {
      const b = await bar();
      if (b && b.keys.some((k) => /^Home/.test(k.label)) && b.still) first = { at: Date.now(), ...b };
      else await page.waitForTimeout(50);
    }
    check(`${device}: the bar is seen, with Home on it`, !!first, await bar());
    const seen = [];
    let at3 = null;
    while (first && Date.now() - first.at < 4000) {
      const b = await bar();
      if (b) {
        seen.push({ ms: Date.now() - first.at, ...b });
        if (!at3 && Date.now() - first.at >= 3000) at3 = b;
      }
      await page.waitForTimeout(50);
    }
    const place = (k) => `${k.x},${k.y},${k.w}`;
    const homeOf = (b) => b?.keys.find((k) => /^Home/.test(k.label)) ?? null;
    check(`${device}: Home's box at first sight is its box 3 s later`, !!homeOf(first) && !!homeOf(at3) && place(homeOf(first)) === place(homeOf(at3)), { first: homeOf(first), later: homeOf(at3) });
    const moved = seen.filter((s) => s.keys.length !== first.keys.length || s.keys.some((k, i) => place(k) !== place(first.keys[i])));
    check(`${device}: the same keys in the same places all along, while the arrival joins`, !!first && moved.length === 0, { first: first?.keys, changed: moved.slice(0, 2).map((s) => ({ ms: s.ms, keys: s.keys })) });
    check(`${device}: Join/Leave is on the bar from its first sight`, !!first?.keys.some((k) => /^(Joining|Join|Leave)/.test(k.label)), first?.keys.map((k) => k.label));
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
