// Do the doors' pictures stay put while the head moves? (The owner, 2026-12-30, in a headset in Cyberspace: "when i move
// my head around or move physically the three sixty images for the doors they flicker and kind of clip".)
//
// In a made-up headset (iwer), in Cyberspace, a guest, the head is turned, leaned and walked in small steps, one a frame.
// After each frame drawn, the drawing itself is read: fifteen points in the opening of every door in view. Between two
// frames a step this small hardly changes a picture, so:
//   - a BLINK is a door most of whose points change and are back a frame or two later (a picture not drawn, or drawn
//     behind its veil); the four frames round the first ones are kept as pictures (SHOTS);
//   - a SPECKLE is one point alone doing that: two surfaces fighting, but also a door's frame passing. Counted, not judged;
//   - with STEREO=1, EYES APART is a door whose two eyes don't show the same picture at the depth the kit means (1.5 m
//     behind the opening): one eye's picture missing, or at a wrong depth. Read by taking each point of the left eye's
//     picture to where the right eye should see the same part of it. Counted; also how many would agree were it painted flat;
//   - a STEP is a door that changes and stays so (a picture coming, going or sharpening). Counted, with what its window
//     showed before and after.
// With OWN=1 the headset has a drawing target of its own, as a real one has; without it iwer's frames go to the page's
// canvas, where a frame sent to the page by mistake still looks right. Then a frame whose target was left EMPTY is found
// (the NSWP builder, 2026-12-30: three unbinds the target after copying a picture inside a frame; NSWP PR 2748).
//
// Last, the watcher is watched: with every 37th frame drawn without its pictures, it must see them blink.
//
// What is real: the build under its built rules, the kit, the starter set's pictures. Made up: the headset, the relays
// (only empty answers), BitLogin (blank). A real headset's speed, its way of joining the two eyes and its own depth are
// not tried here; the depth this browser gives is printed.
//
//   npm run build && npm run trial -- trials/door-pictures-still.mjs      (DIST=, SHOTS=, STEREO=1 for both eyes, OWN=1, FRAMES=0.3 for a short try)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? null;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const STEREO = !!process.env.STEREO;
const OWN = !!process.env.OWN;
const share = Number(process.env.FRAMES ?? 1);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8")).worlds;
const SAVED = STARTER.map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${event.tags.find((t) => t[0] === "d")?.[1] ?? ""}`, event, savedAt: 1, slot }));
setTimeout(() => { console.error("door-pictures-still: over fifteen minutes, stopped"); process.exit(2); }, 900000).unref();

let failed = 0;
const check = (name, ok, got) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`); };

/** In the page, before anything of it: the drawing's context kept, its picture programs known, and each frame watched. */
const watcher = () => {
  if (!location.pathname.startsWith("/walk/")) return;
  const W = (window.__still = { gl: null, on: null, noDraw: false, right: false });
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
    const gl = getContext.call(this, kind, ...rest);
    if (kind !== "webgl2" || !gl || gl.__seen) return gl;
    gl.__seen = true;
    const sources = new WeakMap(), pictures = new WeakSet();
    let using = null;
    const own = (name, make) => { const was = gl[name].bind(gl); gl[name] = make(was); };
    own("shaderSource", (was) => (s, text) => { sources.set(s, text); was(s, text); });
    own("attachShader", (was) => (p, s) => { if (/softAmount|aState/.test(sources.get(s) ?? "")) pictures.add(p); was(p, s); });
    own("copyTexSubImage3D", (was) => (...a) => { W.copies = (W.copies ?? 0) + 1; was(...a); });
    own("viewport", (was) => (x, ...a) => { W.right = x > 0; was(x, ...a); });
    own("useProgram", (was) => (p) => { using = p; was(p); });
    for (const name of ["drawElements", "drawElementsInstanced", "drawArrays", "drawArraysInstanced"])
      own(name, (was) => (...a) => {
        W.gl = gl; // the one that draws last in a frame is the room's
        W.draws = (W.draws ?? 0) + 1;
        if (using && pictures.has(using)) { W.pictureDraws = (W.pictureDraws ?? 0) + 1; if (W.noDraw === "both" || (W.noDraw === "right" && W.right)) return; }
        was(...a);
      });
    return gl;
  };
  const raf = window.requestAnimationFrame.bind(window);
  const loops = new WeakMap();
  // The headset's own frame loop asks through here too: the head is moved before it, the drawing read after it.
  window.requestAnimationFrame = (fn) => raf((t) => {
    let loop = loops.get(fn);
    if (loop === undefined) loops.set(fn, (loop = /currentFrameCallbacks/.test(String(fn))));
    const mine = loop ? W.on : null;
    if (mine) mine.before();
    fn(t);
    if (mine) mine.after();
  });
};

/** In the page: `frames` frames of `path`, each door's opening read after each. */
const run = async ({ path, frames, skipEvery, skips, keep, veilsOut, toward = 0 }) => {
  const h = window.__bitportalTest, W = window.__still;
  let { rig, camera } = h.view ?? {};
  if (!camera || !rig) {
    let top = h.console.group;
    while (top.parent) top = top.parent;
    top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
    rig = camera.parent;
  }
  let scene = rig;
  while (scene.parent) scene = scene.parent;
  const views = {}, ports = {};
  if (!W.patched) {
    W.patched = true;
    const pose = XRFrame.prototype.getViewerPose;
    XRFrame.prototype.getViewerPose = function (...a) { const p = pose.apply(this, a); W.seen?.(p); return p; };
    const port = XRWebGLLayer.prototype.getViewport;
    XRWebGLLayer.prototype.getViewport = function (view) { const p = port.call(this, view); if (p) W.port?.(view.eye, p); return p; };
  }
  W.seen = (p) => { for (const v of p?.views ?? []) views[v.eye] = { p: Array.from(v.projectionMatrix), m: Array.from(v.transform.inverse.matrix) }; };
  W.port = (eye, p) => (ports[eye] = [p.x, p.y, p.width, p.height]);
  const mul = (m, v) => [0, 1, 2, 3].map((r) => m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2] + m[12 + r] * v[3]);
  const d = h.device;
  const copiesBefore = W.copies ?? 0;
  const pose = (n) => {
    const s = n / frames;
    let yaw = toward, pitch = 0, x = 0, y = 1.6, z = 0;
    // Small steps however few the frames: at most `TURN` degrees and `GO` metres a frame, by a shorter way. A hint that hangs
    // before the eyes then passes a door over many frames, not one, and isn't taken for a blink.
    const TURN = 0.4, GO = 0.02;
    const swing = (most, step, times, at = s) => Math.min(most, (step * frames) / (2 * Math.PI * times)) * Math.sin(2 * Math.PI * times * at);
    if (path === "turn") { yaw = swing(60, TURN, 1); pitch = swing(8, TURN / 4, 3); }
    if (path === "lean") { x = swing(0.35, GO, 2); y = 1.6 + swing(0.12, GO / 2, 3); z = swing(0.35, GO, 1); yaw = swing(12, TURN, 1); }
    if (path === "walk") { z = -Math.min(12, 0.03 * frames) * s; yaw = swing(35, TURN, 2); x = swing(0.15, GO / 2, 4); y = 1.6 + swing(0.02, GO / 4, 20); }
    const a = (yaw * Math.PI) / 360, b = (pitch * Math.PI) / 360;
    d.position.x = x; d.position.y = y; d.position.z = z;
    d.quaternion.x = Math.cos(a) * Math.sin(b); d.quaternion.y = Math.sin(a) * Math.cos(b); d.quaternion.z = -Math.sin(a) * Math.sin(b); d.quaternion.w = Math.cos(a) * Math.cos(b);
  };
  const out = { path, frames: 0, ms: 0, read: 0, doorsSeen: 0, blinks: [], steps: [], speckles: 0, points: 0, noPicture: 0, empty: 0, emptyAt: [], eyes: { read: 0, agree: 0, flat: 0, apart: [] }, pictures: [], shared: {} };
  /** What draws the doors' veils (the kit's), the coloured surface behind every picture. */
  const veils = () => { let m = null; scene.traverse((o) => { if (o.name === "nswp door veils") m = o.material; }); return m ?? {}; };
  const seen = new Set(), past = new Map(), ring = [];
  let pixels = null, n = 0, started = performance.now();
  const T = 40;
  /** The fewest pixels between an opening's outer points for it to be read: well over a neon line or two. */
  const WIDE = 12;
  const far = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
  const heights = [0.6, 0.85, 1.1, 1.35, 1.6], sides = [-0.3, 0, 0.3];
  return new Promise((done, fail) => {
    const tick = {
      before: () => { pose(n); if (veilsOut) veils().visible = n % 5 !== 2; W.noDraw = !!skipEvery && n > 5 && n % skipEvery === 0 && (skips ?? "both"); W.pictureDraws = 0; W.draws = 0; },
      after: () => {
        try {
          const gl = W.gl;
          if (!gl) return;
          const [w, hh] = [gl.drawingBufferWidth, gl.drawingBufferHeight];
          const fb = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), pack = gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
          gl.bindFramebuffer(gl.READ_FRAMEBUFFER, W.target?.fb ?? null);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
          if (!pixels || pixels.length !== w * hh * 4) pixels = new Uint8Array(w * hh * 4);
          gl.readPixels(0, 0, w, hh, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
          gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pack);
          out.depthBits = gl.getParameter(gl.DEPTH_BITS);
          // Nothing drawn at all: its cleared, see-through black over the whole of it.
          let bare = true;
          for (let i = 3; bare && i < pixels.length; i += 4 * 997) bare = pixels[i] === 0;
          if (bare) { out.empty++; if (out.emptyAt.length < 20) out.emptyAt.push(n); }
          out.copies = (W.copies ?? 0) - copiesBefore;
          out.size = [w, hh];
          out.drawn = Math.max(out.drawn ?? 0, W.pictureDraws);
          if (!W.pictureDraws) out.noPicture++;
          (out.draws ??= []).push(W.draws);
          (out.calls ??= []).push(h.renderInfo?.().calls ?? null);
          if (keep) {
            const c = ring.length < 4 ? document.createElement("canvas") : ring.shift();
            c.width = w; c.height = hh;
            const image = new ImageData(w, hh);
            for (let y = 0; y < hh; y++) image.data.set(pixels.subarray((hh - 1 - y) * w * 4, (hh - y) * w * 4), y * w * 4);
            for (let i = 3; i < image.data.length; i += 4) image.data[i] = 255;
            c.getContext("2d").putImageData(image, 0, 0);
            ring.push(c);
          }
          const toRig = rig.matrixWorld.clone().invert().elements;
          const doors = h.cyberspace().doorsAt;
          // Each doorway as each eye sees it, frame and all: how far off, and from where to where.
          const spans = {};
          for (const [eye, v] of Object.entries(views)) spans[eye] = doors.map((q) => {
            const [a, b] = [-0.97, 0.97].map((side) => mul(v.p, mul(v.m, mul(toRig, [q.x + q.fz * side, 2.45, q.z - q.fx * side, 1]))));
            if (!(a[3] > 0.2) || !(b[3] > 0.2)) return null;
            return { object: q.object, off: Math.min(a[3], b[3]), from: Math.min(a[0] / a[3], b[0] / b[3]), to: Math.max(a[0] / a[3], b[0] / b[3]), top: Math.max(a[1] / a[3], b[1] / b[3]) };
          }).filter(Boolean);
          const eyeAt = rig.matrixWorld.elements;
          for (const door of doors) {
            if (!door.look || door.held) continue;
            const faces = door.fx * (eyeAt[12] - door.x) + door.fz * (eyeAt[14] - door.z) > 0;
            for (const [eye, v] of Object.entries(views)) {
              const port = ports[eye];
              if (!port || !port[2]) continue;
              const key = `${door.object} ${eye}`;
              const now = [];
              for (const up of heights) for (const side of sides) {
                const at = mul(toRig, [door.x + door.fz * side, up, door.z - door.fx * side, 1]);
                const c = mul(v.p, mul(v.m, at));
                const [px, py] = [c[0] / c[3], c[1] / c[3]];
                if (!(c[3] > 0.2) || Math.abs(px) > 0.96 || Math.abs(py) > 0.96) { now.push(null); continue; }
                // A nearer doorway stands before it here: what is seen is that one's.
                if (spans[eye].some((q) => q.object !== door.object && q.off < c[3] && px > q.from && px < q.to && py < q.top)) { now.push(null); continue; }
                const i = 4 * (Math.floor(port[1] + (py * 0.5 + 0.5) * port[3]) * w + Math.floor(port[0] + (px * 0.5 + 0.5) * port[2]));
                now.push([pixels[i], pixels[i + 1], pixels[i + 2]]);
              }
              const list = past.get(key) ?? [];
              list.push({ n, now, look: door.look });
              if (list.length > 4) list.shift();
              past.set(key, list);
              if (now.filter(Boolean).length < 10) continue;
              // Seen nearly edge-on or from far off, an opening is a few pixels wide, and the neon lines of the frames before it
              // pass over every point as the head turns: that isn't its picture blinking. Only openings wide enough are read.
              const across = [-0.3, 0.3].map((side) => {
                const c = mul(v.p, mul(v.m, mul(toRig, [door.x + door.fz * side, 1.1, door.z - door.fx * side, 1])));
                return (c[0] / c[3]) * 0.5 * port[2];
              });
              if (Math.abs(across[1] - across[0]) < WIDE) { out.narrow = (out.narrow ?? 0) + 1; past.delete(key); continue; }
              out.read++;
              seen.add(door.object);
              (out.doors ??= {})[door.title + (faces ? "" : " (from behind)")] = 1 + (out.doors[door.title + (faces ? "" : " (from behind)")] ?? 0);
              if (list.length < 4 || list[0].n !== n - 3) continue;
              let valid = 0, blink = 0, step = 0;
              for (let k = 0; k < now.length; k++) {
                const [a, b, c, e] = list.map((x) => x.now[k]);
                if (!a || !b || !c || !e) continue;
                valid++;
                const one = far(a, b) > T && far(b, c) > T && far(a, c) < T / 2;
                const two = far(a, b) > T && far(c, e) > T && far(b, c) < T / 2 && far(a, e) < T / 2;
                if (one || two) blink++;
                else if (far(a, b) > T && far(b, c) < T / 2 && far(b, e) < T / 2) step++;
              }
              if (valid < 10) continue;
              out.points += valid;
              const what = { frame: list[1].n, door: door.title, eye, faces, of: `${Math.max(blink, step)}/${valid}`, look: list.map((x) => [Math.round(x.look.full * 100) / 100, Math.round(x.look.soft * 100) / 100]) };
              if (blink > valid / 2) {
                if (out.blinks.push(what) <= 400 && keep && out.pictures.length < 3 && !out.pictures.some((p) => Math.abs(p.frame - what.frame) < 6))
                  out.pictures.push({ frame: what.frame, door: door.title, four: ring.map((c) => c.toDataURL("image/png")) });
              } else out.speckles += blink;
              if (step > valid / 2) out.steps.push(what);
            }
          }
          if (views.left && views.right && ports.right?.[2]) {
            // Each eye in the world, and where the kit reads the picture from for it (three.ts, WINDOW_BODY): a point
            // between the opening's middle and the eye, `REACH` from the middle at most.
            const REACH = 1.5, MIDDLE = 1.05;
            const world = rig.matrixWorld.elements;
            const eyeOf = (v) => { const m = v.m, t = [m[12], m[13], m[14]]; return mul(world, [0, 1, 2].map((c) => -(m[4 * c] * t[0] + m[4 * c + 1] * t[1] + m[4 * c + 2] * t[2])).concat(1)); };
            const eyes = { left: eyeOf(views.left), right: eyeOf(views.right) };
            const read = (eye, at) => {
              const c = mul(views[eye].p, mul(views[eye].m, mul(toRig, [...at, 1])));
              const [px, py] = [c[0] / c[3], c[1] / c[3]];
              if (!(c[3] > 0.2) || Math.abs(px) > 0.96 || Math.abs(py) > 0.96) return null;
              const port = ports[eye], i = 4 * (Math.floor(port[1] + (py * 0.5 + 0.5) * port[3]) * w + Math.floor(port[0] + (px * 0.5 + 0.5) * port[2]));
              return [pixels[i], pixels[i + 1], pixels[i + 2]];
            };
            for (const door of h.cyberspace().doorsAt) {
              // Only a full picture come to rest: water bends the others.
              if (!door.look || door.look.full < 0.99) continue;
              const f = [door.fx, 0, door.fz], mid = [door.x + 0.004 * f[0], MIDDLE, door.z + 0.004 * f[2]];
              const from = (e) => { const away = [0, 1, 2].map((k) => e[k] - mid[k]); const len = Math.hypot(...away); return away.map((x, k) => mid[k] + (x * REACH) / (len + REACH)); };
              const [L, R] = [from(eyes.left), from(eyes.right)];
              if ((eyes.left[0] - mid[0]) * f[0] + (eyes.left[2] - mid[2]) * f[2] < 0.5) continue;
              let both = 0, agree = 0, flat = 0;
              for (const up of heights) for (const side of sides) {
                const at = [mid[0] + door.fz * side, up, mid[2] - door.fx * side];
                const dir = at.map((x, k) => x - L[k]);
                const down = dir[0] * f[0] + dir[2] * f[2];
                if (down > -0.05) continue;
                const s = ((mid[0] - R[0]) * f[0] + (mid[2] - R[2]) * f[2]) / down;
                const there = R.map((x, k) => x + dir[k] * s);
                const a = read("left", at), b = read("right", there), c = read("right", at);
                if (!a || !b || !c) continue;
                both++;
                if (far(a, b) < T) agree++;
                if (far(a, c) < T) flat++;
              }
              if (both < 8) continue;
              out.eyes.read++;
              out.eyes.agree += agree / both;
              out.eyes.flat += flat / both;
              if (agree < both / 2) out.eyes.apart.push({ frame: n, door: door.title, of: `${agree}/${both}`, far: Math.round(Math.hypot(eyes.left[0] - mid[0], eyes.left[2] - mid[2]) * 10) / 10 });
            }
          }
          scene.traverse((o) => { if (o.name === "nswp portal windows") { const s = `${o.visible ? "drawn" : "not"} ${o.count}`; out.shared[s] = (out.shared[s] ?? 0) + 1; } });
          n++;
          if (n >= frames) { W.on = null; if (veilsOut) veils().visible = true; W.noDraw = false; pose(0); out.frames = n; out.ms = Math.round(performance.now() - started); out.doorsSeen = seen.size; for (const k of ["draws", "calls"]) out[k] = [...(out[k] ?? [])].sort((a, b) => a - b)[out[k]?.length >> 1] ?? null; if (toward || path === "look") out.view = ring.at(-1)?.toDataURL("image/png"); done(out); }
        } catch (e) { W.on = null; W.noDraw = false; fail(e); }
      },
    };
    W.on = tick;
    setTimeout(() => { if (W.on === tick) { W.on = null; W.noDraw = false; fail(new Error(`stopped at frame ${n} of ${frames}`)); } }, 240000);
  });
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: STEREO ? 1200 : 760, height: 560 } });
  await ctx.addInitScript(watcher);
  await ctx.addInitScript((saved) => { try { if (location.origin === "https://portal.bitblocks.network") { localStorage.setItem("bitportal:saved", saved); localStorage.setItem("bitportal:told-prototype", "1"); localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); } } catch { /* a stand-in page */ } }, JSON.stringify(SAVED));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); else if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const place = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = (fn, a) => place().evaluate(fn, a);
  await page.goto(`${PORTAL}/walk/cyberspace/?xr=emulate`, { timeout: 120000 });
  check("Cyberspace stands", !!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.cyberspace?.()?.inside === true), 120000)));
  if (STEREO) await ev(() => void (window.__bitportalTest.device.stereoEnabled = true));
  if (OWN)
    await ev(() => {
      const W = window.__still;
      // A target of the headset's own, cleared as each frame begins (three asks for it once a frame), as WebXR has it.
      Object.defineProperty(XRWebGLLayer.prototype, "framebuffer", { configurable: true, get() {
        const gl = this.context, [w, h] = [gl.drawingBufferWidth, gl.drawingBufferHeight];
        const was = { read: gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), draw: gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), rb: gl.getParameter(gl.RENDERBUFFER_BINDING), color: gl.getParameter(gl.COLOR_WRITEMASK), depth: gl.getParameter(gl.DEPTH_WRITEMASK), stencil: gl.getParameter(gl.STENCIL_WRITEMASK), scissor: gl.isEnabled(gl.SCISSOR_TEST) };
        if (!W.target || W.target.w !== w || W.target.h !== h) {
          const fb = W.target?.fb ?? gl.createFramebuffer();
          gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
          for (const [format, at] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH24_STENCIL8, gl.DEPTH_STENCIL_ATTACHMENT]]) {
            const rb = gl.createRenderbuffer();
            gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
            gl.renderbufferStorage(gl.RENDERBUFFER, format, w, h);
            gl.framebufferRenderbuffer(gl.FRAMEBUFFER, at, gl.RENDERBUFFER, rb);
          }
          if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("the headset's own target isn't whole");
          W.target = { fb, w, h };
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, W.target.fb);
        gl.disable(gl.SCISSOR_TEST); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.stencilMask(0xff);
        gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); gl.clearBufferfi(gl.DEPTH_STENCIL, 0, 1, 0);
        gl.colorMask(...was.color); gl.depthMask(was.depth); gl.stencilMask(was.stencil); if (was.scissor) gl.enable(gl.SCISSOR_TEST);
        gl.bindRenderbuffer(gl.RENDERBUFFER, was.rb); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, was.read); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, was.draw);
        return W.target.fb;
      } });
    });
  await until(async () => {
    for (const f of page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  }, 30000);
  check("a real press on Enter VR starts a session", !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));

  const go = async (name, path, frames, { judged = true, skipEvery = 0, skips = "both", veilsOut = false, toward = 0 } = {}) => {
    const r = await ev(run, { path, frames: Math.max(40, Math.round(frames * share)), skipEvery, skips, veilsOut, toward, keep: !!SHOTS });
    const { pictures, blinks, steps, eyes, view, ...rest } = r;
    if (view) writeFileSync(join(SHOTS, `${name.replace(/[^a-z]+/gi, "-")}.png`), Buffer.from(view.split(",")[1], "base64"));
    if (STEREO) {
      const share = (x) => (eyes.read ? Math.round((x / eyes.read) * 1000) / 10 : null);
      console.log(`EYES ${JSON.stringify({ name, doorsRead: eyes.read, agreeAtItsDepth: share(eyes.agree), agreeIfFlat: share(eyes.flat), apart: eyes.apart.length })}`);
      for (const e of eyes.apart.slice(0, 12)) console.log(`     apart ${JSON.stringify(e)}`);
    }
    console.log(`MEASURED ${JSON.stringify({ name, ...rest, blinks: blinks.length, steps: steps.length, fps: Math.round((r.frames / r.ms) * 10000) / 10 })}`);
    for (const b of blinks.slice(0, 12)) console.log(`     blink ${JSON.stringify(b)}`);
    for (const s of steps.slice(0, 12)) console.log(`     step  ${JSON.stringify(s)}`);
    for (const p of pictures) p.four.forEach((data, i) => writeFileSync(join(SHOTS, `${name.replace(/[^a-z]+/gi, "-")}-frame${p.frame}-${p.door.replace(/[^a-z]+/gi, "-").slice(0, 24)}-${i}.png`), Buffer.from(data.split(",")[1], "base64")));
    if (judged) {
      check(`${name}: doors were read (${r.doorsSeen} doors, ${r.read} readings)`, r.doorsSeen >= 2 && r.read > r.frames / 2, rest);
      if (OWN) check(`${name}: no frame reaches the headset empty (${r.copies} pictures copied meanwhile)`, r.empty === 0, { empty: r.empty, at: r.emptyAt });
      check(`${name}: no door's picture blinks`, blinks.length === 0, blinks.slice(0, 4));
    }
    return r;
  };
  if (SHOTS) await page.screenshot({ path: join(SHOTS, "start.png") });
  // Where somebody stands on arriving, while the pictures still come.
  await go("start, pictures coming, turning", "turn", 200);
  // A headset holds four full pictures; a door further off whose world announces no soft one shows none, and is right to.
  // So: at least three doors show one, and nothing has changed at any of them for five seconds.
  const settled = await until(() => ev(() => {
    const W = window.__still, c = window.__bitportalTest.cyberspace();
    const doors = c.doorsAt.filter((d) => d.arm === "feed");
    const now = doors.map((d) => `${d.title} ${d.look?.full} ${d.look?.soft}`).join();
    if (now !== W.looks) (W.looks = now), (W.looksSince = performance.now());
    const showing = doors.filter((d) => d.look && (d.look.full > 0.99 || d.look.soft > 0.99)).length;
    return c.halls.feed?.settled && showing >= 3 && performance.now() - W.looksSince > 5000;
  }), 90000);
  check("the Feed's doors show their pictures, and no more are coming", !!settled, await ev(() => window.__bitportalTest.cyberspace().doorsAt.map((d) => [d.arm, d.title, d.look])));
  await page.waitForTimeout(2500);
  await go("start, turning", "turn", 300);
  await go("start, leaning", "lean", 200);
  // A veil that stands before a picture all the time never blinks. So: the head still, and the veils left out every fifth
  // frame. Nothing may change in a door that faces us; one seen from behind shows its veil, and does change.
  const without = await go("start, still, the veils left out", "hold", 60, { judged: false, veilsOut: true });
  check("a door that faces us shows its picture, not its veil", Object.keys(without.doors ?? {}).some((d) => !d.endsWith("(from behind)")) && !without.blinks.some((b) => b.faces), without.blinks.filter((b) => b.faces).slice(0, 4));
  // Until the kit shows the picture from behind too, such a door shows its veil: BEHIND=picture asks for the picture there.
  const backs = Object.keys(without.doors ?? {}).filter((d) => d.endsWith("(from behind)"));
  if (process.env.BEHIND === "picture") check("seen from behind: the picture, not the veil", backs.length >= 2 && !without.blinks.some((b) => !b.faces), { backs, blinks: without.blinks.slice(0, 4) });
  else check("and a veil left out is seen, in a door from behind", without.blinks.some((b) => !b.faces), without.doors);
  // What somebody sees on arriving, both eyes side by side, and how many draws a frame takes there: to look at, and to
  // hold one kit beside another.
  if (SHOTS) for (const [side, toward] of [["ahead", 0], ["toward the saved doors", 40], ["toward the Feed", -40]]) await go(`start, ${side}`, "look", 40, { judged: false, toward });
  // Into the Feed, between its first doors, facing along it.
  const along = await ev(() => {
    const doors = window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.arm === "feed");
    const first = doors[0], mate = doors.find((d) => d !== first && Math.hypot(d.x - first.x, d.z - first.z) < 9 && d.fx * first.fx + d.fz * first.fz < -0.9 && Math.abs((d.x - first.x) * first.fz - (d.z - first.z) * first.fx) < 0.3);
    if (!mate) return null;
    const mid = [(first.x + mate.x) / 2, (first.z + mate.z) / 2];
    // Along the hall: across the way its doors face, toward most of them.
    let a = [first.fz, -first.fx];
    const s = doors.reduce((n, d) => n + (d.x - mid[0]) * a[0] + (d.z - mid[1]) * a[1], 0);
    if (s < 0) a = [-a[0], -a[1]];
    return { mid, a, door: [first.x, first.z, first.fx, first.fz], title: first.title };
  });
  check("the Feed's first two doors face each other", !!along);
  if (along) {
    // The head is back in the middle of its own floor first: the last walk's metres aren't this place's.
    const stand = async (x, z, dx, dz) => (await page.waitForTimeout(1000), ev)(([x, z, yaw]) => { const h = window.__bitportalTest; h.teleport(x, z); h.face(yaw); }, [x, z, (Math.atan2(-dx, -dz) * 180) / Math.PI]);
    const { mid, a } = along;
    await stand(mid[0] - a[0] * 2, mid[1] - a[1] * 2, a[0], a[1]);
    await page.waitForTimeout(4000);
    if (SHOTS) await page.screenshot({ path: join(SHOTS, "in-the-feed.png") });
    await go("in the Feed, turning", "turn", 300);
    await go("in the Feed, walking", "walk", 400);
    const [x, z, fx, fz] = along.door;
    await stand(x + fx * 2.4, z + fz * 2.4, -fx, -fz);
    await page.waitForTimeout(3000);
    if (SHOTS) await page.screenshot({ path: join(SHOTS, "before-a-door.png") });
    await go("before one door, leaning", "lean", 200, { judged: false });
    await stand(mid[0] - a[0] * 2, mid[1] - a[1] * 2, a[0], a[1]);
    await page.waitForTimeout(3000);
    const broken = await go("the watcher watched: pictures left out", "lean", 160, { judged: false, skipEvery: 37 });
    check("a picture left out for one frame is seen as a blink", broken.blinks.length >= 1, { drawn: broken.drawn, shared: broken.shared });
    if (STEREO) {
      const one = await go("the watcher watched: left out for the right eye", "lean", 160, { judged: false, skipEvery: 37, skips: "right" });
      check("a picture left out for one eye is seen as eyes apart", one.eyes.apart.some((e) => e.frame % 37 === 0 && e.frame > 5), one.eyes.apart.slice(0, 4));
      check("and as a blink of that eye alone", one.blinks.length >= 1 && one.blinks.every((b) => b.eye === "right"), one.blinks.slice(0, 4));
    }
  }
  check("no page error", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(failed ? `${failed} failed` : "all good");
process.exit(failed ? 1 : 0);
