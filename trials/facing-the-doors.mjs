// Arriving in Cyberspace, the first two doors of the Feed are whole in the picture on every flat screen, with the search
// box; and at the end of a walk to a door, that door is in the middle. An upright phone saw no door at all on arriving, and
// was told "Tap a door." (the audit of 2026-12-24).
//
//   npm run build && npm run trial -- trials/facing-the-doors.mjs     (SHOTS=<folder> for pictures)
//   DIST=<another build's dist> …                                     the same on that build, for before and after
//
// - Five screens: turned just far enough, measured at the doors as they really stand (src/walk/cyberspace.ts says where
//   they will stand before they do: held to it here).
// - A phone: one tap on the first door as they arrived, and they are at it, looking at it. The same with reduced motion. And
//   somebody who drags the view on the way keeps the view they made.
// - The Cathedral, The Workshop and The Tour, each tapped from along the hall: at the end the whole door and its whole sign
//   are in the picture, the sign clear below the box at the top left. And a touch while the view still turns to the door ends the turn.
// - Come with something searched for (#q=): straight ahead, at the search hall.
// - Two phones, the second arriving while the first stands at the start: both in Cyberspace, a step apart.
//
// Real: the build under its own rules, every tap and drag, the kit's room and its WebRTC between the two. Made up: the
// relay (nothing reaches the network; the doors are the starter set's), BitLogin (a blank page). Not tried: a real phone, a
// headset.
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
setTimeout(() => { console.error("facing-the-doors: over fifteen minutes, stopped"); process.exit(2); }, 15 * 60_000).unref();
let total = 0;
const fail = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(150)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Head to door over the floor, as near as a press goes through it: the kit's DOOR_REACH. */
const REACH = 3.05;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-loopback-in-peer-connection"] });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const stored = [], subs = new Set(), errors = [];

/** Somebody arriving in Cyberspace at a screen of this size, having seen both notices, with counting off. */
async function visitor(w, h, { touch = true, hash = "", still = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, ...(still ? { reducedMotion: "reduce" } : {}) });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") {
      if (!(m[1].kind >= 20000 && m[1].kind < 30000)) stored.push(m[1]);
      ws.send(JSON.stringify(["OK", m[1].id, true, ""]));
      for (const s of subs) if (s.ws !== ws && s.filters.some((f) => matches(f, m[1]))) try { s.ws.send(JSON.stringify(["EVENT", s.id, m[1]])); } catch { /* gone */ }
    } else if (m[0] === "REQ") {
      for (const e of stored) if (m.slice(2).some((f) => matches(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
      subs.add({ ws, id: m[1], filters: m.slice(2) });
    } else if (m[0] === "CLOSE") for (const s of subs) if (s.ws === ws && s.id === m[1]) subs.delete(s);
  }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin !== PORTAL) return route.abort();
    // No tap here goes through a door: if one did, the page stays where it is.
    if (u.pathname.startsWith("/go/")) return route.fulfill({ status: 204, body: "" });
    return portal(route, u.pathname);
  });
  await ctx.addInitScript((portal) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"]]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, PORTAL);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(room, 20000)).evaluate(fn, a);
  const v = { ctx, page, ev, w, h };
  v.at = () => ev(() => window.__bitportalTest.where());
  v.doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title));
  v.screenAt = (x, y, z) => ev(([x, y, z]) => window.__bitportalTest.screenAt(x, y, z), [x, y, z]);
  v.shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `facing-the-doors-${name}.png`) }); };
  v.box = async () => (room() === page.mainFrame() ? { x: 0, y: 0 } : (await room().frameElement()).boundingBox());
  v.tap = async (x, y) => { const b = await v.box(); await page.touchscreen.tap(x + b.x, y + b.y); };
  /** Until no way is left and they stand still. */
  v.still = async (ms = 45000) => { let was = null; return until(async () => { const now = await v.at(), left = await ev(() => window.__bitportalTest.path().length); const ok = !left && was && apart(now, was) < 0.01; was = now; return ok; }, ms); };
  v.stand = async (x, z, degrees) => { await v.still(); await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, degrees]); await wait(1200); };
  await page.goto(`${PORTAL}/walk/cyberspace/${hash}`, { timeout: 60000 });
  if (!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.().inside), 90000))) { await v.shot("never-ready"); throw new Error(`Cyberspace never came up at ${w}x${h}`); }
  await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
  if (!(await until(async () => (await v.doors()).filter((d) => d.arm === "feed").length >= 4, 30000))) { await v.shot("no-doors"); throw new Error("fewer than four doors stand in the Feed"); }
  await wait(3000);
  return v;
}
/** The Feed's doors that face the arrival, the nearest first. */
const facing = async (v) => (await v.doors()).filter((d) => d.arm === "feed" && d.fz > 0.5).sort((a, b) => a.x - b.x);
/** How a door lies in the picture: its two edges from side to side, in pixels. */
const across = async (v, d) => { const e = [await v.screenAt(d.x - 0.95, 1, d.z), await v.screenAt(d.x + 0.95, 1, d.z)]; return e.every(Boolean) ? e.map((p) => p[0]) : null; };
const whole = (v, e) => !!e && Math.min(...e) >= 0 && Math.max(...e) <= v.w;

try {
  for (const [w, h, touch] of [[375, 812, true], [360, 640, true], [768, 1024, true], [812, 375, true], [1280, 800, false]]) {
    const v = await visitor(w, h, { touch }), name = `${w}x${h}`;
    const two = (await facing(v)).slice(0, 2), edges = [];
    for (const d of two) edges.push(await across(v, d));
    const box = [await v.screenAt(-0.9, 1, 600), await v.screenAt(0.9, 1, 600)].map((p) => p?.[0] ?? null);
    const turn = await v.ev(() => window.__bitportalTest.state.cyberTurn ?? null);
    console.log(`     ${name}: turned ${turn}, ${two.map((d, i) => `${d.title} at ${JSON.stringify(edges[i])}`).join(", ")}, the search box at ${JSON.stringify(box)}`);
    check(`${name}: the first two doors are whole in the picture on arriving`, two.length === 2 && edges.every((e) => whole(v, e)), { turn, edges });
    check(`${name}: the search box is in it too`, box.every((x) => x !== null && x >= 0 && x <= w), box);
    check(`${name}: those doors stand where the arrival counts on them`, two.every((d, i) => Math.abs(d.x - (6.6 + i * 2.5)) < 0.1 && Math.abs(d.z - 597.8) < 0.1), two.map((d) => [d.x, d.z]));
    await v.shot(`arrived-${name}`);
    await v.ctx.close();
  }

  for (const still of [false, true]) {
    const name = still ? "with reduced motion" : "on a phone";
    const v = await visitor(375, 812, { still });
    const [d] = await facing(v), e = await across(v, d);
    await v.tap((e[0] + e[1]) / 2, (await v.screenAt(d.x, 1.2, d.z))[1]);
    await wait(500);
    await v.still();
    await wait(1500);
    const end = await v.at(), mid = await v.screenAt(d.x, 1.2, d.z);
    console.log(`     ${name}: ended at ${JSON.stringify(end)}, ${apart(end, [d.x, d.z]).toFixed(1)} m from ${d.title}, which is at ${JSON.stringify(mid)}`);
    check(`${name}: one tap from the arrival, and they are at the door`, apart(end, [d.x, d.z]) <= REACH, end);
    check(`${name}: and it is in the middle of the picture`, !!mid && Math.abs(mid[0] - v.w / 2) < v.w * 0.06, mid);
    await v.shot(`${still ? "at-the-door-reduced-motion" : "at-the-door"}-tapped-${d.title.replace(/\W+/g, "-").toLowerCase()}`);
    await v.ctx.close();
  }

  {
    const v = await visitor(375, 812);
    const [d] = await facing(v), e = await across(v, d), b = await v.box();
    await v.tap((e[0] + e[1]) / 2, (await v.screenAt(d.x, 1.2, d.z))[1]);
    await until(() => v.ev(() => window.__bitportalTest.path().length > 0), 2000);
    await wait(700);
    const cdp = await v.ctx.newCDPSession(v.page);
    const touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: x + b.x, y: y + b.y }] });
    const walking = await v.ev(() => window.__bitportalTest.path().length > 0);
    await touch("touchStart", 300, 380);
    for (let x = 290; x >= 220; x -= 10) await touch("touchMove", x, 380);
    await touch("touchEnd");
    await v.still();
    const then = await v.screenAt(d.x + 4, 1.2, d.z);
    await wait(1500);
    const now = await v.screenAt(d.x + 4, 1.2, d.z);
    check("dragged on the way: the view they made stays as it is at the door", walking && JSON.stringify(then) === JSON.stringify(now), { walking, then, now });
    await v.ctx.close();
  }

  // What they tapped is what they see at the end, name and all: the sign is 2.2 m wide, its middle 2.82 m up (the kit's gate).
  const signOf = async (v, d) => { const p = []; for (const side of [-1.1, 1.1]) for (const up of [2.5, 3.15]) p.push(await v.screenAt(d.x + side, up, d.z)); return p; };
  const from = async (v, d) => { await v.stand(d.x - 4.5, 600, (Math.atan2(-4.5, 600 - d.z) * 180) / Math.PI); await v.tap(...(await v.screenAt(d.x, 1.2, d.z))); return until(() => v.ev(() => window.__bitportalTest.path().at(-1) ?? null), 2000); };
  // Where the box at the top left ends, which says the place's name and address: a door's sign is to be clear below it.
  const boxEnds = async (v) => {
    for (const f of v.page.frames()) for (const at of await f.getByText("portal.bitblocks.network", { exact: true }).all().catch(() => [])) {
      const b = await at.boundingBox().catch(() => null);
      if (b && b.y < 120 && b.height) return Math.round(b.y + b.height);
    }
    return null;
  };
  for (const [w, h] of [[375, 812], [360, 640], [812, 375]]) {
    const v = await visitor(w, h), box = await boxEnds(v);
    console.log(`     ${w}x${h}: the box at the top ends at ${box === null ? "a place not found: 80 is taken" : box}`);
    for (const title of w === 375 ? ["The Cathedral", "The Workshop", "The Tour"] : ["The Workshop"]) {
      const d = (await v.doors()).filter((d) => d.arm === "feed" && d.title === title).sort((a, b) => a.x - b.x)[0];
      const led = d && (await from(v, d));
      await v.still();
      await wait(1500);
      const end = await v.at(), sign = d && (await signOf(v, d)), e = d && (await across(v, d)), name = `${w}x${h}, ${title}`;
      console.log(`     ${name}: ended ${d ? apart(end, [d.x, d.z]).toFixed(2) : "?"} m off, the door at ${JSON.stringify(e)}, its sign's corners at ${JSON.stringify(sign)}`);
      check(`${name}: tapped, and within reach of it`, !!led && apart(end, [d.x, d.z]) <= REACH, { led, end, d });
      check(`${name}: the whole door is in the picture`, whole(v, e), e);
      // On a phone on its side the picture is too low for a door and its sign from anywhere within reach: only said.
      if (h > w) check(`${name}: and its whole sign, clear below the box at the top`, !!sign?.every((p) => p && p[0] >= 0 && p[0] <= w && p[1] >= (box ?? 80) + 8), { sign, box });
      await v.shot(`whole-${w}x${h}-${title.replace(/\W+/g, "-").toLowerCase()}`);
    }
    if (w === 375) {
      const d = (await v.doors()).filter((d) => d.arm === "feed" && d.title === "The Workshop")[0];
      const cdp = await v.ctx.newCDPSession(v.page), b = await v.box();
      let caught = null;
      for (let i = 0; i < 4 && !caught; i++) {
        await from(v, d);
        await v.ev(() => new Promise((done) => { const look = () => (window.__bitportalTest.path().length ? requestAnimationFrame(look) : done(true)); look(); }));
        // At the sky, where a tap does nothing else.
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 187 + b.x, y: 120 + b.y }] });
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        const then = await v.screenAt(d.x, 1.2, d.z);
        if (!then || Math.abs(then[0] - w / 2) > w * 0.15) caught = { then };
      }
      await wait(1500);
      const now = await v.screenAt(d.x, 1.2, d.z);
      check("touched while the view turns to the door: the turn ends there", !!caught && JSON.stringify(caught.then) === JSON.stringify(now), { caught, now });
    }
    await v.ctx.close();
  }

  {
    const v = await visitor(375, 812, { hash: "#q=forge" });
    const box = await v.screenAt(0, 1, 600);
    check("come with something searched for: straight ahead", !!box && Math.abs(box[0] - v.w / 2) <= 2, { box, turn: await v.ev(() => window.__bitportalTest.state.cyberTurn ?? null) });
    await v.ctx.close();
  }

  {
    const a = await visitor(375, 812), b = await visitor(375, 812);
    const members = (v) => v.ev(() => window.__bitportalTest.state.room?.members?.length ?? 0);
    check("two: they are in one room", !!(await until(async () => (await members(a)) >= 1 && (await members(b)) >= 1, 60000)), [await members(a), await members(b)]);
    await wait(8000);
    const [one, two] = [await a.at(), await b.at()];
    console.log(`     two: at ${JSON.stringify(one)} and ${JSON.stringify(two)}, ${apart(one, two).toFixed(2)} m apart`);
    check("two: both stand in Cyberspace, near its start", [one, two].every((p) => apart(p, [0, 609]) < 4), { one, two });
    check("two: and not inside one another", apart(one, two) >= 0.9, { one, two });
    for (const [who, v] of [["the first", a], ["the second", b]]) {
      const edges = [];
      for (const d of (await facing(v)).slice(0, 2)) edges.push(await across(v, d));
      check(`two: ${who} has both doors whole in the picture`, edges.length === 2 && edges.every((e) => whole(v, e)), edges);
    }
    await b.shot("two-the-second");
    await a.ctx.close();
    await b.ctx.close();
  }

  // Pictures to choose by, all at 375 by 812: straight ahead, as it was; as it is now; turned further; and standing nearer.
  if (SHOTS) {
    const v = await visitor(375, 812);
    for (const [name, x, z, a] of [["1-straight-ahead", 0, 609, 0], ["3-turned-29", 0, 609, -29], ["4-nearer", 0, 603.5, -37], ["5-nearest", 2, 600.5, -48]]) { await v.stand(x, z, a); await v.shot(`choose-${name}`); }
    await v.ctx.close();
    const as = await visitor(375, 812);
    await as.shot("choose-2-as-built");
    await as.ctx.close();
  }
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 500));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
