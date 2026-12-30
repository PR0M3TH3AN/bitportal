// In a headset, a line and a dot show on everything a press would act on, and nowhere else (src/shared/hand-pointer.ts).
// The owner, 2026-12-23: "in many bitportal menus, I still can't see a consistent context aware pointer. Some menus I
// still need to hunt around for buttons." So this points at every surface there is, one by one, rather than at examples:
//   - the room: every button and door the room itself says a ray can press (`pressables`), stood in front of;
//   - the menu: every tab, and on every tab every button it says it has, and all over the BitAgents tab; the room's things behind it are then not pointed at;
//   - the keyboard: every key; a panel hung in the room, and each button on its bar;
//   - Cyberspace: every board, the lectern on both sides, and doors of its halls;
//   - what the kit says in one line (its said-line.ts): only its word More is a button, and a door behind it comes first;
//   - the Airlock's card, in the room's chamber and on its own page: every button, switch and page;
//   - the computers' page: its menu's tabs.
// Each time: the dot is on what is pointed at (within 3 cm of the ray's way to it), and that thing is what is lit. Pointed
// beside it: no line and no dot, or they are on something else that is itself lit. At the sky and the floor: none.
// Near a menu (the kit's menu-aim.ts): just beside a button is that button's, lit and pressed; just beside one that
// leaves, allows or deletes, nothing's; and beside the whole menu the way to it shows and the menu stays.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, the pages' rays and frame loop, every
// press a trigger. Made up: the headset (iwer), the relays (nothing to say), the worlds' sites, BitLogin (a blank page).
// Set by the room's test aid: where the visitor stands and faces, the panel hung, and the menu put up. Not covered here:
// pointing at another person, which needs a second visitor.
//
// Against a kit that isn't released: a clean clone of its branch, `npm ci` and its core built, then here
// `NSWP_CHECKOUT=<the clone> node scripts/vendor.mjs --only nswp`, and build. Never committed.
//
//   npm run build && npm run trial -- trials/hand-pointer.mjs            # ONLY=room,menu,keys,panel,said,card,cyber,go,computers
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { pointRight, trigger, whereIs } from "./arm-menu.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.AIRLOCK_VR_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "go", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
/** The starter set's worlds, by their site: what each site's own manifest says of its publisher. */
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A door to try: one of BitBlocks' worlds, made for a headset. */
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];


const fail = [];
const covered = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
const ONLY = (process.env.ONLY ?? "room,menu,keys,panel,said,card,cyber,go,computers").split(",");
const SHOTS = process.env.SHOTS;
/** As src/shared/door3d.ts has it. */
const DOOR_W = 1.5;
setTimeout(() => {
  console.error("hand-pointer: over forty minutes, stopped");
  process.exit(2);
}, 40 * 60 * 1000).unref();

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
  // The relays answer every ask with nothing (EOSE), until `relaysQuiet`: then none answers at all.
  let relaysQuiet = false;
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ" && !relaysQuiet) ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every page of the Airlock asked for, every world page asked for, and the world's answer held until let go. */
  const goAsked = [];
  const worldAsked = [];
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
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    }
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const scripts = [];
  page.on("request", (r) => { if (r.resourceType() === "script") scripts.push(r.url()); });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  /** Back to the kit's default (doors straight through, the note already seen): set at the portal's own address. */
  const doorsThrough = async () => {
    await page.goto(`${PORTAL}/version.json`, { timeout: 60000 });
    await page.evaluate(() => localStorage.setItem("bitportal:settings", JSON.stringify({ ...JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}"), doors: "through", doorsNoted: true })));
  };
  const ev = (fn, a) => page.evaluate(fn, a);
  const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));

  const world = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).find(Boolean);
  const address = new URL(tag(world, "r")).href;
  /** The Airlock, as a world's door in a headset sends a visitor to it. */
  // Named as a world's door names it: its announcement, and its address.
  const naddr = core.encodeNaddr({ kind: world.kind, pubkey: world.pubkey, identifier: tag(world, "d"), relays: [] });
  const airlockFromHeadset = core.buildAirlockUrl(`${PORTAL}/go/?xr=emulate`, { naddr, url: address }, { immersive: true });
  const card = () => ev(() => window.__bitportalTest?.card?.read() ?? null);
  /** A real press on what the kit's offer puts up. */
  const pressOffer = async (sel) => {
    const b = page.locator(sel);
    if (!(await until(() => b.isVisible(), 30000))) return false;
    const box = await b.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    return true;
  };
  const frame = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const at = (fn, a) => frame().evaluate(fn, a);
  const intoVr = async (address) => {
    await page.goto(address, { timeout: 120000 });
    await until(() => at(() => window.__bitportalTest?.state?.ready === true), 120000);
    if (!(await until(async () => {
      for (const f of page.frames()) for (const b of [f.locator("#nswp-enter-vr"), f.getByRole("button", { name: /Enter VR/ }).first()])
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      return false;
    }, 30000))) return false;
    return !!(await until(() => at(() => window.__bitportalTest.state.xr === "presenting"), 30000));
  };
  /** The right hand at `to`, from `from` beside the eyes; the left hand held down at the floor. Then what shows. */
  const pointAt = async (to, from = [0.12, -0.2]) => {
    await pointRight(at, to, from);
    await at(() => {
      const c = window.__bitportalTest.device.controllers.left;
      c.quaternion.x = -Math.SQRT1_2; c.quaternion.y = 0; c.quaternion.z = 0; c.quaternion.w = Math.SQRT1_2;
    });
    await wait(350);
    // Frames, not time: the first picture of a thing can take longer than any wait here, and a pointer fades over several.
    await at(() => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done()); next(6); }));
    return at(() => { const h = window.__bitportalTest; const p = typeof h.pointing === "function" ? h.pointing() : h.pointing; return { ...p, aimed: h.aimed, forward: h.console?.sheet?.state?.forward ?? null }; });
  };
  const off = (p, to) => Math.hypot(...p.dot.map((n, i) => n - to[i]));
  /** One surface: pointed at, the dot is on it and it is lit. */
  const surface = async (name, to, lit, near = 0.03, again = null) => {
    let p = await pointAt(to);
    // A menu just opened settles as the hand comes up: aimed at again where it stands now, as trials/agents.mjs does.
    const now = again && (await again());
    if (now && Math.hypot(...now.map((n, i) => n - to[i])) > 0.001) {
      console.log(`     ${name}: it had moved by ${Math.hypot(...now.map((n, i) => n - to[i])).toFixed(3)} m, aimed at again`);
      to = now;
      p = await pointAt(to);
    }
    covered.push(name);
    check(`${name}: the line and the dot are there, the dot on it, and it is lit`, p.shown && p.line && p.hand === 1 && off(p, to) <= near && lit(p), { to, off: off(p, to), p });
    return p;
  };
  const nothing = async (name, to) => { const p = await pointAt(to); check(`${name}: no line and no dot`, !p.shown && p.hand === null, p); };
  /**
   * The dot as the picture shows it, not as the scene says: something drawn after it can cover it (the Airlock's card did,
   * on this trial's first run). The few pixels at its middle, with the dot and without it.
   */
  /** Where a place in the world is in the page's picture, in CSS pixels; without one, the dot. */
  const onScreen = (place = null) => at((place) => {
    const h = window.__bitportalTest;
    const canvas = document.querySelector("canvas[data-engine]") ?? document.querySelector("canvas");
    // The Airlock's own page draws for the headset alone: brought into the picture, over the page.
    if (canvas.hidden) { canvas.hidden = false; Object.assign(canvas.style, { position: "fixed", inset: "0", zIndex: "2147483647" }); }
    let { camera } = h.view ?? {};
    let top = camera ?? h.console.group;
    while (top.parent) top = top.parent;
    if (!camera) top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
    const part = top.getObjectByName(place === "line" ? "nswp-press-line" : "nswp-press-dot");
    // The line's own way is its z: six centimetres from the hand.
    const p = (Array.isArray(place) ? part.position.clone().set(...place) : part.localToWorld(part.position.clone().set(0, 0, place === "line" ? 0.06 : 0))).project(camera);
    const r = canvas.getBoundingClientRect();
    return [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height];
  }, place);
  /** Its line or its dot left out of the picture, the aim as it was, so that what is lit stays lit. */
  const drawn = (name, on) => at(([name, on]) => new Promise((done) => {
    let top = window.__bitportalTest.view?.camera ?? window.__bitportalTest.console.group;
    while (top.parent) top = top.parent;
    top.getObjectByName(name).material.visible = on;
    const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done());
    next(3);
  }), [name, on]);
  const pixels = async ([x, y], [width, height] = [5, 5]) => {
    const png = await page.screenshot({ clip: { x: Math.round(x - width / 2), y: Math.round(y - height / 2), width, height } });
    return page.evaluate(async (bytes) => {
      const b = await createImageBitmap(new Blob([new Uint8Array(bytes)], { type: "image/png" }));
      const g = new OffscreenCanvas(b.width, b.height).getContext("2d");
      g.drawImage(b, 0, 0);
      return [...g.getImageData(0, 0, b.width, b.height).data];
    }, [...png]);
  };
  /** The few pixels where a part of the pointer is, with it and without it: how much the picture differs. */
  const tells = async (name, spot) => {
    const there = await pixels(spot);
    await drawn(name, false);
    const without = await pixels(spot);
    await drawn(name, true);
    return Math.max(...there.map((n, i) => Math.abs(n - without[i])));
  };
  const inPicture = async (name, to) => {
    await pointAt(to);
    await onScreen(); // The first ask may only have brought the canvas up.
    await pointAt(to);
    const spot = await onScreen();
    await shot(name.replace(/\W+/g, "-"));
    const differs = await tells("nswp-press-dot", spot);
    check(`${name}: the dot is in the picture, nothing drawn over it`, differs >= 40, { spot, differs });
  };
  /**
   * Lit as the picture shows it, not as the page says: a button painted on a board once "grew" with nothing to be seen.
   * How bright a small part of it is while it is pointed at, and while the hand points up past everything, the line
   * and dot left out of both; twice in the dark, so that what moves by itself isn't taken for light. Given a `cell`, the
   * part is looked over cell by cell and the one that brightens most counts: for a face that lights only along a stripe,
   * or whose letter darkens as the rest brightens. Given `round`, a glint runs over it by itself, once in so many ms: it
   * is watched for that long each time, and every cell counts at its dimmest, without the glint.
   */
  const litSeen = [];
  const litInPicture = async (kind, to, part = to, size = [24, 10], cell = size, round = 0) => {
    litSeen.push(kind);
    const bright = async (at_) => {
      const p = await pointAt(at_);
      await wait(400);
      for (const n of ["nswp-press-line", "nswp-press-dot"]) await drawn(n, false);
      const spot = await onScreen(part);
      const across = Math.floor(size[0] / cell[0]), down = Math.floor(size[1] / cell[1]);
      const cells = Array.from({ length: across * down }, () => Infinity);
      const from = Date.now();
      let looks = 0;
      do {
        if (looks) await wait(200);
        const d = await pixels(spot, size);
        const now_ = cells.map(() => 0);
        d.forEach((v, i) => {
          const x = Math.floor(((i >> 2) % size[0]) / cell[0]), y = Math.floor(Math.floor((i >> 2) / size[0]) / cell[1]);
          if (i % 4 !== 3 && x < across && y < down) now_[y * across + x] += v / (cell[0] * cell[1] * 3);
        });
        now_.forEach((n, i) => { cells[i] = Math.min(cells[i], n); });
        looks++;
      } while (Date.now() - from < round || (round && looks < 6));
      await shot(`${at_ === to ? "lit" : "dark"}-${kind.replace(/\W+/g, "-")}`);
      for (const n of ["nswp-press-line", "nswp-press-dot"]) await drawn(n, true);
      return { p, cells };
    };
    await onScreen(part); // The first ask may only have brought the canvas up.
    const past = [to[0], to[1] + 8, to[2]];
    const before = await bright(past);
    const lit = await bright(to);
    const after = await bright(past);
    const gains = lit.cells.map((n, i) => n - Math.max(before.cells[i], after.cells[i]));
    const more = Math.max(...gains), most = gains.indexOf(more);
    const alone = Math.max(...before.cells.map((n, i) => Math.abs(n - after.cells[i])));
    const figures = { more, alone, before: before.cells[most], lit: lit.cells[most], after: after.cells[most], cell: `${most + 1} of ${gains.length}` };
    console.log(`     ${kind}: its light in the picture`, JSON.stringify(figures));
    check(`${kind}: lit in the picture`, lit.p.shown && !before.p.shown && !after.p.shown && more >= 12 && more > 2 * alone, figures);
  };
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `hand-pointer-${name}.png`) }); };
  /** Stood in front of a thing, facing it. */
  const standBefore = (x, m) => at(({ x, m }) => {
    const [fx, , fz] = x.facing;
    const l = Math.hypot(fx, fz) || 1;
    const sx = x.at[0] + (fx / l) * m, sz = x.at[2] + (fz / l) * m;
    window.__bitportalTest.teleport(sx, sz);
    window.__bitportalTest.face((Math.atan2(-(x.at[0] - sx), -(x.at[2] - sz)) * 180) / Math.PI);
  }, { x, m });
  const now = (id) => at((id) => window.__bitportalTest.pressables().find((p) => p.id === id) ?? null, id);
  /**
   * One hand (`side`) at `to`, the other hanging at the visitor's side and swaying three degrees each way, as an arm
   * does: in every frame for three seconds the line is the pointing hand's, on the same thing.
   */
  const eitherHand = async (name, side, to, isIt) => {
    await pointAt(to);
    const saw = await at(async (side) => {
      const h = window.__bitportalTest;
      const { left, right } = h.device.controllers;
      if (side === "left") for (const [part, keys] of [["position", ["x", "y", "z"]], ["quaternion", ["x", "y", "z", "w"]]]) for (const k of keys) {
        const kept = left[part][k];
        left[part][k] = right[part][k];
        right[part][k] = kept;
      }
      const other = side === "left" ? right : left;
      const frame = () => new Promise((done) => requestAnimationFrame(done));
      // From level: straight down is 90. A little behind them, clear of the board they stand at.
      const hang = (deg) => { const a = (deg * Math.PI) / 360; other.quaternion.x = -Math.sin(a); other.quaternion.y = 0; other.quaternion.z = 0; other.quaternion.w = Math.cos(a); };
      for (let n = 0; n < 12; n++) { hang(120); await frame(); }
      const out = { frames: 0, here: 0, hands: [], on: [], unlit: 0 };
      for (const from = performance.now(); performance.now() - from < 3000 || out.frames < 30; ) {
        hang(120 + 3 * Math.sin((performance.now() - from) / 200));
        await frame();
        const p = h.pointing();
        out.frames++;
        if (p.shown && p.line) out.here++;
        if (p.on?.startsWith("mesh:") && !(p.bright || p.grown > 1.05)) out.unlit++;
        if (!out.hands.includes(p.hand)) out.hands.push(p.hand);
        if (!out.on.includes(p.on)) out.on.push(p.on);
      }
      return out;
    }, side);
    check(`${name}: the ${side} hand keeps the line, and what it points at its light, while the other hangs and sways`, saw.here === saw.frames && saw.unlit === 0 && saw.hands.length === 1 && saw.hands[0] === (side === "left" ? 0 : 1) && saw.on.length === 1 && isIt(saw.on[0] ?? ""), saw);
  };
  /** Everything the room says a ray can press from here, each stood before, pointed at, and pointed beside. */
  let searchSeen = false;
  const everyThing = async (where, keep) => {
    const seen = new Set();
    // Some show only to someone standing at them (a door's own buttons): asked again after each is stood at.
    for (let next; (next = (await at(() => window.__bitportalTest.pressables())).filter((x) => !seen.has(x.id) && keep(x))[0]);) {
      seen.add(next.id);
      await standBefore(next, next.kind === "door" ? 1.5 : 1.2);
      await wait(700);
      const x = await now(next.id);
      if (!x) continue;
      if (x.kind === "tile") {
        const p = await pointAt(x.at);
        check(`${where}, a tile beside a door: it says what it means, and shows no pointer, as it is never pressed`, !p.shown, p);
        continue;
      }
      const p = await surface(`${where}, ${x.say.split("\n")[0] || "a button"} (${x.kind})`, x.at, (p) => p.on === `mesh:${x.id}` && (x.kind === "door" || p.grown > 1.05 || p.bright));
      if (seen.size === 1) await shot(where.replace(/\W+/g, "-"));
      // A button painted on a board, in the picture: its dot, and its light.
      if (x.say.startsWith("Type what to search for") && !searchSeen) {
        searchSeen = true;
        await inPicture(`${where}, the search box`, x.at);
        await litInPicture("a board in Cyberspace", x.at);
      }
      // A door's frame lights along its thin bright stripe, not in its view: looked for over the frame's whole breadth, on
      // the side away from its buttons and tiles.
      if (x.kind === "door" && x.say.startsWith("door:") && !litSeen.includes("a door in the room") && where === "the room") {
        const out = DOOR_W / 2 + 0.12; // The middle of its frame, about 24 cm across.
        await litInPicture("a door in the room", x.at, [x.at[0] - x.facing[2] * out, x.at[1], x.at[2] + x.facing[0] * out], [40, 40], [8, 10], 5000); // The kit's metal: a pulse every 4.5 s.
      }
      // Beside it: a metre and a half along its own face. Whatever is there, the dot is only on something lit.
      const side = await pointAt([x.at[0] + x.facing[2] * 1.5, x.at[1], x.at[2] - x.facing[0] * 1.5]);
      check(`${where}, beside ${x.say.split("\n")[0] || "a button"}: it isn't lit, and a dot only where something else is`, side.on !== `mesh:${x.id}` && (!side.shown || side.on !== null), { p, side });
    }
    return seen.size;
  };
  const sky = async (where) => {
    const [x, z] = await at(() => window.__bitportalTest.where());
    await nothing(`${where}, the floor`, [x + 0.3, 0, z + 0.3]);
  };

  if (ONLY.some((o) => ["room", "menu", "keys", "panel", "said", "card"].includes(o))) {
    check("the room, in the made-up headset", await intoVr(`${PORTAL}/walk/?xr=emulate`));
    await until(() => at(() => window.__bitportalTest.doors().length > 0), 60000);
    await until(() => at(() => window.__bitportalTest.crossing() === "none"), 30000);
    // The first press makes the right hand the one that leads.
    await pointAt([0, 0, -1]);
    await trigger(at, wait);
  }
  if (ONLY.includes("room")) {
    const n = await everyThing("the room", () => true);
    check("the room has doors and buttons to point at", n >= 6, n);
    await sky("the room");
    const d = (await at(() => window.__bitportalTest.pressables())).find((x) => x.kind === "door" && x.say.startsWith("door:"));
    if (d) { await standBefore(d, 7); await wait(700); await nothing("a door seven metres off", d.at); }
  }
  /** Where a tab is, the strip turned to it by presses on its arrows where it isn't in sight; null if it never comes. */
  const tabAt = async (label) => {
    // The BitAgents tab fills the sheet, with "Menu" in place of the strip.
    if (!(await whereIs(at, label)) && !(await whereIs(at, "tabs-right")) && !(await whereIs(at, "tabs-left"))) {
      const back = await whereIs(at, "Menu");
      if (back) { await surface("the BitAgents tab, Menu", back, (p) => p.on === "sheet:tab:travel"); await trigger(at, wait); await wait(400); }
    }
    for (const arrow of ["tabs-right", "tabs-left"])
      for (let n = 0; n < 12; n++) {
        const to = await whereIs(at, label);
        if (to) return to;
        const next = await whereIs(at, arrow);
        if (!next) break;
        if (!covered.includes(`the menu's arrow, ${arrow}`)) await surface(`the menu's arrow, ${arrow}`, next, (p) => (p.on ?? p.aimed?.console ?? "").endsWith(arrow));
        else await pointAt(next);
        await trigger(at, wait);
        await wait(400);
      }
    return whereIs(at, label);
  };
  /** The menu up, and every tab with every button on it. */
  const everyRow = async (where) => {
    const { sections } = await at(() => window.__bitportalTest.console.describe());
    for (const section of sections) {
      const tab = await tabAt(section);
      if (!tab) { check(`${where}: the tab ${section} is on the menu`, false, sections); continue; }
      await surface(`${where}, the tab ${section}`, tab, (p) => !!p.forward || /^(sheet|bar):/.test(p.on ?? p.aimed?.console ?? ""), 0.03, () => whereIs(at, section));
      await trigger(at, wait);
      await until(() => at((s) => window.__bitportalTest.console.describe().section !== "" && s, section), 3000);
      await wait(500);
      const { buttons } = await at(() => window.__bitportalTest.console.describe());
      for (const b of new Set(buttons)) {
        const to = await whereIs(at, b);
        // One scrolled out of the list is not drawn, so nothing to point at.
        if (!to) console.log(`     ${where}, ${section}, ${b}: scrolled out of sight, not pointed at`);
        if (to) await surface(`${where}, ${section}, ${b}`, to, (p) => /^(sheet|bar|chat):./.test(p.on ?? p.aimed?.console ?? ""));
      }
    }
    const last = await whereIs(at, "Close");
    if (last) { await inPicture(where, last); await litInPicture(where, last, last, [24, 16]); } // "Close" lights at its edge, 19 by 13 here.
  };
  /**
   * The BitAgents tab is one drawn sheet with buttons of its own, which the menu doesn't name: the hand goes over the
   * whole of it, and every button it meets has the dot and is lit. (Nobody is signed in here, so it has two: Menu
   * and Close. The buttons of real threads: trials/agents.mjs.)
   */
  const agentsInside = async () => {
    const tab = (await at(() => window.__bitportalTest.console.describe().sections)).find((s) => s.startsWith("BitAgents"));
    const to = tab && (await tabAt(tab));
    if (!to) return check("the BitAgents tab is on the menu", false, tab);
    await pointAt(to);
    await trigger(at, wait);
    await wait(6000);
    const across = 18, down = 16;
    const met = new Map();
    let blank = null;
    for (let i = 0; i < across * down; i++) {
      const spot = await at(([u, v]) => {
        const o = window.__bitportalTest.console.group.getObjectByName("nswp-menu-sheet")?.getObjectByName("sheet");
        return o ? o.localToWorld(o.position.clone().set(u - 0.5, 0.5 - v, 0)).toArray() : null;
      }, [((i % across) + 0.5) / across, (Math.floor(i / across) + 0.5) / down]);
      if (!spot) return check("the BitAgents tab is drawn", false);
      const p = await pointAt(spot);
      // Beside a button it is that button's, and the dot is on its edge: up to a degree and a half away.
      const good = p.shown && p.hand === 1 && off(p, spot) <= 0.05;
      if (p.on === "pane") { blank ??= { spot, good, p }; continue; }
      if (!p.on?.startsWith("sheet:")) continue;
      const kept = met.get(p.on);
      met.set(p.on, { good: good && (kept?.good ?? true), spot, p });
    }
    check("the BitAgents tab has buttons inside it to point at", met.size >= 2, [...met.keys()]);
    for (const [on, m] of met) {
      covered.push(`the BitAgents tab, ${on}`);
      check(`the BitAgents tab, ${on}: the dot is on it, and it is lit`, m.good, m);
    }
    check("the BitAgents tab, a blank part: the dot is there, and nothing is lit", !!blank?.good, blank);
    const first = [...met.values()].at(-1);
    if (first) { await pointAt(first.spot); await shot("on-a-button"); }
    if (blank) { await pointAt(blank.spot); await shot("on-a-blank-part"); }
  };
  /**
   * Places a centimetre (`cm`) outside a button of the menu's sheet and nearer to it than to any other: `careful` ones, or the
   * rest. From the menu's own list of what can be pressed (`boards`), so a new row is tried without being named here.
   */
  const besides = (careful, cm = 1) => at(([careful, cm]) => {
    const c = window.__bitportalTest.console;
    const sheet = c.boards().find((b) => b.surface.name === "sheet");
    if (!sheet) return [];
    const { surface: o, width: W, height: H, boxes } = sheet;
    const metres = o.localToWorld(o.position.clone().set(0.5, 0, 0)).distanceTo(o.localToWorld(o.position.clone().set(-0.5, 0, 0)));
    const m = (0.01 * cm * W) / metres;
    const away = (b, x, y) => Math.hypot(Math.max(b.x - x, 0, x - b.x - b.w), Math.max(b.y - y, 0, y - b.y - b.h));
    const out = [];
    for (const b of boxes) {
      if (!!b.careful !== careful || b.off) continue;
      const spots = [[b.x + b.w / 2, b.y - m], [b.x + b.w / 2, b.y + b.h + m], [b.x - m, b.y + b.h / 2], [b.x + b.w + m, b.y + b.h / 2]];
      const s = spots.find(([x, y]) => x > 0 && y > 0 && x < W && y < H && boxes.every((x2) => x2.id === b.id || away(x2, x, y) > m * 1.6));
      if (s) out.push({ id: b.id, to: o.localToWorld(o.position.clone().set(s[0] / W - 0.5, 0.5 - s[1] / H, 0)).toArray() });
    }
    return out;
  }, [careful, cm]);
  const nearMisses = async () => {
    const said = () => at(() => { const d = window.__bitportalTest.console.describe(); return { open: d.open, section: d.section, buttons: d.buttons, xr: window.__bitportalTest.state.xr }; });
    let kept = 0, given = 0;
    for (const section of ["You", "Travel"]) {
      const tab = await tabAt(section);
      if (!tab) { check(`near misses: the tab ${section}`, false); continue; }
      await pointAt(tab);
      await trigger(at, wait);
      await wait(600);
      for (const { id, to } of await besides(true)) {
        const before = await said();
        const p = await pointAt(to);
        await trigger(at, wait);
        await wait(400);
        const after = await said();
        kept++;
        check(`${section}, just beside ${id}, which wants an exact press: it isn't lit, and a press there does nothing`, p.on !== id && p.says !== "button" && JSON.stringify(after) === JSON.stringify(before), { p, before, after });
      }
      for (const { id, to } of await besides(false)) {
        const p = await pointAt(to);
        given++;
        check(`${section}, just beside ${id}: it is lit, with the dot on its edge`, p.on === id && p.says === "button" && off(p, to) <= 0.05, { to, p });
      }
    }
    check("near misses: some of each kind were tried", kept > 0 && given > 0, { kept, given });
    // One pressed so: a tab, whose press shows.
    const before = await said();
    // Tabs stand close together, so it is looked for ever nearer to them.
    let back = null;
    for (const cm of [1, 0.75, 0.5, 0.35]) back ??= (await besides(false, cm)).find((b) => b.id.startsWith("sheet:tab:") && b.id !== `sheet:tab:${before.section.toLowerCase()}`);
    check("near misses: another tab has room beside it to press", !!back, { before, boxes: await at(() => window.__bitportalTest.console.boards().map((b) => ({ of: b.surface.name, width: b.width, height: b.height, boxes: b.boxes.filter((x) => /tab/.test(x.id)) }))) });
    if (back) {
      await pointAt(back.to);
      await trigger(at, wait);
      await wait(600);
      const after = await said();
      check(`a press just beside ${back.id} opens it`, after.open && after.section !== before.section, { back, before, after });
    }
    // Beside the whole menu for two seconds, with the hand at its own side and across the body: the menu stays.
    for (const [how, from] of [["at its own side", [0.12, -0.2]], ["across the body", [-0.25, -0.25]]]) {
      const edge = await at(() => {
        const o = window.__bitportalTest.console.boards().find((b) => b.surface.name === "sheet")?.surface;
        if (!o) return null;
        const [a, b] = [0.5, -0.5].map((x) => o.localToWorld(o.position.clone().set(x, 0, 0)));
        return a.clone().lerp(b, -0.06 / a.distanceTo(b)).toArray();
      });
      if (!edge) { check("beside the menu: its sheet", false); continue; }
      const p = await pointAt(edge, from);
      const seen = await at(async () => {
        const h = window.__bitportalTest;
        const out = { frames: 0, open: 0, shown: 0 };
        for (const t = performance.now(); performance.now() - t < 2000; ) {
          await new Promise((done) => requestAnimationFrame(done));
          out.frames++;
          if (h.console.describe().open) out.open++;
          if (h.pointing().shown) out.shown++;
        }
        return out;
      });
      check(`beside the menu, the hand ${how}: the way to it shows, and it stays two seconds`, p.says === "near" && seen.frames > 10 && seen.open === seen.frames && seen.shown === seen.frames, { p, seen });
      await shot(`beside-the-menu-${how.replace(/\W+/g, "-")}`);
    }
  };
  if (ONLY.includes("menu")) {
    await at(() => { window.__bitportalTest.teleport(0, 0); window.__bitportalTest.console.setOpen(true, "here"); });
    await wait(900);
    // The hand held out in front, as a visitor holds it: elsewhere here it is beside the eyes, and the line out of view.
    const you = await tabAt("You");
    if (you) {
      const held = [0.2, -0.25, -0.3];
      await pointAt(you, held);
      const line = await onScreen("line");
      await shot("the-line-from-the-hand");
      const differs = await tells("nswp-press-line", line);
      check("the menu: the line is in the picture, from the hand", differs >= 40, { line, differs });
      // A tab too: before kit 0.179.0 it lit far less than a button (17 to 30 of 255, the open tab beside it 31.5).
      const tab = await tabAt("You");
      if (tab) await litInPicture("a tab of the menu", tab, tab, [30, 10]);
      await pointAt(you, held);
      // The other hand moves and comes to lead, at the floor: this one is still on its button, and it stays lit.
      const other = await at(async () => {
        const c = window.__bitportalTest.device.controllers.left;
        const turn = (deg) => { const h = (deg * Math.PI) / 360; c.quaternion.x = -Math.sin(h); c.quaternion.y = 0; c.quaternion.z = 0; c.quaternion.w = Math.cos(h); };
        const frames = (n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done()); next(n); });
        for (const deg of [85, 78, 70, 62]) { turn(deg); await frames(2); }
        await frames(6);
        return window.__bitportalTest.pointing();
      });
      check("the menu: a button stays lit under one hand while the other, at the floor, moves", other.shown && other.hand === 1 && /^(sheet|bar):/.test(other.on ?? ""), other);
    }
    const menuAfresh = async () => {
      await at(() => window.__bitportalTest.console.setOpen(false));
      await wait(500);
      await at(() => { window.__bitportalTest.teleport(0, 0); window.__bitportalTest.console.setOpen(true, "here"); });
      await wait(900);
    };
    for (const side of ["right", "left"]) {
      const to = await tabAt("You");
      if (!to) { check("the menu: the tab You, for either hand", false); continue; }
      const section = () => at(() => window.__bitportalTest.console.describe().section);
      await eitherHand("the menu, the tab You", side, to, (on) => /^(sheet|bar):/.test(on));
      const before = await section();
      await trigger(at, wait, side === "right" ? "left" : "right");
      await wait(500);
      const after = await section();
      check(`the menu: a press with the hand hanging beside the ${side} one doesn't press what the ${side} one has lit`, after === before, { before, after });
      await menuAfresh();
    }
    // Both on the menu, both swaying: the line stays with one, and goes over by a clear movement or a press.
    // Each hand is on something to press to begin with. A hand resting on an empty place gives the line to one on a button
    // after a second and a half, and that is meant so: placed on the empty middle of a short page, as this once had them,
    // it went over by that.
    const spots = await at(() => {
      const h = window.__bitportalTest, sheet = h.console.boards().find((b) => b.surface.name === "sheet");
      if (!sheet) return null;
      const { surface: o, width: W, height: H, boxes } = sheet;
      const spot = (b) => ({ id: b.id, at: o.localToWorld(o.position.clone().set((b.x + b.w / 2) / W - 0.5, 0.5 - (b.y + b.h / 2) / H, 0)).toArray() });
      // The row of each half that is farthest from the sheet's edges, so that a sway doesn't leave the menu.
      const deep = (b) => Math.min(b.y + b.h / 2, H - b.y - b.h / 2);
      const rows = boxes.filter((b) => !b.off && b.id.startsWith("sheet:act:")).sort((a, b) => deep(b) - deep(a));
      const left = rows.find((b) => b.x + b.w / 2 < W / 2), right = rows.find((b) => b.x + b.w / 2 > W / 2);
      const tab = boxes.filter((b) => !b.off && b.id.startsWith("sheet:tab:")).sort((a, b) => b.x - a.x)[0];
      return left && right && tab ? { left: spot(left), right: spot(right), tab: spot(tab) } : null;
    });
    check("the menu: a row for each hand, and a tab", !!spots, await at(() => window.__bitportalTest.console.boards().map((b) => [b.surface.name, b.boxes.map((x) => x.id)])));
    if (spots) {
      const both = async (what, from, mine, to = null) => {
        if (to) {
          await pointRight(at, to);
          await at(() => { const q = window.__bitportalTest.device.controllers.right.quaternion; window.__trialEnd = { x: q.x, y: q.y, z: q.z, w: q.w }; });
        }
        await pointRight(at, from);
        await at(() => {
          const { left, right } = window.__bitportalTest.device.controllers;
          for (const k of ["x", "y", "z"]) left.position[k] = right.position[k];
          for (const k of ["x", "y", "z", "w"]) left.quaternion[k] = right.quaternion[k];
        });
        await pointRight(at, mine);
        return at(async (what) => {
          const h = window.__bitportalTest;
          const hands = [h.device.controllers.left, h.device.controllers.right];
          const base = hands.map((c) => ({ x: c.quaternion.x, y: c.quaternion.y, z: c.quaternion.z, w: c.quaternion.w }));
          // Turned up or down about the hand's own side.
          const tip = (i, deg) => {
            const [s, c, q, to] = [Math.sin((deg * Math.PI) / 360), Math.cos((deg * Math.PI) / 360), base[i], hands[i].quaternion];
            to.x = q.x * c + q.w * s; to.y = q.y * c + q.z * s; to.z = q.z * c - q.y * s; to.w = q.w * c - q.x * s;
          };
          const out = { frames: 0, changes: 0, lost: 0, last: null, began: null, went: [] };
          const start = performance.now();
          const run = async (ms, pose, count = true) => {
            for (const from = performance.now(); performance.now() - from < ms; ) {
              pose(performance.now() - from);
              await new Promise((done) => requestAnimationFrame(done));
              if (!count) continue;
              const p = h.pointing();
              out.frames++;
              if (!p.shown) out.lost++;
              if (out.last !== null && p.hand !== out.last) out.changes++;
              // Each time it goes over: when, to which hand, and on what.
              if (p.hand !== out.last) out.went.push([Math.round(performance.now() - start), p.hand, p.on]);
              out.last = p.hand;
            }
          };
          await run(1500, () => {}, false); // Settled: the line has come.
          // Put in its place, the other hand was moved too: so this one is, away and back, and has the line to begin with.
          await run(500, () => tip(1, 14), false);
          await run(2500, () => tip(1, 0), false);
          out.began = h.pointing().hand;
          if (what === "sway") await run(20000, (t) => { tip(0, 3 * Math.sin(t / 200)); tip(1, 3 * Math.sin(t / 250)); });
          if (what === "move") {
            // From one place of the menu straight to a button of it, in 0.3 seconds, and there it stays.
            const [q, e] = [base[0], window.__trialEnd];
            const to = (k) => {
              const m = ["x", "y", "z", "w"].map((a) => q[a] + (e[a] - q[a]) * k), len = Math.hypot(...m);
              ["x", "y", "z", "w"].forEach((a, i) => { hands[0].quaternion[a] = m[i] / len; });
            };
            await run(300, () => {});
            await run(2500, (t) => to(Math.min(1, t / 300)));
            out.on = h.pointing().on;
          }
          return out;
        }, what);
      };
      const sway = await both("sway", spots.left.at, spots.right.at);
      check("the menu: both hands on it and swaying for 20 seconds, the line never changes hands", sway.began === 1 && sway.frames >= 60 && sway.changes === 0 && sway.lost === 0 && sway.last === 1, { spots, sway });
      // The farthest a hand can go on the sheet and end on a button: more than the ten degrees of a clear movement, and
      // on the menu all the way. (Out over its edge and back, as this once had it, the hand still on the menu has the line.)
      const way = await at((not) => {
        const h = window.__bitportalTest, sheet = h.console.boards().find((b) => b.surface.name === "sheet");
        if (!sheet) return null;
        const { surface: o, width: W, height: H, boxes } = sheet;
        const point = (x, y) => o.localToWorld(o.position.clone().set(x / W - 0.5, 0.5 - y / H, 0));
        let top = o;
        while (top.parent) top = top.parent;
        let cam = null;
        top.traverse((x) => { if (!cam && x.isPerspectiveCamera && x.parent && x.parent !== top) cam = x; });
        const eyes = cam.getWorldPosition(cam.position.clone());
        const hand = eyes.clone().set(eyes.x + 0.12, eyes.y - 0.2, eyes.z);
        let best = null;
        for (const b of boxes.filter((b) => !b.off && b.id !== not)) {
          const end = point(b.x + b.w / 2, b.y + b.h / 2);
          for (const [u, v] of [[0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9], [0.5, 0.1], [0.5, 0.9]]) {
            const from = point(u * W, v * H);
            const degrees = (from.clone().sub(hand).angleTo(end.clone().sub(hand)) * 180) / Math.PI;
            if (!best || degrees > best.degrees) best = { id: b.id, degrees, from: from.toArray(), to: end.toArray() };
          }
        }
        return best;
      }, spots.tab.id);
      check("the menu: it is wide enough for a clear movement on it", !!way && way.degrees >= 12, way);
      const moved = way ? await both("move", way.from, spots.tab.at, way.to) : null;
      check("the menu: a clear movement of the other hand to a button takes the line over, once", moved?.began === 1 && moved.last === 0 && moved.changes === 1 && moved.on === way.id, { way, moved });
      await trigger(at, wait);
      const pressed = await at(() => window.__bitportalTest.pointing());
      check("the menu: a press takes it back at once", pressed.hand === 1, pressed);
      await menuAfresh();
    }
    await nearMisses();
    await everyRow("the menu");
    await agentsInside();
    const [x, z] = await at(() => window.__bitportalTest.where());
    await nothing("beside the menu, high up behind it", [x + 6, 9, z]);
    await at(() => window.__bitportalTest.console.setOpen(false));
    await wait(500);
  }
  if (ONLY.includes("keys")) {
    await at(() => { window.__bitportalTest.teleport(0, 0); void window.__bitportalTest.panels.keyboard.ask({ title: "A note" }); });
    await wait(900);
    const keys = [..."qwertyuiopasdfghjklzxcvbnm"];
    for (const k of keys) {
      const to = await at((k) => window.__bitportalTest.panels.pointOf(`kb:${k}`)?.toArray() ?? null, k);
      if (!to) { check(`the keyboard has the key ${k}`, false); continue; }
      await surface(`the keyboard, ${k}`, to, (p) => p.on === `kb:${k}`);
    }
    const m = await at(() => window.__bitportalTest.panels.pointOf("kb:m")?.toArray() ?? null);
    if (m) { await inPicture("the keyboard", m); await litInPicture("the keyboard", m, m, [40, 20], [8, 10]); }
    await at(() => window.__bitportalTest.panels.keyboard.cancel?.());
    await wait(500);
  }
  if (ONLY.includes("panel")) {
    await at(() => { window.__bitportalTest.teleport(0, 0); window.__bitportalTest.panels.open({ kind: "note", title: "A note", text: "Something to read." }, { id: "trial" }); });
    await wait(900);
    const parts = await at(() => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      const out = [];
      top.getObjectByName("panel:trial")?.traverse((o) => { if (o.isMesh && o.visible && /^(panel:)?trial.*[:/]/.test(o.name) && o.name !== "panel:trial") out.push({ name: o.name, at: o.getWorldPosition(o.position.clone()).toArray() }); });
      return out;
    });
    check("the panel says what can be pressed on it", parts.length > 0, parts);
    for (const x of parts) await surface(`a panel, ${x.name}`, x.at, (p) => p.on === x.name, 0.04);
    await at(() => window.__bitportalTest.panels.list().find((p) => p.id === "trial")?.close());
  }
  /** Everything the card shows that can be pressed. */
  const everyOnCard = async (where) => {
    const c = await until(async () => { const c = await at(() => window.__bitportalTest.card.read()); return c?.asking && !c.guarded && c.title ? c : null; }, 40000);
    check(`${where}: the card is up`, !!c, c);
    if (!c) return;
    const targets = [...c.buttons.map((b) => `button:${b.id}`), ...(c.switches ?? []).map((s) => `switch:${s.id}`), "page:more"];
    for (const t of targets) {
      const to = await at((t) => window.__bitportalTest.card.whereIs(t), t);
      if (to) await surface(`${where}, ${t}`, to, (p) => p.on === undefined || p.on === `card:${t}`);
      else if (t.startsWith("button:")) check(`${where}: ${t} is drawn`, false, c);
    }
    const first = await at((t) => window.__bitportalTest.card.whereIs(t), targets[0]);
    if (first) { await inPicture(where, first); await litInPicture(where, first); }
    const mid = await at((t) => window.__bitportalTest.card.whereIs(t), targets[0]);
    await nothing(`${where}, beside the card`, [mid[0], mid[1] + 8, mid[2]]);
  };
  /** The room's notice, said anew: up for a few seconds, low before the eyes, the rest of its words behind More. */
  const sayNotice = () => at(() => window.__bitportalTest.controls.say("You are in the room", "others here can see you. Your microphone is off."));
  if (ONLY.includes("said")) {
    // In the middle of the room, so that behind the line, low as it hangs, is only the floor.
    await at(() => { window.__bitportalTest.teleport(0, 0); window.__bitportalTest.face(0); });
    await wait(700);
    /** A place on the line, from its left and top (0 to 1), and the box the kit says can be pressed. */
    const onLine = (x, y) => at(([x, y]) => {
      const b = window.__bitportalTest.console.boards().find((b) => b.boxes.some((k) => k.id === "said-more"));
      if (!b) return null;
      const box = b.boxes.find((k) => k.id === "said-more");
      const { width, height } = b.surface.geometry.parameters;
      const u = x === null ? box.x / b.width + box.w / b.width / 2 : x, v = y === null ? box.y / b.height + box.h / b.height / 2 : y;
      b.surface.updateWorldMatrix(true, false);
      const to = b.surface.localToWorld(b.surface.position.clone().set((u - 0.5) * width, (0.5 - v) * height, 0));
      return { to: to.toArray(), box: { x: box.x / b.width, w: box.w / b.width, menu: b.menu } };
    }, [x, y]);
    const said = async (x, y) => { await sayNotice(); await wait(500); return onLine(x, y); };
    const more = await said(null, null);
    check("the notice is up, with a More to press", !!more, more);
    if (more) {
      // Never from beside it: the kit reaches past the edge of its menus alone, and this board isn't one (`menu`).
      check("only its word More can be pressed, by a press on itself", more.box.w < 0.5 && more.box.menu === false, more.box);
      for (const [name, x] of [["the words before More", 0.4], ["the clear air beside the line", 0.03]]) {
        const spot = await said(x, null);
        const p = await pointAt(spot.to);
        check(`${name}: the ray goes through, and nothing of the line is lit`, p.on !== "said-more", p);
      }
      const spot = await said(null, null);
      await at(() => { window.__saidMore = 0; window.__bitportalTest.controls.onSignal((n) => { if (n === "said:more") window.__saidMore++; }); });
      const p = await pointAt(spot.to);
      check("on More: it is what the hand is on, with the line and the dot", p.on === "said-more" && p.shown, p);
      await shot("the-notice-s-more");
      await trigger(at, wait);
      const opened = await at(() => ({ pressed: window.__saidMore, still: window.__bitportalTest.console.boards().some((b) => b.boxes.some((k) => k.id === "said-more")) }));
      check("a press on More opens the rest", opened.pressed === 1 && !opened.still, opened);
      await shot("the-notice-opened");
    }
  }
  if (ONLY.includes("card")) {
    const d = (await at(() => window.__bitportalTest.pressables())).find((x) => x.kind === "door" && x.say.startsWith("door:"));
    check("a door to press", !!d);
    if (d) {
      await standBefore(d, 1.5);
      await wait(700);
      // With the notice up before the door, as it is when one has just arrived: the press is the door's (2026-12-24: the
      // notice's More took it). So this says what the hand was on as it pressed, and what came of the press.
      await sayNotice();
      await wait(500);
      const how = () => at(() => {
        const h = window.__bitportalTest;
        const m = h.console.describe();
        const { leaving, left, vrAirlock, moved, steps, xr } = h.state;
        return { crossing: h.crossing(), where: h.where(), leaving, left, vrAirlock, moved, steps, xr, menu: { open: m.open, section: m.section, buttons: m.buttons }, card: h.card.read() };
      }).catch((e) => ({ gone: String(e).slice(0, 160), url: page.url() }));
      const p = await pointAt(d.at);
      const before = await how();
      const there = await now(d.id);
      check("the door is what the hand is on, before it is pressed", p.on === `mesh:${d.id}` && !!there, { p, door: d, there, before });
      await shot("the-door-before-its-press");
      await trigger(at, wait);
      const said = [];
      for (let n = 0; n < 5; n++) { said.push(await how()); if (said.at(-1).card?.asking) break; await wait(1500); }
      console.log(`     after the press: ${JSON.stringify(said).slice(0, 2400)}`);
      await everyOnCard("the Airlock's card in the room");
    }
  }
  if (ONLY.includes("cyber")) {
    check("Cyberspace, in the made-up headset", await intoVr(`${PORTAL}/walk/cyberspace/?xr=emulate`));
    check("inside", !!(await until(() => at(() => !!window.__bitportalTest.cyberspace?.()?.inside && window.__bitportalTest.crossing() === "none"), 60000)));
    await wait(3000);
    await pointAt([0, 0, -1]);
    await trigger(at, wait);
    let doors = 0;
    const n = await everyThing("Cyberspace", (x) => x.kind === "button" || (x.kind === "door" && doors++ < 4));
    check("Cyberspace has boards to point at", n >= 8, n);
    await sky("Cyberspace");
    // Either hand at the board, the other hanging at the visitor's side and swaying as an arm does: it comes to lead, and
    // the line stays with the hand that points at something (the owner in Cyberspace, 2026-12-23: neither had one).
    const box = (await at(() => window.__bitportalTest.pressables())).find((x) => x.say.startsWith("Type what to search for"));
    check("Cyberspace: the search box, for either hand", !!box);
    if (box) {
      await standBefore(box, 1.2);
      await wait(700);
      for (const side of ["right", "left"]) {
        await standBefore(box, 1.2);
        await wait(700);
        await eitherHand("Cyberspace, the search box", side, box.at, (on) => on === `mesh:${box.id}`);
        await shot(`the-${side}-hand-in-Cyberspace`);
        // The hanging hand's press is its own: a step back, and the box the other hand has lit isn't pressed.
        const from = await at(() => window.__bitportalTest.where());
        await trigger(at, wait, side === "right" ? "left" : "right");
        await wait(800);
        const after = await at(() => ({ where: window.__bitportalTest.where(), keyboard: window.__bitportalTest.panels.keyboard.open }));
        const step = Math.hypot(after.where[0] - from[0], after.where[1] - from[1]);
        check(`Cyberspace: a press with the hand hanging beside the ${side} one is a step, and doesn't press what the ${side} one has lit`, step > 0.3 && after.keyboard === false, { from, after, step });
      }
    }
  }
  if (ONLY.includes("go")) {
    await page.goto(address, { timeout: 60000 });
    await page.goto(airlockFromHeadset, { timeout: 60000 });
    check("the Airlock's own page, presenting", (await pressOffer("#nswp-enter-vr")) && !!(await until(() => at(() => window.__bitportalTest?.state?.xr === "presenting"), 30000)));
    await everyOnCard("the Airlock's own page");
  }
  if (ONLY.includes("computers")) {
    check("the computers' page, in the made-up headset", await intoVr(`${PORTAL}/computers/?xr=emulate`));
    await at(() => window.__bitportalTest.console.setOpen(true, "here"));
    await wait(900);
    await everyRow("the computers' page");
  }
  // Said by name, so that a kind this run never reached can't pass unseen.
  const KINDS = { room: "a door in the room", menu: "the menu", keys: "the keyboard", card: "the Airlock's card in the room", cyber: "a board in Cyberspace", go: "the Airlock's own page", computers: "the computers' page" };
  for (const [part, kind] of Object.entries(KINDS)) if (ONLY.includes(part)) check(`${kind}: its light was looked for in the picture`, litSeen.includes(kind), litSeen);
  check("no error on any page", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(`\nsurfaces covered (${covered.length}):\n${covered.map((c) => `  ${c}`).join("\n")}`);
console.log(`\n${total - fail.length} of ${total} passed${fail.length ? `\nfailed:\n${fail.map((f) => `  ${f}`).join("\n")}` : ""}`);
process.exit(fail.length ? 1 : 0);
