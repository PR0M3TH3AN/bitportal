// Cyberspace not opening, as on a slow or broken line: what the visitor is told, and that the next press works. In a real
// Chrome, a guest, every press real:
//   - its file held back past the fifteen seconds: "Opening Cyberspace" on the stars after a second; then they are back
//     in the room, told so and what to do; the file coming then carries nobody off; the next press takes them in;
//   - its file refused once: told at once, and the next press takes them in;
//   - an ordinary crossing has no such words;
//   - at a desk with the mouse held, on a phone by a tap, and in the made-up headset by its trigger;
//   - pictures of the words, to SHOTS, never committed.
//
// What is real: this checkout's build under its built rules, the kit in it, the presses. Made up: the relays (empty),
// BitLogin (blank), the headset (iwer), and the line: only Cyberspace's own file is held or refused.
//
//   npm run build && SHOTS=/some/folder node trials/crossing-says-so.mjs
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const FILE = readdirSync(join(DIST, "chunks")).filter((f) => /^cyberspace-[A-Z0-9]{8}\.js$/.test(f)).map((f) => `/chunks/${f}`);
if (FILE.length !== 1) throw new Error(`One file of Cyberspace's own was expected: ${FILE}`);
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.log("FAIL not over in eight minutes"); process.exit(1); }, 480000).unref();
let count = 0;
const fail = [];
const check = (name, ok, got) => { count++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
const DIDNT = "Cyberspace didn’t open. Press its door to try again.";

const drawing = process.env.GPU === "vulkan" ? ["--ignore-gpu-blocklist", "--enable-gpu", "--use-angle=vulkan", "--enable-features=Vulkan"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });

/** In every frame, from its start: from when to when the words could be read. A tenth of a second between looks. */
const watchWords = (words) => {
  const seen = (window.__wordsSeen = { line: null, card: null });
  const readable = (n) => {
    for (const e of n.querySelectorAll("*")) {
      if (e.shadowRoot && readable(e.shadowRoot)) return true;
      if (e.children.length || !e.textContent.includes(words)) continue;
      const r = e.getBoundingClientRect();
      let faded = false;
      for (let p = e; p; p = p.parentElement ?? p.getRootNode().host) if (Number(getComputedStyle(p).opacity) < 0.5) faded = true;
      if (!faded && r.width > 0 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && e.checkVisibility({ visibilityProperty: true })) return true;
    }
    return false;
  };
  const note = (what) => { const now = performance.now(); seen[what] ??= { from: now, to: now }; seen[what].to = now; };
  setInterval(() => {
    const t = window.__bitportalTest;
    if (t?.state?.cardUp === words && t.crossing?.() === "none") note("card");
    if (readable(document)) note("line");
  }, 100);
};

/** A visitor in the room, two and a half metres before the door. `line.way` is what becomes of Cyberspace's file. */
async function visitor(name, options, { path = "/walk/", way = "held" } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.addInitScript(watchWords, DIDNT);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const line = { way, asked: 0, let: () => {} };
  const free = new Promise((done) => { line.let = done; });
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    if (url.pathname === FILE[0]) {
      line.asked++;
      if (line.way === "refused" && line.asked === 1) return route.abort();
      if (line.way === "held") await free;
    }
    return portal(route, url.pathname).catch(() => {});
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(100); } };
  await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing() === "none"), 120000);
  const now = () => ev(() => { const t = window.__bitportalTest; return { inside: !!t.cyberspace?.()?.inside, crossing: t.crossing(), waiting: t.state.waiting ?? null, said: t.state.said ?? null }; });
  /**
   * For how long the words could be read, in milliseconds: the line on the page, whichever frame draws it, and the card in
   * the room itself, with the stars gone. The page keeps this by itself (`watchWords`): asked from out here on a busy
   * machine, one look can take longer than the line stays.
   */
  const readFor = async () => {
    const all = await Promise.all(page.frames().map((f) => f.evaluate(() => window.__wordsSeen).catch(() => null)));
    const most = (what) => Math.max(0, ...all.map((w) => (w?.[what] ? w[what].to - w[what].from : 0)));
    return { line: most("line"), card: most("card") };
  };
  /** Waited for: the card has come and gone, or twenty seconds. */
  const wordsOver = () => until(async () => (await readFor()).card > 0 && (await ev(() => window.__bitportalTest.state.cardUp ?? null)) === null, 20000);
  /** In front of the door, facing it, with the pointer already in the middle: before the mouse is held a move turns the view. */
  const stand = async (far) => {
    if (options.viewport && !options.hasTouch) await page.mouse.move(options.viewport.width / 2, options.viewport.height / 2);
    await page.waitForTimeout(300);
    await ev((far) => { const h = window.__bitportalTest; const at = h.thing("cyberspace-doorway").world; h.teleport(at[0], at[2] + far); h.face(0); }, far);
    await page.waitForTimeout(800);
  };
  const shot = (what) => page.screenshot({ path: join(SHOTS, `crossing-says-${name.replaceAll(" ", "-")}-${what}.png`) });
  return { name, ctx, page, errors, until, ev, now, readFor, wordsOver, stand, shot, line };
}

/**
 * Long enough to read them: the card in the room, most of its eight seconds. The page's own line below it says the same a
 * second time, for as long as the kit keeps a line (some three and a half seconds in full; 2.3 of them seen on a busy
 * machine): it must have been there.
 */
async function readLongEnough(v) {
  await v.wordsOver();
  const read = await v.readFor();
  check(`${v.name}: with the stars gone, the words could be read in the room (${Math.round(read.card)} ms) and on the page (${Math.round(read.line)} ms)`, read.card >= 6000 && read.line >= 1500, { ...read, ...(await v.now()) });
}

/** Held back past the fifteen seconds, then let through. */
async function heldBack(v, press) {
  const { name } = v;
  await press();
  const set = await v.until(async () => { const s = await v.now(); return s.crossing !== "none" ? s : null; }, 5000);
  check(`${name}: pressed, the door is on its way`, !!set, await v.now());
  const from = Date.now();
  const words = await v.until(async () => { const s = await v.now(); return s.waiting ? s : null; }, 8000);
  check(`${name}: while it waits, it says "Opening Cyberspace"`, words?.waiting === "Opening Cyberspace" && words.crossing === "arriving", words ?? await v.now());
  await v.page.waitForTimeout(1500);
  await v.shot("waiting");
  const back = await v.until(async () => { const s = await v.now(); return s.crossing === "none" ? s : null; }, 40000);
  const after = Math.round((Date.now() - from) / 100) / 10;
  check(`${name}: given up, they are in the room and told so (after ${after} s)`, !!back && !back.inside && after >= 12, back);
  await v.shot("given-up");
  await readLongEnough(v);
  v.line.let();
  await v.page.waitForTimeout(4000);
  const still = await v.now();
  check(`${name}: the file coming then carries nobody off`, !still.inside && still.crossing === "none", still);
  await press();
  const there = await v.until(async () => (await v.now()).inside, 30000);
  check(`${name}: the next press takes them in`, !!there, await v.now());
  check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  await v.ctx.close();
}

const desk = { viewport: { width: 1280, height: 800 } };
const cases = [
  async () => {
    const v = await visitor("desk", desk);
    await v.stand(2.5);
    await heldBack(v, () => v.page.mouse.click(640, 400));
  },
  async () => {
    const v = await visitor("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await v.stand(2.5);
    await heldBack(v, () => v.page.touchscreen.tap(195, 400));
  },
  async () => {
    const v = await visitor("headset", desk, { path: "/walk/?xr=emulate" });
    await v.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const pressEnter = async () => {
      for (const f of [v.page.mainFrame(), ...v.page.frames()]) {
        const b = f.getByRole("button", { name: /Enter VR/ }).first();
        if (await b.isVisible().catch(() => false)) { const bb = await b.boundingBox(); if (bb) { await v.page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
        const offer = f.locator("#nswp-enter-vr");
        if (await offer.isVisible().catch(() => false)) { const bb = await offer.boundingBox(); if (bb) { await v.page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
      }
      return false;
    };
    await v.until(() => pressEnter(), 10000);
    const presenting = await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
    await v.ev(() => window.__bitportalTest.hud?.setOpen?.(false));
    check("headset: a session has started", !!presenting, await v.ev(() => window.__bitportalTest.state.xr));
    await v.ev(() => { window.__bitportalTest.device.position.y = 1.6; });
    await v.page.waitForTimeout(1500);
    await v.ev(() => {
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
    await v.page.waitForTimeout(600);
    const frames = (n) => v.ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
    const trigger = async () => {
      await v.until(async () => (await v.ev(() => window.__bitportalTest.cyberDoor().aimed)) === 1, 8000);
      for (const down of [1, 0]) {
        await v.ev((down) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", down), down);
        await v.page.waitForTimeout(120);
        await frames(2);
      }
    };
    await heldBack(v, trigger);
  },
  async () => {
    const v = await visitor("refused once", desk, { way: "refused" });
    await v.stand(2.5);
    await v.page.mouse.click(640, 400);
    const back = await v.until(async () => { const s = await v.now(); return s.said === DIDNT && s.crossing === "none" ? s : null; }, 10000);
    check("refused once: told at once, in the room", !!back && !back.inside, await v.now());
    await v.shot("given-up");
    await readLongEnough(v);
    await v.page.mouse.click(640, 400);
    check("refused once: the next press takes them in", !!(await v.until(async () => (await v.now()).inside, 30000)), { asked: v.line.asked, ...(await v.now()) });
    await v.ctx.close();
  },
  async () => {
    const v = await visitor("ordinary", desk, { way: "open" });
    await v.stand(2.5);
    const from = Date.now();
    await v.page.mouse.click(640, 400);
    const there = await v.until(async () => { const s = await v.now(); return s.inside ? s : null; }, 30000);
    const took = Date.now() - from;
    // On a slow machine it can be over a second, and then the words are right to be there.
    check(`an ordinary crossing (${took} ms) takes them in${took < 900 ? ", without the words" : ""}`, !!there && (took >= 900 || there.waiting === null), there);
    await v.ctx.close();
  },
];
try {
  const next = cases[Symbol.iterator]();
  await Promise.all([1, 2].map(async () => { for (const c of next) await c().catch((e) => check("a case ran to its end", false, String(e).slice(0, 400))); }));
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${count} failed: ${fail.join("; ")}` : `all ${count} checks passed; pictures in ${SHOTS}`);
process.exit(fail.length ? 1 : 0);
