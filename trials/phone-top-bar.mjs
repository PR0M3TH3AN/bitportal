// The bar at the top of a page on a phone, at 390, 360 and 320 wide: every button on one line, none past the edge or over
// another, and the word BitPortal whole or not there at all. In the lobby, Settings opens at one tap; signed in, a long
// name gives way and nothing else does. At a desk the bar is as it was.
//
// What is real: a build under its own rules (trials/served.mjs), Chrome, the tap. Made up: no relay answers, BitLogin is
// blank, and the long name and its picture are put into the button by hand. Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/phone-top-bar.mjs      (SHOTS=<folder> keeps pictures; DIST=<folder> another build)
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.log("FAIL not over in two minutes"); process.exit(1); }, 120000).unref();
let count = 0;
const fail = [];
const check = (name, ok, got) => { count++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };

const PAGES = [["front page", "/"], ["lobby", "/doors/"], ["library", "/library/"], ["account", "/account/"], ["publish", "/publish/"], ["start", "/start/"]];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: SEALED() });

/** The bar as it is drawn: each button's box and how many lines its words take, and how much of the word BitPortal shows. */
const bar = (page) => page.evaluate(() => {
  const lines = (el) => { const r = document.createRange(); r.selectNodeContents([...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())); return new Set([...r.getClientRects()].filter((b) => b.width > 1 && b.height < 24).map((b) => Math.round(b.top / 6))).size; };
  const row = document.querySelector(".top-row").getBoundingClientRect();
  const mark = document.querySelector(".wordmark");
  const inside = mark.getBoundingClientRect();
  const word = document.createRange();
  word.selectNodeContents([...mark.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()));
  const w = word.getBoundingClientRect();
  const hidden = getComputedStyle(mark).overflow === "hidden";
  const shown = !hidden || w.top < inside.bottom;
  return {
    wide: innerWidth, scrolls: document.documentElement.scrollWidth > innerWidth, high: Math.round(row.height),
    buttons: [...document.querySelectorAll(".top-actions .button")].map((b) => { const r = b.getBoundingClientRect(); return { says: b.textContent, left: Math.round(r.left * 10) / 10, right: Math.round(r.right * 10) / 10, high: Math.round(r.height), lines: lines(b), cut: b.scrollWidth > b.clientWidth + 1 }; }),
    word: !shown ? "gone" : !hidden || (w.right <= inside.right + 0.5 && w.bottom <= inside.bottom + 0.5) ? "whole" : "cut", wordRight: Math.round(w.right), markRight: Math.round(mark.querySelector(".glyph").getBoundingClientRect().right),
  };
});
const good = (b, o = {}) => !b.scrolls && b.word !== "cut" && b.buttons.length > 1 && b.buttons.every((x, i) => x.lines === 1 && x.high >= 38 && x.high <= 40 && x.right <= b.wide - 12 && (!i || x.left - b.buttons[i - 1].right >= 3.5) && (!x.cut || x.says === o.mayCut))
  && (b.word === "gone" ? b.markRight + 14 : b.wordRight + 4) <= b.buttons[0].left;

async function open(width, height, path, phone = true) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width, height }, ...(phone ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}) });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  const page = await ctx.newPage();
  await page.goto(`${PORTAL}${path}`, { timeout: 60000, waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page };
}
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `phone-top-bar-${name}.png`) }); };

const LONG = "Alexandria of the Northern Lighthouse";
const jobs = [];
for (const width of [390, 360, 320]) for (const [name, path] of PAGES) jobs.push(async () => {
  const { ctx, page } = await open(width, 780, path);
  const b = await bar(page);
  check(`${name} at ${width}: each button on one line, inside the page, the word whole or gone`, good(b), b);
  if (name === "lobby" || (name === "front page" && width === 390)) await shot(page, `${name.replace(" ", "-")}-${width}`);
  if (name === "lobby") {
    const box = await page.locator("#open-settings").boundingBox();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    const opened = await page.locator("dialog[open]", { hasText: "Settings" }).waitFor({ state: "visible", timeout: 8000 }).then(() => true, () => false);
    check(`lobby at ${width}: Settings opens at one tap`, opened && box.width >= 44, box);
    await page.reload({ waitUntil: "load" });
    await page.evaluate((says) => { const face = document.createElement("canvas"); face.className = "who-picture"; face.width = face.height = 8; document.getElementById("account-link").replaceChildren(face, says); }, LONG);
    const named = await bar(page);
    check(`lobby at ${width}, signed in with a long name: only the name is cut short`, good(named, { mayCut: LONG }), named);
    if (width !== 320) await shot(page, `lobby-long-name-${width}`);
  }
  await ctx.close();
});
jobs.push(async () => {
  const { ctx, page } = await open(1280, 800, "/doors/", false);
  const b = await bar(page);
  check("lobby at a desk: the word whole, the buttons as tall as they were", b.word === "whole" && b.high === 68 && b.buttons.every((x) => x.high === 46 && x.lines === 1), b);
  await shot(page, "lobby-desk");
  await ctx.close();
});
try {
  const next = jobs[Symbol.iterator]();
  await Promise.all([1, 2, 3].map(async () => { for (const job of next) await job().catch((e) => check("a case ran to its end", false, String(e).slice(0, 400))); }));
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${count} failed: ${fail.join("; ")}` : `all ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
