// The Airlock drawn in the crossing chamber, from a door in the room while presenting (docs/plans/airlock-in-vr.md,
// step 2; src/walk/vr-airlock.ts). In the made-up headset, in BitBrowser (stood in: `window.nswp`, which is how the
// room knows it is there), every press a trigger pointed at what it presses:
//   - a first door: no `/go/` page loads; the chamber's card shows where it leads and the real address whole, with
//     Back, More, Go;
//   - Back on the card: the card goes, the visitor stays in the room, still presenting;
//   - the door again, Go, and the world slow to answer: stopped there by the browser, as BitBrowser's Go back stops it,
//     the tunnel comes down, they are in the room, still presenting, and the same door can be taken again at once;
//   - the door again, and Go: the world is asked for while the session is still presenting (the page moves first; it
//     never ends the session and moves after), at an arrival address that says it comes from a headset;
//   - home again, the same door: a known world goes straight through, with only Stop, and the walls show the address;
//   - the same with a world three seconds away, and meanwhile this page writes its own address (`replaceState`), then its
//     hash, or the door is pressed again: the crossing holds each time, and the world arrives;
//   - in the shell's frame (`?plain=0`), the same: it is the top page that moves to the world.
// "While presenting" is what the room's page says at the moment it moves (its test aid's `state.moved`, watched from
// the page itself): the session still presenting then, and the page moved by `location.assign`, not by ending first.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, a real Chrome, every
// trigger. Made up: the relays (nothing to say), the doors the visitor saved (six of BitBlocks' worlds), BitLogin (a blank page), the world's site (its own manifest vouching
// for the starter set's announcement, and a page), the headset (iwer). Stand-ins: BitBrowser (`window.nswp`), where
// the visitor stands and faces (the room's test aid), and where a controller points (set on the made-up device).
//
//   npm run build && npm run trial -- trials/airlock-vr.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.AIRLOCK_VR_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
/** The starter set's worlds, by their site: what each site's own manifest says of its publisher. */
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A door to try: one of BitBlocks' worlds, made for a headset. */
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("airlock-vr: over fourteen minutes, stopped: something waited with no end");
  process.exit(2);
}, 14 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  // BitBrowser, stood in: it puts `window.nswp` in every page. Its own Airlock (`navigate`) is never to be used by a
  // door the chamber cleared: a call is kept, and is a failure.
  await ctx.addInitScript(() => {
    window.nswp = { navigate: (to) => { (window.__navigated ??= []).push(String(to)); } };
  });
  // A visitor who saved these doors, so they stand on the room's walls (as trials/every-door-alike.mjs has them).
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${tag(event, "d")}`, event, savedAt: 1, slot }));
  // "Ask at each door" (the kit's one rule since 0.148.0, `atTheDoor`): the card at every door, as these checks are of the
  // card itself. Without it a door shows the card once, then goes straight through (trials/vr-doors-setting.mjs has that).
  await ctx.addInitScript(() => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "ask" })); } catch {} });
  await ctx.addInitScript((saved) => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:saved")) localStorage.setItem("bitportal:saved", saved); } catch {} }, JSON.stringify(saved));
  // How the room stands at the moment it moves (its test aid's `state.moved`, set just before the page is moved):
  // presenting still, or not, where to, and what the chamber's card shows. Said by the page itself as it happens.
  const reports = [];
  await ctx.exposeFunction("__trialSaw", (r) => void reports.push(r));
  const notes = [];
  await ctx.exposeFunction("__trialNote", (n) => void notes.push(n));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every page of the Airlock asked for, every world page asked for, and the world's answer held until let go. */
  const goAsked = [];
  const worldAsked = [];
  /** While true, a world's page is asked for and never answered. */
  let worldSilent = false;
  /** How long a world's page takes to answer. */
  let worldTakes = 0;
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = worldsAt(url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
    }
    if (worlds.length && req.resourceType() === "document") {
      worldAsked.push({ url: req.url(), top: req.frame() === req.frame().page().mainFrame() });
      if (worldSilent) return;
      if (worldTakes) await new Promise((r) => setTimeout(r, worldTakes));
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    }
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  /** Back to the kit's default (doors straight through, the note already seen): set at the portal's own address. */
  const doorsThrough = async () => {
    await page.goto(`${PORTAL}/version.json`, { timeout: 60000 });
    await page.evaluate(() => localStorage.setItem("bitportal:settings", JSON.stringify({ ...JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}"), doors: "through", doorsNoted: true })));
  };
  /**
   * Ask the page. Chrome answers nothing asked of a page whose own next page is on its way (found on the desktop,
   * 2026-12-21: `airlock-vr` waited fourteen minutes), so each asking has an end, and what a page does while it is
   * leaving is read from its own notes (`noting`), never asked.
   */
  const ev = async (fn, a) => {
    const asked = (await until(() => room(), 15000)).evaluate(fn, a);
    asked.catch(() => {});
    let late;
    try {
      return await Promise.race([asked, new Promise((_, no) => { late = setTimeout(() => no(new Error("the page didn't answer in 60 s")), 60000); })]);
    } finally {
      clearTimeout(late);
    }
  };
  /**
   * From now until its page goes, the room says how it stands every 200 ms. `act`, where one is given, is done by the
   * page itself half a second after its move to another site begins, and each note after that says how long ago (`since`).
   */
  const noting = async (act = null) => {
    notes.length = 0;
    await ev((act) => {
      const t = window.__bitportalTest;
      let errors = 0;
      let acted = 0;
      const trigger = (v) => t.device.controllers.right.updateButtonValue("trigger", v);
      const acts = {
        address: () => history.replaceState(history.state, "", `${location.pathname}${location.search}&written=1`),
        hash: () => { location.hash = "written"; },
        // The right hand still points at the door from the first press.
        press: () => { trigger(1); setTimeout(() => trigger(0), 150); },
      };
      window.navigation.addEventListener("navigateerror", () => errors++);
      if (act) {
        const leaving = (e) => {
          if (new URL(e.destination.url).origin === location.origin) return;
          window.navigation.removeEventListener("navigate", leaving);
          setTimeout(() => { acted = performance.now(); acts[act](); }, 500);
        };
        window.navigation.addEventListener("navigate", leaving);
      }
      setInterval(() => window.__trialNote({ crossing: t.crossing(), leaving: t.state.leaving, xr: t.state.xr, vr: t.state.vrAirlock, errors, since: acted ? Math.round(performance.now() - acted) : null }), 200);
    }, act);
  };

  /** The room, in the made-up headset, presenting: by a real press on Enter VR. */
  const intoVr = async (address) => {
    await page.goto(address, { timeout: 120000 });
    await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.doors().length > 0), 90000);
    const pressEnter = async () => {
      for (const f of page.frames()) {
        for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
      }
      return false;
    };
    await until(() => pressEnter(), 15000);
    return !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000));
  };
  /** Both controllers just below the eyes, pointed at a place in the world; then the right hand's trigger. */
  const pointAndPress = async (at) => {
    await ev((at) => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      let cam = null;
      top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
      const rig = cam.parent;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      for (const [side, dx] of [["left", -0.12], ["right", 0.12]]) {
        const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
        const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
        const v = b.clone().sub(a).normalize();
        const vq = { x: v.y, y: -v.x, z: 0 };
        const w = 1 - v.z;
        const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = vq.x / len; ctl.quaternion.y = vq.y / len; ctl.quaternion.z = vq.z / len; ctl.quaternion.w = w / len;
      }
    }, at);
    await wait(400);
    // Pressed and let go by the page itself: the press may send it away, and then it answers nothing.
    await ev(() => {
      const trigger = (v) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", v);
      trigger(1);
      setTimeout(() => trigger(0), 150);
    });
    await wait(450);
  };
  /** Stand 1.6 m in front of the door, facing it, and press it. */
  const pressDoor = async (door) => {
    const [x, , z] = door.position;
    const len = Math.hypot(x, z) || 1;
    const sx = x - (x / len) * 1.6;
    const sz = z - (z / len) * 1.6;
    await ev(([sx, sz, a]) => { window.__bitportalTest.teleport(sx, sz); window.__bitportalTest.face(a); }, [sx, sz, (Math.atan2(-(x - sx), -(z - sz)) * 180) / Math.PI]);
    await wait(700);
    // Pressed again if nothing starts: just after Enter VR the made-up controllers can take a moment to be pointed
    // with (since 466 the walls are up sooner, so the first press comes sooner).
    for (let tries = 0; tries < 3; tries++) {
      await pointAndPress([x, 1.3, z]);
      // Started, or the page has moved on: done. Only a room still there that says "none" is pressed again.
      const started = await until(async () => {
        const r = room();
        if (!r) return "gone";
        // One that doesn't answer in two seconds is on its way out.
        try { return (await Promise.race([r.evaluate(() => window.__bitportalTest.crossing()), wait(2000).then(() => "leaving")])) !== "none" ? "started" : null; } catch { return "gone"; }
      }, 3000);
      if (started) return;
    }
  };
  const card = () => ev(() => window.__bitportalTest.card.read());
  /** A button on the card, pressed with the trigger once the card's guard has let go. */
  const pressCard = async (target) => {
    await until(async () => { const c = await card(); return c && c.asking && !c.guarded; }, 10000);
    const at = await ev((t) => window.__bitportalTest.card.whereIs(t), target);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };
  /** Have the room say how it stands the moment it moves, from now on (until its page goes). */
  const watchMove = () => ev(() => {
    const t = window.__bitportalTest;
    let moved = t.state.moved;
    Object.defineProperty(t.state, "moved", {
      configurable: true,
      get: () => moved,
      set: (v) => {
        moved = v;
        window.__trialSaw({ xr: t.state.xr, moved: v, card: t.card.read(), navigated: window.__navigated ?? [] });
      },
    });
  });
  /** The room's report as it moved, once a world page has been asked for after `n` were. */
  const leftFor = async (n, at, ms = 30000) => {
    const asked = await until(() => worldAsked.length > n, ms);
    return asked ? await until(() => (reports.length > at ? reports.at(-1) : null), 10000) : null;
  };
  const arrivalSaid = (to) => { try { return JSON.parse(Buffer.from(new URLSearchParams(new URL(to).hash.slice(1)).get("nswp") ?? "", "base64url").toString("utf8")); } catch { return null; } };

  // ---- A first door.
  check("Enter VR, by a real press: presenting in the made-up headset", await intoVr(`${PORTAL}/walk/?xr=emulate`), null);
  const doors = await ev(() => window.__bitportalTest.doors());
  const idOf = (e) => `${e.kind}:${e.pubkey}:${tag(e, "d")}`;
  const door = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).filter(Boolean).map((e) => doors.find((x) => x.id === idOf(e))).find(Boolean);
  const world = door && STARTER.worlds.find((e) => idOf(e) === door.id);
  check("a door to one of BitBlocks' worlds is on the room's walls", !!door && !!world, doors.map((d) => d.id));
  const address = world ? new URL(tag(world, "r")).href : "";
  await pressDoor(door);
  const first = await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  check("a first door: the card in the chamber, no /go/ page, still presenting", !!first && goAsked.length === 0 && (await ev(() => window.__bitportalTest.state.xr)) === "presenting", { first, goAsked });
  check("the card shows where it leads and the real address, whole", first?.title === tag(world, "title") && first?.address === address, { title: first?.title, address: first?.address, want: address });
  check("its buttons are Back and Go, with Go first, and its page is More about this place", JSON.stringify(first?.buttons.map((b) => b.id)) === JSON.stringify(["back", "go"]) && first?.buttons.find((b) => b.lead)?.id === "go" && first?.pages.map((x) => x.id).join() === "more", { buttons: first?.buttons, pages: first?.pages });

  // ---- More about this place, and Change, drawn on the card: nothing goes flat.
  const morePressed = await pressCard("page:more");
  const more = await until(async () => { const c = await card(); return c?.page === "more" ? c : null; }, 10000);
  // The kit's read gives the card's own lines, not the page's: what the page says is the unit tests' (vr-airlock.test.ts).
  check("More about this place: its page opens on the card, still presenting, no /go/ page", morePressed && !!more && goAsked.length === 0 && (await ev(() => window.__bitportalTest.state.xr)) === "presenting", more && { page: more.page });
  const pageBack = await pressCard("back");
  const onCard = await until(async () => { const c = await card(); return c && c.title && c.page === null ? c : null; }, 10000);
  check("its Back returns to the card", pageBack && !!onCard, onCard?.page);
  const skip = onCard?.switches.find((x) => x.id === "remember");
  const ticked = await pressCard("switch:remember");
  const changed = await until(async () => { const c = await card(); return c?.switches.find((x) => x.id === "remember")?.on === !skip?.on ? c : null; }, 10000);
  check("Change: a switch on the card turns over at a press (skip this screen next time)", !!skip && ticked && !!changed, { skip, after: changed?.switches });

  // ---- Back.
  const backPressed = await pressCard("button:back");
  const back = await until(async () => { const s = await ev(() => ({ card: window.__bitportalTest.card.read(), leaving: window.__bitportalTest.state.leaving, xr: window.__bitportalTest.state.xr, vr: window.__bitportalTest.state.vrAirlock })); return s.vr === "back" && !s.card?.title ? s : null; }, 15000);
  check("Back: the card goes, they stay in the room, still presenting", backPressed && !!back && back.leaving === null && back.xr === "presenting" && worldAsked.length === 0, back);

  // ---- The door again, Go, and a world that doesn't answer: stopped by the browser, the page is still here.
  const cdp = await ctx.newCDPSession(page);
  await until(() => ev(() => window.__bitportalTest.crossing() === "none"), 15000);
  worldSilent = true;
  await pressDoor(door);
  await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  await noting();
  await pressCard("button:go");
  const slow = await until(() => worldAsked.length > 0, 30000);
  await wait(1500);
  const waiting = notes.at(-1);
  check("a slow world: the room stays covered while it is on its way, still presenting", !!slow && !!waiting && waiting.crossing !== "none" && waiting.leaving === door.id && waiting.xr === "presenting", waiting);
  notes.length = 0;
  await cdp.send("Page.stopLoading");
  worldSilent = false;
  const home = await until(() => { const s = notes.at(-1); return s?.crossing === "none" && s.leaving === null ? s : null; }, 15000);
  check("stopped by the browser: the tunnel comes down, and they are in the room, still presenting", !!home && home.vr === "stopped" && home.xr === "presenting" && page.url().startsWith(`${PORTAL}/walk/`), home ?? notes.at(-1));
  const asked = worldAsked.length;

  // ---- The door again, at once, and Go: the page moves while the session is still presenting.
  await until(() => ev(() => window.__bitportalTest.crossing() === "none"), 15000);
  await pressDoor(door);
  await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  await watchMove();
  const r1 = reports.length;
  const goPressed = await pressCard("button:go");
  const went = await leftFor(asked, r1);
  const arrived = worldAsked.at(-1);
  const said = went?.moved?.to ? arrivalSaid(went.moved.to) : null;
  check("Go: the page moves to the world while the session is still presenting (never ended first)", goPressed && went?.xr === "presenting" && went?.moved?.presenting === true && went?.moved?.carried === true, went);
  check("to its arrival address, told it comes from a headset, by the top page, with no /go/ and not by BitBrowser's own Airlock", !!arrived && arrived.top && new URL(arrived.url).origin === new URL(address).origin && new URL(went?.moved?.to ?? "https://x/").origin === new URL(address).origin && said?.immersive === true && goAsked.length === 0 && went?.navigated?.length === 0, { arrived, said: said && { immersive: said.immersive, airlock: said.airlock }, goAsked });

  const atWorld = () => page.waitForURL((u) => u.origin === new URL(address).origin, { timeout: 30000 }).catch(() => {});
  await atWorld();

  // ---- Home again, and the same door: a known world, straight through, with only Stop. The doors set straight through
  // again (the kit's default), as a visitor who never turned "Ask at each door" on has them.
  await doorsThrough();
  check("home again: presenting", await intoVr(`${PORTAL}/walk/?xr=emulate`), null);
  const again = (await ev(() => window.__bitportalTest.doors())).find((d) => d.id === door.id);
  const before = worldAsked.length;
  await watchMove();
  const r2 = reports.length;
  await pressDoor(again);
  const straight = await leftFor(before, r2);
  check("a known world goes straight through: no card asked, only Stop, while presenting", straight?.xr === "presenting" && straight?.moved?.presenting === true && straight?.card?.stop === "Stop" && !straight?.card?.title && goAsked.length === 0, straight);
  check("and the walls show the real address, whole", straight?.card?.sign?.address === address, { sign: straight?.card?.sign, want: address });

  await atWorld();

  // ---- Something else done on the way to a slow world: not a stop, though the browser ends the first move's event.
  for (const [what, act] of [["this page writes its address", "address"], ["this page changes its hash", "hash"], ["the door is pressed again", "press"]]) {
    await intoVr(`${PORTAL}/walk/?xr=emulate`);
    const d = (await ev(() => window.__bitportalTest.doors())).find((x) => x.id === door.id);
    const n = worldAsked.length;
    worldTakes = 3000;
    await noting(act);
    await pressDoor(d);
    await until(() => worldAsked.length > n, 30000);
    await atWorld();
    // Every note from the moment it was done until the world came, and one at least half a second after it.
    const after = notes.filter((s) => s.since !== null);
    const last = after.at(-1);
    check(`${what} on the way to a slow world: the crossing holds`, !!last && last.since >= 500 && after.every((s) => s.crossing !== "none" && s.leaving === door.id && s.vr !== "stopped"), { notes: after.length, fell: after.find((s) => s.crossing === "none" || s.leaving !== door.id || s.vr === "stopped"), last: last ?? notes.at(-1) });
    check(`${what} on the way to a slow world: and the world arrives, asked for once`, new URL(page.url()).origin === new URL(address).origin && worldAsked.length === n + 1, { at: page.url(), asked: worldAsked.length - n });
    console.log(`     ${what}: navigateerror heard ${last?.errors ?? "?"} time(s), ${after.length} notes over ${last?.since ?? 0} ms`);
    worldTakes = 0;
  }

  // ---- In the shell's frame: the top page moves.
  const framed = await intoVr(`${PORTAL}/walk/?plain=0&xr=emulate`);
  const inFrame = !!room() && room() !== page.mainFrame();
  check("in the shell's frame (?plain=0): presenting, the room in the frame", framed && inFrame, { framed, frames: page.frames().map((f) => f.url()) });
  if (framed && inFrame) {
    const d3 = (await ev(() => window.__bitportalTest.doors())).find((d) => d.id === door.id);
    const n = worldAsked.length;
    await watchMove();
    const r3 = reports.length;
    await pressDoor(d3);
    const fromFrame = await leftFor(n, r3);
    const last = worldAsked.at(-1);
    check("from the shell's frame: the top page is moved to the world, while presenting", !!fromFrame && !!last?.top && fromFrame.xr === "presenting" && fromFrame.moved?.presenting === true && goAsked.length === 0, { fromFrame, last });
  }
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
