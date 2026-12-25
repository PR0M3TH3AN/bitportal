// TEST ONLY, never merged: the kit's names on far doors (NSWP PR 2511), looked at in Cyberspace itself on PR 808.
// Whether a board of ours stands over a name, and whether the picture's edge cuts one, where people really stand.
//
//   npm run build && SHOTS=<folder> npm run trial -- trials/far-names-here.mjs     (DIST=<PR 808's dist> for before)
//
// Real: the build, the kit in it, its own reckoning (`hall.info().names`). Made up: the relay, BitLogin (a blank page).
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
setTimeout(() => { console.error("far-names-here: over fifteen minutes, stopped"); process.exit(2); }, 15 * 60_000).unref();
let total = 0;
const fail = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await wait(150)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Four doors of the starter set, saved here before, so the third arm has doors too. */
const STARTER = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src", "starter", "starter-set.json"), "utf8"));
const SAVED = JSON.stringify(STARTER.worlds.slice(0, 4).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${event.tags.find((t) => t[0] === "d")[1]}`, event, savedAt: 1, slot })));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-loopback-in-peer-connection"] });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const stored = [], subs = new Set(), errors = [];

/** Somebody arriving in Cyberspace at a screen of this size, having seen both notices, with counting off. */
async function visitor(w, h, { touch = true, hash = "" } = {}) {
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
    // No tap here goes through a door: if one did, the page stays where it is.
    if (u.pathname.startsWith("/go/")) return route.fulfill({ status: 204, body: "" });
    return portal(route, u.pathname);
  });
  await ctx.addInitScript(([portal, saved]) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"], ["bitportal:saved", saved]]) localStorage.setItem(k, v); } catch { /* a locked box */ } }, [PORTAL, SAVED]);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) { errors.push(said); console.log(`page error: ${said}`); } });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(room, 20000)).evaluate(fn, a);
  const v = { ctx, page, ev, w, h };
  v.at = () => ev(() => window.__bitportalTest.where());
  v.doors = () => ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title));
  v.screenAt = (x, y, z) => ev(([x, y, z]) => window.__bitportalTest.screenAt(x, y, z), [x, y, z]);
  v.shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `far-names-here-${name}.png`) }); };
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

/** Boards of Cyberspace's that stand upright, with the middle of a doorway's sign, in metres (the kit's PORTAL_SIGN_HEIGHT). */
const BOARDS = ["cyberspace-panel", "cyberspace-feed-board", "cyberspace-saved-board", "cyberspace-searches"], SIGN_Y = 2.82;

/** Every name shown in the picture, and every board in it, as boxes in pixels: x0, y0, x1, y1. */
const look = (v) => v.ev(([BOARDS, SIGN_Y]) => {
  const t = window.__bitportalTest, c = t.cyberspace();
  let top = t.console.group;
  while (top.parent) top = top.parent;
  let cam = null;
  top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
  top.updateMatrixWorld(true);
  const V = cam.position, eyes = cam.getWorldPosition(V.clone()), ahead = cam.getWorldDirection(V.clone());
  const box = (points) => {
    // A corner behind the eyes has no place in the picture: such a thing is left out, and said.
    if (points.some((p) => p.clone().sub(eyes).dot(ahead) < 0.1)) return null;
    const at = points.map((p) => { const q = p.clone().project(cam); return [((q.x + 1) / 2) * innerWidth, ((1 - q.y) / 2) * innerHeight]; });
    const xs = at.map((p) => p[0]), ys = at.map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(Math.round);
  };
  const g = document.createElement("canvas").getContext("2d");
  g.font = "bold 56px system-ui, sans-serif";
  const names = [];
  for (const arm of ["search", "feed", "saved"]) {
    for (const n of c.halls[arm]?.names ?? []) {
      const d = c.doorsAt.find((x) => x.arm === arm && x.title === n.name);
      if (n.shows !== "name" || !d) { names.push({ arm, ...n, box: null }); continue; }
      const at = V.clone().set(d.x, SIGN_Y, d.z), far = at.distanceTo(eyes);
      // The letters' size in metres, as the kit reckons it (far-names.ts, `farLetter`): 1.55 degrees from 8.5 m on.
      const deg = 180 / Math.PI, own = Math.atan(0.1203 / far) * deg, k = Math.min(1, Math.max(0, (far - 6) / 2.5));
      const letter = Math.tan((Math.max(own, own + (1.55 - own) * k * k * (3 - 2 * k)) * n.letter) / deg) * far;
      const wide = (Math.max(...n.lines.map((l) => g.measureText(l).width / 56)) + 0.6) * letter, high = (n.lines.length * 1.25 + 0.6) * letter;
      const side = at.clone().sub(eyes).cross(V.clone().set(0, 1, 0)).normalize().multiplyScalar(wide / 2);
      const corners = [];
      for (const s of [-1, 1]) for (const y of [-high / 2, high / 2]) { const p = at.clone().addScaledVector(side, s); p.y += y; corners.push(p); }
      names.push({ arm, ...n, far: Math.round(far * 10) / 10, box: box(corners) });
    }
  }
  const boards = [];
  for (const name of BOARDS) {
    let o = top.getObjectByName(name);
    let shown = !!o;
    for (let p = o; p; p = p.parent) if (!p.visible) shown = false;
    if (!shown) continue;
    if (!o.geometry) o = o.children.find((x) => x.geometry?.parameters?.width);
    const { width, height } = o.geometry.parameters;
    const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => o.localToWorld(V.clone().set((x * width) / 2, (y * height) / 2, 0)));
    boards.push({ name, far: Math.round(o.getWorldPosition(V.clone()).distanceTo(eyes) * 10) / 10, box: box(corners) });
  }
  return { names, boards };
}, [BOARDS, SIGN_Y]);
const meet = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 1 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 1;

async function seen(v, name) {
  await wait(1200);
  const { names, boards } = await look(v);
  const inside = names.filter((n) => n.box && n.box[2] > 0 && n.box[0] < v.w);
  console.log(`     ${name}: ${JSON.stringify({ names, boards })}`);
  await v.shot(name);
  const covered = inside.flatMap((n) => boards.filter((b) => b.box && b.far < n.far && meet(n.box, b.box)).map((b) => [n.name, n.box, b.name, b.box]));
  const cut = inside.filter((n) => n.box[0] < 0 || n.box[2] > v.w).map((n) => [n.name, n.box, v.w]);
  return { names, inside, covered, cut };
}

try {
  for (const [w, h, touch] of [[375, 812, true], [360, 640, true], [812, 375, true], [1280, 800, false]]) {
    const v = await visitor(w, h, { touch }), size = `${w}x${h}`;
    const first = await seen(v, `arriving-${size}`);
    check(`${size}, arriving: at least one name is whole in the picture`, first.inside.some((n) => n.box[0] >= 0 && n.box[2] <= w), first.inside);
    check(`${size}, arriving: no board stands over a name`, first.covered.length === 0, first.covered);
    check(`${size}, arriving: the picture's edge cuts no name`, first.cut.length === 0, first.cut);
    // On the way to the Feed's first door, and at the mouth of each arm, looking down it.
    for (const [name, x, z, a] of [["halfway-to-the-feed", 2.5, 604.5, -31], ["at-the-feeds-mouth", 1, 600, -90], ["at-the-saved-mouth", -1, 600, 90], ["in-the-crossing-ahead", 0, 603.5, 0]]) {
      await v.stand(x, z, a);
      const s = await seen(v, `${name}-${size}`);
      check(`${size}, ${name}: no board stands over a name`, s.covered.length === 0, s.covered);
    }
    await v.ctx.close();
  }
  // With something found, the search arm has doors too: straight ahead, behind the search box.
  for (const [w, h, touch] of [[375, 812, true], [1280, 800, false]]) {
    const v = await visitor(w, h, { touch, hash: "#q=game" }), size = `${w}x${h}`;
    const found = await until(async () => ((await v.doors()).some((d) => d.arm === "search") ? true : null), 20000);
    check(`${size}, searched: doors stand in the search arm`, !!found, (await v.doors()).length);
    const s = await seen(v, `searched-${size}`);
    check(`${size}, searched: no board stands over a name`, s.covered.length === 0, s.covered);
    await v.ctx.close();
  }
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 500));
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
