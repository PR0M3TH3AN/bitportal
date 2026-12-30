// packages/sdk/src/scene-frame.ts
var hooked = /* @__PURE__ */ new WeakMap();
var KEPT_MOST = 64;
function onSceneFrame(scene, run) {
  hookScene(scene, "onBeforeRender", hooked, run);
}
var lasts = /* @__PURE__ */ new WeakMap();
function onSceneFrameLast(scene, run) {
  let runs = lasts.get(scene);
  if (!runs) {
    const list = [];
    runs = list;
    lasts.set(scene, list);
  }
  if (!runs.includes(run)) runs.push(run);
  hookScene(scene, "onBeforeRender", hooked, null);
}
function hookScene(scene, key, lists, run) {
  let runs = lists.get(scene);
  if (!runs) {
    const list = [];
    runs = list;
    lists.set(scene, list);
    const owns = [scene[key]];
    let depth = 0;
    const fire = function(...args) {
      if (depth > 0) {
        const older = owns[owns.length - 1 - depth];
        if (!older) return;
        const was = depth;
        depth = was + 1;
        try {
          older.apply(this, args);
        } finally {
          depth = was;
        }
        return;
      }
      depth = 1;
      try {
        owns[owns.length - 1].apply(this, args);
      } finally {
        depth = 0;
      }
      for (const r of list) r(args[0], scene, args[2]);
      const last = key === "onBeforeRender" ? lasts.get(scene) : void 0;
      if (last) for (const r of last) r(args[0], scene, args[2]);
    };
    Object.defineProperty(scene, key, {
      configurable: true,
      enumerable: true,
      get: () => fire,
      set: (fn) => {
        if (fn === fire) {
          if (owns.length > 1) owns.pop();
          return;
        }
        owns.push(fn);
        if (owns.length > KEPT_MOST) owns.shift();
      }
    });
  }
  if (run && !runs.includes(run)) runs.push(run);
}
var ended = /* @__PURE__ */ new WeakMap();
var drawnOnly = /* @__PURE__ */ new WeakSet();
var sceneFrames = (scene) => ({
  before: [...hooked.get(scene) ?? [], ...lasts.get(scene) ?? []],
  after: (ended.get(scene) ?? []).filter((run) => !drawnOnly.has(run))
});
function onSceneFrameEnd(scene, run) {
  hookScene(scene, "onAfterRender", ended, run);
}
function onSceneDrawn(scene, run) {
  drawnOnly.add(run);
  onSceneFrameEnd(scene, run);
}

// packages/sdk/src/held-view.ts
var HELD_HOLD = {
  across: 0.72,
  down: 0.9,
  depth: 0.38,
  widest: 0.3,
  tallest: 0.62,
  turn: [0.05, 0.07, 0.02]
};
var HELD_HOLD_SHOULDER = {
  across: 0.63,
  down: 0.87,
  depth: 0.37,
  widest: 1,
  tallest: 1,
  turn: [0.01, 0.03, 0],
  past: 0.07
};
var SHOULDER_LONG = 0.6;
var atShoulder = (described) => !!described && (described.size?.[2] ?? 0) >= SHOULDER_LONG && !!(described.aim || described.muzzle);
var heldCounter = (size, aspect = null) => aspect === null ? [0, size.tall + 0.028, 0] : [Math.min(0.23, 0.18 * aspect), size.tall / 2, -0.07];
var HELD_HOLD_TOUCH = {
  across: 0.59,
  down: 0.9,
  depth: 0.38,
  widest: 0.42,
  tallest: 0.38,
  turn: [0.05, 0.07, 0.02]
};
var heldSize = (size) => ({ wide: size[0] ?? 0.2, tall: size[1] ?? 0.3, long: size[2] ?? 0.2 });
function shownSize(size, turn) {
  const [rx, ry, rz] = turn.map(Math.abs);
  const wide = size.wide * Math.cos(ry) + size.long * Math.sin(ry) + size.tall * Math.sin(rz);
  const tall = size.tall * Math.cos(rz) * Math.cos(rx) + size.wide * Math.sin(rz) + size.long * Math.sin(rx);
  return { wide, tall };
}
var nearEnd = (size, turn) => size.long / 2 * Math.cos(turn[1] ?? 0) * Math.cos(turn[0] ?? 0);
function placeInView(view, hold, size) {
  const half = Math.tan(view.fov * Math.PI / 360);
  const shown = shownSize(size, hold.turn);
  const back = nearEnd(size, hold.turn);
  const depth = hold.past !== void 0 ? Math.max(hold.depth, back - hold.past) : Math.max(hold.depth, back + shown.wide / (2 * half * view.aspect * hold.widest), back + shown.tall / (2 * half * hold.tallest));
  return { x: (2 * hold.across - 1) * depth * half * view.aspect, y: (1 - 2 * hold.down) * depth * half, z: -depth, depth };
}
function shareOfView(view, p) {
  const half = Math.tan(view.fov * Math.PI / 360);
  const d = -p.z;
  return { across: (p.x / (d * half * view.aspect) + 1) / 2, down: (1 - p.y / (d * half)) / 2 };
}
var HELD_CLEAR = 8;
var HELD_NUDGE_MOST = 0.06;
var HELD_SMALLEST = 0.6;
function partOnView(view, hold, size, part) {
  const at = placeInView(view, hold, size);
  const [ax, ay, az] = hold.turn;
  let [x, y, z] = part;
  [x, y] = [x * Math.cos(az) - y * Math.sin(az), x * Math.sin(az) + y * Math.cos(az)];
  [x, z] = [x * Math.cos(ay) + z * Math.sin(ay), -x * Math.sin(ay) + z * Math.cos(ay)];
  [y, z] = [y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)];
  return shareOfView(view, { x: at.x + x, y: at.y - size.tall / 2 + y, z: at.z + z });
}
function clearParts(view, hold, size, parts, covers) {
  const { width, height } = view;
  const near = covers.filter((c) => c.w > 0 && c.h > 0 && c.y < height && c.x < width && c.x + c.w > 0);
  if (!near.length || !parts.length || width <= 0 || height <= 0) return hold;
  const covered = (h) => parts.some((p) => {
    const s = partOnView(view, h, size, p);
    const x = s.across * width;
    const y = s.down * height;
    return near.some((c) => x > c.x - HELD_CLEAR && x < c.x + c.w + HELD_CLEAR && y > c.y - HELD_CLEAR && y < c.y + c.h + HELD_CLEAR);
  });
  if (!covered(hold)) return hold;
  const STEPS = 12;
  for (let k = 1; k <= STEPS; k++) {
    const up = { ...hold, down: hold.down - HELD_NUDGE_MOST * k / STEPS };
    if (!covered(up)) return up;
  }
  const lifted = { ...hold, down: hold.down - HELD_NUDGE_MOST };
  const topOf = (h) => Math.min(...parts.map((p) => partOnView(view, h, size, p).down));
  const top = topOf(lifted);
  let smaller = lifted;
  for (let k = 1; k <= 8; k++) {
    const share = 1 - (1 - HELD_SMALLEST) * k / 8;
    smaller = { ...lifted, widest: hold.widest * share, tallest: hold.tallest * share, depth: hold.depth / share };
    for (let i = 0; i < 3; i++) smaller = { ...smaller, down: smaller.down + (top - topOf(smaller)) };
    if (!covered(smaller)) return smaller;
  }
  return smaller;
}

// packages/sdk/src/item-light.ts
import * as THREE from "three";
var heldLitUniforms = {
  nswpAir: { value: new Float32Array(18) },
  nswpAirTurn: { value: new THREE.Matrix3() },
  nswpAirWay: { value: new THREE.Vector3(0, 1, 0) },
  nswpAirGlint: { value: new THREE.Color(0) },
  nswpAirOn: { value: 0 }
};
var heldLitAsked = false;
var HELD_LIT_PARS = `
uniform vec3 nswpAir[6];
uniform mat3 nswpAirTurn;
uniform vec3 nswpAirWay,nswpAirGlint;
uniform float nswpAirOn;
vec3 nswpAirAt(vec3 n){
	vec3 a=n*n;
	return a.x*nswpAir[n.x>0.?0:1]+a.y*nswpAir[n.y>0.?2:3]+a.z*nswpAir[n.z>0.?4:5];
}
`;
var HELD_LIT_MAIN = `
if(nswpAirOn>0.){
	mat3 nswpWorld=transpose(nswpAirTurn)*transpose(mat3(viewMatrix));
	float nswpFacing=saturate(dot(geometryNormal,geometryViewDir));
	vec3 nswpF0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
	vec4 nswpR=roughnessFactor*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
	float nswpA=min(nswpR.x*nswpR.x,exp2(-9.28*nswpFacing))*nswpR.x+nswpR.y;
	vec2 nswpAB=vec2(-1.04,1.04)*nswpA+nswpR.zw;
	vec3 nswpSeen=nswpAirAt(normalize(nswpWorld*reflect(-geometryViewDir,geometryNormal)));
	reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,nswpAirAt(normalize(nswpWorld*geometryNormal))*diffuseColor.rgb*(1.-metalnessFactor),nswpAirOn);
	reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,nswpSeen*(nswpF0*nswpAB.x+nswpAB.y),nswpAirOn);
	vec3 nswpTo=normalize((viewMatrix*vec4(nswpAirWay,0.)).xyz);
	float nswpUp=saturate(dot(geometryNormal,nswpTo));
	if(nswpUp>0.)reflectedLight.directSpecular+=nswpUp*nswpAirOn*PI*nswpAirGlint*BRDF_GGX(nswpTo,geometryViewDir,geometryNormal,material);
}
`;
var heldLitDone = /* @__PURE__ */ new WeakSet();
function takesItemLight(root) {
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      if (heldLitDone.has(m) || !m.isMeshStandardMaterial) continue;
      heldLitDone.add(m);
      const before = m.onBeforeCompile;
      const own = m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey && m.customProgramCacheKey;
      const key = () => own ? own.call(m) : before.toString();
      m.onBeforeCompile = (shader, renderer) => {
        before.call(m, shader, renderer);
        if (!heldLitAsked) return;
        Object.assign(shader.uniforms, heldLitUniforms);
        shader.fragmentShader = shader.fragmentShader.replace("void main() {", `${HELD_LIT_PARS}void main() {`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
${HELD_LIT_MAIN}`);
      };
      m.customProgramCacheKey = () => heldLitAsked ? `${key()}|nswp-item-light` : key();
    }
  });
}
function itemLightNow() {
  if (!heldLitAsked || heldLitUniforms.nswpAirOn.value <= 0) return null;
  return heldLitUniforms.nswpAir.value.reduce((sum, x) => sum + x, 0) / 18;
}
function itemLight() {
  heldLitAsked = true;
  const u = heldLitUniforms;
  return {
    from: u.nswpAir.value,
    turn: u.nswpAirTurn.value,
    way: u.nswpAirWay.value,
    glint: u.nswpAirGlint.value,
    get on() {
      return u.nswpAirOn.value;
    },
    set on(value) {
      u.nswpAirOn.value = value;
    }
  };
}

// packages/sdk/src/paint-health.ts
var HEALTH_WARN = "#ff5d52";
var paintHealth = (g, w, h, o) => {
  const low = o.value <= Math.ceil(o.full / 3);
  const ink = o.down || low ? HEALTH_WARN : o.accent;
  g.fillStyle = "rgba(10,12,16,0.8)";
  g.beginPath();
  g.roundRect(1.5, 1.5, w - 3, h - 3, (h - 3) / 2);
  g.fill();
  g.globalAlpha = 0.5;
  g.strokeStyle = ink;
  g.lineWidth = 2.5;
  g.stroke();
  g.globalAlpha = 1;
  let x0 = h * 0.42;
  if (o.heart !== false) {
    const [cx, cy, r] = [h * 0.56, h * 0.47, h * 0.13];
    g.fillStyle = ink;
    g.beginPath();
    g.arc(cx - r, cy, r, Math.PI, 0);
    g.arc(cx + r, cy, r, Math.PI, 0);
    g.lineTo(cx, cy + r * 2.5);
    g.closePath();
    g.fill();
    x0 = h * 1.02;
  }
  const x1 = w - h * 0.42;
  if (o.down) {
    g.fillStyle = HEALTH_WARN;
    g.font = `600 ${Math.round(h * 0.42)}px system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Tagged out", (x0 + x1) / 2, h / 2 + 1, x1 - x0);
    return;
  }
  const gap = h * 0.11;
  const each = (x1 - x0 - gap * (o.full - 1)) / o.full;
  const [top, tall] = [h * 0.3, h * 0.4];
  for (let i = 0; i < o.full; i++) {
    const x = x0 + i * (each + gap);
    g.fillStyle = "rgba(255,255,255,0.14)";
    g.beginPath();
    g.roundRect(x, top, each, tall, tall / 3);
    g.fill();
    const part = i < o.value ? 1 : i === o.value ? Math.max(0, Math.min(1, o.growing ?? 0)) : 0;
    if (part <= 0) continue;
    g.globalAlpha = i < o.value ? 1 : 0.55;
    g.fillStyle = ink;
    g.beginPath();
    g.roundRect(x, top, Math.max(tall / 2, each * part), tall, tall / 3);
    g.fill();
    g.globalAlpha = 1;
  }
};

// packages/sdk/src/item-box.ts
import { cleanAsk, createRate, ITEM_ASKS } from "@nswp/core";
function runInBox(script, on, opts = {}) {
  if (typeof document === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
    frame.src = opts.url ?? new URL("item-box.html", document.baseURI).href;
    const gates = Object.fromEntries(Object.entries(ITEM_ASKS).map(([name, g]) => [name, createRate(g.burst, g.perSecond)]));
    let running = false;
    let over = false;
    let began = 0;
    let ticking;
    const say = (m) => frame.contentWindow?.postMessage({ nswpItemBox: 1, ...m }, "*");
    const end = (why) => {
      if (over) return;
      over = true;
      const was = running;
      running = false;
      clearInterval(ticking);
      clearTimeout(giveUp);
      removeEventListener("message", heard);
      frame.remove();
      if (was) on.stopped?.(why);
      else resolve(null);
    };
    const run = {
      tell(event, arg) {
        if (running) say({ t: "event", name: event, ...arg === void 0 ? {} : { arg } });
      },
      stop: () => end("asked"),
      get running() {
        return running;
      }
    };
    const heard = (e) => {
      if (e.source !== frame.contentWindow) return;
      const m = e.data;
      if (!m || m.nswpItemBox !== 1) return;
      if (m.t === "ready") say({ t: "run", script });
      else if (m.t === "started" && !running && !over) {
        running = true;
        began = performance.now();
        clearTimeout(giveUp);
        ticking = setInterval(() => run.tell("tick", Math.round(performance.now() - began)), 100);
        resolve(run);
      } else if (m.t === "ask" && running) {
        const ask = cleanAsk(m.name, m.args);
        if (ask && gates[ask.ask].take(performance.now())) on.ask(ask);
      } else if (m.t === "stopped") end(String(m.why ?? "stopped"));
      else if (m.t === "error" && !running) end("failed");
    };
    addEventListener("message", heard);
    const giveUp = setTimeout(() => end("no box"), opts.startMs ?? 5e3);
    frame.addEventListener("error", () => end("no box"));
    document.body.append(frame);
  });
}

export {
  onSceneFrame,
  onSceneFrameLast,
  sceneFrames,
  onSceneFrameEnd,
  onSceneDrawn,
  HELD_HOLD,
  HELD_HOLD_SHOULDER,
  atShoulder,
  heldCounter,
  HELD_HOLD_TOUCH,
  heldSize,
  placeInView,
  HELD_NUDGE_MOST,
  HELD_SMALLEST,
  partOnView,
  clearParts,
  takesItemLight,
  itemLightNow,
  itemLight,
  paintHealth,
  runInBox
};
