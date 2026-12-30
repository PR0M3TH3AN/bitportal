// Coming back to Cyberspace: by the door they left through, turned down the hall, with it large at one side and the next ones
// ahead (src/shared/cyber-back.ts, src/walk/cyberspace.ts `standBy`). Before, everybody came back to the start.
//
//   npm run build && npm run trial -- trials/back-by-the-door.mjs     (SHOTS=<folder> for pictures)
//   DIST=<another build's dist> …                                     the same on that build, for before and after
//
// - A phone: in at the first door by taps, and back; the same at the last door of the Feed, many pages down; and then again:
//   used up, they arrive at the start. Loaded again: where they stood.
// - The door is gone: the same place in the hall. The hall is shorter: its end. The browser's Back, and a computer.
// - Found by a search: the same words are searched again, and they stand by that door. Nothing of it is in the address.
// - Enter on the front page: always the start.
// - Two phones come back by one door: a step apart.
// - A made-up headset, the head turned well aside: they look down the hall (or at the crossing) all the same, turned once,
//   under the stars.
//
// Real: the build under its own rules, every tap, the kit's room and its WebRTC between the two. Made up: the relay (nothing
// reaches the network; the doors are the starter set's), the worlds behind the doors (a blank page at /go/), BitLogin (a
// blank page), the headset (iwer), and in the cases that say so the note in the tab. Not tried: a real sign-in or sign-out (whose it is
// goes by this browser's note, made up here), a real headset.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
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
/** A page of its own behind a door. It says where it is, as the Airlock does, or the page around clears it after four seconds. */
const AWAY = `<!doctype html><title>away</title>Away<script>if (parent !== self) parent.postMessage({ nswp: "here", at: location.pathname }, "*");</script>`;
/**
 * A headset slow with its first word on where the head is. `frames`: none is drawn until Cyberspace is built, and a moment
 * more. `pose`: they are drawn, and the first ten from then on know no pose, as a headset's may. Ten seconds at most, and
 * then `window.__xrLate` says so: a run that waited that long shows nothing.
 */
const LATE = {
  common: `
  const from = performance.now();
  window.__xrLate = null;
  const built = () => { try { const c = window.__bitportalTest?.cyberspace?.(); return !!(c?.built || c?.inside); } catch { return false; } };
  const over = (why) => (window.__xrLate = { why, ms: Math.round(performance.now()) });`,
  frames: `
  const real = XRSession.prototype.requestAnimationFrame;
  let since = 0;
  XRSession.prototype.requestAnimationFrame = function (fn) {
    if (window.__xrLate) return real.call(this, fn);
    const look = () => {
      if (!since && built()) since = performance.now();
      if (since && performance.now() - since > 300) over("built"); else if (performance.now() - from > 10000) over("ten seconds");
      if (window.__xrLate) real.call(this, fn); else setTimeout(look, 20);
    };
    look();
    return 0;
  };`,
  pose: `
  const real = XRFrame.prototype.getViewerPose;
  let last = null, n = 0;
  XRFrame.prototype.getViewerPose = function (space) {
    if (window.__xrLate) return real.call(this, space);
    if (this !== last) { last = this; if (built() && ++n > 10) over("built"); else if (performance.now() - from > 10000) over("ten seconds"); }
    return window.__xrLate ? real.call(this, space) : null;
  };`,
};
/** "On my own", as src/shared/shared-halls.ts keeps it. */
const ALONE_KEY = "bitportal:search-alone";
const IWER = readFileSync(join(NSWP, "node_modules", "iwer", "build", "iwer.min.js"), "utf8");
setTimeout(() => { console.error("back-by-the-door: over twenty-five minutes, stopped"); process.exit(2); }, 25 * 60_000).unref();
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
async function visitor(w, h, { touch = true, path = "/walk/cyberspace/", note = null, headset = null, late = null, alone = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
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
    // Where a door leads: a page of its own, as another world is.
    if (u.pathname.startsWith("/go/")) return route.fulfill({ status: 200, contentType: "text/html", body: AWAY });
    return portal(route, u.pathname);
  });
  await ctx.addInitScript((portal) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"]]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, PORTAL);
  if (alone) await ctx.addInitScript(([portal, key]) => { try { if (location.origin === portal) localStorage.setItem(key, "1"); } catch { /* a locked box */ } }, [PORTAL, ALONE_KEY]);
  // The note a tab would have, once: as if they had left by that door.
  if (note) await ctx.addInitScript(([portal, note]) => { try { if (location.origin === portal && !sessionStorage.getItem("trial:noted")) { sessionStorage.setItem("trial:noted", "1"); sessionStorage.setItem("bitportal:cyber-back", JSON.stringify({ who: "", ...note, at: Date.now() })); } } catch { /* a locked box */ } }, [PORTAL, note]);
  // A headset that grants the page a session, its wearer's head turned `headset` degrees to the left.
  if (headset !== null) await ctx.addInitScript(`if (location.pathname.startsWith("/walk/")) {
${IWER};
window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false });
window.__xr.installRuntime({ forceInstall: true });
window.__xr.quaternion.set(0, ${Math.sin((headset * Math.PI) / 360)}, 0, ${Math.cos((headset * Math.PI) / 360)});
${late ? `{${LATE.common}${LATE[late]}
}` : ""}
document.addEventListener("DOMContentLoaded", () => navigator.xr.dispatchEvent(new Event("sessiongranted")));
}`);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(room, 20000)).evaluate(fn, a);
  const v = { ctx, page, ev, w, h };
  /** Whether a door's page is what they see, in the frame or as the whole page. */
  v.away = () => page.frames().some((f) => { try { return new URL(f.url()).pathname.startsWith("/go/"); } catch { return false; } });
  v.at = () => ev(() => window.__bitportalTest.where());
  v.doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title));
  v.screenAt = (x, y, z) => ev(([x, y, z]) => window.__bitportalTest.screenAt(x, y, z), [x, y, z]);
  v.shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `back-by-the-door-${name}.png`) }); };
  v.box = async () => (room() === page.mainFrame() ? { x: 0, y: 0 } : (await room().frameElement()).boundingBox());
  v.tap = async (x, y) => { const b = await v.box(); await page.touchscreen.tap(x + b.x, y + b.y); };
  /** Until no way is left and they stand still. */
  v.still = async (ms = 45000) => { let was = null; return until(async () => { const now = await v.at(), left = await ev(() => window.__bitportalTest.path().length); const ok = !left && was && apart(now, was) < 0.01; was = now; return ok; }, ms); };
  v.stand = async (x, z, degrees) => { await v.still(); await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, degrees]); await wait(1200); };
  /** Until Cyberspace is up, seen, and its doors stand. */
  v.ready = async () => {
    if (!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.().inside && window.__bitportalTest.crossing() === "none"), 90000))) { await v.shot("never-ready"); throw new Error(`Cyberspace never came up at ${w}x${h}`); }
    if (!(await until(async () => (await v.doors()).filter((d) => d.arm === "feed").length >= 4, 30000))) { await v.shot("no-doors"); throw new Error("fewer than four doors stand in the Feed"); }
  };
  v.go = async (to) => { await page.goto(`${PORTAL}${to}`, { timeout: 60000 }); await v.ready(); };
  v.back = () => ev(() => window.__bitportalTest.state.cameBack ?? null);
  v.looks = () => ev(() => window.__bitportalTest.looks?.() ?? null);
  v.note = () => ev(() => sessionStorage.getItem("bitportal:cyber-back"));
  if (path) await v.go(path);
  return v;
}
const START = [0, 609];
const across = async (v, d) => { const ax = Math.abs(d.fz) > 0.5 ? [0.95, 0] : [0, 0.95]; const e = [await v.screenAt(d.x - ax[0], 1, d.z - ax[1]), await v.screenAt(d.x + ax[0], 1, d.z + ax[1])]; return e.every(Boolean) ? e.map((p) => p[0]) : null; };
const whole = (v, e) => !!e && Math.min(...e) >= 0 && Math.max(...e) <= v.w;
/** Tapped, and tapped again as they get there, until the page has gone to where it leads. */
async function through(v, d) {
  for (let i = 0; i < 6; i++) {
    if (v.away()) return true;
    const at = await v.screenAt(d.x, 1.2, d.z).catch(() => null);
    if (at && at[0] > 0 && at[0] < v.w) await v.tap(at[0], at[1]).catch(() => {});
    await until(v.away, 5000);
  }
  return v.away();
}
/** Come back by `d`: near it, not at the start, it whole at one side, another ahead of it in the picture (`more`: none is, by the last one), and in time. */
async function byDoor(name, v, d, more = true) {
  const at = await v.at(), back = await v.back(), again = (await v.doors()).filter((x) => x.title === d.title).sort((a, b) => apart([a.x, a.z], at) - apart([b.x, b.z], at))[0];
  const e = again && (await across(v, again));
  const others = [];
  for (const x of await v.doors()) if (x.arm === d.arm && x.title !== d.title && whole(v, await across(v, x))) others.push(x.title);
  console.log(`     ${name}: ${d.title} at ${d.x.toFixed(1)}, ${d.z.toFixed(1)}; stood at ${JSON.stringify(at)}, the door at ${JSON.stringify(e)}, ${others.length} more whole, ${JSON.stringify(back)}`);
  check(`${name}: they stand by the door they left through`, !!again && apart(at, [again.x, again.z]) < 4.2, { at, again });
  check(`${name}: it is whole in the picture${more ? ", and so is another further on" : ""}`, whole(v, e) && (!more || others.length >= 1), { e, others });
  check(`${name}: the stars waited a second for it at most`, back?.to === "door" && back.ms <= 1300, back);
}

try {
  let first, last;
  {
    const v = await visitor(375, 812);
    first = (await v.doors()).filter((d) => d.arm === "feed" && d.fz > 0.5).sort((a, b) => a.x - b.x)[0];
    check("a phone: through the first door by taps", await through(v, first), v.page.url());
    await v.go("/walk/cyberspace/");
    await byDoor("a phone, the first door", v, first);
    await v.shot("first-door");
    // Loaded again at once: still there.
    const was = [await v.at(), await v.looks()];
    await wait(1500);
    await v.page.reload();
    await v.ready();
    const now = [await v.at(), await v.looks()];
    check("loaded again: where they stood, looking the same way", apart(was[0], now[0]) < 0.3 && Math.abs(was[1] - now[1]) < 2, { was, now });
    await v.go("/walk/cyberspace/?again=1");
    check("used up: come another way after that, they arrive at the start", apart(await v.at(), START) < 0.3, await v.at());

    // The last door of the Feed there is: walked to its end, a stretch at a time, as its pages come.
    let far = 0;
    for (let i = 0; i < 40; i++) {
      const end = Math.max(...(await v.doors()).filter((d) => d.arm === "feed").map((d) => d.x));
      if (end <= far + 0.1) break;
      far = end;
      await v.ev((x) => { window.__bitportalTest.teleport(x, 600); window.__bitportalTest.face(-90); }, end - 2.5);
      await wait(1800);
    }
    last = (await v.doors()).filter((d) => d.arm === "feed").sort((a, b) => b.x - a.x)[0];
    await v.ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [last.x, 600, last.z < 600 ? 0 : 180]);
    await wait(1200);
    check("a phone: through the last door by taps", await through(v, last), v.page.url());
    await v.go("/walk/cyberspace/?last=1");
    await byDoor("a phone, the last door", v, last, false);
    await v.shot("last-door");
    check("a phone: through that door again", await through(v, last), v.page.url());
    // The door's page is in the frame: the tab's Back takes the frame back, and the page around stays.
    await v.page.evaluate(() => history.back());
    check("the browser's Back leaves the door's page", await until(() => !v.away(), 20000), v.page.frames().map((f) => f.url()));
    await v.ready();
    check("the browser's Back: near that door too", apart(await v.at(), [last.x, last.z]) < 4.2, await v.at());
    await v.ctx.close();
  }

  const noted = (o) => ({ by: "door", arm: "feed", along: first.x - 3.6, x: 0, z: 609, yaw: 0, query: "", topic: "", ...o });
  // Whose it is. Who is signed in is this browser's own note, made up here: the sign-in address answers nothing in this trial.
  {
    const ADA = "a".repeat(64), BO = "b".repeat(64), GUEST = "c".repeat(64);
    const as = (v, who, guest) => v.ev(([who, guest]) => {
      if (who) localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: who, until: 0 })); else localStorage.removeItem("bitportal:signed-in");
      if (guest) localStorage.setItem("bitportal:guest", JSON.stringify({ pubkey: guest })); else localStorage.removeItem("bitportal:guest");
    }, [who, guest]);
    for (const [name, before, after, stays] of [["another account in your room after they left by a door", [ADA, null], [BO, null], false], ["signed out from outside after they left by a door", [ADA, null], [null, null], false], ["a guest who signs in", [null, GUEST], [ADA, null], true]]) {
      const v = await visitor(375, 812);
      await as(v, ...before);
      await v.go("/walk/cyberspace/#q=forge");
      const d = await until(async () => (await v.doors()).filter((x) => x.arm === "search").sort((a, b) => b.z - a.z)[0], 20000);
      await v.ev(([z, a]) => { window.__bitportalTest.teleport(0, z); window.__bitportalTest.face(a); }, [d.z, d.x > 0 ? -90 : 90]);
      await wait(1200);
      await through(v, d);
      await v.page.goto(`${PORTAL}/walk/`, { timeout: 60000 });
      await until(() => v.ev(() => window.__bitportalTest?.state?.ready === true), 90000);
      await as(v, ...after);
      await v.go("/walk/cyberspace/");
      const got = { at: await v.at(), query: await v.ev(() => window.__bitportalTest.cyberspace().query), back: await v.back() };
      if (stays) check(`${name}: keeps their door and what they searched for`, got.query === "forge" && got.back?.to === "door", got);
      else check(`${name}: nothing of it is left, and they arrive at the start`, got.query === "" && apart(got.at, START) < 0.3, got);
      await v.ctx.close();
    }
  }

  // Searching on their own when they left: on their own when they come back, and nothing of the search is said to the room.
  {
    const a = await visitor(375, 812), b = await visitor(375, 812, { note: noted({ id: "37300:nobody:nowhere", along: 5.5, query: "forge" }), alone: true });
    const members = (v) => v.ev(() => window.__bitportalTest.state.room?.members?.length ?? 0);
    const met = await until(async () => (await members(a)) >= 1 && (await members(b)) >= 1, 60000);
    await wait(6000);
    const [mine, heard] = [await b.ev(() => { const c = window.__bitportalTest.cyberspace(); return { query: c.query, said: c.saidHall, in: c.saidIn }; }), await a.ev(() => window.__bitportalTest.cyberspace().heard)];
    check("on their own when they left: on their own on the way back, and the other hears of no search", !!met && mine.query === "forge" && mine.said === null && mine.in === null && heard.length === 0, { met: !!met, mine, heard });
    await a.ctx.close();
    await b.ctx.close();
  }
  // And so that this can tell: the same without it is heard.
  {
    const a = await visitor(375, 812), b = await visitor(375, 812, { note: noted({ id: "37300:nobody:nowhere", along: 5.5, query: "forge" }) });
    const heard = await until(async () => { const h = await a.ev(() => window.__bitportalTest.cyberspace().heard); return h.length ? h : null; }, 60000);
    check("not on their own: the other hears of the search, as of any", !!heard && /forge/.test(heard.join()), heard);
    await a.ctx.close();
    await b.ctx.close();
  }

  // How much longer the stars stand: seven times by an ordinary door and seven to the start, turn about.
  {
    const v = await visitor(375, 812), open = { door: [], start: [] }, walked = [];
    const middle = (l) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];
    for (let i = 0; i < 14; i++) {
      const way = i % 2 ? "start" : "door";
      if (way === "door") await through(v, (await v.doors()).find((d) => d.title === first.title) ?? first);
      else { await v.page.goto(`${PORTAL}/go/`); }
      await v.page.goto(`${PORTAL}/walk/cyberspace/?n=${i}`, { timeout: 60000 });
      open[way].push(await v.ev(async () => { for (;;) { const t = window.__bitportalTest; if (t?.state?.ready && t.cyberspace?.().inside && t.crossing() === "none") return Math.round(performance.now()); await new Promise((r) => setTimeout(r, 10)); } }));
      if (way === "door") walked.push((await v.back())?.ms ?? null);
      await v.ready();
    }
    console.log(`MEASURED the stars gone after, by a door ${JSON.stringify(open.door)} middle ${middle(open.door)} ms; to the start ${JSON.stringify(open.start)} middle ${middle(open.start)} ms; waited for the door ${JSON.stringify(walked)} middle ${middle(walked)} ms`);
    check("an ordinary door: the stars wait under 0.4 s for it in the middle of seven", walked.every((ms) => ms !== null) && middle(walked) < 400, walked);
    await v.ctx.close();
  }

  for (const [name, along, want] of [["the door is gone: the same place in the hall", 5.5, 3.6 + 5.5 - 2.2], ["the hall is shorter now: its last doors", 900, last.x - 2.2]]) {
    const v = await visitor(375, 812, { note: noted({ id: "37300:nobody:nowhere", along }) });
    const at = await v.at();
    check(name, Math.abs(at[0] - want) < 2.6 && Math.abs(at[1] - 600) < 0.5, { at, want, back: await v.back() });
    check(`${name}: looking down it`, Math.abs((await v.looks()) + 90) < 2, await v.looks());
    await v.ctx.close();
  }

  {
    const v = await visitor(1280, 800, { touch: false, note: noted({ id: "37300:nobody:nowhere", arm: "saved", along: 8 }) });
    check("the hall is empty now: the start", apart(await v.at(), START) < 0.3, { at: await v.at(), back: await v.back() });
    await v.ctx.close();
  }

  {
    const v = await visitor(375, 812, { path: "/walk/cyberspace/#q=forge" });
    await until(async () => (await v.doors()).some((d) => d.arm === "search"), 20000);
    const d = (await v.doors()).filter((x) => x.arm === "search").sort((a, b) => b.z - a.z)[0];
    await v.ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [0, d.z, d.x > 0 ? -90 : 90]);
    await wait(1200);
    check("a search: through a door it found", await through(v, d), v.page.url());
    await v.go("/walk/cyberspace/");
    const c = await v.ev(() => { const s = window.__bitportalTest.cyberspace(); return { query: s.query, found: s.found, at: location.href }; });
    check("a search: the same words are searched again, and are not in the address", c.query === "forge" && c.found > 0 && !/forge/i.test(c.at), c);
    const at = await v.at(), again = (await v.doors()).find((x) => x.arm === "search" && x.title === d.title);
    check("a search: they stand by the door it found", !!again && apart(at, [again.x, again.z]) < 4.2, { at, again, back: await v.back() });
    await v.shot("by-a-search");
    await v.ctx.close();
  }

  {
    const v = await visitor(375, 812);
    await through(v, first);
    await v.page.goto(`${PORTAL}/`, { timeout: 60000 });
    const enter = v.page.locator("#walk-in");
    await enter.waitFor({ timeout: 20000 });
    const box = await enter.boundingBox();
    await v.page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await v.ready();
    check("Enter on the front page: the start", apart(await v.at(), START) < 0.3, { at: await v.at(), back: await v.back() });
    await v.ctx.close();
  }

  {
    const a = await visitor(375, 812, { path: null }), b = await visitor(375, 812, { path: null });
    for (const v of [a, b]) { await v.page.goto(`${PORTAL}/walk/cyberspace/`); await v.ready(); await through(v, first); await v.go("/walk/cyberspace/"); }
    const members = (v) => v.ev(() => window.__bitportalTest.state.room?.members?.length ?? 0);
    check("two: they are in one room", !!(await until(async () => (await members(a)) >= 1 && (await members(b)) >= 1, 60000)), [await members(a), await members(b)]);
    await wait(8000);
    const [one, two] = [await a.at(), await b.at()];
    check("two: by the same door, and not inside one another", apart(one, two) >= 0.9 && [one, two].every((p) => apart(p, [first.x, first.z]) < 6), { one, two });
    await b.shot("two-by-one-door");
    await a.ctx.close();
    await b.ctx.close();
  }

  // Your room and Cyberspace are one page, 600 m apart. Where they stood in one is never where they stand in the other.
  {
    const v = await visitor(375, 812);
    await wait(2500);
    const kept = () => v.ev(() => ["/walk/", "/walk/cyberspace/"].map((p) => JSON.parse(sessionStorage.getItem(`nswp:stood:${p}`) ?? "null")?.z ?? null));
    check("a place in Cyberspace is kept as Cyberspace's, not as your room's", (await kept())[0] === null && Math.abs((await kept())[1] - 609) < 1, await kept());
    const room = () => until(() => v.ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.state.place !== "cyberspace" && location.pathname === "/walk/"), 90000);
    // As a tab may have it from before: loaded again in your room.
    await v.ctx.addInitScript(() => { try { if (location.pathname === "/walk/" && !sessionStorage.getItem("trial:far")) { sessionStorage.setItem("trial:far", "1"); sessionStorage.setItem("nswp:stood:/walk/", JSON.stringify({ x: 0, z: 609, yaw: 0, headset: false, at: Math.floor(Date.now() / 1000) })); } } catch { /* a locked box */ } });
    await v.page.goto(`${PORTAL}/walk/`, { timeout: 60000 });
    await room();
    await v.ev(() => sessionStorage.removeItem("trial:far"));
    await v.page.reload();
    await room();
    check("your room, loaded again with a place from Cyberspace kept as its own: they stand in the room", Math.hypot(...(await v.at())) < 12, await v.at());
    await v.ctx.close();
  }

  // The head turned 100 degrees to the left and to the right: at the start they look at the crossing, back by a door down the hall.
  // A headset is slow to say which way the head is, now and then (2026-12-28: looks 100, wanted 0): so with its frames held back, and with no pose in them.
  for (const [name, turned, note, want, most, late = null] of [
    ["to the start", 100, null, 0, 6],
    ["to the start, its first frames late", 100, null, 0, 6, "frames"],
    ["to the start, no pose in its first frames", 100, null, 0, 6, "pose"],
    ["back in the Feed, its first frames late", -100, noted({ id: "gone", along: 8 }), -90, 6, "frames"],
    ["back in the Feed, no pose in its first frames", -100, noted({ id: "gone", along: 8 }), -90, 6, "pose"],
    ["to the start, turned the other way", -100, null, 0, 6],
    ["back in the Feed", 100, noted({ id: "gone", along: 8 }), -90, 6],
  ]) {
    const v = await visitor(1280, 800, { touch: false, headset: turned, late, note });
    const presenting = await until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 60000);
    await wait(2500);
    const looks = await v.looks(), aimed = await v.ev(() => window.__bitportalTest.state.headAimed ?? null);
    const said = late ? await v.ev(() => window.__xrLate) : null;
    const off = Math.abs(((looks - want + 540) % 360) - 180);
    console.log(`     a headset, ${name}: looks ${looks}, wanted ${want}, ${JSON.stringify(aimed)}${said ? `, ${late} held back until ${said.ms} ms (${said.why})` : ""}`);
    if (late) check(`a headset, ${name}: they were held back until Cyberspace was built, and no longer`, said?.why === "built", said);
    check(`a headset, ${name}: they look the right way, however their head is turned`, !!presenting && off <= most, { presenting: !!presenting, looks, want, aimed });
    check(`a headset, ${name}: turned under the stars only`, aimed?.under === "cover", aimed);
    const before = await v.looks();
    await v.ev(() => { window.__xr.quaternion.set(0, 0, 0, 1); });
    await wait(1500);
    check(`a headset, ${name}: their head is their own after that`, Math.abs(((await v.looks()) - before + turned + 540) % 360 - 180) < 6, { before, now: await v.looks() });
    await v.ctx.close();
  }
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 500));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
