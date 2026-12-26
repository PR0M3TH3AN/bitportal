// Doors left off for want of room, and somebody unblocked, in a real Chrome with real presses:
//   - the Library says once how many older doors were left off, on a phone and at a desk, and not again;
//   - Unblock in Settings takes them off the list and keeps when, so that their other browsers hear of it.
// Joining two browsers' lists is tried without a page, in test/sync.test.ts.
//
// What is real: this checkout's build under its built rules (trials/served.mjs). Made up: the relays (empty), BitLogin
// (blank), and what the browser has kept. Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/doors-and-blocks.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.log("FAIL not over in two minutes"); process.exit(1); }, 120000).unref();
let count = 0;
const fail = [];
const check = (name, ok, got) => { count++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
const WORDS = "Your wall holds 60 doors. 4 older ones were left off.";
const [ONE, TWO] = ["1", "2"].map((n) => n.repeat(64));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: SEALED() });
async function visitor(kept, phone) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 } }) });
  await ctx.addInitScript((kept) => {
    if (!localStorage.getItem("trial:kept")) { localStorage.setItem("trial:kept", "1"); for (const [k, v] of Object.entries(kept)) localStorage.setItem(k, v); }
  }, { "bitportal:told-prototype": String(Date.now()), "bitpulse.usage.v1": "off", ...kept });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  return { ctx, page, errors, go: (path) => page.goto(`${PORTAL}${path}`, { timeout: 60000, waitUntil: "load" }), shot: async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `doors-and-blocks-${name}.png`) }); } };
}

await Promise.all([true, false].map(async (phone) => {
  const on = phone ? "phone" : "desk";
  const v = await visitor({ "bitportal:saved-left-off": "4" }, phone);
  await v.go("/library/");
  const line = v.page.getByText(WORDS, { exact: true });
  await line.waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
  const box = await line.boundingBox().catch(() => null);
  check(`${on}: the Library says how many were left off, whole and within the page`, !!box && box.x >= 0 && box.x + box.width <= (phone ? 390 : 1280), box);
  await v.page.waitForTimeout(1500);
  await v.shot(`library-${on}`);
  await v.go("/library/");
  await v.page.waitForTimeout(1500);
  check(`${on}: and not again`, (await line.count()) === 0, await line.count());
  check(`${on}: no page errors`, v.errors.length === 0, v.errors);
  await v.ctx.close();
}));

const v = await visitor({ "bitportal:blocked": JSON.stringify([{ key: ONE, at: 20, where: "grove.example" }, { key: TWO, at: 10, where: "" }]) }, false);
await v.go("/doors/");
const row = v.page.locator(`#set-blocked li[data-key="${ONE}"]`);
await v.page.locator("#open-settings").click({ timeout: 10000 }).catch(() => {});
await row.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
await v.shot("blocked");
const button = await row.getByRole("button", { name: "Unblock" }).boundingBox().catch(() => null);
if (button) await v.page.mouse.click(button.x + button.width / 2, button.y + button.height / 2);
await v.page.waitForTimeout(400);
const kept = await v.page.evaluate(() => ({ blocked: JSON.parse(localStorage.getItem("bitportal:blocked") ?? "[]").map((b) => b.key), off: JSON.parse(localStorage.getItem("bitportal:blocked-removed") ?? "[]") }));
check("Settings: Unblock takes one off the list and leaves the other", !!button && (await row.count()) === 0 && kept.blocked.join() === TWO, { button, kept });
check("Settings: and keeps who and when", kept.off.length === 1 && kept.off[0].id === ONE && kept.off[0].at > 20, kept.off);
check("Settings: no page errors", v.errors.length === 0, v.errors);
await browser.close();
console.log(fail.length ? `${fail.length} of ${count} FAILED` : `all ${count} ok`);
process.exit(fail.length ? 1 : 0);
