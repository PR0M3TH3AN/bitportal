// A tap on a door of Cyberspace takes one there, on a phone, from wherever one stands. Before this, a tap walked in a
// straight line and gave up at the first corner of the cross that isn't floor; every tap after that did nothing (the audit
// of 2026-12-24: 4 of 4 tries on the live site).
//
//   npm run build && npm run trial -- trials/round-the-corner.mjs     (SHOTS=<folder> for pictures)
//   DIST=<another build's dist> …                                     the same taps on that build, for before and after
//
// At 375×812, from the arrival and from each corner of the floor: turned to face each door the halls stand, and the door
// tapped, once, with a real touch. They must end within reach of the door that was tapped. Then a tap on the floor beyond the
// corner, and the way the audit went: turned by a real drag, tapping the first door that comes into sight.
//
// Real: the build under its own rules, every tap and drag, a real Chrome. Made up: the relays (they answer with nothing, so
// the doors are the starter set's), BitLogin (a blank page). Stand-ins: where they stand and which way they face before each
// tap (the room's test aid). Not tried: a real phone.
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist"), SHOTS = process.env.SHOTS;
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const portal = servedFrom(DIST);
setTimeout(() => { console.error("round-the-corner: over fifteen minutes, stopped"); process.exit(2); }, 15 * 60_000).unref();
let total = 0;
const fail = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(150)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const W = 375, H = 812;
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: W, height: H }, hasTouch: true, isMobile: true });
await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
await ctx.route("**/*", (route) => {
  const u = new URL(route.request().url());
  if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
  if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
  if (u.origin === ICE_FROM) return iceStandIn(route);
  // No tap here goes through a door: if one did, the page stays where it is, and the check says so.
  if (u.origin !== PORTAL || u.pathname.startsWith("/go/")) return route.abort();
  return portal(route, u.pathname);
});
const page = await ctx.newPage(), errors = [];
page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
const ev = (fn, a) => page.evaluate(fn, a);
const at = () => ev(() => window.__bitportalTest.where());
const doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title));
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Until the walk is over: no way left, and standing still. */
const still = async (ms = 45000) => { let was = null; return until(async () => { const now = await at(), left = await ev(() => window.__bitportalTest.path().length); const ok = !left && was && apart(now, was) < 0.01; was = now; return ok; }, ms); };
const stand = async (x, z, toX, toZ) => { await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, (Math.atan2(-(toX - x), -(toZ - z)) * 180) / Math.PI]); await wait(700); };
const onScreen = async (d) => { const p = await ev(([t, x, z]) => window.__bitportalTest.gateOnScreen?.(t, [x, z]) ?? null, [d.title, d.x, d.z]); return p && p[0] > 8 && p[0] < W - 8 && p[1] > 90 && p[1] < H - 130 ? p : null; };
const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `round-the-corner-${name}.png`) }); };
/** Head to door over the floor, as near as a press goes through it: the kit's DOOR_REACH. */
const REACH = 3.05;

try {
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 120000);
  await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
  await until(async () => (await doors()).length >= 4, 30000);
  await wait(2500);
  const arrival = await at(), mid = [0, 600];
  const from = { "the arrival": arrival, "right of the way in": [2.5, 609], "left of the way in": [-2.5, 609], "the near right corner": [3.5, 603.5], "the near left corner": [-3.5, 603.5], "the far right corner": [3.5, 596.5], "the far left corner": [-3.5, 596.5] };
  let tapped = 0;
  for (const [place, [x, z]] of Object.entries(from)) {
    const all = await doors();
    for (const d of all.filter((d) => apart([x, z], [d.x, d.z]) > REACH && apart(mid, [d.x, d.z]) < 16)) {
      await stand(x, z, d.x, d.z);
      const p = await onScreen(d);
      if (!p) continue;
      await page.touchscreen.tap(...p);
      const led = await until(() => ev(() => window.__bitportalTest.path().at(-1) ?? null), 1500);
      // What stood under the finger: the door meant, or one before it. Its step is 1.6 m out from it.
      const hit = led && (await doors()).find((o) => apart(led, [o.x + o.fx * 1.6, o.z + o.fz * 1.6]) < 0.25);
      // Between doors, or on a wall: a press on the floor, tried further down.
      if (led && !hit && process.env.DIST === undefined) { console.log(`     ${place}: no door under the finger at ${d.title}`); continue; }
      const meant = hit ?? d;
      tapped++;
      await still();
      const end = await at();
      check(`from ${place}, one tap on ${meant.title}: there`, apart(end, [meant.x, meant.z]) <= REACH, { end, door: [meant.x, meant.z], led });
      if (tapped <= 3) await shot(`door-${tapped}`);
    }
  }
  check("doors were tapped from everywhere", tapped >= 14, tapped);

  // The floor of the Feed hall, seen over the corner that isn't floor: tapped until there, a few steps at a time.
  await stand(2.5, 609, 8, 600);
  let taps = 0;
  for (; taps < 6 && (await at())[0] < 6; taps++) {
    const p = await ev(() => window.__bitportalTest.screenAt(8, 0, 600));
    if (!p || p[0] < 0 || p[0] > W || p[1] > H - 130) { const [x, z] = await at(); await stand(x, z, 8, 600); continue; }
    await page.touchscreen.tap(...p);
    await still();
  }
  check("the floor beyond a corner, tapped: there in a few taps", (await at())[0] >= 5.9, { at: await at(), taps });

  // As the audit went: arrive, drag the view round until a door is in sight, tap it, and tap it again.
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 120000);
  await until(async () => (await doors()).length >= 4, 30000);
  await wait(3500);
  let seen = null;
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  for (let i = 0; i < 12 && !seen; i++) {
    await touch("touchStart", 300, 380);
    for (let x = 290; x >= 240; x -= 10) await touch("touchMove", x, 380);
    await touch("touchEnd");
    await wait(500);
    for (const d of (await doors()).filter((d) => d.arm === "feed")) if (!seen && (await onScreen(d))) seen = d;
  }
  check("dragged round: a door of the Feed comes into sight", !!seen, await doors());
  if (seen) {
    await page.touchscreen.tap(...(await onScreen(seen)));
    await wait(500);
    await still();
    const end = await at(), near = Math.min(...(await doors()).map((d) => apart(end, [d.x, d.z])));
    check("and one tap on it takes them to a door", near <= REACH, { end, near, seen });
    await shot("as-the-audit-went");
  }
  check("no door was gone through on the way", !(await ev(() => window.__bitportalTest.state.leaving ?? null)));
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 500));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
