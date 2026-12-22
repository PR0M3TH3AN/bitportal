// The Room's door to Cyberspace is the kit's door to the main place (NSWP docs/backlog/the-cyberspace-door.md; the
// owner, 2026-12-08: "a cyber art-deco hyperspace door", "with the warm neon", "consistent from the home or any other
// world that links to it"). In a real Chrome, a guest, every press real:
//   - at a desk, arriving in the Room: the door stands where they face, in the middle of the wall ahead; it is the
//     kit's main door (`createPortalGate`, `main`), to Cyberspace's address, taller than a standard door;
//   - as a stranger, the mouse held from the first click: turned to it by the mouse, walked up to and pressed, it takes
//     them in, wherever on its opening the dot is;
//   - pointed at with the mouse, it is aimed at; pressed, they are in Cyberspace; Home brings them back, in front of it;
//   - walked into, on foot with the keys, it takes them in too;
//   - in the made-up headset: presenting, the door ahead; pointed at with the right hand and its trigger pressed, they
//     are in Cyberspace;
//   - pictures (desk straight on, at an angle and close; the headset) to SHOTS, never committed.
//
// What is real: this checkout's build under its built rules, the kit in it, every press. Made up: the relays (the
// operators' real lists from trials/fixtures, nothing else), BitLogin (blank pages: a guest), the headset (iwer).
//
//   npm run build && SHOTS=/some/folder node trials/room-cyberspace-door.mjs
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { intoCyberspace } from "./into-cyberspace.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;
// A standard door's height (the kit's PORTAL_HEIGHT) and the main door's scale (MAIN_DOOR_SCALE).
const STANDARD = 2.1;
const SCALE = 1.25;

const results = {};
const fail = [];
const seen = {};
const shots = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** A line said to the visitor, wherever on the page it is drawn, a shadow included: its text, or null. */
const said = (page, words) => page.evaluate((words) => {
  const find = (n) => { for (const e of n.querySelectorAll("*")) { const inside = e.shadowRoot && find(e.shadowRoot); if (inside) return inside; if (!e.children.length && e.textContent.includes(words)) return e.textContent.trim(); } return null; };
  return find(document);
}, words);
async function open(options, path = "/walk/", casual = false, early = null) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  // The room's pictures counted and, if asked, held back; with `at`, the visitor set down there as the room says it is ready
  // (`earlyClick`). Its first picture always comes after that word, so held from it on, none is drawn.
  if (early) await ctx.addInitScript(({ at, drawnFirst }) => {
    if (!location.pathname.startsWith("/walk/")) return;
    const real = window.requestAnimationFrame.bind(window);
    const ready = () => window.__bitportalTest?.state?.ready === true;
    const waiting = [];
    let held = !!at && !drawnFirst;
    // A picture: a frame in which the room drew something, not only one that passed.
    let pictures = 0;
    let drew = false;
    for (const name of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) {
      const realDraw = WebGL2RenderingContext.prototype[name];
      WebGL2RenderingContext.prototype[name] = function (...a) { drew = true; return realDraw.apply(this, a); };
    }
    const seen = (window.__early = { ms: null, pictures: null, from: null });
    window.requestAnimationFrame = (f) => real((t) => { if (held && ready()) return void waiting.push(f); drew = false; f(t); if (drew && seen.from) pictures++; });
    window.__holdDrawing = () => { held = true; };
    window.__drawAgain = () => { held = false; for (const f of waiting.splice(0)) window.requestAnimationFrame(f); };
    if (!at) return;
    // How far the click got (`whereItStopped`). The kit asks for the mouse only after it has handed the click to the room.
    // `onDoor`: whether the middle of the last picture drawn was on the door; `screenAt` reads the camera as it was drawn,
    // as a press does, and doesn't bring it up to date.
    const realLock = Element.prototype.requestPointerLock;
    Element.prototype.requestPointerLock = function (...a) { seen.handed = true; return realLock.apply(this, a); };
    window.addEventListener("mousedown", (e) => {
      if (seen.ms !== null) return;
      const h = window.__bitportalTest;
      const [x, z] = [at[0], at[1] - 2.5];
      const edges = [h.screenAt(x - 0.5, 1.2, z), h.screenAt(x + 0.5, 1.2, z)];
      Object.assign(seen, { ms: Math.round(performance.now()), pictures, on: e.target?.tagName ?? null, handed: false, before: h.crossing(), lit: /Cyberspace/.test(String(h.state.pointed || "")), edges, onDoor: !!edges[0] && !!edges[1] && edges[0][0] < e.clientX && edges[1][0] > e.clientX });
      setTimeout(() => { seen.after = h.crossing(); }, 0);
    }, { capture: true });
    const look = setInterval(() => {
      const h = window.__bitportalTest;
      if (!ready() || h.crossing() !== "none") return;
      clearInterval(look);
      seen.from = h.where();
      h.teleport(...at);
      h.face(0);
      const press = () => window.__pressNow();
      if (!drawnFirst) return void press();
      const wait = setInterval(() => { if (pictures >= 2) { clearInterval(wait); press(); } }, 2);
    }, 2);
  }, early);
  // The casual way at a desk, as a visitor who chose it has it kept: a click opens a door. A desk starts the other way.
  if (casual) await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of LISTS) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  // Pressed from here the moment the room's own page asks for it: a real click, a few milliseconds later.
  let pressed = null;
  if (early?.at) {
    let clicked;
    pressed = new Promise((done) => (clicked = done));
    await page.exposeFunction("__pressNow", () => void page.mouse.click(640, 400).then(clicked, clicked));
  }
  await page.goto(`${PORTAL}${path}`, { timeout: 120000, ...(pressed ? { waitUntil: "commit" } : {}) });
  if (pressed) await Promise.race([pressed, page.waitForTimeout(60000)]);
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const inside = () => ev(() => !!window.__bitportalTest.cyberspace?.()?.inside);
  return { ctx, page, errors, until, room, ev, inside };
}
const shot = async (page, name) => {
  const path = join(SHOTS, name);
  await page.screenshot({ path });
  shots.push(path);
};

/** CLICKS=20: only the first click from two and a half metres, that many times, each by a new visitor. It missed once in six. */
const CLICKS = Number(process.env.CLICKS ?? 0);
try {
  // ---- At a desk, as a visitor first comes: the mouse looks round, and a door is walked into.
  const f = await open({ viewport: { width: 1280, height: 800 } });
  await f.until(() => f.ev(() => !!window.__bitportalTest.cyberDoor?.()), 15000);
  const line = await f.until(async () => { const t = await f.page.locator("body").evaluate(() => { const all = []; const walk = (n) => { for (const e of n.querySelectorAll("*")) { if (e.shadowRoot) walk(e.shadowRoot); if (!e.children.length && e.textContent.includes("You'll see where it leads")) all.push(e.textContent.trim()); } }; walk(document); return all; }); return t.length ? t : null; }, 15000);
  check("first at a desk, the line says to walk into a door, not to click it", !!line && line.every((t) => t.includes("Walk into a door")), line);
  const stands = await f.ev(() => window.__bitportalTest.thing("cyberspace-doorway").world);
  await f.ev(([x, z]) => { const h = window.__bitportalTest; h.teleport(x, z + 2.4); h.face(0); }, [stands[0], stands[2]]);
  await f.until(() => f.ev(() => window.__bitportalTest.crossing() === "none"), 20000);
  await f.page.waitForTimeout(600);
  await f.page.keyboard.down("w");
  const first = await f.until(() => f.inside(), 15000);
  await f.page.keyboard.up("w");
  check("walked into with W, with no click first, it takes them to Cyberspace", !!first, await f.ev(() => window.__bitportalTest.where()));
  check("no page errors, first at a desk", f.errors.length === 0, f.errors);
  await f.ctx.close();

  // ---- And clicked as the first thing they do, with the dot on it: from across the room it opens nothing, and W still
  // walks them in from there; from two and a half metres it takes them in.
  const place = (v) => v.ev(() => `${window.__bitportalTest.crossing()} ${location.pathname}`);
  const standOff = async (v, far, settle = 600) => {
    await v.until(() => v.ev(() => window.__bitportalTest.crossing() === "none" && !!window.__bitportalTest.cyberDoor?.()), 20000);
    await v.ev(([x, z, far]) => { const h = window.__bitportalTest; h.teleport(x, z + far); h.face(0); }, [stands[0], stands[2], far]);
    await v.page.waitForTimeout(settle);
  };
  /** A picture of the room drawn from where they stand now: two frames on, so that one of them began after they were moved. */
  const drawn = (v) => v.ev(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))));
  const firstClick = async (n = 0) => {
    const c = await open({ viewport: { width: 1280, height: 800 } });
    // By itself, over and over, it is pressed sooner and later too, from the moment they are set down (the room is still
    // fetching its sounds then), and every third time with the page's work slowed six times, so that frames are late.
    const settle = n ? [600, 0, 100, 300, 1000][n % 5] : 600;
    const slow = n && n % 3 === 0 ? 6 : 1;
    if (slow > 1) await (await c.ctx.newCDPSession(c.page)).send("Emulation.setCPUThrottlingRate", { rate: slow });
    await standOff(c, 2.5, settle);
    // A press goes by the last picture drawn. This trial moves them between two pictures, as no visitor is moved, so the click
    // waits for one: two of thirty (22 December 2026) opened nothing, both pressed under 0.8 s after the page opened. Whether
    // that was for want of a picture, or for being so early, is what `earlyClick` tells.
    await drawn(c);
    // What the room was told, from the pointer's first move to the press itself: before the mouse is held a move turns the
    // view, and this click begins with one, from wherever the browser last had the pointer. Only what can be read without
    // touching the room is read here: asking it where things stand brings its camera up to date, which a press doesn't, and
    // whether a frame was drawn between the move and the press is the very thing in question. `door` is asked just after.
    await c.ev(() => {
      const seen = (window.__clickSeen = []);
      const h = window.__bitportalTest;
      let frames = 0;
      const tick = () => { frames++; requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      const note = (e) => {
        const line = { e: e.type, by: [e.movementX, e.movementY], frame: frames, ms: Math.round(performance.now()), lit: /Cyberspace/.test(String(h.state.pointed || "")), crossing: h.crossing() };
        seen.push(line);
        if (e.type === "mousedown") setTimeout(() => { line.crossingAfter = h.crossing(); h.where(); line.door = h.cyberDoor().across.map((n) => Math.round(n * 100) / 100); }, 0);
      };
      for (const type of ["mousemove", "mousedown", "mouseup"]) window.addEventListener(type, note, { capture: true });
    });
    let holding = false;
    const went = await intoCyberspace({
      press: async () => { await c.page.mouse.click(640, 400); await c.page.waitForTimeout(150); holding = await c.ev(() => !!document.pointerLockElement); return true; },
      ev: c.ev, until: c.until,
    });
    const clickSeen = await c.ev(() => window.__clickSeen).catch(() => null);
    // What the room last said (a crossing that failed says so), and any fault in the page.
    const room = await c.ev(() => ({ said: window.__bitportalTest.state.said ?? null, at: window.__bitportalTest.where(), pointed: window.__bitportalTest.state.pointed ?? null, place: window.__bitportalTest.state.place ?? null })).catch(() => null);
    check(`a first click on it from two and a half metres takes them in${n ? ` (${n})` : ""}`, went.how === "there", { went, holding, room, errors: c.errors, clickSeen });
    console.log(`     that click: ${went.how}${went.why ? ` (${went.why})` : ""}, ${went.seconds} s; pressed ${settle} ms after being set down${slow > 1 ? `, the page slowed ${slow} times` : ""}; the mouse held just after it: ${holding}; ${JSON.stringify({ room, errors: c.errors })} ${JSON.stringify(clickSeen)}`);
    await c.ctx.close();
  };
  /**
   * A click in the room's first moments, by a new visitor set down two and a half metres from the door as soon as the room
   * says it is ready, which is just before it draws its first picture. `drawn`: clicked as soon as two pictures are drawn
   * from there. Not: the drawing is held back from the first picture on, and clicked. The two are the same moment but for
   * that, so they tell apart "nothing drawn yet" from "too early in the page's life". All of it is done in the page, by
   * itself: asking it from here, a step at a time, takes longer than the second in question.
   */
  const whereItStopped = (went, e) =>
    went === "in" ? "went in"
    : e.ms === null ? "LOST: the page never got the click"
    : e.on !== "CANVAS" ? `LOST: something lay over the room (${e.on})`
    : !e.handed ? "NOT HANDED ON: the kit got the click and didn't give it to the room"
    : !e.onDoor ? "MISSED: the room got the click, and in its last picture the middle wasn't on the door"
    : "REFUSED: the room got the click, on the door in its last picture, and didn't open it";
  const earlyClick = async (drawnFirst, n) => {
    const c = await open({ viewport: { width: 1280, height: 800 } }, "/walk/", false, { at: [stands[0], stands[2] + 2.5], drawnFirst });
    const went = await c.until(async () => ((await c.ev(() => window.__bitportalTest.crossing())) !== "none" || (await c.inside()) ? "in" : null), drawnFirst ? 10000 : 1500) ?? "nothing";
    const early = await c.ev(() => window.__early);
    const stopped = whereItStopped(went, early);
    const told = `pressed ${early.ms} ms after the page opened, ${early.pictures} pictures drawn from there; they had arrived at ${JSON.stringify(early.from)}, the door is at ${JSON.stringify([stands[0], stands[2]].map((x) => Math.round(x * 100) / 100))}`;
    console.log(`     early click ${n}, ${drawnFirst ? "drawn" : "not drawn"}: ${stopped}; ${told}; ${JSON.stringify(early)}`);
    if (drawnFirst) check(`early click ${n}: in the room's first moments, with a picture drawn from where they stand, it takes them in`, went === "in" && early.pictures >= 1, { stopped, early, errors: c.errors });
    else {
      check(`early click ${n}: before anything is drawn from there, it opens nothing, for that reason alone`, stopped.startsWith("MISSED") && early.pictures === 0, { stopped, early });
      await c.ev(() => window.__drawAgain());
      await drawn(c);
      await c.page.mouse.click(640, 400);
      check(`early click ${n}: and with it drawn, the same click goes in`, !!(await c.until(() => c.inside(), 60000)), await c.ev(() => window.__bitportalTest.crossing()));
    }
    await c.ctx.close();
    return early.ms;
  };
  /**
   * What a press goes by: the last picture drawn. They stand by the door with their back to it, the drawing is held, they
   * are turned to the door and click: it opens nothing. Drawn, the same click goes in. (Set down straight behind where they
   * stood instead, the old view still met the door, and it opened: that told nothing.)
   */
  const turnedClick = async () => {
    const c = await open({ viewport: { width: 1280, height: 800 } }, "/walk/", false, { hold: true });
    await standOff(c, 2.5);
    await c.ev(() => window.__bitportalTest.face(180));
    await drawn(c);
    await c.ev(() => { window.__holdDrawing(); window.__bitportalTest.face(0); });
    await c.page.mouse.click(640, 400);
    await c.page.waitForTimeout(1000);
    const held = await c.ev(() => window.__bitportalTest.crossing());
    check("turned to the door with no picture of it drawn, a click goes by the picture before, and opens nothing", held === "none", held);
    await c.ev(() => window.__drawAgain());
    await drawn(c);
    await c.page.mouse.click(640, 400);
    check("and with it drawn, the same click goes in", !!(await c.until(() => c.inside(), 60000)), await c.ev(() => window.__bitportalTest.crossing()));
    await c.ctx.close();
  };
  // EARLY=10: only these, that many of each.
  if (process.env.EARLY) {
    const ms = [];
    await turnedClick();
    for (let n = 1; n <= Number(process.env.EARLY); n++) { await earlyClick(false, n); ms.push(await earlyClick(true, n)); }
    const soon = ms.filter((x) => x < 1000).length;
    console.log(`\n${soon} of ${ms.length} clicks with a picture drawn came within the page's first second (the soonest at ${Math.min(...ms)} ms)`);
    check("some of them came within the first second, or this says nothing about it", soon > 0, ms);
    await browser.close();
    console.log(fail.length ? `${fail.length} failed: ${fail.join("; ")}` : "all passed");
    process.exit(fail.length ? 1 : 0);
  }
  if (CLICKS) {
    for (let n = 1; n <= CLICKS; n++) await firstClick(n);
    await browser.close();
    const missed = fail.filter((name) => name.startsWith("a first click on it from two and a half"));
    console.log(`\n${CLICKS - missed.length} of ${CLICKS} first clicks took them in${fail.length > missed.length ? `; also failed: ${fail.filter((x) => !missed.includes(x)).join("; ")}` : ""}`);
    process.exit(fail.length ? 1 : 0);
  }
  const g = await open({ viewport: { width: 1280, height: 800 } });
  await standOff(g, 9.9);
  await g.page.mouse.click(640, 400);
  const seenFar = [await place(g)];
  for (const end = Date.now() + 4000; Date.now() < end; await g.page.waitForTimeout(80)) { const now = await place(g); if (now !== seenFar.at(-1)) seenFar.push(now); }
  const wentTo = await g.ev(() => window.__bitportalTest.where());
  check("a first click on it from across the room opens nothing, and moves nobody", seenFar.length === 1 && seenFar[0] === "none /walk/" && Math.abs(wentTo[1] - (stands[2] + 9.9)) < 0.3, { seenFar, wentTo });
  await g.page.keyboard.down("w");
  const farIn = await g.until(() => g.inside(), 30000);
  await g.page.keyboard.up("w");
  check("and W walks them in from there", !!farIn, await g.ev(() => window.__bitportalTest.where()));
  await g.ctx.close();

  await firstClick();
  await turnedClick();
  await earlyClick(false, 1);
  await earlyClick(true, 1);

  // ---- The whole way as a stranger goes it, nobody placed or turned by the trial: a click where they arrive (the mouse is
  // held from then on), the mouse turned until the dot is on the door, W in short steps to about two and a half metres,
  // the view turned off the door and back over it from edge to edge, and a click with the dot on it.
  {
    const s = await open({ viewport: { width: 1280, height: 800 } });
    await s.until(() => s.ev(() => window.__bitportalTest.crossing() === "none" && !!window.__bitportalTest.cyberDoor?.()), 20000);
    const seesDoor = () => s.ev(() => { const h = window.__bitportalTest; const [l, r] = h.cyberDoor().across; const at = h.thing("cyberspace-doorway").world; const [x, z] = h.where(); return { l, r, mid: (l + r) / 2, far: Math.hypot(at[0] - x, at[2] - z), lit: /Cyberspace/.test(String(h.state.pointed || "")), inside: !!h.cyberspace?.()?.inside }; });
    await s.page.mouse.move(640, 400);
    await s.page.mouse.click(640, 400);
    const held = await s.until(() => s.ev(() => !!document.pointerLockElement), 5000);
    check("a stranger's first click holds the mouse, and they are still in the room", !!held && !(await s.inside()), { held });
    let mouseAt = 640;
    const turnMouse = async (px) => { mouseAt = Math.min(1270, Math.max(10, mouseAt + px)); await s.page.mouse.move(mouseAt, 400, { steps: 3 }); await s.page.waitForTimeout(120); };
    /** Turns by the mouse alone until `mid`, a place in the picture across the door (0 its left edge, 1 its right), is under the dot. */
    const dotOn = async (part) => {
      let last = null;
      for (let i = 0; i < 40; i++) {
        const d = (last = await seesDoor());
        const off = d.l + (d.r - d.l) * part - 0.5;
        if (Math.abs(off) < 0.012) return d;
        await turnMouse(Math.sign(off) * Math.max(2, Math.min(60, Math.abs(off) * 400)));
      }
      return { ...last, missed: true };
    };
    const onDoor = await dotOn(0.5);
    check("the held mouse, turned, puts the dot on the door", !onDoor.missed, onDoor);
    let near = await seesDoor();
    for (let i = 0; i < 80 && near.far > 2.8 && !near.inside; i++) {
      await s.page.keyboard.down("w");
      await s.page.waitForTimeout(near.far > 5 ? 350 : 90);
      await s.page.keyboard.up("w");
      await s.page.waitForTimeout(120);
      near = await dotOn(0.5);
    }
    check("W takes them to within three metres of it, still in the room", near.far <= 3 && !near.inside, near);
    // Where on the door the dot may be for a press to count: from its left foot to its right, a tenth at a time.
    const lit = [];
    for (let part = 0; part <= 1.001; part += 0.1) { const d = await dotOn(part); await s.page.waitForTimeout(150); lit.push([Math.round(part * 10) / 10, (await seesDoor()).lit, !!d.missed]); }
    console.log(`     from ${near.far.toFixed(2)} m, the door is lit with the dot at these parts of its width: ${lit.filter((x) => x[1]).map((x) => x[0]).join(" ") || "none"} (0 its left foot, 1 its right)`);
    check("up close, the dot anywhere on its opening lights it", lit.filter(([part]) => part >= 0.3 && part <= 0.7).every((x) => x[1] && !x[2]), lit);
    // The dot is at the door's right foot now. A little further off it, no more: with the door out of the picture, its
    // edges' places in the picture mean nothing.
    await turnMouse(40);
    const off = await seesDoor();
    const back = await dotOn(0.5);
    await s.page.waitForTimeout(150);
    check("off the door it isn't lit, and turned back to, it is", !off.lit && !back.missed && (await seesDoor()).lit, { off, back });
    await s.page.mouse.down();
    await s.page.mouse.up();
    check("turned back to it and pressed, they are in Cyberspace", !!(await s.until(() => s.inside(), 60000)), await seesDoor());
    check("no page errors on the stranger's way", s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  // ---- On an upright phone, from where they arrive: one tap on it goes in.
  const t = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  await standOff(t, 9.9);
  const tapped = await t.ev(() => window.__bitportalTest.screenOf("cyberspace-doorway-press"));
  await t.page.touchscreen.tap(tapped[0], tapped[1]);
  check("phone: one tap on it from across the room takes them in", !!(await t.until(() => t.inside(), 15000)), { tapped, at: await t.ev(() => window.__bitportalTest.where()) });
  check("phone: no page errors", t.errors.length === 0, t.errors);
  await t.ctx.close();

  // ---- And in a narrow window at a desk: the same line, whole, in one or two rows.
  const w = await open({ viewport: { width: 900, height: 700 } });
  const rows = await w.until(() => w.page.evaluate(() => {
    const find = (n) => { for (const e of n.querySelectorAll("*")) { const inside = e.shadowRoot && find(e.shadowRoot); if (inside) return inside; if (!e.children.length && e.textContent.includes("Walk into a door")) return e; } return null; };
    const e = find(document);
    if (!e) return null;
    const r = document.createRange();
    r.selectNodeContents(e);
    const lines = [...r.getClientRects()].filter((b) => b.width > 1);
    if (!lines.length) return null;
    return { rows: new Set(lines.map((b) => Math.round(b.top))).size, left: Math.min(...lines.map((b) => b.left)), right: Math.max(...lines.map((b) => b.right)), cut: e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== "visible" };
  }), 15000);
  check("900 px wide, the line fits, whole, in one or two rows", !!rows && rows.rows <= 2 && rows.left >= 0 && rows.right <= 900 && !rows.cut, rows);
  await shot(w.page, "first-line-900.png");
  await w.ctx.close();

  // ---- The same, in a browser that won't let a page hold the mouse: a plain click works, and a drag looks round.
  const n = await open({ viewport: { width: 1280, height: 800 } });
  await n.until(() => n.ev(() => window.__bitportalTest.crossing() === "none" && !!window.__bitportalTest.cyberDoor?.()), 20000);
  // As a browser refuses: the promise fails, and the page hears `pointerlockerror`.
  await n.ev(() => { window.__refused = 0; Element.prototype.requestPointerLock = () => { window.__refused++; setTimeout(() => document.dispatchEvent(new Event("pointerlockerror")), 0); return Promise.reject(new DOMException("refused", "NotAllowedError")); }; });
  // Facing away from the door, so this first press is only the one that asks for the mouse.
  await n.ev(([x, z]) => { const h = window.__bitportalTest; h.teleport(x, z + 2.4); h.face(90); }, [stands[0], stands[2]]);
  await n.page.waitForTimeout(600);
  await n.page.mouse.click(640, 400);
  await n.page.waitForTimeout(1500);
  check("that press left them in the room", await n.ev(() => window.__bitportalTest.crossing() === "none" && location.pathname === "/walk/"), null);
  const told = await n.until(() => said(n.page, "Your browser kept the mouse"), 5000);
  check("where the browser won't hold the mouse, they are told a click works, and what a drag does", !!told && (await n.ev(() => window.__refused)) > 0, told);
  const doorFrom = () => n.ev(() => window.__bitportalTest.thing("cyberspace-doorway").local[0]);
  await n.ev(() => window.__bitportalTest.face(0));
  await n.page.waitForTimeout(300);
  const still = await doorFrom();
  await n.page.mouse.move(700, 400, { steps: 4 });
  const moved = await doorFrom();
  await n.page.mouse.down();
  await n.page.mouse.move(500, 400, { steps: 8 });
  await n.page.mouse.up();
  await n.page.waitForTimeout(300);
  const dragged = await doorFrom();
  check("the mouse alone turns nothing then, and a drag does", Math.abs(moved - still) < 0.02 && Math.abs(dragged - moved) > 0.1, { still, moved, dragged });
  check("what they chose for a desk isn't changed by it", await n.ev(() => localStorage.getItem("bitportal:fps")) !== "0", null);
  await n.ev(() => window.__bitportalTest.face(0));
  await n.page.waitForTimeout(300);
  await n.page.mouse.move(640, 400);
  await n.page.waitForTimeout(200);
  await n.page.mouse.down();
  await n.page.mouse.up();
  check("and a plain click on the door takes them in", !!(await n.until(() => n.inside(), 15000)), await n.ev(() => window.__bitportalTest.where()));
  check("no page errors there", n.errors.length === 0, n.errors);
  await n.ctx.close();

  // ---- At a desk, the casual way.
  const d = await open({ viewport: { width: 1280, height: 800 } }, "/walk/", true);
  const door = await d.until(() => d.ev(() => window.__bitportalTest.cyberDoor?.() ?? null), 15000);
  seen["the door"] = door;
  check("the Room's door to Cyberspace is the kit's main door, to Cyberspace's own address", !!door && door.main === true && door.url === `${PORTAL}/walk/cyberspace/`, door);
  check("it stands taller than a standard door, as the main door does", !!door && door.height >= STANDARD * SCALE, { height: door?.height, standard: STANDARD, scale: SCALE });
  await d.page.waitForTimeout(1500);
  const ahead = await d.ev(() => window.__bitportalTest.screenOf?.("cyberspace-doorway-press") ?? null);
  check("arriving, it is where they face: on screen, near the middle", !!ahead && Math.abs(ahead[0] - 640) < 260 && ahead[1] > 0 && ahead[1] < 800, ahead);
  await shot(d.page, "cyberspace-door-desk.png");
  // Closer, and from the side: the tunnel turns as they walk round.
  const at = (await d.ev(() => window.__bitportalTest.thing("cyberspace-doorway").world));
  const faceDoor = () => d.ev(() => { const h = window.__bitportalTest; const a = h.thing("cyberspace-doorway-press").world; const [x, z] = h.where(); h.face((Math.atan2(-(a[0] - x), -(a[2] - z)) * 180) / Math.PI); });
  await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [at[0] + 2.2, at[2] + 2.6]);
  await faceDoor();
  await d.page.waitForTimeout(1200);
  await shot(d.page, "cyberspace-door-desk-angle.png");
  for (const [dx, dz, name] of [[-2.2, 2.6, "left"], [2, .8, "right"], [0, -2.2, "back"], [-.38, .36, "edge"]]) {
    await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [at[0] + dx, at[2] + dz]);
    await faceDoor();
    await d.page.waitForTimeout(520);
    await shot(d.page, "cyberspace-door-" + name + ".png");
  }
  await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [at[0], at[2] + 2.2]);
  await faceDoor();
  await d.page.waitForTimeout(1200);
  await shot(d.page, "cyberspace-door-desk-close.png");

  // Pointed at with the mouse: aimed; pressed: in Cyberspace.
  const onScreen = await d.ev(() => window.__bitportalTest.screenOf("cyberspace-doorway-press"));
  await d.page.mouse.move(onScreen[0], onScreen[1] + 40, { steps: 4 });
  const aimed = await d.until(async () => ((await d.ev(() => window.__bitportalTest.cyberDoor().aimed)) === 1 ? true : null), 5000);
  check("pointed at with the mouse, the door is aimed at", !!aimed, await d.ev(() => window.__bitportalTest.cyberDoor()));
  // P01. Deliberately stall the lazy scene. A cover must already own the view, without
  // committing history or membership and without creating another document.
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  let loading = false;
  await d.ctx.route(/\/chunks\/cyberspace-[^/]+\.js$/, async (route) => {
    loading = true;
    await held;
    await route.fallback();
  });
  await d.ev(() => {
    window.__placeFrames = [];
    const frame = () => {
      const h = window.__bitportalTest;
      const next = [h.crossing(), h.state.place ?? "room", location.pathname].join(" ");
      if (window.__placeFrames.at(-1) !== next) window.__placeFrames.push(next);
      if (window.__placeFrames.length < 16) requestAnimationFrame(frame);
    };
    frame();
  });
  await d.page.mouse.down();
  await d.page.mouse.up();
  const paused = await d.until(async () => loading && await d.ev(() => window.__bitportalTest.crossing() === "shut" && location.pathname === "/walk/"), 4000);
  check("P01 covers the Room before Cyberspace loads without committing the route", !!paused, { loading });
  await shot(d.page, "room-wormhole-covered.png");
  release();
  check("pressed, they are in Cyberspace", !!(await d.until(() => d.inside(), 20000)), null);

  const arrived = await d.until(() => d.ev(() => window.__bitportalTest.crossing() === "none"), 10000);
  const routeFrames = await d.ev(() => window.__placeFrames);
  check("P01 one document reveals only the committed destination", !!arrived && routeFrames.some((f) => f === "none cyberspace /walk/cyberspace/") &&
    !routeFrames.some((f) => f.startsWith("opening room")), routeFrames);

  // Home, from the bar: back in the Room, in front of the door.
  const homeKey = d.page.locator(".shell-menu").getByRole("button", { name: /^Home/ }).first();
  const hb = (await d.until(() => homeKey.isVisible(), 8000)) ? await homeKey.boundingBox() : null;
  if (hb) { await d.page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await d.page.waitForTimeout(150); await d.page.mouse.down(); await d.page.mouse.up(); }
  const back = await d.until(async () => ((await d.inside()) ? null : await d.ev(() => window.__bitportalTest.where())), 20000);
  const doorAt = await d.ev(() => window.__bitportalTest.thing("cyberspace-doorway").world);
  check("Home brings them back to the Room, in front of the door", !!back && Math.hypot(back[0] - doorAt[0], back[1] - doorAt[2]) < 3, { back, doorAt });

  await d.until(() => d.ev(() => window.__bitportalTest.crossing() === "none"), 10000);
  await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z + .12), [doorAt[0], doorAt[2]]);
  await d.ev(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
  check("S01 standing 12 cm in front does not enter Cyberspace", await d.ev(() => window.__bitportalTest.crossing() === "none" && location.pathname === "/walk/"), null);
  // On foot, with the keys: walked into, it takes them in.
  await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [doorAt[0], doorAt[2] + 2.4]);
  await faceDoor();
  await d.page.waitForTimeout(600);
  await d.page.mouse.move(640, 760);
  await d.page.keyboard.down("w");
  const walkedIn = await d.until(() => d.inside(), 15000);
  await d.page.keyboard.up("w");
  check("walked into on foot, with the keys, it takes them in too", !!walkedIn, await d.ev(() => window.__bitportalTest.where()));
  check("no page errors at a desk", d.errors.length === 0, d.errors);
  await d.ctx.close();

  // ---- The made-up headset.
  const h = await open({ viewport: { width: 1280, height: 800 } }, "/walk/?xr=emulate");
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  const pressEnter = async () => {
    for (const f of [h.page.mainFrame(), ...h.page.frames()]) {
      const b = f.getByRole("button", { name: /Enter VR/ }).first();
      if (await b.isVisible().catch(() => false)) { const bb = await b.boundingBox(); if (bb) { await h.page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
      const offer = f.locator("#nswp-enter-vr");
      if (await offer.isVisible().catch(() => false)) { const bb = await offer.boundingBox(); if (bb) { await h.page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
    }
    return false;
  };
  await h.until(() => pressEnter(), 10000);
  const presenting = await h.until(() => h.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(false));
  check("a real press on Enter VR starts a session in the made-up headset", !!presenting, await h.ev(() => window.__bitportalTest.state.xr));
  await h.ev(() => { window.__bitportalTest.device.position.y = 1.6; });
  await h.page.waitForTimeout(1500);
  const hDoor = await h.ev(() => window.__bitportalTest.cyberDoor());
  check("in the headset, the same door: the kit's main door", hDoor.main === true && hDoor.height >= STANDARD * SCALE, hDoor);
  await shot(h.page, "cyberspace-door-headset.png");

  // The right hand pointed at the door, from beside the eyes, and its trigger pressed and let go, a frame at a time.
  const frames = (n) => h.ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
  await h.ev(() => {
    const t = window.__bitportalTest;
    const target = t.thing("cyberspace-doorway-press");
    let top = t.console.group;
    while (top.parent) top = top.parent;
    let cam = null;
    top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
    const rig = cam.parent;
    rig.updateMatrixWorld(true);
    const eyes = cam.getWorldPosition(cam.position.clone());
    const goal = eyes.clone().set(target.world[0], target.world[1], target.world[2]);
    const a = rig.worldToLocal(eyes.clone().set(eyes.x + 0.15, eyes.y - 0.2, eyes.z));
    const b = rig.worldToLocal(goal.clone());
    const v = b.clone().sub(a).normalize();
    const vq = { x: v.y, y: -v.x, z: 0 };
    const w = 1 - v.z;
    const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
    const right = t.device.controllers.right;
    right.position.x = a.x; right.position.y = a.y; right.position.z = a.z;
    right.quaternion.x = vq.x / len; right.quaternion.y = vq.y / len; right.quaternion.z = vq.z / len; right.quaternion.w = w / len;
  });
  await h.page.waitForTimeout(400);
  await frames(2);
  const hAimed = await h.until(async () => ((await h.ev(() => window.__bitportalTest.cyberDoor().aimed)) === 1 ? true : null), 8000);
  check("pointed at with the right hand, the door is aimed at", !!hAimed, await h.ev(() => window.__bitportalTest.cyberDoor()));
  await shot(h.page, "cyberspace-door-headset-aimed.png");
  await h.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
  await h.page.waitForTimeout(150);
  await frames(2);
  await h.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
  await frames(2);
  check("its trigger pressed, from across the room, they are in Cyberspace, still in the headset", !!(await h.until(() => h.inside(), 20000)) && (await h.ev(() => window.__bitportalTest.state.xr)) === "presenting", await h.ev(() => window.__bitportalTest.state.xr));
  check("no page errors in the headset", h.errors.length === 0, h.errors);
  await h.ctx.close();
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen, shots }, null, 1).slice(0, 3000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
