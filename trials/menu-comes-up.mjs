// The menu comes up, and opens at a press: in the room and over a world, at a desk and on a phone. Under a minute.
//
//   npm run build && npm test                  (runs after the tests by itself: `posttest` in package.json)
//   npm run trial -- trials/menu-comes-up.mjs  (by itself; SHOTS=<folder> for pictures)
//
// The page above the places is one long start: one line that fails there, and no menu comes in any place. The type check
// can't see that and the unit tests don't start it, so on 2026-12-24 a build without a menu was green in both. This opens
// the built page in a real Chrome and looks. Any page error is a red.
//
// Real: this checkout's build, the presses. Made up: the relays, BitLogin (a blank page), the world, the collector.
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), DIST = join(ROOT, "dist"), SHOTS = process.env.SHOTS;
const built = join(DIST, "shell", "index.html");
if (!existsSync(built)) { console.error("menu-comes-up: there is no build to look at. First: npm run build"); process.exit(1); }
const newest = (dir) => Math.max(0, ...readdirSync(dir, { withFileTypes: true }).map((e) => (e.isDirectory() ? newest(join(dir, e.name)) : statSync(join(dir, e.name)).mtimeMs)));
if (["src", "public", "vendor"].some((d) => newest(join(ROOT, d)) > statSync(built).mtimeMs)) { console.error("menu-comes-up: the build is older than the code, so it would say nothing of it. First: npm run build"); process.exit(1); }
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", COLLECTOR = "https://collect.relay.bitblocks.network", WORLD = "https://gallery.bitblocks.network";
const portal = servedFrom(DIST);
const { MENU_VERSION } = await import(join(ROOT, "vendor/nswp/nswp-core.js"));
/** A world that leaves the menu to this page, as the kit's do: over one that doesn't say so there is none, rightly. */
const WORLDS_PAGE = `<!doctype html><title>A world</title><body style="background:#345"><script>
  parent.postMessage({ nswp: "here", at: "/", menu: ${MENU_VERSION} }, "*");
  let told = false;
  addEventListener("message", (e) => {
    if (e.data?.nswp !== "menu" || e.data.has !== true || told) return;
    told = true;
    parent.postMessage({ nswp: "menu", world: { title: "A world", level: "full", state: {}, sections: [] } }, "*");
  });
</script>`;
setTimeout(() => { console.error("menu-comes-up: over five minutes, stopped"); process.exit(2); }, 5 * 60_000).unref();
let red = 0;
const check = (name, ok, got) => { if (!ok) red++; console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const DESK = { viewport: { width: 1280, height: 800 } }, PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
for (const [place, to] of [["the room", "/walk/"], ["a world", `${WORLD}/`]]) for (const [size, screen] of [["desk", DESK], ["phone", PHONE]]) {
  const name = `${place}, ${size}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...screen });
  try {
    // Somebody who has been here: nothing is told over the place first.
    await ctx.addInitScript(() => { if (window === window.top) { localStorage.setItem("bitportal:told-prototype", String(Date.now() - 60_000)); localStorage.setItem("bitpulse.usage.words", "3"); } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
    await ctx.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
      if (u.origin === PORTAL) return portal(route, u.pathname);
      if (u.origin === COLLECTOR) return route.fulfill({ status: 204, headers: { "access-control-allow-origin": PORTAL } });
      if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
      if (u.origin === ICE_FROM) return iceStandIn(route);
      if (u.origin === WORLD && u.pathname === "/") return route.fulfill({ status: 200, contentType: "text/html", body: WORLDS_PAGE });
      return route.abort();
    });
    const page = await ctx.newPage(), errors = [];
    page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
    await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(to)}`, { timeout: 60000 });
    const menu = page.locator(".shell-menu"), bar = menu.getByRole("button", { name: /^Menu/ }).first();
    const up = await bar.waitFor({ timeout: 60000 }).then(() => true, () => false);
    check(`${name}: the menu's bar comes up`, up, errors);
    // Without it in the first place there is none anywhere: said now, not after three more waits.
    if (!up && place === "the room" && size === "desk") { await browser.close(); console.log("\nmenu-comes-up: no menu at all, stopped"); process.exit(1); }
    if (up) {
      const b = await bar.boundingBox(), at = [b.x + b.width / 2, b.y + b.height / 2];
      await (screen.isMobile ? page.touchscreen.tap(...at) : page.mouse.click(...at));
      check(`${name}: pressed, it opens`, await menu.getByRole("tab", { name: "You", exact: true }).waitFor({ timeout: 15000 }).then(() => true, () => false));
    }
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `menu-comes-up-${name.replace(/\W+/g, "-")}.png`) });
    check(`${name}: no page errors`, errors.length === 0, errors);
  } catch (e) {
    check(`${name}: ran to its end`, false, String(e).slice(0, 400));
  }
  await ctx.close();
}
await browser.close();
console.log(red ? `\nmenu-comes-up: ${red} red` : "\nmenu-comes-up: all green");
process.exit(red ? 1 : 0);
