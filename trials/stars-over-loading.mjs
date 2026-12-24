// A measurement, not a check: do the stars go on without a stutter while the next world starts under them? The page that
// keeps the screen is the built one; this puts the kit's stars over its frame, and nothing of the site has them yet.
//   - room: the room starts, on the same thread as the page that holds it;
//   - heavy, same site / another site: a made-up world that keeps its thread and the graphics card busy as it starts
//     (its own page of the same site shares our process, one of another site has its own).
// Each with the stars drawn in a worker, by the page itself, and without any, for what they cost the world's start.
// Said of each: the longest wait between two pictures of the stars, how many waits were over 50 and 100 ms, and how long the
// world took; and how often a world draws while it is covered.
//
// "Between two pictures" is between two askings to draw, not what reached the screen. Made up: the heavy world, the
// relays, BitLogin. The world is gone to by the words the room's own doors send, not by a press.
//
//   npm run build && GPU=vulkan ROUNDS=5 npm run trial -- trials/stars-over-loading.mjs     (SHOTS=<folder>; ENGINE=webkit)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED_LAUNCH } from "./sealed.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", SAME = "https://forge.bitblocks.network", OTHER = "https://forge.bitportal.network";
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARS = readFileSync(join(HERE, "stand-ins", "stars.js"), "utf8");
const { GPU, SHOTS, ENGINE = "chromium" } = process.env;
const ROUNDS = Number(process.env.ROUNDS ?? 3);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
setTimeout(() => { console.log("not over in thirty minutes: stopped"); process.exit(2); }, 1_800_000).unref();

/** The heavy world: it says it is here, keeps its thread busy in long pieces, makes many programs and large pictures, draws. */
const heavy = () => {
  const began = performance.now(), said = (window.__heavy = { done: null, drawn: [] });
  parent.postMessage({ nswp: "here", at: "/" }, "*");
  const gl = document.body.appendChild(Object.assign(document.createElement("canvas"), { width: innerWidth, height: innerHeight })).getContext("webgl2");
  const busy = (ms) => { for (const end = performance.now() + ms; performance.now() < end;); };
  const program = (n) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, "#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }"],
      [gl.FRAGMENT_SHADER, `#version 300 es\nprecision highp float; uniform float t; out vec4 o; void main(){ vec3 c = vec3(${n}.0) / 99.0; ${Array.from({ length: 60 }, (_, i) => `c = fract(sin(c.zxy * ${n + i}.${i} + t) * ${i + 2}.5 + cos(c * ${n * 3 + i}.1));`).join(" ")} o = vec4(c * 0.2, 1.); }`]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    gl.getProgramParameter(p, gl.LINK_STATUS); // waits for it, as many worlds do
    return p;
  };
  const steps = [() => busy(700), ...Array.from({ length: 8 }, (_, i) => () => { for (let n = 0; n < 5; n++) program(i * 5 + n + 1); }), () => busy(500),
    ...Array.from({ length: 8 }, () => () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2048, 2048, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(2048 * 2048 * 4).fill(90));
      gl.generateMipmap(gl.TEXTURE_2D);
    }), () => busy(400)];
  const next = () => {
    const step = steps.shift();
    if (step) return step(), setTimeout(next, 0);
    said.done = performance.now() - began;
    const draw = (t) => { said.drawn.push(t); gl.clearColor(0.1, 0.3, 0.2, 1); gl.clear(gl.COLOR_BUFFER_BIT); requestAnimationFrame(draw); };
    requestAnimationFrame(draw);
  };
  next();
};
const WORLD = `<!doctype html><meta charset="utf-8"><title>Heavy</title><body style="margin:0;overflow:hidden"><script>(${heavy})()</script>`;

const drawing = GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const type = pw[ENGINE];
const browser = await type.launch(SEALED_LAUNCH(type, ENGINE === "chromium" ? { channel: "chrome", headless: true, args: drawing } : { headless: true }));
{
  const about = await browser.newPage();
  console.log(`drawn by: ${await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : "none"; })}, ${ENGINE} ${browser.version()}`);
  await about.close();
}
const DEVICES = { desk: { viewport: { width: 1280, height: 800 } }, phone: { viewport: { width: 390, height: 844 }, hasTouch: true, ...(ENGINE === "firefox" ? {} : { isMobile: true }), deviceScaleFactor: 2 } };

/** In the page that keeps the screen: stars over the whole frame, by a worker or by the page. */
const put = ({ how, layers }) => {
  const canvas = Object.assign(document.createElement("canvas"), { width: innerWidth, height: innerHeight });
  canvas.style.cssText = "position:fixed;inset:0;z-index:99;width:100%;height:100%";
  document.body.append(canvas);
  document.getElementById("view").inert = true;
  if (how === "worker") {
    const worker = new Worker("/shell/try-stars.js"), off = canvas.transferControlToOffscreen();
    worker.postMessage({ canvas: off, layers }, [off]);
    window.__stop = () => new Promise((r) => { worker.onmessage = (e) => r(e.data); worker.postMessage({}); });
    return;
  }
  return new Promise((r, no) => {
    const s = Object.assign(document.createElement("script"), { src: "/shell/try-stars.js", onload: () => { const stop = window.__starsHere(canvas, layers); window.__stop = async () => stop(); r(); }, onerror: no });
    document.head.append(s);
  });
};

async function once({ device, what, how, shot }) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...DEVICES[device] });
  try {
    await ctx.addInitScript(() => { if (window === window.top) localStorage.setItem("bitportal:told-prototype", String(Date.now() - 60_000)); });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
    await ctx.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
      if (u.origin === PORTAL && u.pathname === "/shell/try-stars.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: STARS });
      if (u.origin === PORTAL) return portal(route, u.pathname);
      if ((u.origin === SAME || u.origin === OTHER) && u.pathname === "/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: WORLD });
      if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
      if (u.origin === ICE_FROM) return iceStandIn(route);
      return route.abort();
    });
    const page = await ctx.newPage();
    const frameAt = (origin, path) => page.frames().find((f) => { try { const u = new URL(f.url()); return f !== page.mainFrame() && u.origin === origin && u.pathname.startsWith(path); } catch { return false; } });
    const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) { const got = await ask().catch(() => null); if (got) return got; } return null; };
    const room = () => until(async () => frameAt(PORTAL, "/walk/")?.evaluate(() => { const p = window.__old ? null : window.__bitportalTest?.state?.firstPicture?.picture; return typeof p === "number" ? { ms: p } : null; }), 60_000);
    const stars = how === "none" ? null : { how, layers: device === "phone" ? 2 : 3 };
    // The stars are up and moving a second before anything is asked of the machine, as they are at a door.
    const cover = async () => { if (!stars) return; await page.evaluate(put, stars); await sleep(1000); };
    let began, up;
    if (what === "room") {
      // The page is up already, as at a door home: the room is loaded into its frame anew.
      await page.goto(`${PORTAL}/shell/`, { timeout: 60_000 });
      await room();
      await cover();
      // The one that is leaving isn't taken for the one that comes.
      await frameAt(PORTAL, "/walk/").evaluate(() => { window.__old = true; });
      began = Date.now();
      await page.evaluate(() => { document.getElementById("view").src = "/walk/?again=1"; });
      up = await room();
    } else {
      const origin = what === "heavy, same site" ? SAME : OTHER;
      await page.goto(`${PORTAL}/shell/`, { timeout: 60_000 });
      await room();
      await cover();
      began = Date.now();
      await frameAt(PORTAL, "/walk/").evaluate((to) => parent.postMessage({ nswp: "send", to, real: to, title: "Heavy" }, location.origin), `${origin}/`);
      up = await until(async () => frameAt(origin, "/")?.evaluate(() => (window.__heavy?.done ? { ms: window.__heavy.done } : null)), 60_000);
    }
    const ended = Date.now();
    if (!up) return { lost: "the place never came up" };
    if (shot && SHOTS) await page.screenshot({ path: join(SHOTS, `stars-${device}-${what.replace(/\W+/g, "-")}-${how}.png`) });
    await sleep(2000);
    const drawn = what === "room" ? null : await frameAt(what === "heavy, same site" ? SAME : OTHER, "/").evaluate(() => { const d = window.__heavy.drawn; return d.length > 1 ? Math.round((1000 * (d.length - 1)) / (d.at(-1) - d[0])) : 0; });
    const got = stars ? await page.evaluate(() => window.__stop()) : null;
    const inside = got ? got.at.filter((t) => t >= began && t <= ended) : [];
    const waits = inside.slice(1).map((t, i) => t - inside[i]).sort((a, b) => b - a);
    return { up: up.ms, drawn, ...(got ? { pictures: inside.length, longest: waits[0] ?? null, over50: waits.filter((w) => w > 50).length, over100: waits.filter((w) => w > 100).length, said: got.said } : {}) };
  } finally {
    await ctx.close();
  }
}

const middle = (list) => { const s = [...list].sort((a, b) => a - b); return s.length ? Math.round(s[s.length >> 1]) : null; };
let broken = 0;
try {
  for (const device of ["desk", "phone"]) for (const what of ["room", "heavy, same site", "heavy, another site"]) {
    const by = { worker: [], page: [], none: [] };
    // Turn about, so that a machine growing busier or quieter falls on all three alike. The first of each is left out.
    for (let i = 0; i <= ROUNDS; i++) for (const how of Object.keys(by)) {
      const got = await once({ device, what, how, shot: i === 1 }).catch((e) => ({ lost: String(e).slice(0, 300) }));
      if (got.lost) { broken++; console.log(`LOST ${device}, ${what}, ${how}: ${got.lost}`); }
      else if (i > 0) by[how].push(got);
    }
    console.log(`\n${device}, ${what}`);
    for (const [how, list] of Object.entries(by)) {
      const of = (key) => list.map((g) => g[key]).filter((v) => typeof v === "number");
      console.log(`  ${how.padEnd(6)} up in ${middle(of("up"))} ms (${of("up").map(Math.round).join(", ")})${what === "room" ? "" : `; draws ${middle(of("drawn"))} a second${how === "none" ? "" : " covered"}`}${how === "none" ? "" : `
         stars: longest wait ${middle(of("longest"))} ms (${of("longest").map(Math.round).join(", ")}); over 50 ms: ${of("over50").join(", ")}; over 100 ms: ${of("over100").join(", ")}; pictures ${of("pictures").join(", ")}; ${JSON.stringify(list.at(-1)?.said ?? {})}`}`);
    }
  }
} finally {
  await browser.close();
}
console.log(broken ? `\n${broken} visit(s) lost` : "\nevery visit measured");
process.exit(broken ? 1 : 0);
