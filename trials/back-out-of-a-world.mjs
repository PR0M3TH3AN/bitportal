// The browser's Back, pressed in a world somebody came to through a door in Cyberspace, takes them back to Cyberspace, by
// that door. Before, it led to the Airlock, which knew the world by then and sent them straight on into it again, every time.
//
//   npm run build && npm run trial -- trials/back-out-of-a-world.mjs     (SHOTS=<folder> for pictures)
//   DIST=<another build's dist> …                                        the same on that build, for before and after
//
// On an upright phone, each through the real Airlock:
// - a door that goes straight through: one Back, and they are by it; Forward, and they are in the world again;
// - a first door, whose card is read and pressed: the same;
// - a world that says nothing of being framed (no manifest), gone to by the whole tab: one Back leads out of it too.
//
// Real: the build under its own rules, every tap, the Airlock and what it checks. Made up: the relay (empty: the doors are the
// starter set's), the worlds' sites and manifests, BitLogin (a blank page). Not tried: a real phone, a headset, BitBrowser.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist"), SHOTS = process.env.SHOTS;
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const portal = servedFrom(DIST);
setTimeout(() => { console.error("back-out-of-a-world: over eight minutes, stopped"); process.exit(2); }, 8 * 60_000).unref();
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A world's page, saying it is up in the kit's words. */
const WORLD = `<!doctype html><title>stand-in world</title><h1>A stand-in world</h1><script>if (parent !== self) parent.postMessage({ nswp: "here", at: location.pathname }, "*");</script>`;
let total = 0;
const fail = [], errors = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(150)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function trip(name, { noted, manifest, whole = false }) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); else if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1].id, true, ""])); } catch { /* not words of a relay's */ } }));
  await ctx.route("**/*", (route) => {
    const req = route.request(), u = new URL(req.url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    if (u.origin === ICE_FROM) return iceStandIn(route);
    const worlds = worldsAt(u.origin);
    if (worlds.length && u.pathname === "/.well-known/nswp.json") {
      if (!manifest) return route.fulfill({ status: 404, body: "" });
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] }) });
    }
    if (worlds.length && req.resourceType() === "document") return route.fulfill({ status: 200, contentType: "text/html", body: WORLD });
    return route.abort();
  });
  await ctx.addInitScript(([portal, noted]) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"], ...(noted && !localStorage.getItem("bitportal:settings") ? [["bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true })]] : [])]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, [PORTAL, noted]);
  const page = await ctx.newPage(), went = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("framenavigated", (f) => { if (/^https/.test(f.url()) && !f.url().startsWith(SIGN_IN_ORIGIN)) went.push(`${f.parentFrame() ? "frame" : "tab"} ${f.url().replace(/[?#].*/, "")}`); });
  const at = (test) => page.frames().find((f) => { try { return test(new URL(f.url())); } catch { return false; } });
  const room = () => at((u) => u.origin === PORTAL && u.pathname.startsWith("/walk/")), airlock = () => at((u) => u.origin === PORTAL && u.pathname.startsWith("/go/"));
  const inWorld = () => at((u) => worldsAt(u.origin).length > 0);
  const ev = async (fn, a) => (await until(room, 20000)).evaluate(fn, a);
  const inside = () => until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.().inside && window.__bitportalTest.crossing() === "none"), 60000);
  const doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title && d.arm === "feed"));
  const shot = async (what) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `back-out-${name.replace(/\W+/g, "-")}-${what}.png`) }); };
  /** The tab's own Back and Forward, asked for in the page: a page behind a frame's own move is not waited for. */
  const turn = (way) => page.evaluate((way) => { history[way](); }, way);

  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 60000 });
  await inside();
  await until(async () => (await doors()).length >= 4, 30000);
  await wait(2000);
  const d = (await doors()).filter((x) => x.fz > 0.5).sort((a, b) => a.x - b.x)[0];
  for (let i = 0; i < 6 && !airlock() && !inWorld(); i++) {
    const p = await ev(([x, y, z]) => window.__bitportalTest.screenAt(x, y, z), [d.x, 1.2, d.z]).catch(() => null), box = room() && room() !== page.mainFrame() ? await (await room().frameElement()).boundingBox() : { x: 0, y: 0 };
    if (p) await page.touchscreen.tap(p[0] + box.x, p[1] + box.y).catch(() => {});
    await until(() => airlock() || inWorld(), 6000);
  }
  if (!noted || !manifest) {
    const go = await until(async () => { const b = airlock()?.locator("#continue"); return b && (await b.isVisible()) ? b : null; }, 20000);
    check(`${name}: the card is up`, !!go, went);
    await shot("card");
    await go?.tap();
  }
  check(`${name}: they are in the world`, !!(await until(inWorld, 25000)), went);
  check(`${name}: ${whole ? "by the whole tab" : "in the page that keeps the screen"}`, whole ? !!worldsAt(new URL(page.url()).origin).length : page.url().startsWith(`${PORTAL}/shell/`), page.url());
  await wait(2500);
  const before = went.length;
  await turn("back");
  // Long enough for the Airlock to have sent them on again.
  await wait(6000);
  check(`${name}: one Back, and the world is behind them`, !inWorld() && !airlock(), went.slice(before));
  const up = !!room() && await inside();
  check(`${name}: they are in Cyberspace`, !!up, went.slice(before));
  if (up) {
    await until(async () => (await doors()).length >= 4, 20000);
    const where = await ev(() => window.__bitportalTest.where());
    const near = Math.min(...(await doors()).filter((x) => x.title === d.title).map((x) => Math.hypot(x.x - where[0], x.z - where[1])));
    check(`${name}: by the door they left through`, near < 4.2, { where, near });
    await shot("back");
    if (!whole) {
      const n = went.length;
      await turn("forward");
      check(`${name}: Forward, and they are in the world again`, !!(await until(inWorld, 20000)), went.slice(n));
    }
  }
  console.log(`     ${name}: ${JSON.stringify(went)}`);
  await ctx.close();
}

try {
  await trip("straight through", { noted: true, manifest: true });
  await trip("a first door", { noted: false, manifest: true });
  await trip("the whole tab", { noted: true, manifest: false, whole: true });
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
