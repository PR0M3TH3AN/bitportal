// The menu's glass is never shown empty (NSWP PR 1903, the kit's menu-glass fix: its sheet fades in from .75 with its
// rows, no delay). Before it, pressing the front page's "Sign in" showed, for a moment, the menu's glass with nothing on
// it while the room came up behind (the owner saw a blank panel).
//
// From the front page at a desk, a real press on "Sign in" (the mouse at the link), then every 100 ms for 4 s: is the
// shell's menu sheet showing, and has it words on it? Three times. Pass: never a sheet shown with no words, and the
// sheet's words (You, with its Sign in row) shown within the 4 s.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit, a real Chrome, the press.
// Made up: the sign-in address (blank pages) and the rooms' connection service (none given).
//
//   npm run build && npm run trial -- trials/menu-glass.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const RUNS = Number(process.env.RUNS ?? 3);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("menu-glass: over four minutes, stopped");
  process.exit(2);
}, 4 * 60 * 1000).unref();

const browser = await pw.chromium.launch({
  channel: "chrome",
  headless: true,
  args: [...SEALED(), "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
try {
  for (let run = 1; run <= RUNS; run++) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, ignoreHTTPSErrors: true });
    await ctx.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
      if (u.origin === PORTAL) return portal(route, u.pathname);
      if (u.origin === ICE_FROM) return iceStandIn(route);
      if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      return route.abort();
    });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
        if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
      });
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(`${PORTAL}/`, { timeout: 60000 });
    await page.waitForTimeout(1500);
    const link = await page.locator("#account-link").boundingBox();
    const t0 = Date.now();
    await page.mouse.click(link.x + link.width / 2, link.y + link.height / 2);
    const rows = [];
    while (Date.now() - t0 < 4000) {
      const s = await page
        .evaluate(() => {
          const root = document.querySelector(".shell-menu")?.firstElementChild?.shadowRoot;
          if (!root) return { path: location.pathname, sheet: false, words: 0 };
          const sheet = root.querySelector("section.sheet, .sheet");
          const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden" && Number(getComputedStyle(e).opacity) > 0.05;
          const words = sheet ? [...sheet.querySelectorAll("*")].filter((e) => e.children.length === 0 && e.textContent.trim() && vis(e)).length : 0;
          return { path: location.pathname, sheet: vis(sheet), words, opacity: sheet ? getComputedStyle(sheet).opacity : null };
        })
        .catch(() => ({ path: "(loading)", sheet: false, words: 0 }));
      rows.push({ t: Date.now() - t0, ...s });
      await page.waitForTimeout(100);
    }
    const blank = rows.filter((r) => r.sheet && r.words === 0);
    check(`run ${run}: the menu's glass is never shown with nothing on it`, blank.length === 0, blank.slice(0, 6));
    check(`run ${run}: its words come within 4 s of the press`, rows.some((r) => r.sheet && r.words > 0), rows.filter((_, i) => i % 5 === 0).slice(0, 10));
    check(`run ${run}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
