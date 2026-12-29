// The browser's Back, pressed in a world somebody came to through a door in Cyberspace, takes them back to Cyberspace, by
// that door. Before, it led to the Airlock, which knew the world by then and sent them straight on into it again, every time.
//
//   npm run build && npm run trial -- trials/back-out-of-a-world.mjs     (SHOTS=<folder> for pictures)
//   DIST=<another build's dist> …     the same on that build, for before and after;     ONLY=straight,link …     some cases
//   BROWSER=firefox (or webkit) …     in that one instead of Chrome; PW_OTHER: the folder of a playwright-core whose own it is
//
// Each through the real Airlock. After each Back there are six seconds, long enough for it to have sent them on again.
// - An upright phone, a door that goes straight through: Back, and they are by it; Forward, and they are in the world; loaded
//   again in the world, they are still in it, and Back leads to that door as before.
// - A first door, whose card is read and pressed. A world that says nothing of being framed (no manifest), by the whole tab.
// - A world with a manifest that refuses the frame, and one too slow to answer: both end in the whole tab.
// - A computer, and a computer with the screen filled: the screen stays filled.
// - A shared link, opened from a page of somebody else's: Back leads to that page, and not into the world again.
// - From one world by its door into the next: Back, the first world; Back again, Cyberspace.
// - Back pressed while the Airlock still checks, and while the world is still on its way.
//
// Real: the build under its own rules, every tap and click, the Airlock and what it checks. Made up: the relay (empty: the
// doors are the starter set's), the worlds' sites and manifests, BitLogin (a blank page). The tab's Back and Forward are asked
// for in the page (`history.back()`). Not tried: a real phone, a headset, BitBrowser.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED_LAUNCH } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist"), SHOTS = process.env.SHOTS;
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const portal = servedFrom(DIST);
setTimeout(() => { console.error("back-out-of-a-world: over twenty minutes, stopped"); process.exit(2); }, 20 * 60_000).unref();
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A page of somebody else's, with a link on it. */
const ELSEWHERE = "https://elsewhere.example";
const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const airlockTo = (e) => core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: e.kind, pubkey: e.pubkey, identifier: tag(e, "d"), relays: [] }), url: tag(e, "r") }, { immersive: false });
const linkTo = (href) => `<a id="on" style="display:block;font-size:40px;padding:40px" href="${href.replace(/&/g, "&amp;")}">On</a>`;
/** A world's page, saying it is up in the kit's words, with a door to `next` if there is one. */
const world = (next) => `<!doctype html><meta name="viewport" content="width=device-width"><title>stand-in world</title><h1>A stand-in world</h1>${next ? linkTo(airlockTo(next)) : ""}<script>if (parent !== self) parent.postMessage({ nswp: "here", at: location.pathname }, "*");</script>`;
let total = 0;
const fail = [], errors = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(150)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };

const ENGINE = process.env.BROWSER ?? "chrome";
if (!["chrome", "firefox", "webkit"].includes(ENGINE)) throw new Error(`BROWSER: chrome, firefox or webkit, not ${ENGINE}`);
const other = ENGINE !== "chrome" && process.env.PW_OTHER ? await import(`${process.env.PW_OTHER}/index.mjs`) : pw;
const type = ENGINE === "chrome" ? pw.chromium : other[ENGINE];
const browser = await type.launch(SEALED_LAUNCH(type, ENGINE === "chrome" ? { channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } : { headless: true }));
console.log(`in ${ENGINE} ${browser.version()}`);

const PHONE = { viewport: { width: 375, height: 812 }, hasTouch: true, ...(ENGINE === "firefox" ? {} : { isMobile: true }) }, DESK = { viewport: { width: 1280, height: 800 } };
// Playwright's Firefox can't be a mobile: there the phone is a touch screen of its size.
/** `noted`: they have seen the first door's note, so a door that checks out goes straight through. `slow`: what keeps them waiting. */
async function visitor(name, { device = PHONE, noted = true, manifest = true, refuses = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...device });
  const v = { name, ctx, went: [], next: null, slow: { manifest: 0, world: 0 } };
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); else if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1].id, true, ""])); } catch { /* not words of a relay's */ } }));
  await ctx.route("**/*", async (route) => {
    const req = route.request(), u = new URL(req.url()), html = (body, headers = {}) => route.fulfill({ status: 200, contentType: "text/html", headers, body }).catch(() => {});
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === SIGN_IN_ORIGIN) return html("<!doctype html>");
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === ELSEWHERE) return html(`<!doctype html><meta name="viewport" content="width=device-width"><title>elsewhere</title>${linkTo(v.shared ?? "/")}`);
    const worlds = worldsAt(u.origin);
    if (worlds.length && u.pathname === "/.well-known/nswp.json") {
      if (v.slow.manifest) await wait(v.slow.manifest);
      if (!manifest) return route.fulfill({ status: 404, body: "" }).catch(() => {});
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] }) }).catch(() => {});
    }
    if (worlds.length && req.resourceType() === "document") {
      if (v.slow.world) await wait(v.slow.world);
      return html(world(v.next && v.next.from === u.origin ? v.next.to : null), refuses ? { "content-security-policy": "frame-ancestors 'none'" } : {});
    }
    return route.abort().catch(() => {});
  });
  await ctx.addInitScript(([portal, noted]) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:fps", "0"], ["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"], ...(noted && !localStorage.getItem("bitportal:settings") ? [["bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true })]] : [])]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, [PORTAL, noted]);
  const page = (v.page = await ctx.newPage());
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("framenavigated", (f) => { if (/^https/.test(f.url()) && !f.url().startsWith(SIGN_IN_ORIGIN)) v.went.push(`${f.parentFrame() ? "frame" : "tab"} ${f.url().replace(/[?#].*/, "")}`); });
  const at = (test) => page.frames().find((f) => { try { return test(new URL(f.url())); } catch { return false; } });
  const room = () => at((u) => u.origin === PORTAL && u.pathname.startsWith("/walk/"));
  const ev = async (fn, a) => (await until(room, 20000)).evaluate(fn, a);
  v.airlock = () => at((u) => u.origin === PORTAL && u.pathname.startsWith("/go/"));
  v.world = (origin) => at((u) => (origin ? u.origin === origin : worldsAt(u.origin).length > 0));
  v.inside = (ms = 60000) => until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.().inside && window.__bitportalTest.crossing() === "none"), ms);
  v.doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title && d.arm === "feed"));
  v.shot = async (what) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `back-out-${name.replace(/\W+/g, "-")}-${what}.png`) }).catch(() => {}); };
  v.press = (x, y) => (device.hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  v.pressIt = async (it) => { const b = await it.boundingBox(); await v.press(b.x + b.width / 2, b.y + b.height / 2); };
  v.turn = async (way) => { v.mark = v.went.length; await page.evaluate((way) => { history[way](); }, way); };
  v.since = () => v.went.slice(v.mark);
  v.arrive = async (to = "/walk/cyberspace/") => {
    await page.goto(`${PORTAL}${to}`, { timeout: 60000 });
    await v.inside();
    await until(async () => (await v.doors()).length >= 4, 30000);
    await wait(2000);
    v.door = (await v.doors()).filter((x) => x.fz > 0.5).sort((a, b) => a.x - b.x)[0];
  };
  /** By presses on the door, until the Airlock's page or the world is there. */
  v.through = async () => {
    for (let i = 0; i < 6 && !v.airlock() && !v.world(); i++) {
      const p = await ev(([x, y, z]) => window.__bitportalTest.screenAt(x, y, z), [v.door.x, 1.2, v.door.z]).catch(() => null), box = room() && room() !== page.mainFrame() ? await (await room().frameElement()).boundingBox() : { x: 0, y: 0 };
      if (p) await v.press(p[0] + box.x, p[1] + box.y).catch(() => {});
      await until(() => v.airlock() || v.world(), 6000);
    }
  };
  v.card = async () => {
    const go = await until(async () => { const b = v.airlock()?.locator("#continue"); return b && (await b.isVisible()) ? b : null; }, 20000);
    check(`${name}: the card is up`, !!go, v.went);
    await v.shot("card");
    if (go) { await go.scrollIntoViewIfNeeded(); await v.pressIt(go); }
  };
  v.inWorld = async (said = "they are in the world", origin) => { check(`${name}: ${said}`, !!(await until(() => v.world(origin), 25000)), v.went); await wait(2500); };
  /** In Cyberspace, by the door they left through, and still there after six seconds. */
  v.byTheDoor = async (said) => {
    await wait(6000);
    const out = !v.world() && !v.airlock() && !!room() && !!(await v.inside(30000));
    check(`${name}: ${said}: they are in Cyberspace`, out, { went: v.since(), at: page.frames().map((f) => f.url().replace(/[?#].*/, "")) });
    if (!out) return false;
    await until(async () => (await v.doors()).length >= 4, 20000);
    const where = await ev(() => window.__bitportalTest.where());
    const near = Math.min(...(await v.doors()).filter((x) => x.title === v.door.title).map((x) => Math.hypot(x.x - where[0], x.z - where[1])));
    check(`${name}: ${said}: by the door they left through`, near < 4.2, { where, near });
    return true;
  };
  v.over = async () => { console.log(`     ${name}: ${JSON.stringify(v.went)}`); await ctx.close(); };
  return v;
}

const CASES = {
  async straight() {
    const v = await visitor("straight through");
    await v.arrive(); await v.through(); await v.inWorld();
    check("straight through: in the page that keeps the screen", v.page.url().startsWith(`${PORTAL}/shell/`), v.page.url());
    await v.turn("back");
    if (await v.byTheDoor("Back")) {
      await v.shot("back");
      await v.turn("forward");
      await v.inWorld("Forward, and they are in the world again");
      v.mark = v.went.length;
      await v.page.reload();
      await v.inWorld("loaded again there, they are in the world still");
      await v.turn("back");
      await v.byTheDoor("loaded again there, then Back");
    }
    await v.over();
  },
  async card() {
    const v = await visitor("a first door", { noted: false });
    await v.arrive(); await v.through(); await v.card(); await v.inWorld();
    await v.turn("back"); await v.byTheDoor("Back");
    await v.over();
  },
  async whole() {
    const v = await visitor("the whole tab", { manifest: false });
    await v.arrive(); await v.through(); await v.card(); await v.inWorld();
    check("the whole tab: the world is the whole page", worldsAt(new URL(v.page.url()).origin).length > 0, v.page.url());
    await v.turn("back"); await v.byTheDoor("Back"); await v.shot("back");
    await v.over();
  },
  async refused() {
    const v = await visitor("a world that refuses the frame", { refuses: true });
    await v.arrive(); await v.through(); await v.inWorld();
    check("a world that refuses the frame: it is the whole page", worldsAt(new URL(v.page.url()).origin).length > 0, v.page.url());
    await v.turn("back"); await v.byTheDoor("Back"); await v.shot("back");
    await v.over();
  },
  async slow() {
    // Longer than the page that keeps the screen waits for it (AT_MOST_MS): given up on while the Airlock is in the frame.
    const v = await visitor("a world given up on as too slow");
    await v.arrive();
    v.slow = { manifest: 0, world: 17000 };
    await v.through();
    check("a world given up on as too slow: it is the whole page in the end", !!(await until(() => worldsAt(new URL(v.page.url()).origin).length > 0, 45000)), v.went);
    v.slow = { manifest: 0, world: 0 };
    await wait(2000);
    await v.turn("back"); await v.byTheDoor("Back"); await v.shot("back");
    await v.over();
  },
  async desk() {
    const v = await visitor("a computer", { device: DESK });
    await v.arrive(); await v.through(); await v.inWorld();
    await v.turn("back"); await v.byTheDoor("Back"); await v.shot("back");
    await v.over();
  },
  async filled() {
    const v = await visitor("the screen filled", { device: DESK });
    await v.arrive(`/shell/#${new URLSearchParams({ fill: "1", to: "/walk/cyberspace/" })}`);
    const filled = () => v.page.evaluate(() => !!document.fullscreenElement);
    // The first press fills it: on the sky, where no door is.
    await v.press(640, 60);
    check("the screen filled: it is, at the first press", !!(await until(filled, 4000)));
    await v.through(); await v.inWorld();
    check("the screen filled: in the world too", await filled());
    await v.turn("back"); await v.byTheDoor("Back");
    check("the screen filled: and still after Back", await filled());
    await v.over();
  },
  async link() {
    const v = await visitor("a shared link");
    v.shared = airlockTo(ONE);
    await v.page.goto(`${ELSEWHERE}/`);
    await v.pressIt(v.page.locator("#on"));
    await v.inWorld();
    await v.turn("back");
    await wait(6000);
    check("a shared link: Back, and they are at the page it stood on", v.page.url().startsWith(ELSEWHERE), v.since());
    await v.over();
  },
  async worlds() {
    const v = await visitor("from world to world");
    await v.arrive(); await v.through();
    // The next world's door stands in whichever world they came to.
    await until(() => v.world(), 25000);
    const first = new URL(v.world().url()).origin, next = STARTER.worlds.find((e) => { const o = new URL(tag(e, "r")).origin; return o !== first && o !== PORTAL; });
    v.next = { from: first, to: next };
    await v.world().evaluate((html) => { document.body.insertAdjacentHTML("beforeend", html); }, linkTo(airlockTo(next)));
    await wait(1500);
    await v.pressIt(v.world().locator("#on"));
    const second = new URL(tag(next, "r")).origin;
    await v.inWorld("by its door, they are in the next world", second);
    await v.turn("back");
    await wait(6000);
    const back = !!v.world(first) && !v.world(second);
    check("from world to world: Back, and they are in the first", back, v.since());
    if (back) { await v.turn("back"); await v.byTheDoor("Back again"); }
    await v.over();
  },
  async early() {
    for (const [what, slow] of [["while it checks", { manifest: 4000, world: 0 }], ["while the world is on its way", { manifest: 0, world: 4000 }]]) {
      const v = await visitor(`Back ${what}`);
      await v.arrive();
      v.slow = slow;
      await v.through();
      check(`${v.name}: they are at the Airlock`, !!v.airlock() && !v.world(), v.went);
      if (slow.world) await wait(1800); else await wait(700);
      check(`${v.name}: and not yet in the world`, !v.world(), v.went);
      await v.turn("back"); await v.byTheDoor("Back"); await v.shot("back");
      await v.over();
    }
  },
};
/** A world that a link leads to: one on a site of its own. */
const ONE = STARTER.worlds.find((e) => ["tour", "observatory", "library", "workshop"].includes(tag(e, "d")) && new URL(tag(e, "r")).origin !== PORTAL) ?? STARTER.worlds[0];
const only = (process.env.ONLY ?? Object.keys(CASES).join(",")).split(",");

try {
  for (const name of only) {
    try { await CASES[name](); } catch (e) { check(`${name}: went to its end`, false, String(e).slice(0, 400)); }
  }
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
