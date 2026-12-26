// The lobby's own speed test (Settings, Run check; src/lobby/performance.ts): what it asks before anything is sent, on a
// phone and at a desk. The words are whole, stand with both buttons in one view, and nothing is sent by reading them, or
// by Discard. (It isn't offered in a frame, so there is nothing of it in a headset.)
//
//   npm run build && npm run trial -- trials/speed-test-words.mjs
//
// Real: this checkout's build, a real Chrome, the ten seconds of measuring, the presses. Made up: the collector (it only
// notes that it was asked: nothing reaches the real one), the relays, BitLogin (a blank page). "Send" is never pressed.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const COLLECTOR = "https://collect.relay.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "doors", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const WORDS = "Send only these numbers and a random receipt to BitPulse? BitPulse's operator and the operator's own AI assistants can read it.";

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("speed-test-words: over five minutes, stopped"); process.exit(2); }, 5 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const [where, viewport] of [["phone", { width: 375, height: 667 }], ["desk", { width: 1280, height: 800 }]]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport, hasTouch: where === "phone", isMobile: where === "phone" });
    const reports = [], wrong = [];
    await ctx.addInitScript(() => { if (window === window.top) { localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitportal:told-prototype", String(Date.now() - 60_000)); } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch {} }));
    await ctx.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
      if (u.origin === PORTAL) return portal(route, u.pathname);
      if (u.origin === COLLECTOR) { if (u.pathname === "/v1/diagnostics") reports.push(route.request().method()); return route.abort(); }
      if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
      return route.abort();
    });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => wrong.push(String(e).slice(0, 200)));
    await page.goto(`${PORTAL}/doors/`, { timeout: 60000 });
    const press = async (what) => {
      await what.scrollIntoViewIfNeeded();
      const b = await what.boundingBox();
      if (!b) return false;
      const x = b.x + b.width / 2, y = b.y + b.height / 2;
      if (where === "phone") await page.touchscreen.tap(x, y);
      else await page.mouse.click(x, y);
      return true;
    };
    const settings = page.locator("dialog#settings");
    await page.locator("#open-settings").waitFor({ timeout: 30000 });
    await page.waitForTimeout(3000);
    await press(page.locator("#open-settings"));
    const part = settings.locator("section").filter({ hasText: "Lobby performance" }).last();
    const run = part.getByRole("button", { name: "Run check" }), says = part.getByRole("status");
    const offered = await run.waitFor({ timeout: 10000 }).then(() => true, () => false);
    check(`${where}: Settings offers the check`, offered);
    if (!offered) { await ctx.close(); continue; }
    // A busy machine may stall the page over a second, and the check then says so: asked again, as it tells them to.
    let asked = false, tries = 0;
    while (!asked && tries < 3) {
      tries++;
      await press(run);
      asked = await says.filter({ hasText: "Send only" }).waitFor({ timeout: 14000 }).then(() => true, () => false);
    }
    const text = (await says.innerText()).replace(/\s+/g, " ");
    check(`${where}: it asks, and says who can read it, before anything is sent`, asked && text.includes(WORDS) && text.includes("Cloudflare sees your IP."), { tries, text });
    const send = part.getByRole("button", { name: "Send to BitPulse" }), discard = part.getByRole("button", { name: "Discard" });
    await discard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const [t, s, d] = [await says.boundingBox(), await send.boundingBox(), await discard.boundingBox()];
    const inside = (b) => !!b && b.x >= 0 && b.y >= 0 && b.x + b.width <= viewport.width && b.y + b.height <= viewport.height;
    const cut = await says.evaluate((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1);
    check(`${where}: the words are whole, in one view with both buttons`, inside(t) && inside(s) && inside(d) && !cut, { t, s, d, cut });
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `speed-test-words-${where}.png`) });
    await press(discard);
    await page.waitForTimeout(500);
    check(`${where}: Discard puts it away, and nothing was sent`, (await says.innerText()) === "" && reports.length === 0 && await run.isVisible(), { text: await says.innerText(), reports });
    check(`${where}: no page errors`, wrong.length === 0, wrong);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
