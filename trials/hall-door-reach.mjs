// A door in a Cyberspace hall answers only from close by, and a press that fires what is in hand never opens one
// (NSWP docs/backlog/door-presses-and-the-dart-gun.md; the owner, 2026-12-03: "doors cant be clicked on unless
// closer"). Before this, a hall's door opened from any distance and lit from any distance: the room's reach
// (the kit's DOOR_REACH, 3.05 m over the floor, head to door) was applied to the room's own doors only.
//
// Each way of pressing, at one of the Feed hall's doors, from 3.6 metres, straight across the hall (beyond reach), and from one and a half
// (within it), with nothing in hand and with the dart blaster:
//   - at a desk, the casual way: the pointer over it (is it lit?), a quick click, a press held past 320 ms;
//   - at a desk, the intense way: F, "use", on what the middle of the view points at. A door is gone through by
//     walking into it then, as the kit's world page and the room's own doors have it: F never opens one;
//   - on a touch screen: a tap;
//   - in a made-up headset (the room's `?xr=emulate`): each hand's trigger, pointed at the door. With the blaster, the
//     hand that holds it fires, and only the other hand opens a door.
// Further off, a press is a walk towards the door or nothing: never the door. "Opened" is the room starting to leave
// for the door's world (`state.leaving`), and the airlock's address being asked for (answered here with nothing, so
// the page stays); each door opened costs a load of the page.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press, tap and
// key, a real Chrome. The blaster is taken in hand by real presses in the menu (as trials/guest-bag.mjs does). Made
// up: BitLogin's signer page (this browser's guest, signing with a key this script makes and forgets), the relays
// (this script: they keep what is sent and answer with it), the headset (iwer). Stand-ins: where the visitor stands
// (the room's test aid, as trials/cyberspace.mjs moves them), which way they face (it moves nothing), the intense way
// chosen earlier at this desk (`bitportal:fps`), and, in the touch and headset pages, what was in hand when they were
// last here (`nswp:holding`, copied from the desk page, where real presses put it there).
//
//   npm run build && npm run trial -- trials/hall-door-reach.mjs
//   ONLY=desk npm run trial -- trials/hall-door-reach.mjs             # the desk alone (or intense, touch, headset)
//   HALL_DIST=<folder>/dist npm run trial -- trials/hall-door-reach.mjs   # another version's build
//   HALL_SITE=live npm run trial -- trials/hall-door-reach.mjs        # the live portal's pages, read only
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = process.env.HALL_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
// HALL_SITE=live: the live portal's own pages (GET and HEAD only) and the items' own file host, in place of this
// checkout's build. The relays and BitLogin stay stand-ins, so nothing is sent to a real relay and no account is made.
const LIVE_SITE = process.env.HALL_SITE === "live";
if (!LIVE_SITE && !existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = LIVE_SITE ? null : servedFrom(DIST);
/**
 * Beyond reach: straight out from the door, 3.6 m across the hall (it is 4 m wide), so nothing stands between them
 * and it. The other wall's doors are behind them, within reach but not pointed at.
 */
const FAR = [3.6, 0];
const FAR_SAYS = "3.6";
const NEAR = 1.5;
/** ONLY=desk,intense,touch,headset: some of the four, while a trial is being fixed. */
const ONLY = (process.env.ONLY ?? "desk,intense,touch,headset").split(",");

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const key = crypto.getRandomValues(new Uint8Array(32));
const GUEST = core.getPublicKey(key);
const ITEMS = ["dart-blaster", "brass-lantern", "lantern-seedling", "old-book", "tin-mug", "paper-pinwheel"].map((n) => JSON.parse(readFileSync(join(NSWP, "sites", "items", `${n}.event.json`), "utf8")));
const BLASTER = ITEMS[0];
const COORD = `${BLASTER.kind}:${BLASTER.pubkey}:dart-blaster`;

/** BitLogin's signer page, stood in: this browser's guest, at once (as trials/guest-bag.mjs has it). */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const GUEST = ${JSON.stringify(GUEST)};
let wanted = false;
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id, more) => wanted
  ? { t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: GUEST, until: Math.floor(Date.now() / 1000) + 86400, remembered: false, guest: true, offers: ["follows", "messages"], ...more }
  : { t: "state", ...(id ? { id } : {}), unlocked: false, offers: ["follows", "messages"] };
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "state") return say(state(d.id));
  if (d.t === "want") {
    if (d.guest) { wanted = true; return say(state(d.id, { familyTaken: true, guestTaken: true })); }
    return say(state(d.id, { taken: true }));
  }
  if (d.t === "sign" && wanted && d.event && d.event.kind === 37308) {
    const event = await window.__guestSign({ ...d.event, tags: [...d.event.tags, ["nswp:world", SITE]] });
    return say({ t: "signed", id: d.id, event });
  }
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
</script>`;

const kept = new Map();
const elsewhere = new Set();
// The starter worlds, by their addresses: a door's world asked for straight from the room (see the route below).
// Read from the starter set this build ships, so a world added to it (the Forge, runner job 29) is one of them too.
const WORLD_ORIGINS = [...new Set(JSON.parse(readFileSync(new URL("../src/starter/starter-set.json", import.meta.url), "utf8")).worlds.flatMap((e) => e.tags.filter((t) => t[0] === "r").map((t) => { try { return new URL(t[1]).origin; } catch { return []; } })).flat())];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...(LIVE_SITE ? [] : SEALED()), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** A page of its own: a desk, a touch screen or a made-up headset, with what it remembers from before. */
async function open(name, { touch = false, xr = false, fps = null, holding = null } = {}) {
  const viewport = touch ? { width: 390, height: 844 } : { width: 1280, height: 800 };
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport, ...(touch ? { hasTouch: true, isMobile: true } : {}) });
  await ctx.exposeFunction("__guestSign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (core.verifyEvent(e)) { const d = e.tags.find((t) => t[0] === "d")?.[1] ?? e.id; const at = `${e.kind}:${e.pubkey}:${d}`; if (!kept.has(at) || kept.get(at).created_at <= e.created_at) kept.set(at, e); }
        return ws.send(JSON.stringify(["OK", e?.id, true, ""]));
      }
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        for (const e of [...ITEMS, ...kept.values()]) {
          if (f.kinds && !f.kinds.includes(e.kind)) continue;
          if (f.authors && !f.authors.includes(e.pubkey)) continue;
          if (f["#d"] && !f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])) continue;
          if (f.ids && !f.ids.includes(e.id)) continue;
          ws.send(JSON.stringify(["EVENT", m[1], e]));
        }
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const airlock = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html><title>stand-in</title>" });
    if (LIVE_SITE && url.origin === "https://grove.bitblocks.network") return route.request().method() === "GET" ? route.continue() : route.abort();
    if (url.origin === "https://grove.bitblocks.network" && url.pathname.startsWith("/items/")) {
      const on = join(NSWP, "sites", "items", "models", url.pathname.slice("/items/".length).replace(/[^0-9a-f.a-z]/g, ""));
      return existsSync(on) ? route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: { "access-control-allow-origin": "*" }, body: readFileSync(on) }) : route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
    }
    // The door's world itself, asked straight from the room: in a headset the crossing doesn't go by a /go/ page (the
    // card is in the chamber, and since kit 0.148.0 a door goes straight through once its note is seen). Answered
    // with nothing, like the airlock, so the page stays where it is.
    if (WORLD_ORIGINS.includes(url.origin) && route.request().isNavigationRequest()) {
      airlock.push(url.href);
      return route.fulfill({ status: 204, body: "" });
    }
    // And what the room reads of a world before it goes straight through (its /.well-known/nswp.json): refused, as it
    // always was, but part of the door's own crossing, not something asked of anywhere else.
    if (WORLD_ORIGINS.includes(url.origin) && url.pathname === "/.well-known/nswp.json") return route.abort();
    if (url.origin !== PORTAL) {
      // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    }
    // The airlock: the door was opened. Answered with nothing, so the page stays where it is.
    if (url.pathname.startsWith("/go/")) {
      airlock.push(url.href);
      return route.fulfill({ status: 204, body: "" });
    }
    if (LIVE_SITE) return ["GET", "HEAD"].includes(route.request().method()) ? route.continue() : route.abort();
    return portal(route, url.pathname);
  });
  await ctx.addInitScript(({ portal, fps, holding }) => {
    // Not in the item's own locked box, which may read no storage at all.
    try {
      if (location.origin !== portal) return;
      if (typeof fps === "boolean") localStorage.setItem("bitportal:fps", fps ? "1" : "0");
      if (holding && !localStorage.getItem("nswp:holding")) localStorage.setItem("nswp:holding", holding);
    } catch {
      /* the locked box */
    }
  }, { portal: PORTAL, fps, holding });
  // What each press of the mouse meets, written down as the browser gives it, before any page's own listener: in the
  // shell's page and in the room's. A held press was once red for no reason the trial could show (2026-12-26).
  await ctx.addInitScript((portal) => {
    if (location.origin !== portal) return;
    const seen = (window.__pressesSeen = []);
    const name = (el) => (el instanceof Element ? `${el.localName}${el.id ? `#${el.id}` : ""}${el.classList.length ? `.${[...el.classList].join(".")}` : ""}`.slice(0, 80) : String(el?.constructor?.name ?? el));
    let last = null;
    let moved = 0;
    const note = (e) => {
      if (e.type === "pointermove") {
        if (last) { moved += Math.abs(e.clientX - last[0]) + Math.abs(e.clientY - last[1]); last = [e.clientX, e.clientY]; }
        return;
      }
      if (e.type === "pointerdown") { moved = 0; last = [e.clientX, e.clientY]; }
      const h = window.__bitportalTest;
      const d = window.__pressedDoor;
      let room = {};
      try {
        // Where the door meant stands now, in the hall and on the screen, and what the room said was pointed at.
        const at = d && h ? (h.cyberspace().doorsAt ?? []).find((x) => x.arm === d.arm && x.title === d.title) : null;
        const round = (n) => Math.round(n * 100) / 100;
        if (h) room = { stood: h.where().map(round), door: at ? [round(at.x), round(at.z)] : null, onScreen: at ? (h.gateOnScreen?.(d.title, [at.x, at.z]) ?? null)?.map(Math.round) ?? null : null, pointed: h.state.pointed ?? null, walking: h.path?.().length ?? null, leaving: h.state.leaving ?? null };
      } catch (err) {
        room = { unread: String(err).slice(0, 80) };
      }
      seen.push({ is: e.type, t: Math.round(e.timeStamp), heardAfter: Math.round(performance.now() - e.timeStamp), at: e.type === "blur" ? null : [Math.round(e.clientX), Math.round(e.clientY)], on: name(e.type === "blur" ? null : e.composedPath()[0]), moved: Math.round(moved), ...room });
      if (e.type !== "pointerdown") last = null;
    };
    for (const type of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) addEventListener(type, note, true);
    addEventListener("blur", (e) => e.target === window && note(e));
  }, PORTAL);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const s = { name, page, ctx, errors, wait, until, room, ev, airlock, viewport, touch, xr };

  /** In: Cyberspace's own address, then a door of the Feed hall to press. */
  s.arrive = async () => {
    airlock.length = 0;
    await page.goto(`${PORTAL}/walk/cyberspace/${xr ? "?xr=emulate" : ""}`, { timeout: 120000 });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    const inside = await until(async () => { const c = await ev(() => window.__bitportalTest.cyberspace?.() ?? null); return c?.inside && c.doorsAt?.some((d) => d.arm === "feed" && d.title) ? c : null; }, 30000);
    if (!inside) throw new Error(`${name}: no door stands in the Feed hall`);
    // Once the room's first read of the relays is done: it makes the halls again when it is (`state.relays` is set).
    await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
    await wait(1500);
    inside.doorsAt = (await until(async () => { const all = await ev(() => window.__bitportalTest.cyberspace().doorsAt); return all?.some((d) => d.arm === "feed" && d.title) ? all : null; }, 20000)) ?? inside.doorsAt;
    // The first door of the Feed hall: the same one at each load (the starter set's first, in the same sort).
    s.door = inside.doorsAt.find((d) => d.arm === "feed" && d.title);
    if (holding !== null || s.mustHold) await s.blasterReady();
  };
  /** The blaster in hand and its own press ready: what it does is known once its script has run. */
  s.blasterReady = async () => !!(await until(() => ev(() => !!window.__bitportalTest.state.holding && window.__bitportalTest.controls.has("item-use")), 40000));
  /** Stand in front of the door, facing it: `m` metres out from it, then `along` metres along the hall. */
  s.standAt = async (m, along = 0) => {
    s.stood = [m, along];
    // Once any walk a press began has ended: a press on a far door walks towards it, and moving them mid-walk would
    // leave the walk going, on into reach.
    let was = null;
    for (let i = 0; i < 40; i++) {
      const now = await ev(() => window.__bitportalTest.where());
      if (was && Math.hypot(now[0] - was[0], now[1] - was[1]) < 0.01) break;
      was = now;
      await wait(250);
    }
    // And until no walk is going: standing still for a moment isn't enough (a walk can be between frames), and the
    // kit's stroll keeps its path through a teleport, so a walk an earlier press began would carry them on from
    // where they are put, into reach, before the next press is let go.
    await until(async () => ((await ev(() => window.__bitportalTest.path?.().length ?? 0)) === 0 ? true : null), 15000);
    // Where the door stands now: the hall stands its doors again as the visitor moves, so it is read each time.
    // Until the door stands still where they stand: a hall stands its doors again as the visitor moves.
    const doorNow = () => until(async () => (await ev(() => window.__bitportalTest.cyberspace().doorsAt)).find((x) => x.arm === s.door.arm && x.title === s.door.title) ?? null, 8000);
    for (let i = 0; i < 4; i++) {
      const now = await doorNow();
      if (now) s.door = now;
      const d = s.door;
      const x = d.x + d.fx * m + d.fz * along;
      const z = d.z + d.fz * m - d.fx * along;
      await ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, (Math.atan2(-(d.x - x), -(d.z - z)) * 180) / Math.PI]);
      await wait(900);
      // And that they stand there: Cyberspace can still be settling their arrival, and puts them back at its start.
      const [hx, hz] = await ev(() => window.__bitportalTest.where());
      const after = await doorNow();
      if (after && Math.hypot(after.x - d.x, after.z - d.z) < 0.05 && Math.hypot(hx - x, hz - z) < 0.3) break;
      await wait(800);
    }
    const [hx, hz] = await ev(() => window.__bitportalTest.where());
    return Math.hypot(hx - s.door.x, hz - s.door.z);
  };
  /** The door's middle on the screen, standing there again once if the hall stood it elsewhere meanwhile. */
  s.findDoor = async () => {
    for (let i = 0; i < 3; i++) {
      const at = await until(() => s.doorOnScreen(), 4000);
      if (at) return at;
      await s.standAt(...s.stood);
    }
    return null;
  };
  /** The door's middle on the screen, in the page's own measure. */
  s.doorOnScreen = async () => {
    const at = await ev(([t, x, z]) => window.__bitportalTest.gateOnScreen?.(t, [x, z]) ?? null, [s.door.title, s.door.x, s.door.z]);
    if (!at) return null;
    const el = await room().frameElement().catch(() => null);
    const box = el ? ((await el.boundingBox()) ?? { x: 0, y: 0 }) : { x: 0, y: 0 };
    const p = [box.x + at[0], box.y + at[1]];
    return p[0] > 0 && p[0] < viewport.width && p[1] > 0 && p[1] < viewport.height ? p : null;
  };
  /** Whether the door was opened: the room left for its world, by a choice. */
  s.opened = async () => {
    await wait(1500);
    // A door chosen brings the crossing's walls up before the airlock is asked for: given the time it takes.
    // In a headset the Airlock may instead be the card in the chamber: that counts as the door opened too.
    const cardUp = () => ev(() => !!window.__bitportalTest.card?.read?.()?.title).catch(() => false);
    if (await ev(() => !!window.__bitportalTest.state.leaving)) await until(async () => airlock.length > 0 || (await cardUp()), 8000);
    const st = await ev(() => ({ leaving: window.__bitportalTest.state.leaving ?? null, left: window.__bitportalTest.state.left ?? null }));
    const said = { ...st, airlock: airlock.length + ((await cardUp()) ? 1 : 0), chosen: !!st.leaving && st.left === "chosen" };
    return said;
  };
  /** A press that must not open the door: if it did, the page is loaded again so the next press starts clean. */
  s.shut = async () => {
    const o = await s.opened();
    if (o.leaving || o.airlock) {
      const title = s.door.title;
      if (xr) await s.enterVr();
      else await s.arrive();
      s.door = (await ev(() => window.__bitportalTest.cyberspace().doorsAt)).find((d) => d.arm === s.door.arm && d.title === title) ?? s.door;
    }
    return o;
  };
  /** What the room says is pointed at now: the door's words while it is lit as something to press. */
  s.pointedSays = () => ev(() => String(window.__bitportalTest.state.pointed ?? ""));
  return s;
}

/** The mouse over the door, then a press: quick, or held past 320 ms. */
async function mousePress(s, held) {
  // At the distance meant, just before the press: a walk an earlier press began can still be carrying them in.
  for (let i = 0; i < 4; i++) {
    const [hx, hz] = await s.ev(() => window.__bitportalTest.where());
    s.pressedFrom = Math.round(Math.hypot(hx - s.door.x, hz - s.door.z) * 100) / 100;
    const meant = Math.hypot(s.stood[0], s.stood[1]);
    if (Math.abs(s.pressedFrom - meant) <= 0.15) break;
    await s.wait(1500);
    await s.standAt(...s.stood);
  }
  // Once the hall has stood its doors again round where they now stand.
  // And once nothing of the menu's lies over that spot: a line said on arriving stands low on the left for ten seconds.
  // Presses go through the line, but not through its "More", and in some runs that came up right over the door just
  // before the press: red now and then, on every version, and no fault of the door's (2026-12-26).
  const over = (at) => s.page.evaluate(([x, y]) => {
    let el = document.elementFromPoint(x, y);
    while (el?.shadowRoot) { const inner = el.shadowRoot.elementFromPoint(x, y); if (!inner || inner === el) break; el = inner; }
    return !el || el.matches("iframe, canvas") ? "" : `${el.localName}${el.classList.length ? `.${[...el.classList].join(".")}` : ""}`;
  }, at);
  let at = null;
  let lay = "";
  for (const end = Date.now() + 25000; ; ) {
    at = await s.findDoor();
    if (!at) { s.pressSeen = "the door wasn't found on the screen"; return false; }
    await s.page.mouse.move(at[0], at[1], { steps: 4 });
    await s.wait(400);
    const now = await over(at);
    if (!now) break;
    lay = now;
    if (Date.now() > end) { s.pressSeen = `${lay} stayed over the door`; return false; }
    // Off it meanwhile: a line somebody points at may stay for them.
    await s.page.mouse.move(at[0], 200);
    await s.wait(1000);
  }
  if (lay) console.log(`     ${lay} lay over the door; pressed once it had gone`);
  const frames = () => s.page.frames().filter((f) => f.url().startsWith(PORTAL));
  for (const f of frames()) await f.evaluate((d) => { (window.__pressesSeen ??= []).length = 0; window.__pressedDoor = d; }, { arm: s.door.arm, title: s.door.title }).catch(() => {});
  await s.page.mouse.down();
  // A quick click is let go at once: on a slowed machine a wait here can stretch past 320 ms, and it is a held press.
  if (held) await s.wait(600);
  // Where they are as it is let go: a press is the page's at its end (pointerup), from where they stand then.
  const [rx, rz] = await s.ev(() => window.__bitportalTest.where());
  s.releasedFrom = Math.round(Math.hypot(rx - s.door.x, rz - s.door.z) * 100) / 100;
  await s.page.mouse.up();
  s.pressSeen = {};
  for (const f of frames()) s.pressSeen[new URL(f.url()).pathname] = await f.evaluate(() => window.__pressesSeen).catch((e) => String(e).slice(0, 80));
  // A held one in full, green or red, to lay beside each other.
  if (held) console.log(`     the held press on "${s.door.title}", aimed at ${at.map(Math.round)}: ${JSON.stringify(s.pressSeen)}`);
  return true;
}

/** Take the dart blaster in hand by real presses in the menu: Menu, Bag, Dart blaster, Let it run, Close. */
async function takeBlaster(s) {
  const { page, wait, until } = s;
  const hud = page.locator(".shell-menu");
  const press = async (locator) => {
    await locator.first().waitFor({ state: "visible", timeout: 40000 });
    let seen = null;
    let was = "";
    for (let n = 0; n < 30; n++) {
      seen = await locator.first().evaluate((el) => {
        const r = el.getBoundingClientRect();
        const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
        let at = document.elementFromPoint(x, y);
        while (at?.shadowRoot) { const inner = at.shadowRoot.elementFromPoint(x, y); if (!inner || inner === at) break; at = inner; }
        return { x, y, placed: el.isConnected && r.width > 0 && r.height > 0, on: !!at && (at === el || el.contains(at) || at.contains(el)) };
      }).catch(() => null);
      const now = seen ? `${Math.round(seen.x)},${Math.round(seen.y)}` : "";
      if (seen?.placed && seen.on && now === was) break;
      was = now;
      await wait(150);
    }
    if (!seen?.placed || !seen.on) throw new Error(`nowhere to press ${locator}`);
    await page.mouse.click(seen.x, seen.y);
    await wait(400);
  };
  const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  for (let n = 0; n < 3 && !(await sheetOpen()); n++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 12000); }
  await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
  for (let n = 0; n < 24 && (await chosen()) !== "Bag"; n++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100); }
  const tile = hud.getByRole("button", { name: /^Dart blaster/ }).first();
  await until(() => tile.isVisible(), 30000);
  await press(tile);
  const letIt = hud.getByRole("button", { name: /^Let it run, and hold Dart blaster/ }).first();
  if (await until(() => letIt.isVisible(), 5000)) await press(letIt);
  const held = await until(async () => (await s.ev(() => window.__bitportalTest.state.holding)) === COORD, 40000);
  await press(hud.getByRole("button", { name: "Close", exact: true }));
  await until(async () => !(await sheetOpen()), 8000);
  return !!held;
}

let heldMark = null;
try {
  // ---------------------------------------------------------------- a desk, the casual way
  for (const withBlaster of ONLY.includes("desk") ? [false, true] : []) {
    const s = await open(withBlaster ? "desk, blaster" : "desk", { fps: false });
    const n = (t) => `desk${withBlaster ? ", the dart blaster in hand" : ", nothing in hand"}: ${t}`;
    await s.arrive();
    check(n("saved Casual is respected"), await s.ev(() => { const f = window.__bitportalTest.fps; return (typeof f === "function" ? f() : f)?.enabled === false; }));
    if (withBlaster) {
      check(n("the dart blaster is taken in hand by real presses in the menu"), await takeBlaster(s), await s.ev(() => window.__bitportalTest.state.holding));
      heldMark = await s.page.evaluate(() => localStorage.getItem("nswp:holding"));
      s.mustHold = true;
    }
    // Beyond reach: not lit, and neither press opens it.
    const far = await s.standAt(...FAR);
    const at = await s.findDoor();
    if (at) { await s.page.mouse.move(at[0], at[1], { steps: 4 }); await s.wait(600); }
    const lit = await s.pointedSays();
    check(n(`from ${far.toFixed(1)} m the door is on the screen and, pointed at, isn't lit as something to press`), !!at && !lit.includes(s.door.title), { at, pointed: lit, title: s.door.title, raw: await s.ev((t) => window.__bitportalTest.gateOnScreen?.(t) ?? null, s.door.title), seen: await s.ev(() => { const h = window.__bitportalTest; return { where: h.where(), place: h.state.place, inside: h.cyberspace().inside, on: h.cyberspace().doorsAt.map((d) => [d.title, Math.round(d.x), Math.round(d.z), h.gateOnScreen(d.title)]).slice(0, 14) }; }), door: s.door });
    for (const held of [false, true]) {
      await s.standAt(...FAR);
      const pressed = await mousePress(s, held);
      const o = await s.shut();
      check(n(`from ${FAR_SAYS} m, a ${held ? "press held past 320 ms" : "quick click"} on the door doesn't open it`), pressed && Math.abs(s.releasedFrom - FAR[0]) <= 0.3 && !o.leaving && !o.airlock, { pressed, from: s.pressedFrom, letGoAt: s.releasedFrom, ...o });
    }
    // Within reach: lit; the quick click opens it with nothing in hand, and fires (never opens) with the blaster.
    const near = await s.standAt(NEAR);
    const at2 = await s.findDoor();
    if (at2) { await s.page.mouse.move(at2[0], at2[1], { steps: 4 }); await s.wait(600); }
    const lit2 = await s.pointedSays();
    check(n(`from ${near.toFixed(1)} m the door, pointed at, is lit as something to press`), lit2.includes(s.door.title), { pointed: lit2 });
    if (withBlaster) {
      await s.blasterReady();
      const pressed = await mousePress(s, false);
      const o = await s.shut();
      check(n(`from ${NEAR} m, a quick click is the blaster's, and never also the door's`), pressed && !o.leaving && !o.airlock, { pressed, ...o });
      await s.standAt(NEAR);
      const pressed2 = await mousePress(s, true);
      const o2 = await s.opened();
      check(n(`from ${NEAR} m, a press held past 320 ms opens the door`), pressed2 && o2.chosen && o2.airlock > 0, { pressed: pressed2, from: s.pressedFrom, letGoAt: s.releasedFrom, ...o2 });
    } else {
      const pressed = await mousePress(s, false);
      const o = await s.opened();
      check(n(`from ${NEAR} m, a quick click opens the door`), pressed && o.chosen && o.airlock > 0, { pressed, ...o });
      await s.arrive();
      await s.standAt(NEAR);
      const pressed2 = await mousePress(s, true);
      const o2 = await s.opened();
      check(n(`from ${NEAR} m, a press held past 320 ms opens the door`), pressed2 && o2.chosen && o2.airlock > 0, { pressed: pressed2, from: s.pressedFrom, letGoAt: s.releasedFrom, ...(pressed2 ? {} : { why: s.pressSeen }), ...o2 });
    }
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  // ---------------------------------------------------------------- a desk, the intense way: F is "use"
  for (const withBlaster of ONLY.includes("intense") ? [false, true] : []) {
    const s = await open("intense", { fps: withBlaster ? true : null, holding: withBlaster ? heldMark : null });
    const n = (t) => `desk, the intense way${withBlaster ? ", the dart blaster in hand" : ", nothing in hand"}: ${t}`;
    await s.arrive();
    const on = await s.ev(() => { const f = window.__bitportalTest.fps; return !!(typeof f === "function" ? f() : f)?.enabled; });
    check(n("game controls are on"), on && (!withBlaster || (await s.ev(() => window.__bitportalTest.state.holding)) === COORD), { on, holding: await s.ev(() => window.__bitportalTest.state.holding) });
    for (const m of [FAR, [NEAR, 0]]) {
      await s.standAt(...m);
      // The keys go to the room's frame: it has the focus once the room is pressed on (a press that only looks).
      await s.room().evaluate(() => window.focus());
      await s.page.keyboard.press("KeyF");
      const o = await s.shut();
      const aimed = await s.pointedSays();
      check(n(`from ${m === FAR ? FAR_SAYS : NEAR} m, F on the door in the middle of the view doesn't open it: a door is walked through`), !o.leaving && !o.airlock, { aimed, ...o });
    }
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  // ---------------------------------------------------------------- a touch screen: a tap
  for (const withBlaster of ONLY.includes("touch") ? [false, true] : []) {
    const s = await open("touch", { touch: true, holding: withBlaster ? heldMark : null });
    const n = (t) => `touch${withBlaster ? ", the dart blaster in hand" : ", nothing in hand"}: ${t}`;
    await s.arrive();
    if (withBlaster) check(n("the dart blaster is in hand"), (await s.ev(() => window.__bitportalTest.state.holding)) === COORD, await s.ev(() => window.__bitportalTest.state.holding));
    await s.standAt(...FAR);
    let at = await s.findDoor();
    if (at) await s.page.touchscreen.tap(at[0], at[1]);
    const o = await s.shut();
    check(n(`from ${FAR_SAYS} m, a tap on the door doesn't open it`), !!at && !o.leaving && !o.airlock, { at, ...o, door: s.door, seen: await s.ev((t) => { const h = window.__bitportalTest; return { where: h.where(), raw: h.gateOnScreen(t), size: [innerWidth, innerHeight], same: h.cyberspace().doorsAt.filter((d) => d.title === t) }; }, s.door.title) });
    await s.standAt(NEAR);
    at = await s.findDoor();
    if (at) await s.page.touchscreen.tap(at[0], at[1]);
    const o2 = await s.opened();
    check(n(`from ${NEAR} m, a tap on the door opens it`), !!at && o2.chosen && o2.airlock > 0, { at, ...o2 });
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  // ---------------------------------------------------------------- a made-up headset: each hand's trigger
  for (const withBlaster of ONLY.includes("headset") ? [false, true] : []) {
    const s = await open("headset", { xr: true, holding: withBlaster ? heldMark : null });
    const n = (t) => `headset${withBlaster ? ", the dart blaster in hand" : ", nothing in hand"}: ${t}`;
    const enter = async () => {
      await s.arrive();
      await s.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      const pressEnter = async () => {
        for (const f of [s.page.mainFrame(), ...s.page.frames()]) {
          const b = f.getByRole("button", { name: /Enter VR/ }).first();
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await s.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
          const offer = f.locator("#nswp-enter-vr");
          if (await offer.isVisible().catch(() => false)) { const box = await offer.boundingBox(); if (box) { await s.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
        return false;
      };
      await s.until(() => pressEnter(), 10000);
      return !!(await s.until(() => s.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000));
    };
    /** Both controllers just below the eyes, pointed at the door's middle; then one hand's trigger. */
    const aimBoth = () => s.ev((title) => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      let cam = null;
      top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
      const d = h.cyberspace().doorsAt.find((x) => x.title === title);
      const rig = cam.parent;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      for (const [side, dx] of [["left", -0.15], ["right", 0.15]]) {
        const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.25, eyes.z));
        const b = rig.worldToLocal(eyes.clone().set(d.x, 1.2, d.z));
        const v = b.clone().sub(a).normalize();
        const vq = { x: v.y, y: -v.x, z: 0 };
        const w = 1 - v.z;
        const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = vq.x / len; ctl.quaternion.y = vq.y / len; ctl.quaternion.z = vq.z / len; ctl.quaternion.w = w / len;
      }
    }, s.door.title);
    const trigger = async (side) => {
      await s.ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 1), side);
      await s.wait(150);
      await s.ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 0), side);
    };
    s.enterVr = enter;
    check(n("a real press on Enter VR starts a session in the made-up headset"), await enter(), null);
    const heldSide = withBlaster ? await s.until(() => s.ev(() => window.__bitportalTest.heldSide?.() ?? null), 20000) : null;
    if (withBlaster) check(n("the dart blaster is in a hand"), !!heldSide && (await s.ev(() => window.__bitportalTest.state.holding)) === COORD, { heldSide });
    const free = heldSide === "left" ? "right" : "left";
    // Beyond reach: neither hand opens it.
    for (const side of ["left", "right"]) {
      await s.standAt(...FAR);
      await aimBoth();
      await s.wait(400);
      await trigger(side);
      const o = await s.shut();
      check(n(`from ${FAR_SAYS} m, the ${side} hand's trigger on the door doesn't open it`), !o.leaving && !o.airlock, o);
    }
    // Within reach: the hand that holds the blaster fires and never opens it; the other hand opens it.
    if (withBlaster) {
      await s.standAt(NEAR);
      await aimBoth();
      await s.wait(400);
      await s.blasterReady();
      await trigger(heldSide);
      const o = await s.shut();
      check(n(`from ${NEAR} m, the trigger of the hand that holds the blaster (${heldSide}) is the blaster's, never the door's`), !o.leaving && !o.airlock, o);
    }
    for (const side of withBlaster ? [free] : ["left", "right"]) {
      if (side === "right" && !withBlaster) await enter();
      await s.standAt(NEAR);
      await aimBoth();
      await s.wait(400);
      await trigger(side);
      const o = await s.opened();
      check(n(`from ${NEAR} m, the ${side} hand's trigger on the door opens it`), o.chosen && o.airlock > 0, o);
    }
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }
  // ---------------------------------------------------------------- the room's own door to Cyberspace, the blaster in hand
  // With an empty hand one tap or trigger on it goes in from anywhere (trials/room-cyberspace-door.mjs). With something
  // to use in hand it is a door like any other: from across the room the press fires, or walks nearer, and never opens it.
  for (const xr of [false, true].filter((x) => ONLY.includes(x ? "headset" : "touch"))) {
    const s = await open(xr ? "headset, the room" : "touch, the room", { touch: !xr, xr, holding: heldMark });
    const n = (t) => `the room, ${xr ? "headset" : "touch"}, the dart blaster in hand: ${t}`;
    await s.page.goto(`${PORTAL}/walk/${xr ? "?xr=emulate" : ""}`, { timeout: 120000 });
    await s.until(() => s.room()?.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing() === "none"), 120000);
    if (xr) {
      await s.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      await s.until(async () => {
        for (const f of s.page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
          const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
          if (box) { await s.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
        }
        return false;
      }, 10000);
      check(n("a session starts"), !!(await s.until(() => s.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));
      await s.ev(() => window.__bitportalTest.hud?.setOpen?.(false));
    }
    check(n("it is in hand, and ready to fire"), await s.blasterReady(), await s.ev(() => window.__bitportalTest.state.holding));
    const heldSide = xr ? await s.until(() => s.ev(() => window.__bitportalTest.heldSide?.() ?? null), 20000) : null;
    const from = async (m) => {
      await s.ev((m) => { const h = window.__bitportalTest; const d = h.thing("cyberspace-doorway").world; h.teleport(d[0], d[2] + m); h.face(0); }, m);
      await s.wait(900);
    };
    const inRoom = () => s.ev(() => window.__bitportalTest.crossing() === "none" && location.pathname === "/walk/" && !window.__bitportalTest.cyberspace?.()?.inside);
    /** Still in the room for four seconds after a press. */
    const stays = async () => { for (const end = Date.now() + 4000; Date.now() < end; await s.wait(150)) if (!(await inRoom())) return false; return true; };
    const inside = () => s.until(() => s.ev(() => !!window.__bitportalTest.cyberspace?.()?.inside), 15000);
    const fired = () => s.ev(() => window.__bitportalTest.state.itemPresses ?? 0);
    const press = async (side) => {
      if (!xr) {
        const at = await s.ev(() => window.__bitportalTest.screenOf("cyberspace-doorway-press"));
        return s.page.touchscreen.tap(at[0], at[1]);
      }
      await s.ev(() => {
        const h = window.__bitportalTest;
        let top = h.console.group;
        while (top.parent) top = top.parent;
        let cam = null;
        top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
        const rig = cam.parent;
        rig.updateMatrixWorld(true);
        const eyes = cam.getWorldPosition(cam.position.clone());
        const to = h.thing("cyberspace-doorway-press").world;
        for (const [hand, dx] of [["left", -0.15], ["right", 0.15]]) {
          const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.25, eyes.z));
          const v = rig.worldToLocal(eyes.clone().set(to[0], to[1], to[2])).sub(a).normalize();
          const w = 1 - v.z;
          const len = Math.hypot(v.y, -v.x, w) || 1;
          const c = h.device.controllers[hand];
          c.position.x = a.x; c.position.y = a.y; c.position.z = a.z;
          c.quaternion.x = v.y / len; c.quaternion.y = -v.x / len; c.quaternion.z = 0; c.quaternion.w = w / len;
        }
      });
      await s.wait(400);
      await s.ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 1), side);
      await s.wait(150);
      await s.ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 0), side);
    };
    const free = heldSide === "left" ? "right" : "left";
    if (xr) {
      await from(9.9);
      const before = await fired();
      await press(heldSide);
      check(n("from across the room, the trigger of the hand that holds it fires, and doesn't open Cyberspace's door"), (await stays()) && (await fired()) > before, { heldSide, before, after: await fired() });
    }
    await from(9.9);
    await press(free);
    check(n(`from across the room, ${xr ? "the other hand's trigger" : "a tap"} on Cyberspace's door doesn't open it`), await stays(), await s.ev(() => window.__bitportalTest.where()));
    await from(2.4);
    await press(free);
    check(n(`from up close, ${xr ? "the other hand's trigger" : "a tap"} opens it`), !!(await inside()), await s.ev(() => window.__bitportalTest.where()));
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
