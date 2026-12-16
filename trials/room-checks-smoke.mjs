// trials/room-checks.mjs, kept in step with the room. BitLogin's opt-in case "BitPortal's real room with both signers"
// (its packages/widget/src/e2e/passkey.e2e.test.ts) imports that file and drives the real room with its real signers;
// it can only be run with BitLogin. This runs the same file's read-only helpers against a build of this checkout, with
// nobody signed in, so a change to the room's trial hooks (`state`, `controls`), its menu's sections or its words that
// the case reads is found here first, not in BitLogin's run.
//
// At a desk, in the made-up headset the case uses (ROOM_URL, `?xr=emulate`), a guest of nobody (BitLogin a blank page):
//   - roomReady: the room says it is ready and its menu is there;
//   - roomMenu: You is there, its sign-in row reads "Sign in, at login.bitportal.network" (the address compiled in), and
//     nothing of the VR way (Wallet, Files, Asks, "Use BitLogin inside VR: on") is shown to nobody;
//   - expectRoom(…, "signed-out"): the case's own expectations for nobody signed in hold;
//   - enterVr: into the headset by the room's own Enter VR, presenting;
//   - roomSaid and roomFrames answer (BitLogin's frames, blank here, are each asked and say nothing, or aren't there);
//   - the room loaded again in the headset (as after a phone's sign-in in BitLogin's case): roomSaid still answers,
//     with what the room said before and what the new one says, with no second roomReady.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit, and trials/room-checks.mjs as
// BitLogin imports it. Made up: the relays (nothing to say), BitLogin (blank pages) and the headset (iwer). Nothing
// reaches the network.
//
//   npm run build && npm run trial -- trials/room-checks-smoke.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";
// ROOM_CHECKS=<a room-checks.mjs>: try another copy of the helpers (main's, as the control).
const checks = await import(process.env.ROOM_CHECKS ?? "./room-checks.mjs");

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const DIST = process.env.ROOM_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SIGNIN = SIGN_IN_ORIGIN;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("room-checks-smoke: over four minutes, stopped: something waited with no end");
  process.exit(2);
}, 4 * 60 * 1000).unref();
/** The few of vitest's `expect` that expectRoom uses, failing as vitest's would. */
const expect = (got, said) => ({
  toBe: (want) => { if (got !== want) throw new Error(`${said}: ${JSON.stringify(got)} is not ${JSON.stringify(want)}`); },
  toMatch: (re) => { if (typeof got !== "string" || !re.test(got)) throw new Error(`${said}: ${JSON.stringify(got)} doesn't match ${re}`); },
});

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch {} }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGNIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== checks.PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(checks.ROOM_URL, { timeout: 120000 });

  let ready = false;
  try {
    await checks.roomReady(page, 90000);
    ready = true;
  } catch (e) {
    check("roomReady: the room says it is ready and its menu is there", false, String(e));
  }
  if (ready) {
    check("roomReady: the room says it is ready and its menu is there", true);
    const menu = await checks.roomMenu(page);
    check('roomMenu: You is there, its sign-in row reads "Sign in, at login.bitportal.network"', menu.tabs.includes("you") && /^Sign in, at login\.bitportal\.network/.test(menu.signIn ?? ""), menu);
    check("roomMenu: nothing of the VR way is shown to nobody", !menu.wallet && !menu.files && !menu.asks && !menu.vrOn, menu);
    let out = null;
    try {
      out = await checks.expectRoom(page, "signed-out", expect);
    } catch (e) {
      out = { error: String(e) };
    }
    check('expectRoom(…, "signed-out"): the case\'s expectations for nobody signed in hold', !!out && !out.error, out);
    check("enterVr: into the made-up headset by the room's own Enter VR", await checks.enterVr(page).catch(() => false));
    const said = await checks.roomSaid(page).catch((e) => String(e));
    check("roomSaid answers with what the room has said", Array.isArray(said), said);
    const frames = await checks.roomFrames(page, SIGNIN, { t: "state" }).catch((e) => String(e));
    check("roomFrames answers for each of BitLogin's frames (blank here: no answer, or none there)", Array.isArray(frames) && frames.every((f) => f.answer?.t === "no answer" || typeof f.answer === "object"), frames);
    // The room's frame loaded again, in the headset: a fresh window. Its words still reach roomSaid.
    await checks.room(page).evaluate(() => window.__bitportalTest.controls.say("said before it loaded again"));
    await checks.room(page).evaluate(() => { window.__bitportalTest.__before = true; location.reload(); }).catch(() => {});
    const again = await (async () => { const end = Date.now() + 90000; for (;;) { const ok = await checks.room(page).evaluate(() => window.__bitportalTest?.state?.ready === true && !!window.__bitportalTest.controls && !window.__bitportalTest.__before).catch(() => false); if (ok || Date.now() > end) return ok; await page.waitForTimeout(150); } })();
    let afterSaid = null;
    if (again) {
      await checks.room(page).evaluate(() => window.__bitportalTest.controls.say("said after it loaded again")).catch(() => {});
      const end = Date.now() + 10000;
      for (;;) {
        afterSaid = await checks.roomSaid(page).catch((e) => String(e));
        if (!Array.isArray(afterSaid) || afterSaid.includes("said after it loaded again") || Date.now() > end) break;
        await page.waitForTimeout(150);
      }
    }
    check("the room loaded again in the headset: roomSaid answers with what it said before and what the new room says", again && Array.isArray(afterSaid) && afterSaid.includes("said before it loaded again") && afterSaid.includes("said after it loaded again"), { again, said: afterSaid });
    check("the room it found is BitPortal's room, in the page that keeps the screen", new URL(checks.room(page).url()).pathname === "/walk/", { room: checks.room(page).url(), tab: page.url() });
  }
  check("no page errors", errors.length === 0, errors);
  await ctx.close();
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
