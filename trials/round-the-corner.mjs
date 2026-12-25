// A tap on a door of Cyberspace takes one there, on a phone, from wherever one stands. Before this, a tap walked in a
// straight line and gave up at the first corner of the cross that isn't floor; every tap after that did nothing (the audit
// of 2026-12-24: 4 of 4 tries on the live site).
//
//   npm run build && npm run trial -- trials/round-the-corner.mjs     (SHOTS=<folder> for pictures)
//   QUICK=1 …                                 two of the seven places to start from, everything else the same
//   DIST=<another build's dist> …                                     the same taps on that build, for before and after
//
// At 375×812, from the arrival and from each corner of the floor: turned to face each door the halls stand, and the door
// tapped, once, with a real touch. They must end within reach of the door that was tapped. Then a tap on the floor beyond the
// corner, and the way the audit went: turned by a real drag, tapping the first door that comes into sight.
//
// Real: the build under its own rules, every tap and drag, a real Chrome. Made up: the relays (they answer with nothing, so
// the doors are the starter set's), BitLogin (a blank page). Stand-ins: where they stand and which way they face before each
// tap (the room's test aid). Not tried: a real phone.
//
// And as people do it: tapping on and on without waiting, at one spot of the screen and after the door as it moves; and with
// somebody standing right at the corner they have to turn, on a second phone, joined through the kit's own room.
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

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-loopback-in-peer-connection"] });
const W = 375, H = 812;
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: W, height: H }, hasTouch: true, isMobile: true });
// One relay for both phones: what one sends, the other's questions are told, as a relay does.
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const stored = [], subs = new Set();
const relayFor = (c) => c.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
  let m;
  try { m = JSON.parse(String(raw)); } catch { return; }
  if (m[0] === "EVENT") {
    if (!(m[1].kind >= 20000 && m[1].kind < 30000)) stored.push(m[1]);
    ws.send(JSON.stringify(["OK", m[1].id, true, ""]));
    for (const s of subs) if (s.ws !== ws && s.filters.some((f) => matches(f, m[1]))) try { s.ws.send(JSON.stringify(["EVENT", s.id, m[1]])); } catch { /* gone */ }
  } else if (m[0] === "REQ") {
    const filters = m.slice(2);
    for (const e of stored) if (filters.some((f) => matches(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
    subs.add({ ws, id: m[1], filters });
  } else if (m[0] === "CLOSE") for (const s of subs) if (s.ws === ws && s.id === m[1]) subs.delete(s);
}));
const servePages = (c) => c.route("**/*", (route) => {
  const u = new URL(route.request().url());
  if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
  if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
  if (u.origin === ICE_FROM) return iceStandIn(route);
  // No tap here goes through a door: if one did, the page stays where it is, and the check says so.
  if (u.origin !== PORTAL) return route.abort();
  if (u.pathname.startsWith("/go/")) return route.fulfill({ status: 204, body: "" });
  return portal(route, u.pathname);
});
// Somebody who has seen both notices, with counting off: neither is what this trial is about.
const toldBefore = (c) => c.addInitScript((portal) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"]]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, PORTAL);
await relayFor(ctx);
await servePages(ctx);
await toldBefore(ctx);
const page = await ctx.newPage(), errors = [];
page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
/** The room: the page inside the shell that keeps the screen. */
const roomOf = (p) => p.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
const ev = async (fn, a) => (await until(() => roomOf(page), 20000)).evaluate(fn, a);
/** A real tap, at a place in the room's own pixels. */
const tap = async (x, y) => { const box = roomOf(page) === page.mainFrame() ? { x: 0, y: 0 } : await (await roomOf(page).frameElement()).boundingBox(); await page.touchscreen.tap(x + box.x, y + box.y); };
/** In Cyberspace, with its halls standing. */
const arrive = async () => {
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 60000 });
  if (!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000))) { await shot("never-ready"); throw new Error(`Cyberspace never came up: ${page.frames().map((f) => f.url()).join(" ")}`); }
  await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
  if (!(await until(async () => (await doors()).length >= 4, 30000))) { await shot("no-doors"); throw new Error("fewer than four doors stand in Cyberspace"); }
  await wait(3500);
};
const at = () => ev(() => window.__bitportalTest.where());
const doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title));
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Until the walk is over: no way left, and standing still. */
const still = async (ms = 45000) => { let was = null; return until(async () => { const now = await at(), left = await ev(() => window.__bitportalTest.path().length); const ok = !left && was && apart(now, was) < 0.01; was = now; return ok; }, ms); };
/** Put somewhere, turned to a spot. First any walk is over: it goes on through being put elsewhere. */
const stand = async (x, z, toX, toZ) => { await still(); await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, (Math.atan2(-(toX - x), -(toZ - z)) * 180) / Math.PI]); await wait(700); };
const onScreen = async (d) => { const p = await ev(([t, x, z]) => window.__bitportalTest.gateOnScreen?.(t, [x, z]) ?? null, [d.title, d.x, d.z]); return p && p[0] > 8 && p[0] < W - 8 && p[1] > 90 && p[1] < H - 130 ? p : null; };
const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `round-the-corner-${name}.png`) }); };
/** Where they ended up, and at which door: said for each start and case, so that a red explains itself. */
const ended = async (what) => {
  const now = await at(), all = (await doors()).map((d) => ({ title: d.title, arm: d.arm, m: apart(now, [d.x, d.z]) })).sort((a, b) => a.m - b.m), d = all[0];
  console.log(`     ${what}: ended at ${JSON.stringify(now)}, ${!d ? "with no door standing" : `${d.m <= REACH ? "at" : "NOT at a door; the nearest is"} ${d.title} (${d.arm}), ${d.m.toFixed(1)} m off`}`);
  return now;
};
/** Head to door over the floor, as near as a press goes through it: the kit's DOOR_REACH. */
const REACH = 3.05;
/** How far before a door a tap on it leads (`BEFORE_TAPPED`, src/walk/arrival-turn.ts); 1.6 on builds before it. */
const STEP = Number(process.env.STEP ?? 2.7);

/** Where the tapped door stands on the screen once the view has turned to it, from side to side: it is to be the one before them, not its neighbour (807's pictures, 2026-12-25). */
const before = async (what, d) => {
  let was = null, now = null;
  await until(async () => { now = await ev(([x, z]) => window.__bitportalTest.screenAt(x, 1.2, z), [d.x, d.z]); const same = !!now && !!was && now[0] === was[0]; was = now; return same; }, 6000);
  console.log(`     ${what}: ${d.title} stands at ${now ? `${now[0]} of ${W}` : "a place behind them"}`);
  check(`${what}: the tapped door is the one in the middle`, !!now && Math.abs(now[0] - W / 2) < W * 0.1, { now, door: d.title });
};

try {
  await arrive();
  const arrival = await at(), mid = [0, 600];
  const from = { "the arrival": arrival, "right of the way in": [2.5, 609], "left of the way in": [-2.5, 609], "the near right corner": [3.5, 603.5], "the near left corner": [-3.5, 603.5], "the far right corner": [3.5, 596.5], "the far left corner": [-3.5, 596.5] };
  let tapped = 0;
  const seenFrom = {};
  for (const [place, [x, z]] of Object.entries(from).filter((_, i) => !process.env.QUICK || i === 0 || i === 3)) {
    // The halls stand their doors again as one moves: read from here, and each again once turned to it. Those that face
    // this place, no more side on than a finger could make out.
    await stand(x, z, ...mid);
    await wait(1200);
    const inSight = (d) => { const far = apart([x, z], [d.x, d.z]); return far > REACH && apart(mid, [d.x, d.z]) < 16 && ((x - d.x) * d.fx + (z - d.z) * d.fz) / far > 0.15; };
    const all = (await doors()).filter(inSight), notes = (seenFrom[place] = { inSight: all.length, tapped: 0 });
    for (const was of all) {
      await stand(x, z, was.x, was.z);
      const d = (await doors()).filter((o) => o.title === was.title && o.arm === was.arm).sort((a, b) => apart([a.x, a.z], [was.x, was.z]) - apart([b.x, b.z], [was.x, was.z]))[0];
      if (!d) { console.log(`     ${place}: ${was.title} stands there no more`); continue; }
      const p = await onScreen(d);
      if (!p) { console.log(`     ${place}: ${d.title} isn't on the screen, at ${JSON.stringify([d.x, d.z])}, listed at ${JSON.stringify([was.x, was.z])}, from ${JSON.stringify(await at())}`); continue; }
      await tap(...p);
      const led = await until(() => ev(() => window.__bitportalTest.path().at(-1) ?? null), 1500);
      // What stood under the finger: the door meant, or one before it. Its step is STEP out from it.
      const hit = led && (await doors()).find((o) => apart(led, [o.x + o.fx * STEP, o.z + o.fz * STEP]) < 0.25);
      // Between doors, or on a wall: a press on the floor, tried further down.
      if (led && !hit && process.env.DIST === undefined) { console.log(`     ${place}: no door under the finger at ${d.title}, the way led to ${JSON.stringify(led)}`); await still(); await ended(place); continue; }
      const meant = hit ?? d;
      tapped++;
      notes.tapped++;
      await still();
      const end = await ended(`${place}, tapped ${meant.title}`);
      check(`from ${place}, one tap on ${meant.title}: there`, apart(end, [meant.x, meant.z]) <= REACH, { end, door: [meant.x, meant.z], led });
      await before(`from ${place}, one tap on ${meant.title}`, meant);
      if (tapped <= 3 || Math.min(apart(end, [meant.x, meant.z]), 99) > REACH) await shot(`door-${tapped}-tapped-${meant.title.replace(/\W+/g, "-").toLowerCase()}`);
    }
  }
  console.log(`     doors in sight and tapped: ${JSON.stringify(seenFrom)}`);
  const could = Object.entries(seenFrom).filter(([, n]) => n.inSight);
  check("from every place with doors in sight, one at least was tapped", could.length >= 2 && could.every(([, n]) => n.tapped > 0), seenFrom);

  // The floor of the Feed hall, seen over the corner that isn't floor: tapped until there, a few steps at a time.
  await stand(2.5, 609, 8, 600);
  let taps = 0;
  for (; taps < 6 && (await at())[0] < 6; taps++) {
    const p = await ev(() => window.__bitportalTest.screenAt(8, 0, 600));
    if (!p || p[0] < 0 || p[0] > W || p[1] > H - 130) { const [x, z] = await at(); await stand(x, z, 8, 600); continue; }
    await tap(...p);
    await still();
  }
  check("the floor beyond a corner, tapped: there in a few taps", (await at())[0] >= 5.9, { at: await at(), taps });

  // As the audit went: arrive, drag the view round until a door is in sight, tap it, and tap it again.
  await arrive();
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
    await tap(...(await onScreen(seen)));
    await wait(500);
    await still();
    const end = await ended("as the audit went"), near = Math.min(...(await doors()).map((d) => apart(end, [d.x, d.z])));
    check("and one tap on it takes them to a door", near <= REACH, { end, near, seen });
    await shot("as-the-audit-went");
  }
  // Impatient: on and on, without waiting for anything.
  const first = (await doors()).filter((d) => d.arm === "feed").sort((a, b) => apart(mid, [a.x, a.z]) - apart(mid, [b.x, b.z]))[1];
  for (const [how, gap] of [["at one spot, very fast", 180], ["at one spot, twice a second", 500]]) {
    await stand(...arrival, first.x, first.z);
    const p = await onScreen(first);
    await tap(...p);
    const led = await until(() => ev(() => window.__bitportalTest.path().at(-1) ?? null), 1500);
    const meant = led && (await doors()).find((o) => apart(led, [o.x + o.fx * STEP, o.z + o.fz * STEP]) < 0.25);
    for (let i = 0; i < 6; i++) { await wait(gap); await tap(...p); }
    await still();
    const end = await ended(`impatient, ${how}, tapped ${meant?.title}`);
    check(`impatient, ${how}: they are at the door they tapped`, !!meant && apart(end, [meant.x, meant.z]) <= REACH, { end, led, meant });
    if (meant) await before(`impatient, ${how}`, meant);
  }
  await stand(...arrival, first.x, first.z);
  let chased = 0;
  for (let i = 0; i < 8 && apart(await at(), [first.x, first.z]) > REACH; i++) { const p = await onScreen(first); if (p) { await tap(...p); chased++; } await wait(300); }
  await still();
  await ended(`impatient, after ${first.title} as it moves`);
  check("impatient, after the door as it moves: they are at it", apart(await at(), [first.x, first.z]) <= REACH, { at: await at(), chased, first });

  // A better door seen half a second after the first was tapped: there, and not by the first.
  const stopOf = (d) => [d.x + d.fx * STEP, d.z + d.fz * STEP];
  const ledTo = async (not) => until(async () => { const led = await ev(() => window.__bitportalTest.path().at(-1) ?? null); return (led && (await doors()).find((o) => o.title !== not && apart(led, stopOf(o)) < 0.25)) || null; }, 700);
  // From the far side of the crossing, where the doors along the hall stand well apart on a phone's screen.
  const seat = async () => { const there = (await doors()).filter((d) => d.arm === "feed"); const m = there.reduce((a, d) => [a[0] + d.x / there.length, a[1] + d.z / there.length], [0, 0]); await stand(-3, 601.5, Math.min(m[0], 10), m[1]); };
  await seat();
  await wait(1200);
  await seat();
  const byFar = async () => (await doors()).filter((d) => d.arm === "feed" && apart(mid, [d.x, d.z]) < 20).sort((a, b) => apart(mid, [b.x, b.z]) - apart(mid, [a.x, a.z]));
  let one = null, better = null;
  for (const d of await byFar()) { const p = await onScreen(d); if (!p) continue; await tap(...p); if ((one = await ledTo(null))) break; await still(); await seat(); }
  check("a better door: the first one is being walked to", !!one, await doors());
  await wait(500);
  const tried = [];
  for (const d of one ? (await doors()).filter((d) => d.arm === "feed" && apart(stopOf(d), stopOf(one)) > 2).sort((a, b) => apart(mid, [a.x, a.z]) - apart(mid, [b.x, b.z])) : []) { const p = await onScreen(d), of = await onScreen(one); tried.push([d.title, p, of]); if (!p || (of && apart(p, of) < 40)) continue; await tap(...p); if ((better = await ledTo(one.title))) break; }
  check("a better door: the way leads there now", !!better, { one: one?.title, tried, path: await ev(() => window.__bitportalTest.path()) });
  if (!better) { await still(); await ended(`a better door, first tapped ${one?.title}, no second one found`); }
  if (one && better) {
    let past = Infinity;
    await until(async () => { const now = await at(); past = Math.min(past, apart(now, stopOf(one))); return !(await ev(() => window.__bitportalTest.path().length)); }, 45000);
    const end = await ended(`a better door, tapped ${one.title}, then ${better.title}`), between = apart(stopOf(one), stopOf(better));
    check("a better door: they are at it, and didn't go by the first", apart(end, [better.x, better.z]) <= REACH && past > 1, { end, one: one.title, better: better.title, past, between });
    console.log(`     first ${one.title}, then ${better.title}; never nearer the first than ${past.toFixed(1)} m (${between.toFixed(1)} m between them)`);
  }

  // Somebody right where they have to turn.
  const other = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: W, height: H }, hasTouch: true, isMobile: true });
  await relayFor(other);
  await servePages(other);
  await toldBefore(other);
  const them = await other.newPage();
  await them.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  await until(() => roomOf(them)?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const met = await until(() => ev(() => (window.__bitportalTest.state.room?.members?.length ?? 0) >= 1), 60000);
  check("somebody in the way: the two are in one room", !!met, await ev(() => window.__bitportalTest.state.room ?? null));
  await wait(7000);
  await roomOf(them).evaluate(() => window.__bitportalTest.teleport(1.8, 601.8));
  await stand(...arrival, first.x, first.z);
  await wait(2500);
  await shot("somebody-in-the-way");
  const p = await onScreen(first);
  await tap(...p);
  if (!(await until(() => ev(() => window.__bitportalTest.path().length > 0), 1500))) {
    // The tap met the person, and shows who they are: beside them, then, as one would.
    console.log("     the tap met the person first");
    await shot("the-person-was-tapped");
    await tap(p[0] + 34, p[1]);
  }
  await wait(600);
  await still();
  const past = await ended("somebody in the way"), nearest = Math.min(...(await doors()).map((d) => apart(past, [d.x, d.z])));
  check("somebody in the way: past them, and at a door", nearest <= REACH && past[0] > 3.6, { past, nearest });
  await other.close();

  check("no door was gone through on the way", !(await ev(() => window.__bitportalTest.state.leaving ?? null)));
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  await shot("at-the-end").catch(() => {});
  check("ran to its end", false, String(e).slice(0, 500));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
