import {
  LISTEN_MOST_S,
  LISTEN_ORDER,
  cleanSpoken,
  hearWith,
  soundTo16k
} from "./shared_OVPR3JCM.js";
import {
  DEFAULT_THEME,
  loadVisitorTheme
} from "./shared_YB3HQIRI.js";
import {
  copiedRefused,
  holdFullscreen
} from "./shared_SVWJED46.js";

// packages/sdk/src/ui/headset.ts
var grants = (() => {
  const early = globalThis.nswpGranted;
  return typeof early === "number" && Number.isInteger(early) && early > 0 ? early : 0;
})();
var waitingForGrant = /* @__PURE__ */ new Set();
try {
  if (typeof navigator !== "undefined" && navigator.xr && !/WebXRViewer\//i.test(navigator.userAgent)) {
    navigator.xr.addEventListener("sessiongranted", () => {
      const again = grants > 0;
      grants++;
      for (const fn of [...waitingForGrant]) fn(again);
    });
  }
} catch {
}
function whenSessionGranted(fn) {
  waitingForGrant.add(fn);
  if (grants > 0) fn(false);
  return () => void waitingForGrant.delete(fn);
}
var NOT_A_PRESS = /* @__PURE__ */ new Set(["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock", "ContextMenu"]);
var TRYING_MS = 2e3;
var GIVE_UP_MS = 12e3;
function offerHeadset(title, enter, stay, opts = {}) {
  const asked2 = opts.asked === true;
  const back = opts.back === true;
  const opening = opts.open === true;
  let waiting = !!opts.waiting;
  const scrim = document.createElement("div");
  scrim.id = "nswp-enter";
  scrim.setAttribute("role", "dialog");
  scrim.setAttribute("aria-label", asked2 ? `Launch VR in ${title}` : `You've arrived at ${title}`);
  Object.assign(scrim.style, { position: "fixed", inset: "0", zIndex: "50", display: "grid", placeContent: "center", justifyItems: "center", gap: "18px", padding: "24px", background: "rgba(4, 7, 11, 0.62)", textAlign: "center", cursor: "pointer" });
  const heading = document.createElement("p");
  heading.textContent = title;
  Object.assign(heading.style, { margin: "0", font: "700 clamp(28px, 6vw, 56px)/1.1 system-ui, sans-serif", color: "#eef5fb" });
  const go = document.createElement("button");
  go.type = "button";
  go.id = "nswp-enter-vr";
  go.textContent = opening ? "Open BitLogin" : back ? "Back into VR" : "Launch";
  Object.assign(go.style, { font: "700 clamp(24px, 5vw, 40px)/1 system-ui, sans-serif", minWidth: "min(78vw, 520px)", minHeight: "120px", padding: "0 32px", border: "0", borderRadius: "18px", background: "#eef5fb", color: "#04070b", cursor: "pointer" });
  const hint = document.createElement("p");
  hint.id = "nswp-enter-hint";
  hint.setAttribute("aria-live", "polite");
  const ready = opening ? "Press anywhere to open BitLogin, then come back here." : back ? "Press anywhere, with anything, to go back into VR." : asked2 ? "Press anywhere, with anything, to start VR." : "Press anywhere, with anything, to go back in.";
  hint.textContent = waiting ? "BitLogin is asking." : ready;
  Object.assign(hint.style, { margin: "0", font: "500 clamp(18px, 3vw, 24px)/1.3 system-ui, sans-serif", color: "#eef5fb" });
  const flat = document.createElement("button");
  flat.type = "button";
  flat.id = "nswp-enter-flat";
  flat.textContent = "Look around on this screen";
  Object.assign(flat.style, { font: "500 18px/1 system-ui, sans-serif", padding: "14px 20px", border: "0", background: "none", color: "#eef5fb", textDecoration: "underline", cursor: "pointer" });
  scrim.append(heading, go, hint, flat);
  let tried = -Infinity;
  let up = true;
  let gaveUp;
  const presses = ["pointerup", "touchend", "keydown"];
  const onPress = (e) => {
    if (!up || waiting) return;
    const key = e.key;
    if (e.type === "keydown") {
      if (key === "Escape") return void stay();
      if (NOT_A_PRESS.has(key) || e.repeat) return;
    }
    const at = e.target instanceof Element ? e.target : null;
    const onStay = !!at && flat.contains(at);
    if (onStay && (e.type !== "keydown" || key === "Enter" || key === " ")) return;
    if (at && !scrim.contains(at) && at !== document.body && at !== document.documentElement && !(at instanceof HTMLCanvasElement)) return;
    const now = performance.now();
    if (now - tried < TRYING_MS) return;
    tried = now;
    hint.textContent = opening ? "Opening BitLogin\u2026" : "Starting VR\u2026";
    clearTimeout(gaveUp);
    gaveUp = setTimeout(failed, GIVE_UP_MS);
    enter();
  };
  const failed = () => {
    clearTimeout(gaveUp);
    if (!up) return;
    tried = -Infinity;
    hint.textContent = opening ? "Your browser held BitLogin's window back. Allow windows for this site." : "That press didn't start VR. Press again, anywhere.";
  };
  flat.addEventListener("click", stay);
  const dim = (on) => {
    go.disabled = on;
    scrim.style.opacity = on ? "0.55" : "1";
    hint.textContent = on ? "BitLogin is asking." : ready;
  };
  if (opts.waiting) {
    dim(true);
    void opts.waiting.then(() => {
      waiting = false;
      if (up) dim(false);
    });
  }
  for (const type of presses) addEventListener(type, onPress, true);
  holdFullscreen(true);
  document.body.append(scrim);
  go.focus();
  return {
    remove() {
      if (!up) return;
      up = false;
      clearTimeout(gaveUp);
      for (const type of presses) removeEventListener(type, onPress, true);
      holdFullscreen(false);
      scrim.remove();
    },
    failed
  };
}

// packages/sdk/src/wrap-whole.ts
function wrapWhole(measure, text, f, width) {
  const out = [];
  const fits = (s) => measure(s, f) <= width + 0.01;
  const breakWord = (word) => {
    const parts = [];
    let rest = word;
    while (rest && !fits(rest)) {
      let n = 1;
      while (n < rest.length && fits(rest.slice(0, n + 1))) n++;
      const soft2 = Math.max(...["/", ".", "?", "&", "="].map((c) => rest.slice(0, n).lastIndexOf(c)));
      let cut = soft2 > 0 && soft2 + 1 < n ? soft2 + 1 : n;
      while (cut > 1 && rest[cut - 1] === "-") cut--;
      if (rest[cut - 1] === "-") cut = n;
      parts.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    if (rest) parts.push(rest);
    return parts;
  };
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const word of para.split(/ +/)) {
      const next = line ? `${line} ${word}` : word;
      if (fits(next)) {
        line = next;
        continue;
      }
      if (line) out.push(line);
      const pieces = breakWord(word);
      line = pieces.pop() ?? "";
      out.push(...pieces);
    }
    out.push(line);
  }
  return out;
}

// packages/sdk/src/crossing-sign.ts
var CROSSING_SIGN = {
  away: 2.5,
  below: 0.45,
  wide: 0.82,
  px: 1024,
  across: 916,
  pad: 54,
  under: 62,
  least: 450,
  most: 1100,
  title: [64, 56, 50],
  address: [56, 50, 44],
  ground: "#101e34",
  edge: "#6784a5",
  soft: "#b2c7df",
  corner: 66,
  line: 4
};
var HOME_ROW = { label: "Go home", short: "Home" };
var unableToOpen = (homeRow) => ["Unable to open this place", "", homeRow ? `Press ${homeRow} on your menu` : "Use Back to return"];
var fontOf = (px, bold) => `${bold ? "600 " : ""}${px}px ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`;
function layCrossingSign(measure, lines, foot = 0) {
  const S = CROSSING_SIGN;
  const [title = "", address = "", note = ""] = lines;
  const rowsOf = (text, sizes, bold) => {
    if (!text) return [];
    const px = sizes.find((v) => measure(text, fontOf(v, bold)) <= S.across) ?? sizes[sizes.length - 1];
    return wrapWhole(measure, text, fontOf(px, bold), S.across).map((t) => ({ text: t, px, bold, soft: !bold }));
  };
  const room = S.most - S.pad - S.under - foot;
  const high = (rs) => rs.reduce((h, r) => h + r.px, 0);
  const own = [...rowsOf(title, S.title, true), ...rowsOf(address, S.address, false)];
  const all = [...own, ...rowsOf(note, S.address, false)];
  const rows = high(all) * 1.25 <= room ? all : own;
  const step = Math.min(1.25, room / Math.max(1, high(rows)));
  let y = S.pad;
  return {
    rows: rows.map((r) => {
      const at = y + r.px * step / 2;
      y += r.px * step;
      return { ...r, y: at };
    }),
    tall: Math.max(S.least, Math.min(S.most, Math.ceil(y + foot + S.under))),
    end: y
  };
}
function crossingGround(g, w, h) {
  const S = CROSSING_SIGN;
  g.beginPath();
  g.roundRect(S.line / 2, S.line / 2, w - S.line, h - S.line, S.corner);
  g.fillStyle = S.ground;
  g.fill();
  g.lineWidth = S.line;
  g.strokeStyle = S.edge;
  g.stroke();
}
function drawCrossingSign(lines, ink, foot = 0) {
  const S = CROSSING_SIGN;
  const canvas = document.createElement("canvas");
  const g = canvas.getContext("2d");
  const measure = (t, f) => {
    if (!g) return 0;
    g.font = f;
    return g.measureText(t).width;
  };
  const { rows, tall, end } = layCrossingSign(measure, lines, foot);
  canvas.width = S.px;
  canvas.height = tall;
  if (g) {
    crossingGround(g, S.px, tall);
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (const r of rows) {
      g.font = fontOf(r.px, r.bold);
      g.fillStyle = r.soft ? S.soft : ink;
      g.fillText(r.text, S.px / 2, r.y);
    }
  }
  return { canvas, tall: tall * S.wide / S.px, end };
}

// packages/sdk/src/reduced-motion.ts
var reducedMotionQuery = null;
function prefersReducedMotion() {
  try {
    if (typeof matchMedia !== "function") return false;
    if (reducedMotionQuery?.from !== matchMedia) reducedMotionQuery = { from: matchMedia, query: matchMedia("(prefers-reduced-motion: reduce)") };
    return reducedMotionQuery.query.matches;
  } catch {
    return false;
  }
}

// packages/sdk/src/hyperspace.ts
var HYPERSPACE = {
  /** The pattern's time for each second of the day's: streaks pass at 4 to 5 metres a second, about half as fast as in the main door. */
  pace: 0.5,
  /** The pattern's time starts again at 0 here, for the shader's precision (each 68 minutes, a single step). */
  loop: 2048,
  /** The streaks' own blue: the main door's (`MAIN_DOOR_HYPERSPACE`, gate-size.ts; a test holds them the same). */
  blue: "#5aa8ff",
  /** Walls of streaks drawn in a headset. */
  layers: 2,
  /** The pattern's own ground, as sRGB: drawn plain until its program is ready, so that nothing goes dark. */
  ground: [30, 64, 100],
  /** The most a drawing's own clock may be from the day's before it goes there at once: after a pause, say. */
  slack: 0.05
};
var hyperspaceTime = (ms) => ms / 1e3 * HYPERSPACE.pace % HYPERSPACE.loop;
function hyperspaceClock(day = Date.now) {
  let at = NaN;
  return (seconds, moving) => {
    if (!moving) return at = NaN, 0;
    const now = hyperspaceTime(day());
    const own = at + Math.max(0, seconds) * HYPERSPACE.pace;
    const off = now - own;
    return at = Math.abs(off) < HYPERSPACE.slack ? own + off * 0.05 : now;
  };
}
var hyperspaceField = `
      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
      vec3 hyperspace(vec3 D, vec2 o, float axial, bool surrounding){
        float into = abs(D.z) + 1e-4;
        vec2 dxy = D.xy;
        vec3 c = uBlue * 0.05;
        float a = dot(dxy, dxy) + 1e-6;
        for (int i = 0; i < 3; i++) {
          if (float(i) >= uLayers) break;
          float fi = float(i);
          float R = 1.5 + fi * 0.75;
          float b = dot(o, dxy);
          float cc = dot(o, o) - R * R;
          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;
          vec2 q = o + dxy * t;
          // Signed distance keeps the same particles continuous through the side view.
          float w = surrounding ? axial + t * D.z : t * into;
          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;
          float N = 70.0 + fi * 40.0;
          float cell = floor(ang * N);
          float h = hash(cell + fi * 101.0);
          float across = abs(fract(ang * N) - 0.5);
          float line = 1.0 - smoothstep(0.0, 0.18, across);
          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);
          float streak = (1.0 - smoothstep(0.0, 0.42, seg)) * smoothstep(0.0, 0.03, seg) * step(0.35, h);
          float fade = exp(-abs(w) * 0.045);
          if (!surrounding) fade *= smoothstep(0.0, 1.2, w);
          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);
          c += tint * line * streak * fade * (1.1 - fi * 0.22);
          // Diffuse blue light only. No opaque surface at the particle radii.
          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);
        }
        // Far away, down the axis: a dark heart with a few still stars.
        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);
        vec2 sp = D.xy / into * 45.0;
        vec2 sc = floor(sp);
        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * (1.0 - smoothstep(0.0, 0.12, length(fract(sp) - 0.5)));
        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);
        return c;
      }`;

// packages/sdk/src/stars.ts
var VERTEX = `#version 300 es
in vec2 corner;
uniform mat4 proj, view;
out vec3 ray;
void main() {
  ray = (inverse(proj) * vec4(corner, -1.0, 1.0)).xyz * mat3(view);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;
var FRAGMENT = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 front, eye, uBlue;
uniform float uTime, uLayers, opening;
out vec4 colour;
${hyperspaceField}
void main() {
  vec3 v = normalize(ray);
  vec3 right = vec3(-front.z, 0.0, front.x);
  vec3 D = vec3(dot(v, right), v.y, dot(v, front));
  float alpha = 1.0;
  if (opening > 0.0) alpha = smoothstep(-min(0.16, 0.3 * opening), 0.0, 1.0 - D.z - 2.16 * opening * opening);
  vec3 c = hyperspace(D, vec2(dot(eye, right), eye.y), dot(eye, front), true);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  colour = vec4(c * alpha, alpha);
}`;
var NAMES = ["proj", "view", "front", "eye", "uBlue", "uTime", "uLayers", "opening"];
var linear = (hex) => [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16) / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
function createStars(gl, o = {}) {
  if (!gl || gl.isContextLost()) return null;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const program = gl.createProgram();
  const shape = gl.createVertexArray();
  const corners = gl.createBuffer();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  gl.bindVertexArray(shape);
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const blue = linear(HYPERSPACE.blue);
  const [r, g, b] = HYPERSPACE.ground.map((v) => v / 255);
  let at = null;
  let done = false;
  return {
    draw(views, { time, front: front2 = [0, -1], open = 0 }) {
      if (done || gl.isContextLost()) return "lost";
      if (!at && (!parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return "lost";
        at = Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(program, n)]));
      }
      const alpha = open > 0 ? 0 : 1;
      gl.clearColor(r * alpha, g * alpha, b * alpha, alpha);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!at) return "ground";
      gl.useProgram(program);
      gl.bindVertexArray(shape);
      gl.uniform3f(at.front, front2[0], 0, front2[1]);
      gl.uniform3f(at.uBlue, blue[0], blue[1], blue[2]);
      gl.uniform1f(at.uTime, time);
      gl.uniform1f(at.uLayers, o.layers ?? HYPERSPACE.layers);
      gl.uniform1f(at.opening, Math.min(1, Math.max(0, open)));
      for (const v of views) {
        gl.viewport(v.x, v.y, v.width, v.height);
        gl.uniformMatrix4fv(at.proj, false, v.proj);
        gl.uniformMatrix4fv(at.view, false, v.view);
        gl.uniform3f(at.eye, v.eye?.[0] ?? 0, v.eye?.[1] ?? 0, v.eye?.[2] ?? 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.bindVertexArray(null);
      return "stars";
    },
    dispose() {
      if (done) return;
      done = true;
      gl.deleteProgram(program);
      gl.deleteBuffer(corners);
      gl.deleteVertexArray(shape);
    }
  };
}

// packages/sdk/src/arrive.ts
var ARRIVE_SESSION_INIT = { optionalFeatures: ["local-floor", "hand-tracking"] };
var added = /* @__PURE__ */ new Set();
function sessionFeatures(...names) {
  for (const name of names) if (typeof name === "string" && name) added.add(name);
}
function sessionInit() {
  const own = ARRIVE_SESSION_INIT.optionalFeatures ?? [];
  return { ...ARRIVE_SESSION_INIT, optionalFeatures: [.../* @__PURE__ */ new Set([...own, ...added])] };
}
var ARRIVE_CARD = { wide: 1.2, tall: 0.3, ahead: 2, px: [1024, 256] };
var ended = /* @__PURE__ */ new WeakSet();
var wanted = false;
var asked = null;
var taken = false;
var holding = null;
var asking = false;
var times = { called: null, asked: null, given: null, taken: null, why: null };
var granted = false;
var ARRIVAL_CHARS = 16 * 1024;
var came = (() => {
  const no = { immersive: false };
  try {
    if (typeof location === "undefined" || typeof location.hash !== "string") return no;
    const value = new URLSearchParams(location.hash.slice(1)).get("nswp");
    if (!value || value.length > ARRIVAL_CHARS) return no;
    const bytes = Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const json = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof json?.v !== "string" || !json.v.startsWith("nswp/arrival/")) return no;
    const motion = json.settings?.motion;
    return { immersive: json.immersive === true, ...typeof motion === "boolean" ? { motion } : {} };
  } catch {
    return no;
  }
})();
function arriveImmersive(o = {}) {
  if (o.features) sessionFeatures(...o.features);
  if (wanted) return;
  wanted = true;
  times.called = performance.now();
  const xr = typeof navigator !== "undefined" ? navigator.xr : void 0;
  if (!xr) return;
  const ask = (why) => {
    times.asked = performance.now();
    times.why = why;
    asking = true;
    asked = xr.requestSession("immersive-vr", sessionInit()).then(
      (session) => {
        times.given = performance.now();
        asking = false;
        session.addEventListener("end", () => {
          holding?.stop();
          holding = null;
          front = null;
        });
        if (!taken) holding = holdArrival(session, o.title || (typeof document !== "undefined" ? document.title : "") || location.hostname, o.accent, o.style === "wormhole", o.motion);
        return session;
      },
      () => {
        asking = false;
        if (why === "arrival" && !taken) {
          asked = null;
          times.asked = times.why = null;
          if (granted) ask("grant");
        }
        return null;
      }
    );
  };
  whenSessionGranted((again) => {
    if (again) return;
    granted = true;
    if (!asked && !taken) ask("grant");
  });
  if (!asked && (came.immersive || o.immersive === true)) ask("arrival");
}
var headsetComing = () => !!asked;
function takeArrival() {
  if (!asked || taken) return null;
  taken = true;
  return asked.then((session) => {
    times.taken = performance.now();
    return session && !ended.has(session) ? session : null;
  });
}
function sayInputSources(session, heard = []) {
  const known = new Set(heard);
  const added2 = [...session.inputSources ?? []].filter((s) => !known.has(s));
  if (!added2.length) return;
  const Change = globalThis.XRInputSourcesChangeEvent;
  const plain = () => Object.assign(new Event("inputsourceschange"), { session, added: added2, removed: [] });
  let event;
  try {
    event = Change ? new Change("inputsourceschange", { session, added: added2, removed: [] }) : plain();
  } catch {
    event = plain();
  }
  session.dispatchEvent(event);
}
var STARS_TURN = { afterMs: 90, waitMs: 100, againMs: 20 };
var turnAt = -STARS_TURN.afterMs;
var turnMissed = false;
var turnWaiting = [];
var turnPort = null;
var turnNext = null;
var turnFrames = 0;
var turnDrawn = () => {
  turnMissed = false;
  turnFrames++;
  if (!turnWaiting.length) return;
  const next = () => {
    if (starsHeld()) turnWaiting.shift()?.();
    else for (const go of turnWaiting.splice(0)) go();
  };
  const tasks = globalThis.scheduler;
  if (typeof tasks?.postTask === "function") return void tasks.postTask(next, { priority: "user-blocking" });
  if (!turnPort) {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => turnNext?.();
    turnPort = channel.port2;
  }
  turnNext = next;
  turnPort.postMessage(0);
};
var starsHeld = () => holding !== null || asking;
function pauseForStars() {
  if (!starsHeld() || performance.now() - turnAt < STARS_TURN.afterMs) return Promise.resolve();
  if (!holding) {
    return new Promise((done) => {
      turnWaiting.push(() => {
        turnAt = performance.now();
        done();
      });
      turnDrawn();
    });
  }
  return new Promise((done) => {
    let gone = false;
    const before = turnFrames;
    const go = () => {
      if (gone) return;
      gone = true;
      clearTimeout(late);
      turnAt = performance.now();
      done();
    };
    const late = setTimeout(() => {
      turnMissed = turnFrames === before;
      const at = turnWaiting.indexOf(go);
      if (at >= 0) turnWaiting.splice(at, 1);
      go();
    }, turnMissed ? STARS_TURN.againMs : STARS_TURN.waitMs);
    turnWaiting.push(go);
  });
}
function arrivalTimes() {
  return { ...times };
}
var front = null;
function heldFront() {
  const was = front;
  front = null;
  return was;
}
function holdArrival(session, title, own, tunnel = false, motion) {
  session.addEventListener("end", () => ended.add(session));
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { xrCompatible: true, alpha: false, antialias: false, depth: false });
  if (!gl || typeof XRWebGLLayer === "undefined") return null;
  let stopped = false;
  let mine;
  try {
    mine = new XRWebGLLayer(session, gl);
    void session.updateRenderState({ baseLayer: mine });
  } catch {
    return null;
  }
  const t = { ...DEFAULT_THEME, ...own && /^#[0-9a-f]{6}$/i.test(own) ? { accent: own } : {} };
  const shade = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const glass = shade(t.glass);
  const accent = shade(t.accent);
  const [pw, ph] = ARRIVE_CARD.px;
  const words = `Arriving at ${title}`;
  const sign = tunnel ? drawCrossingSign([words, title === location.hostname ? "" : location.hostname], t.ink, 44) : null;
  const paper = sign?.canvas ?? document.createElement("canvas");
  const wide = sign ? CROSSING_SIGN.wide : ARRIVE_CARD.wide;
  const tall = sign?.tall ?? ARRIVE_CARD.tall;
  if (!sign) [paper.width, paper.height] = [pw, ph];
  const lineAt = sign ? [(sign.end + 22) / paper.height, (sign.end + 34) / paper.height] : [0.74, 0.78];
  const c = sign ? null : paper.getContext("2d");
  if (c) {
    c.fillStyle = t.glass;
    c.beginPath();
    c.roundRect(4, 4, pw - 8, ph - 8, 28);
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = t.accent;
    c.globalAlpha = 0.6;
    c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = t.ink;
    c.textAlign = "center";
    c.textBaseline = "middle";
    const family = 'ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';
    let size = 64;
    do
      c.font = `600 ${size}px ${family}`;
    while (c.measureText(words).width > pw - 96 && (size -= 4) > 28);
    c.fillText(words, pw / 2, ph * 0.44);
  }
  const link = (vertex, fragment) => {
    const made = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(made, s);
    }
    gl.bindAttribLocation(made, 0, "corner");
    gl.linkProgram(made);
    return made;
  };
  const stars = tunnel ? createStars(gl) : null;
  const program = link(`#version 300 es
in vec2 corner;
uniform mat4 proj, view;
uniform vec3 at;
uniform vec2 size, front;
out vec2 uv;
void main() {
  uv = vec2(corner.x + 0.5, 0.5 - corner.y);
  gl_Position = proj * view * vec4(at + vec3(-front.y * corner.x * size.x, corner.y * size.y, front.x * corner.x * size.x), 1.0);
}`, `#version 300 es
precision mediump float;
in vec2 uv;
uniform sampler2D words;
uniform vec3 accent;
uniform float time;
uniform vec2 line;
out vec4 colour;
void main() {
  vec4 w = texture(words, uv);
  // The line that moves: a short bar running along under the words, so a held moment never looks stuck.
  float along = fract(time * 0.45);
  float bar = step(line.x, uv.y) * step(uv.y, line.y) * step(0.12, uv.x) * step(uv.x, 0.88);
  float lit = bar * (1.0 - smoothstep(0.0, 0.12, abs(uv.x - (0.12 + along * 0.76))));
  vec3 rgb = mix(w.rgb, accent, max(lit, bar * 0.18));
  ${sign ? "colour = vec4(rgb * w.a, w.a);" : "if (w.a < 0.02) discard;\n  colour = vec4(rgb, 1.0);"}
}`);
  const ok = gl.getProgramParameter(program, gl.LINK_STATUS);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
  if (sign) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, sign ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const where = (n) => gl.getUniformLocation(program, n);
  const u = { proj: where("proj"), view: where("view"), at: where("at"), size: where("size"), front: where("front"), line: where("line"), words: where("words"), accent: where("accent"), time: where("time") };
  let space = null;
  session.requestReferenceSpace("local").then(
    (s) => space = s,
    () => session.requestReferenceSpace("viewer").then((s) => space = s, () => {
    })
  );
  const start = performance.now();
  const chose = (came.motion ?? loadVisitorTheme().motion) !== false;
  const clock = hyperspaceClock();
  let last = start;
  let middle = null;
  let ahead = [0, -1];
  let placed = false;
  const frame = (_now, f) => {
    if (stopped) return;
    const { baseLayer: layer, layers } = session.renderState;
    if (layer !== mine && (layer || placed || layers?.length)) return void quiet.stop();
    session.requestAnimationFrame(frame);
    if (!layer) return;
    placed = true;
    gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
    if (tunnel) gl.clearColor(HYPERSPACE.ground[0] / 255, HYPERSPACE.ground[1] / 255, HYPERSPACE.ground[2] / 255, 1);
    else gl.clearColor(glass[0] * 0.35, glass[1] * 0.35, glass[2] * 0.35, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const pose = space ? f.getViewerPose(space) : null;
    if (!pose) return;
    turnDrawn();
    const moving = !tunnel || !prefersReducedMotion() && (motion ? motion() : chose);
    if (tunnel) {
      if (!middle) {
        middle = pose.transform.position;
        const m = pose.transform.matrix;
        const across = Math.hypot(m[8], m[10]);
        if (across > 1e-3) ahead = [-m[8] / across, -m[10] / across];
        front = ahead;
      }
      const at = performance.now();
      const from = middle;
      const views = pose.views.flatMap((view) => {
        const vp = layer.getViewport(view);
        const eye = view.transform.position;
        return vp ? [{ x: vp.x, y: vp.y, width: vp.width, height: vp.height, proj: view.projectionMatrix, view: view.transform.inverse.matrix, eye: [eye.x - from.x, eye.y - from.y, eye.z - from.z] }] : [];
      });
      stars?.draw(views, { time: clock((at - last) / 1e3, moving), front: ahead });
      last = at;
    }
    if (!ok) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(u.words, 0);
    if (sign && middle) gl.uniform3f(u.at, middle.x + ahead[0] * CROSSING_SIGN.away, middle.y - CROSSING_SIGN.below - tall / 2, middle.z + ahead[1] * CROSSING_SIGN.away);
    else gl.uniform3f(u.at, 0, 0, -ARRIVE_CARD.ahead);
    gl.uniform2f(u.front, ahead[0], ahead[1]);
    gl.uniform2f(u.size, wide, tall);
    gl.uniform2f(u.line, lineAt[0], lineAt[1]);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform3f(u.accent, accent[0], accent[1], accent[2]);
    gl.uniform1f(u.time, moving ? (performance.now() - start) / 1e3 : 0);
    for (const view of pose.views) {
      const vp = layer.getViewport(view);
      if (!vp) continue;
      gl.viewport(vp.x, vp.y, vp.width, vp.height);
      gl.uniformMatrix4fv(u.proj, false, view.projectionMatrix);
      gl.uniformMatrix4fv(u.view, false, view.transform.inverse.matrix);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.disable(gl.BLEND);
  };
  session.requestAnimationFrame(frame);
  const quiet = {
    stop() {
      if (stopped) return;
      stopped = true;
      if (holding === quiet) holding = null;
      turnDrawn();
      let tries = 40;
      const release = () => {
        if (session.renderState.baseLayer === mine && !ended.has(session) && --tries > 0) return void setTimeout(release, 250);
        canvas.remove();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
      setTimeout(release, 0);
    }
  };
  return quiet;
}

// packages/sdk/src/speak-room.ts
function createRoomMic() {
  let track = null;
  let hushedBy = 0;
  return {
    track: () => track,
    take(next) {
      track = next;
      if (track) track.enabled = !hushedBy;
    },
    hush(on) {
      hushedBy = Math.max(0, hushedBy + (on ? 1 : -1));
      if (track) track.enabled = !hushedBy;
    }
  };
}
var speakRoomHere = null;
var speakRoomOfPage = () => speakRoomHere;
function setSpeakRoomOfPage(room) {
  speakRoomHere = room;
}
function watchAway(session, away) {
  const page = typeof document === "undefined" ? null : document;
  const hiddenBefore = !!page?.hidden;
  let over = false;
  const look = () => {
    if (over || session?.visibilityState === "hidden" || page?.hidden && !hiddenBefore) away();
  };
  const ended2 = () => {
    over = true;
    look();
  };
  session?.addEventListener?.("visibilitychange", look);
  session?.addEventListener?.("end", ended2);
  page?.addEventListener?.("visibilitychange", look);
  return {
    look,
    stop() {
      session?.removeEventListener?.("visibilitychange", look);
      session?.removeEventListener?.("end", ended2);
      page?.removeEventListener?.("visibilitychange", look);
    }
  };
}

// packages/sdk/src/listen-headset.ts
var HEADSET_FROM = "https://menu.bitbrowser.invalid";
var HEADSET_FAILS = ["busy", "lost", "language", "refused", "broken"];
var HEADSET_AGAIN = { every: 400, times: 6 };
var HEADSET_MOST = { piece: 16e4, names: 40, name: 40 };
function headsetListener(port) {
  let ids = 0;
  let shut = false;
  const waiting = /* @__PURE__ */ new Map();
  const post = (what) => !shut && port.postMessage(JSON.stringify(what));
  port.onmessage = ({ data }) => {
    if (typeof data !== "string" || data.length > 2e4) return;
    let a;
    try {
      a = JSON.parse(data);
    } catch {
      return;
    }
    if (a && typeof a === "object") waiting.get(a.id)?.(a);
  };
  const ready = (lang) => new Promise((done) => {
    if (shut) return done({ is: "no", why: "" });
    const id = ++ids;
    waiting.set(id, (a) => {
      waiting.delete(id);
      done(a?.ready === "yes" ? { is: "yes" } : { is: "no", why: typeof a?.why === "string" ? a.why.slice(0, 200) : "" });
    });
    post({ id, do: "ready", lang });
  });
  return {
    name: "this headset",
    stays: "here",
    ready,
    start({ lang, names, onWords, onEnd }) {
      let id = 0;
      let over = false;
      let finished = false;
      let tries = 0;
      let timer;
      let held = [];
      const end = (e) => {
        if (over) return;
        over = true;
        clearTimeout(timer);
        waiting.delete(id);
        onEnd(e);
      };
      const send = (sound) => {
        for (let at = 0; at < sound.length; at += HEADSET_MOST.piece) {
          const piece = sound.slice(at, at + HEADSET_MOST.piece);
          if (!shut) port.postMessage(piece.buffer, [piece.buffer]);
        }
      };
      const begin = () => {
        id = ++ids;
        waiting.set(id, heard);
        const list = (names ?? []).slice(0, HEADSET_MOST.names).map((x) => x.slice(0, HEADSET_MOST.name));
        post({ id, do: "start", lang, ...list.length ? { names: list } : {} });
        for (const piece of held ?? []) send(piece);
        if (finished) post({ id, do: "finish" });
      };
      const heard = (a) => {
        if (over) return;
        if (!a) return end({ is: "failed", why: "lost" });
        if (a.end === "done") return end({ is: "done" });
        if (a.end === "failed") {
          const why = HEADSET_FAILS.find((x) => x === a.why) ?? "broken";
          if (why !== "busy" || !held || tries++ >= HEADSET_AGAIN.times) return end({ is: "failed", why });
          waiting.delete(id);
          id = 0;
          timer = setTimeout(begin, HEADSET_AGAIN.every);
          return;
        }
        if (!Number.isInteger(a.n) || a.n < 0 || typeof a.text !== "string" || typeof a.upTo !== "number" || !Number.isFinite(a.upTo)) return;
        held = null;
        onWords({ n: a.n, text: a.text, settled: a.settled === true, upTo: a.upTo });
      };
      begin();
      return {
        give(sound) {
          if (over || finished) return;
          held?.push(sound.slice());
          if (id) send(sound);
        },
        finish() {
          if (over || finished) return;
          finished = true;
          if (id) post({ id, do: "finish" });
        },
        cancel() {
          if (over) return;
          over = true;
          clearTimeout(timer);
          waiting.delete(id);
          if (id) post({ id, do: "cancel" });
        }
      };
    },
    close() {
      if (shut) return;
      shut = true;
      port.onmessage = null;
      port.close();
      for (const told of [...waiting.values()]) told(null);
      waiting.clear();
    }
  };
}
var headsetNow = null;
var headsetWatched = false;
var headsetTold = /* @__PURE__ */ new Set();
function onHeadsetListener(fn) {
  if (!headsetWatched && typeof window !== "undefined" && typeof window.addEventListener === "function") {
    headsetWatched = true;
    window.addEventListener("message", (e) => {
      if (!e.isTrusted || e.source || e.origin !== HEADSET_FROM || e.data !== "speech/1" || !e.ports[0]) return;
      const old = headsetNow;
      headsetNow = headsetListener(e.ports[0]);
      void headsetNow.ready(navigator.language || "en");
      old?.close();
      headsetTold.forEach((tell2) => tell2());
    });
  }
  const tell = () => fn(headsetNow);
  headsetTold.add(tell);
  if (headsetNow) tell();
  return () => void headsetTold.delete(tell);
}

// packages/sdk/src/speech.ts
function toPcm16(samples, fromRate, toRate = 16e3) {
  if (!(fromRate > 0) || !(toRate > 0)) return new Int16Array(0);
  const step = fromRate / toRate;
  const out = new Int16Array(step <= 1 ? samples.length : Math.floor(samples.length / step));
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    let n = 0;
    const from = step <= 1 ? i : Math.floor(i * step);
    const to = step <= 1 ? i + 1 : Math.min(samples.length, Math.floor((i + 1) * step));
    for (let j = from; j < to; j++) {
      sum += samples[j];
      n++;
    }
    const v = Math.max(-1, Math.min(1, n ? sum / n : 0));
    out[i] = Math.round(v * 32767);
  }
  return out;
}
var MIC_REFUSED = "The microphone isn't allowed here.";
async function recordVoice(maxSeconds = 90) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
  const ctx = new AudioContext();
  const source = ctx.createMediaStreamSource(stream);
  const reader = ctx.createScriptProcessor(4096, 1, 1);
  const quiet = ctx.createGain();
  quiet.gain.value = 0;
  const chunks = [];
  let length = 0;
  const most = maxSeconds * ctx.sampleRate;
  reader.onaudioprocess = (e) => {
    if (length >= most) return;
    const data = new Float32Array(e.inputBuffer.getChannelData(0));
    chunks.push(data);
    length += data.length;
  };
  source.connect(reader);
  reader.connect(quiet);
  quiet.connect(ctx.destination);
  const end = () => {
    reader.onaudioprocess = null;
    source.disconnect();
    reader.disconnect();
    for (const track of stream.getTracks()) track.stop();
    void ctx.close();
  };
  return {
    async stop() {
      const rate = ctx.sampleRate;
      end();
      const all = new Float32Array(length);
      let at = 0;
      for (const c of chunks) {
        all.set(c.subarray(0, Math.min(c.length, length - at)), at);
        at += c.length;
      }
      return toPcm16(all, rate);
    },
    cancel: end
  };
}
async function openSpeakMic(o) {
  const stream = o.track ? new MediaStream([o.track.clone()]) : await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const end = () => stream.getTracks().forEach((t) => t.stop());
  try {
    for (const t of stream.getTracks()) t.enabled = true;
    const ctx = new AudioContext();
    const source = ctx.createMediaStreamSource(stream);
    const reader = ctx.createScriptProcessor(4096, 1, 1);
    const quiet = ctx.createGain();
    quiet.gain.value = 0;
    const to16k = soundTo16k(ctx.sampleRate);
    let closed = false;
    reader.onaudioprocess = (e) => !closed && o.onSound(to16k(e.inputBuffer.getChannelData(0)));
    stream.getTracks()[0]?.addEventListener("ended", () => !closed && o.lost());
    source.connect(reader);
    reader.connect(quiet);
    quiet.connect(ctx.destination);
    void ctx.resume?.();
    return {
      close() {
        if (closed) return;
        closed = true;
        reader.onaudioprocess = null;
        source.disconnect();
        reader.disconnect();
        end();
        void ctx.close();
      }
    };
  } catch (e) {
    end();
    throw e;
  }
}
function computerVoice(name, transcribe) {
  return {
    name,
    private: true,
    hear(o) {
      let recording = null;
      let over = false;
      const started = recordVoice().then(
        (r) => {
          if (over) r.cancel();
          else recording = r;
        },
        () => {
          over = true;
          o.onEnd(MIC_REFUSED);
        }
      );
      return {
        stop() {
          if (over) return;
          over = true;
          void started.then(async () => {
            if (!recording) return;
            try {
              const text = cleanSpoken(await transcribe(await recording.stop(), o.lang));
              if (text) o.onText(text);
              o.onEnd(text ? null : "Nothing was heard.");
            } catch (e) {
              o.onEnd(e instanceof Error && e.message ? e.message : "Your computer couldn't make that out.");
            }
          });
        },
        cancel() {
          if (over) return;
          over = true;
          void started.then(() => recording?.cancel());
          o.onEnd(null);
        }
      };
    }
  };
}
var SORRY = {
  "not-allowed": MIC_REFUSED,
  "service-not-allowed": "This browser won't turn speech into text here.",
  network: "This browser couldn't reach the service it uses to turn speech into text.",
  "no-speech": "Nothing was heard.",
  "audio-capture": "No microphone was found.",
  "language-not-supported": "This browser can't turn that language into text."
};
async function browserVoice(lang, scope = globalThis) {
  const w = scope;
  const Recognition = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Recognition) return null;
  let local = false;
  try {
    local = await Recognition.available?.({ langs: [lang], processLocally: true }) === "available";
  } catch {
  }
  return {
    name: local ? "this browser, on this device" : "this browser",
    private: local,
    hear(o) {
      const rec = new Recognition();
      rec.lang = o.lang;
      rec.continuous = true;
      rec.interimResults = false;
      if (local) rec.processLocally = true;
      let text = "";
      let why = null;
      let dropped = false;
      rec.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) text += `${e.results[i][0].transcript} `;
      };
      rec.onerror = (e) => {
        if (e.error !== "aborted") why = SORRY[e.error] ?? "This browser couldn't turn that into text.";
      };
      rec.onend = () => {
        const said = dropped ? "" : cleanSpoken(text);
        if (said) o.onText(said);
        o.onEnd(dropped ? null : why ?? (said ? null : "Nothing was heard."));
      };
      try {
        rec.start();
      } catch {
        o.onEnd("This browser couldn't start listening.");
      }
      return {
        stop: () => rec.stop(),
        cancel() {
          dropped = true;
          rec.abort();
        }
      };
    }
  };
}
var AGREED = "nswp:speech-may-leave";
var isListener = (s) => "start" in s;
var HUSHED = " The room can't hear you now.";
var SPEAK_TAIL_MS = 200;
function createVoice(o = {}) {
  const lang = o.lang ?? (typeof navigator === "undefined" ? "en" : navigator.language || "en");
  const sources = [];
  const listeners = [];
  const heard = /* @__PURE__ */ new Set();
  let state = "idle";
  let hearing = null;
  let hearsay = null;
  let endRecording = () => {
  };
  let takeUp = () => {
  };
  let askedAt = 0;
  let storage = null;
  try {
    storage = o.storage === void 0 ? localStorage : o.storage;
  } catch {
  }
  const tell = () => heard.forEach((fn) => fn());
  const set = (next) => {
    state = next;
    tell();
  };
  const agreed = () => {
    try {
      return storage?.getItem(AGREED) === "yes";
    } catch {
      return false;
    }
  };
  const mayHear = () => listeners.filter((l) => l.stays !== "away" || agreed());
  const pick = () => sources.find((s) => s.private) ?? sources[0] ?? null;
  const add = (source) => {
    const list = isListener(source) ? listeners : sources;
    list.push(source);
    tell();
    return () => {
      const at = list.indexOf(source);
      if (at >= 0) list.splice(at, 1);
      tell();
    };
  };
  void (o.browser ?? browserVoice(lang)).then((b) => b && add(b));
  if (o.headset !== false) {
    let gone = null;
    onHeadsetListener((l) => {
      gone?.();
      gone = l && add(l);
    });
  }
  const theirRoom = () => voice.room ?? speakRoomOfPage();
  const hushRoom = () => {
    const room = theirRoom();
    if (!room) return { line: "", hear() {
    } };
    const line = room.track() ? HUSHED : "";
    room.hush(true);
    let done = false;
    return {
      line,
      hear() {
        if (done) return;
        done = true;
        room.hush(false);
      }
    };
  };
  const watchWorn = (away) => {
    const session = o.session?.();
    return session ? watchAway(session, away) : null;
  };
  const hearLive = ({ onText, say }) => {
    const source = pick();
    if (!source) {
      set("idle");
      return say("Nothing here can turn speech into text.");
    }
    if (!source.private && !agreed()) {
      if (!(state === "asking" && Date.now() - askedAt < 2e4)) {
        askedAt = Date.now();
        set("asking");
        return say("Your browser turns speech into text itself, and may send your voice to its maker to do it. Press again to go ahead.");
      }
      try {
        storage?.setItem(AGREED, "yes");
      } catch {
      }
    }
    set("listening");
    const hush = hushRoom();
    endRecording = hush.hear;
    say(`Listening, with ${source.name}.${hush.line} Press again when you have finished.`);
    let over = false;
    const worn = watchWorn(() => state === "listening" && voice.toggle({ onText, say }));
    const mine = source.hear({
      lang,
      onText,
      onEnd(why) {
        if (over) return;
        over = true;
        worn?.stop();
        hush.hear();
        hearing = null;
        set("idle");
        say(why ?? "");
      }
    });
    if (!over) hearing = mine;
  };
  const record = (first) => {
    let to = first;
    const say = (line) => to.say(line);
    takeUp = (next) => void (to = next);
    set("listening");
    const track = theirRoom()?.track() ?? null;
    let mic = null;
    let closed = false;
    let begun = false;
    let owed = false;
    let tail = null;
    const opening = (o.mic ?? openSpeakMic)({
      track,
      onSound(sound) {
        mine.give(sound);
        tail?.();
      },
      lost: () => mine === hearsay && state === "listening" && finish("The microphone went away.")
    });
    const hush = hushRoom();
    const worn = watchWorn(() => mic && finish());
    const close = () => {
      closed = true;
      worn?.stop();
      clearTimeout(most);
      hush.hear();
      const was = mic;
      mic = null;
      was?.close();
    };
    const finish = (line = "Working out what you said\u2026") => {
      if (state !== "listening") return;
      clearTimeout(most);
      hush.hear();
      set("working");
      say(line);
      let done = false;
      const settle = () => {
        if (done) return;
        done = true;
        clearTimeout(wait);
        tail = null;
        close();
        mine.finish();
        if (owed) mine.again();
        owed = false;
      };
      const wait = setTimeout(settle, SPEAK_TAIL_MS);
      tail = settle;
    };
    const most = setTimeout(() => finish("That is two minutes, the most at once. Working out what you said\u2026"), LISTEN_MOST_S * 1e3);
    const forget = () => {
      if (hearsay !== mine) return;
      hearsay = null;
      endRecording = () => {
      };
    };
    const mine = hearWith({
      listeners: mayHear,
      lang,
      names: voice.names,
      onListener(l) {
        begun = true;
        if (state === "listening") say(`Listening, with ${l.name}.${hush.line} Press again when you have finished.`);
      },
      onText: (text) => to.onText(text),
      onUnsettled: (text) => to.onWords?.(text),
      onDone(some) {
        close();
        forget();
        set("idle");
        say(some ? "" : "Nothing was heard.");
      },
      onFailed(why) {
        if (!begun) {
          close();
          mine.cancel();
          forget();
          set("idle");
          return pick() ? hearLive(to) : say(why ?? "Nothing here can turn speech into text just now.");
        }
        if (state === "listening") {
          owed = true;
          return say(`Still recording: the words come when you have finished.${hush.line} Press again then.`);
        }
        close();
        set("kept");
        say(`${why ? `${why} ` : ""}The words didn't come. What you said is kept: press Speak to try again.`);
      }
    });
    hearsay = mine;
    endRecording = (now) => now ? close() : finish();
    say(`Listening.${hush.line} Press again when you have finished.`);
    opening.then(
      (m) => {
        if (closed) return m.close();
        mic = m;
        worn?.look();
      },
      () => {
        if (hearsay !== mine) return;
        close();
        mine.cancel();
        forget();
        set("idle");
        say(MIC_REFUSED);
      }
    );
  };
  const voice = {
    add,
    room: null,
    names: [],
    get source() {
      const l = LISTEN_ORDER.flatMap((s) => listeners.filter((x) => x.stays === s))[0];
      return l && (l.stays !== "away" || !pick()) ? { name: l.name, private: l.stays !== "away" } : pick();
    },
    get state() {
      return state;
    },
    toggle(to) {
      if (state === "listening") {
        if (hearsay) return endRecording();
        set("working");
        endRecording();
        to.say("Working out what you said\u2026");
        return hearing?.stop();
      }
      if (state === "working") return;
      if (state === "kept" && hearsay) {
        takeUp(to);
        set("working");
        to.say("Working out what you said\u2026");
        return hearsay.again();
      }
      if (mayHear().length) record(to);
      else hearLive(to);
    },
    warm() {
      for (const l of mayHear()) l.ready(lang).catch(() => {
      });
    },
    cancel() {
      const was = hearing;
      hearing = null;
      hearsay?.cancel();
      const end = endRecording;
      endRecording = () => {
      };
      hearsay = null;
      end(true);
      was?.cancel();
      if (state !== "idle") set("idle");
    },
    subscribe(fn) {
      heard.add(fn);
      return () => heard.delete(fn);
    }
  };
  return voice;
}

// packages/sdk/src/press-pointer.ts
import * as THREE from "three";
var PRESS_POINTER = {
  /** The line, in metres: it begins this far in front of where the hand's ray does, its tip, and has faded out by `ends`. */
  begins: 0,
  ends: 0.28,
  /** Its width at the hand and where it fades out, in metres. */
  width: [5e-3, 15e-4],
  lineAlpha: 0.85,
  /** The dot on a thing to press, in degrees across as the eye sees it at any distance, and its size while the trigger is down. */
  dot: 0.9,
  pressed: 0.65,
  /** It is a see-through disc, so that a word under it can be read, with a small bright middle: how much of it the middle is, and how solid the rest. */
  middle: 0.34,
  veil: 0.26,
  /** On an empty place of a menu, and on the edge of one near by, a plain filled dot: its degrees across, and how clear. */
  quiet: { dot: 0.6, clear: 0.75 },
  /** The way to a menu near by: how clear the line is, of what it is on one. */
  near: 0.4,
  /** Nearer than this, in metres, a finger is at the thing: the dot alone. */
  touching: 0.12,
  /** Seconds to come and go, and to wait after leaving, so an edge doesn't flicker. */
  fade: 0.1,
  hold: 0.1,
  /** Metres a second: faster than this over the ground, nothing in the world shows. */
  moving: 0.6
};
var hits = /* @__PURE__ */ new WeakMap();
var turn = new THREE.Matrix3();
function noteHit(raycaster, hit) {
  let kept = hits.get(raycaster);
  if (!kept) hits.set(raycaster, kept = { point: new THREE.Vector3(), facing: new THREE.Vector3() });
  kept.point.copy(hit.point);
  const toward = raycaster.ray.direction;
  if (hit.face) kept.facing.copy(hit.face.normal).applyMatrix3(turn.getNormalMatrix(hit.object.matrixWorld)).normalize();
  if (!hit.face || !(kept.facing.lengthSq() > 0.5)) kept.facing.copy(toward).negate();
  if (kept.facing.dot(toward) > 0) kept.facing.negate();
}
var lastHit = (raycaster) => hits.get(raycaster) ?? null;
function pointsTo(f) {
  if (f.press.does === "panel") return true;
  if (f.menuOpen || f.quiet || f.speed > PRESS_POINTER.moving) return false;
  if (f.press.does === "mean") return !f.press.walk;
  return f.press.does === "person" || f.press.does === "door" || f.press.does === "gate";
}
function soft(at, shade, index) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(shade, 4));
  g.setIndex(index);
  return g;
}
function lineShape() {
  const { begins, ends, width } = PRESS_POINTER;
  const steps = 10;
  const at = [];
  const shade = [];
  const index = [];
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const half = (width[0] + (width[1] - width[0]) * k) / 2 * (i === 0 ? 0.3 : 1);
    const clear = (1 - k) ** 1.4;
    for (const [x, a] of [[-half, 0], [0, clear], [half, 0]]) {
      at.push(x, 0, begins + (ends - begins) * k);
      shade.push(1, 1, 1, a);
    }
    if (i < steps) for (const j of [i * 3, i * 3 + 1]) index.push(j, j + 1, j + 3, j + 1, j + 4, j + 3);
  }
  return soft(at, shade, index);
}
var quietDot = () => [[0.46, 1, 1], [0.5, 1, 1], [0.52, 0, 0.8], [0.58, 0, 0.7], [0.68, 0, 0]];
var buttonDot = () => {
  const [m, v] = [PRESS_POINTER.middle / 2, PRESS_POINTER.veil];
  return [[m * 0.92, 1, 1], [m, 1, 1], [m * 1.06, 0, 0.7], [m * 1.3, 0, 0.45], [m * 1.5, 1, v], [0.4, 1, v * 0.85], [0.5, 1, v * 0.4], [0.58, 1, 0]];
};
function dotShape(rings) {
  const around = 28;
  const at = [0, 0, 0];
  const shade = [1, 1, 1, 1];
  const index = [];
  rings.forEach(([out, light, solid], r) => {
    for (let i = 0; i < around; i++) {
      const a = i / around * Math.PI * 2;
      at.push(Math.cos(a) * out, Math.sin(a) * out, 0);
      shade.push(light, light, light, solid);
      const [me, next] = [1 + r * around + i, 1 + r * around + (i + 1) % around];
      if (r === 0) index.push(0, me, next);
      else index.push(me - around, me, next, me - around, next, next - around);
    }
  });
  return soft(at, shade, index);
}
function createPressPointer(parent) {
  const material = () => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, side: THREE.DoubleSide, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
  const group = new THREE.Group();
  group.name = "nswp-press-pointer";
  const line = new THREE.Mesh(lineShape(), material());
  const [onButton, onNothing] = [dotShape(buttonDot()), dotShape(quietDot())];
  const dot = new THREE.Mesh(onButton, material());
  line.name = "nswp-press-line";
  dot.name = "nswp-press-dot";
  for (const m of [line, dot]) {
    m.frustumCulled = false;
    m.renderOrder = 40;
    m.raycast = () => {
    };
    group.add(m);
  }
  group.visible = false;
  parent.add(group);
  let shown = 0;
  let left = Infinity;
  let size = PRESS_POINTER.dot;
  let withLine = 1;
  let lineClear = 1;
  let dotClear = 1;
  const eye = new THREE.Vector3();
  const from = new THREE.Vector3();
  const point = new THREE.Vector3();
  const facing = new THREE.Vector3();
  const way = new THREE.Vector3();
  const [x, y, z] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const basis = new THREE.Matrix4();
  const front2 = new THREE.Vector3(0, 0, 1);
  return {
    group,
    update(dt, camera, on) {
      const step = PRESS_POINTER.fade > 0 ? dt / PRESS_POINTER.fade : 1;
      if (on) {
        left = 0;
        from.copy(on.from);
        point.copy(on.hit.point);
        facing.copy(on.hit.facing);
        const quiet = on.says === "empty" || on.says === "near";
        const ease = shown > 0 ? Math.min(1, step) : 1;
        dot.geometry = quiet ? onNothing : onButton;
        size += ((on.down ? PRESS_POINTER.pressed : 1) * (quiet ? PRESS_POINTER.quiet.dot : PRESS_POINTER.dot) - size) * ease;
        dotClear += ((quiet ? PRESS_POINTER.quiet.clear : 1) * (on.clear ?? 1) - dotClear) * ease;
        lineClear += ((on.says === "near" ? PRESS_POINTER.near : 1) * (on.clear ?? 1) - lineClear) * ease;
      } else left += dt;
      shown = Math.min(1, Math.max(0, shown + (left <= PRESS_POINTER.hold ? step : -step)));
      group.visible = shown > 0;
      if (!group.visible) return;
      camera.getWorldPosition(eye);
      const far = z.copy(point).sub(from).length();
      const wants = far > PRESS_POINTER.touching ? 1 : 0;
      withLine += (wants - withLine) * Math.min(1, step);
      if (far > 1e-4) {
        z.divideScalar(far);
        if (on?.along) way.copy(on.along).normalize();
        else if (on) way.set(0, 0, 0);
        if (way.lengthSq() > 0.5) z.copy(way);
        x.crossVectors(z, y.copy(eye).sub(from)).normalize();
        if (x.lengthSq() < 0.5) x.set(1, 0, 0);
        y.crossVectors(z, x);
        line.quaternion.setFromRotationMatrix(basis.makeBasis(x, y, z));
        line.position.copy(from);
        line.scale.set(1, 1, Math.min(1, far * 0.8 / PRESS_POINTER.ends));
      }
      line.material.opacity = PRESS_POINTER.lineAlpha * shown * withLine * lineClear;
      line.visible = line.material.opacity > 0.01;
      dot.material.opacity = shown * dotClear;
      dot.quaternion.setFromUnitVectors(front2, facing);
      dot.position.copy(point).addScaledVector(facing, 2e-3);
      dot.scale.setScalar(2 * eye.distanceTo(point) * Math.tan(THREE.MathUtils.degToRad(size / 2)));
    },
    hide() {
      shown = 0;
      left = Infinity;
      group.visible = false;
    },
    dispose() {
      group.removeFromParent();
      for (const g of [line.geometry, onButton, onNothing]) g.dispose();
      for (const m of [line, dot]) m.material.dispose();
    }
  };
}

// packages/sdk/src/kit-boards.ts
var kitBoards = /* @__PURE__ */ new Set();
function kitBoard(board) {
  kitBoards.add(board);
  return () => void kitBoards.delete(board);
}
var kitBoardsNow = () => kitBoards;
var kitFronts = /* @__PURE__ */ new Set();
function kitFront(front2) {
  kitFronts.add(front2);
  return () => void kitFronts.delete(front2);
}
function onKitFront(raycaster) {
  for (const front2 of kitFronts) if (front2.pick(raycaster)) return true;
  return false;
}

// packages/sdk/src/keyboard-late.ts
import * as THREE2 from "three";

// packages/sdk/src/late.ts
function askAgain(load, from, fetchAt = (address) => import(
  /* @vite-ignore */
  address
)) {
  const written = importedAddress(String(load));
  let failed = 0;
  return async () => {
    try {
      return await (failed && written ? fetchAt(`${new URL(written, from).href}?again=${failed + 1}`) : load());
    } catch (e) {
      failed++;
      throw e;
    }
  };
}
var importedAddress = (text) => /\bimport\(\s*(["'`])([^"'`]+)\1\s*\)/.exec(text)?.[2] ?? null;
var QUIET = {
  /** How often it looks whether the place stands still, in ms. */
  lookMs: 500,
  /** The pictures drawn since the page itself had loaded, and the time it has to have been so, before anything is fetched. */
  frames: 30,
  restMs: 2e3,
  /** From one part to the next, in ms: never two at once. */
  apartMs: 250
};
var quietQueue = [];
var quietBusy = false;
async function runQuiet() {
  if (quietBusy) return;
  quietBusy = true;
  for (let next = quietQueue.shift(); next; next = quietQueue.shift()) {
    try {
      await next();
    } catch {
    }
    await new Promise((ok) => setTimeout(ok, QUIET.apartMs));
  }
  quietBusy = false;
}
function onceQuiet(run, o) {
  if (typeof document === "undefined" || typeof window === "undefined") return () => {
  };
  let off = false;
  let ready = !o.after;
  o.after?.then(() => ready = true, () => ready = true);
  let since = null;
  let timer = null;
  const look = () => {
    timer = null;
    if (off) return;
    const still = ready && document.readyState === "complete" && document.visibilityState !== "hidden" && !starsHeld();
    if (!still) since = null;
    else since ??= { at: performance.now(), frame: o.frames() };
    if (since && performance.now() - since.at >= (o.soon ? 0 : QUIET.restMs) && o.frames() - since.frame >= QUIET.frames) {
      quietQueue.push(() => off ? void 0 : run());
      return void runQuiet();
    }
    timer = setTimeout(look, QUIET.lookMs);
  };
  timer = setTimeout(look, QUIET.lookMs);
  return () => {
    off = true;
    if (timer) clearTimeout(timer);
  };
}

// packages/sdk/src/keyboard-late.ts
var PASTE_SAID = {
  empty: "Nothing to paste: the clipboard is empty.",
  /** The browser refused, and the headset has its own keyboard: handed over to it. */
  toSystem: "This browser keeps its clipboard from the page. Paste with the headset's keyboard, open now.",
  /** The browser refused, and there is no keyboard of the headset's own: `copiedRefused`'s words, for "the words". */
  refused: (inFrame) => copiedRefused("Copy the words", inFrame)
};
var KEYS_LATE = {
  /** Keys that come sooner than this after the press aren't announced: they are the answer themselves. In ms. */
  slowMs: 600,
  /** Asked this long ago and only here now, they don't come up by themselves: somebody may be at something else. In ms. */
  keptMs: 15e3,
  coming: "One moment, the keyboard is loading\u2026",
  failed: "The keyboard didn't load. Press again, or refresh the page.",
  ready: "The keyboard is here now. Press again."
};
var sayOnPage = null;
var takeBack = null;
function setKeysSayOfPage(say, unsay) {
  sayOnPage = say;
  takeBack = unsay ?? null;
}
function createKeyboard(o, load = askAgain(() => import("./shared_UKA3D676.js"), import.meta.url)) {
  const group = new THREE2.Group();
  group.name = "keyboard";
  group.visible = false;
  o.scene.add(group);
  const voice = o.voice ?? createVoice({ session: o.session });
  let keys = null;
  let coming = false;
  let tried = false;
  let gone = false;
  let asked2 = null;
  let live = null;
  let slow;
  let announced = false;
  const hush = () => {
    clearTimeout(slow);
    if (announced) takeBack?.(KEYS_LATE.coming);
    announced = false;
  };
  const drop = () => {
    hush();
    const [was, put] = [asked2, live];
    asked2 = live = null;
    was?.answer(null);
    put?.onClose?.();
  };
  const come = () => {
    if (keys || coming || gone) return;
    coming = tried = true;
    load().then(
      ({ createKeys }) => {
        coming = false;
        hush();
        if (gone) return;
        keys = createKeys({ ...o, voice, group });
        const [was, put] = [asked2, live];
        asked2 = live = null;
        if (put) return keys.live(put);
        if (!was) return;
        if (was.o.on?.there === false) return was.answer(null);
        if (performance.now() - was.at <= KEYS_LATE.keptMs) return void keys.ask(was.o).then(was.answer);
        was.answer(null);
        sayOnPage?.(KEYS_LATE.ready);
      },
      () => {
        coming = false;
        const wanted2 = asked2 || live;
        drop();
        if (wanted2 && !gone) sayOnPage?.(KEYS_LATE.failed);
      }
    );
  };
  const want = () => {
    slow = setTimeout(() => {
      announced = true;
      sayOnPage?.(KEYS_LATE.coming);
    }, KEYS_LATE.slowMs);
    come();
  };
  return {
    group,
    voice,
    get open() {
      return !!keys?.open;
    },
    get isLive() {
      return keys ? keys.isLive : !!live;
    },
    get inMenu() {
      return !!keys?.inMenu;
    },
    live(l) {
      if (keys) return keys.live(l);
      drop();
      live = l;
      want();
    },
    closeLive() {
      if (keys) keys.closeLive();
      else if (live) drop();
    },
    ask(a) {
      if (keys) return keys.ask(a);
      drop();
      return new Promise((answer) => {
        asked2 = { at: performance.now(), o: a, answer };
        want();
      });
    },
    cancel() {
      if (keys) keys.cancel();
      else drop();
    },
    pick: (raycaster) => keys?.pick(raycaster) ?? null,
    aim: (hit, hand) => keys?.aim(hit, hand),
    press: (hit) => keys?.press(hit),
    down: (hit, hand) => !!keys?.down(hit, hand),
    up: (hit, hand) => !!keys?.up(hit, hand),
    drop: (hand) => keys?.drop(hand),
    boards: () => keys?.boards() ?? [],
    pointOf: (hit) => keys?.pointOf(hit) ?? null,
    info: () => keys?.info() ?? { open: false, live: false, title: "", value: "", layer: "letters", shift: "off", ctrl: false, keys: [], voice: voice.state, notice: "" },
    update(t) {
      if (keys) keys.update(t);
      else if (!tried && o.session?.()) come();
    },
    dispose() {
      gone = true;
      drop();
      if (keys) keys.dispose();
      else o.scene.remove(group);
    }
  };
}

export {
  whenSessionGranted,
  offerHeadset,
  HYPERSPACE,
  hyperspaceClock,
  hyperspaceField,
  wrapWhole,
  CROSSING_SIGN,
  HOME_ROW,
  unableToOpen,
  crossingGround,
  drawCrossingSign,
  prefersReducedMotion,
  ARRIVE_SESSION_INIT,
  sessionFeatures,
  sessionInit,
  ARRIVE_CARD,
  arriveImmersive,
  headsetComing,
  takeArrival,
  sayInputSources,
  STARS_TURN,
  starsHeld,
  pauseForStars,
  arrivalTimes,
  heldFront,
  askAgain,
  onceQuiet,
  createRoomMic,
  setSpeakRoomOfPage,
  toPcm16,
  recordVoice,
  computerVoice,
  browserVoice,
  createVoice,
  PRESS_POINTER,
  noteHit,
  lastHit,
  pointsTo,
  createPressPointer,
  kitBoard,
  kitBoardsNow,
  kitFront,
  onKitFront,
  PASTE_SAID,
  setKeysSayOfPage,
  createKeyboard
};
