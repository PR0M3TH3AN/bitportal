// Nobody is in the room before they can see it (src/walk/first-picture.ts): the room and Cyberspace, at a desk and in a
// made-up headset carried in from the start (iwer), one after another so the times mean something:
//   - the room is joined after the first picture of the place, and "You are in the room" is said after it too;
//   - a page that never draws (its frames held back) still joins, a few seconds on.
// It prints, for each, in ms from the page's own start: when the room was ready (its frames begin there), when the first
// picture came, when the room was joined and when it was said. To compare with a build from before the change, run it
// there with TIMES=1, on a quiet machine: it only prints. That build has no "picture"; "ready" and "joined" are read the
// same way in both.
//
// Real: this checkout's build, a real Chrome. Made up: the headset, the relays, BitLogin. Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/join-after-picture.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const IWER = readFileSync(`${NSWP}/node_modules/iwer/build/iwer.min.js`, "utf8");
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};
setTimeout(() => {
  console.error("join-after-picture: over four minutes, stopped");
  process.exit(2);
}, 4 * 60 * 1000).unref();
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const visit = async (path, { headset = false, still = false } = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 }, ignoreHTTPSErrors: true });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not ours */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    return route.abort();
  });
  if (still) await ctx.addInitScript(() => { if (location.pathname.startsWith("/walk/")) window.requestAnimationFrame = () => 0; });
  if (headset) await ctx.addInitScript(`if (location.pathname.startsWith("/walk/")) { ${IWER};
    window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false }); window.__xr.installRuntime({ forceInstall: true });
    document.addEventListener("DOMContentLoaded", () => navigator.xr.dispatchEvent(new Event("sessiongranted"))); }`);
  // Watched from inside the page and from its start, so the times are its own: joined is "Leave the room" standing where
  // "Join the room" was. (In a headset there is a "Leave VR" too, from its start.)
  await ctx.addInitScript(() => {
    if (!location.pathname.startsWith("/walk/")) return;
    const seen = (window.__seen = { ready: null, joined: null, said: null });
    let heard = false;
    const look = () => {
      const t = window.__bitportalTest;
      if (t?.state?.ready) seen.ready ??= performance.now();
      if (t?.controls && !heard) {
        heard = true;
        t.controls.onSay((text) => { if (/You are in the room/.test(text)) seen.said ??= performance.now(); });
      }
      if (heard && t.controls.view().sections.flatMap((x) => x.items).some((i) => i.label === "Leave the room")) seen.joined ??= performance.now();
      if (seen.ready === null || seen.joined === null) setTimeout(look, 20);
    };
    look();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(path)}`, { timeout: 60000 });
  const room = () => page.frames().find((f) => f !== page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
  const read = () => room()?.evaluate(() => ({ ...window.__seen, first: window.__bitportalTest?.state?.firstPicture ?? null, xr: window.__bitportalTest?.state?.xr })).catch(() => null);
  let got = null;
  for (const end = Date.now() + 40000; Date.now() < end; ) {
    got = await read();
    if (got?.joined && got.said && got.ready) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await ctx.close();
  return { got, errors };
};
const ms = (n) => (n === null || n === undefined ? "-" : Math.round(n));
try {
  for (const [name, path, how] of [["desk, room", "/walk/", {}], ["desk, Cyberspace", "/walk/cyberspace/", {}], ["headset, room", "/walk/", { headset: true }], ["headset, Cyberspace", "/walk/cyberspace/", { headset: true }], ["never draws", "/walk/", { still: true }]]) {
    const { got, errors } = await visit(path, how);
    console.log(`     ${name}: ready ${ms(got?.ready)}, first picture ${ms(got?.first?.picture)}, joined ${ms(got?.joined)}, said ${ms(got?.said)}, by ${got?.first?.by ?? "-"}, xr ${got?.xr}`);
    if (process.env.TIMES) continue;
    if (how.still) check(`${name}: joins all the same, by the clock`, got?.first?.by === "time" && got.joined >= got.first.opened, got);
    else {
      check(`${name}: joined after the first picture`, got?.first?.by === "picture" && got.joined > got.first.picture && got.said > got.first.picture, got);
      if (how.headset) check(`${name}: in the headset`, got?.xr === "presenting", got?.xr);
    }
    check(`${name}: no page errors`, errors.length === 0, errors);
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
