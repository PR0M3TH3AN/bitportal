// The daily totals the page that keeps the screen sends (src/shared/usage.ts, countOutcome): the first place of a visit,
// how long it took, and whether the menu came. And that nothing is sent to somebody who hasn't been shown the words, who
// switched it off, whose browser asks not to be tracked, or who chose the plain list. Relays of their own are counted.
//
//   npm run build && npm run trial -- trials/daily-counts.mjs
//
// Real: this checkout's build, BitPulse's script in it, a real Chrome. Made up: the collector (it only writes down what it
// is sent: nothing reaches the real one), the relays, BitLogin (a blank page).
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
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("daily-counts: over five minutes, stopped"); process.exit(2); }, 5 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (stored, { privacy = false } = {}) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const sent = [];
  await ctx.addInitScript(([kept, asks]) => {
    if (asks) Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true });
    if (location.origin === "https://portal.bitblocks.network" && window === window.top) for (const [k, v] of Object.entries(kept)) localStorage.setItem(k, v);
  }, [stored, privacy]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch {} }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === COLLECTOR) {
      sent.push({ path: u.pathname, body: JSON.parse(route.request().postData() ?? "null"), headers: route.request().headers() });
      return route.fulfill({ status: 204, headers: { "access-control-allow-origin": PORTAL } });
    }
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const refused = [];
  page.on("console", (m) => { if (/Content Security Policy/.test(m.text()) && m.text().includes(COLLECTOR)) refused.push(m.text().slice(0, 200)); });
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  const up = await page.locator(".shell-menu").getByRole("button", { name: /^Menu/ }).waitFor({ timeout: 60000 }).then(() => true, () => false);
  await page.waitForTimeout(4000);
  const counts = () => sent.filter((s) => s.body?.v === 2);
  return { ctx, page, up, counts, refused };
};
const SHOWN = { "bitpulse.usage.words": "2" };
try {
  const told = await visit(SHOWN);
  const got = told.counts().map((s) => s.body);
  console.log(`     sent: ${JSON.stringify(got)}`);
  const one = (name) => got.filter((b) => b.count === name);
  check("somebody shown the words: the room came up, with its menu", told.up);
  check("place: the room, came up, once", one("place").length === 1 && one("place")[0].a === "room" && one("place")[0].b === "came-up", got);
  check("place-time: a step of time on a desktop, once", one("place-time").length === 1 && /^(under-)?[0-9]/.test(one("place-time")[0].a.replace("over-", "")) && one("place-time")[0].b === "desktop", got);
  check("menu: ready, on a desktop, once", one("menu").length === 1 && one("menu")[0].a === "ready" && one("menu")[0].b === "desktop", got);
  check("arrive: the room was drawn, once, with a step of time", one("arrive").length === 1 && one("arrive")[0].a === "room" && one("arrive")[0].b === "drawn" && one("arrive-time").length === 1 && one("arrive-time")[0].b === "desktop", got);
  check("and no other field in any of them", got.length > 0 && got.every((b) => Object.keys(b).sort().join() === "a,app,b,count,v" && b.app === "bitportal"), got);
  check("sent with no cookie and no address of the page", told.counts().every((s) => !s.headers.cookie && !s.headers.referer), told.counts().map((s) => s.headers));
  check("this site's own rules let them through", told.refused.length === 0, told.refused);
  await told.ctx.close();

  const untold = await visit({});
  check("somebody who hasn't been shown the words: nothing is sent", untold.up && untold.counts().length === 0, untold.counts());
  await untold.ctx.close();

  // Relays of their own, which a visitor is invited to add, are no "no".
  const relays = await visit({ ...SHOWN, "bitportal:settings": JSON.stringify({ relays: ["wss://other.test"] }) });
  check("somebody with relays of their own: counted as anybody is", relays.up && relays.counts().some((s) => s.body.count === "place"), relays.counts());
  await relays.ctx.close();

  for (const [who, stored, o] of [
    ["who switched it off", { ...SHOWN, "bitpulse.usage.v1": "off" }],
    ["whose browser asks for privacy", SHOWN, { privacy: true }],
    ["who turned ranking off, the plain list", { ...SHOWN, "bitportal:settings": JSON.stringify({ ranking: false }) }],
  ]) {
    const v = await visit(stored, o);
    check(`somebody ${who}: nothing is sent`, v.up && v.counts().length === 0, v.counts());
    await v.ctx.close();
  }
} catch (e) {
  check("ran to the end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
