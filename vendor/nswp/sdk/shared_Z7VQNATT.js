// packages/sdk/src/docent-view.ts
var docentView = null;
function watchDocentView(renderer, camera) {
  docentView = { renderer, camera };
}
function docentPixelsPerMetre(view = docentView) {
  if (!view) return 0;
  const { renderer, camera } = view;
  const xr = renderer.xr;
  if (xr.isPresenting) {
    const eye = xr.getCamera().cameras[0];
    const layer = xr.getBaseLayer?.();
    const tall2 = layer?.framebufferHeight ?? layer?.textureHeight ?? 0;
    const p2 = eye?.projectionMatrix.elements[5] ?? 0;
    return p2 > 0 && tall2 > 0 ? p2 * tall2 / 2 : 0;
  }
  const p = camera.projectionMatrix?.elements[5] ?? 0;
  const tall = renderer.domElement?.clientHeight ?? 0;
  return p > 0 && tall > 0 ? p * tall / 2 : 0;
}

// packages/sdk/src/alloy.ts
import * as THREE from "three";
var SKY_GLSL = `
vec3 skyGlow(vec3 d, vec3 accent, vec3 ground){
  float h = clamp(d.y, -1.0, 1.0);
  float band = pow(1.0 - abs(h), 9.0);
  float line = pow(1.0 - abs(h), 60.0);
  vec3 up = mix(ground * 0.55, ground * 0.2, smoothstep(0.0, 0.7, h));
  vec3 base = h > 0.0 ? up : ground;
  return base + accent * (band * 0.4 + line * 0.9);
}`;
function createAlloy(accent, opts = {}) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uAccent: { value: new THREE.Color(accent) },
      uGround: { value: new THREE.Color(opts.ground ?? 263947) },
      uTime: { value: 0 },
      uAim: { value: 0 },
      uGloss: { value: opts.gloss ?? 0.5 },
      uSpeed: { value: opts.speed ?? 1 },
      uSheen: { value: opts.sheen ?? 0 },
      uReach: { value: opts.reach ?? 3 },
      uOpacity: { value: 1 }
    },
    vertexShader: `
      attribute vec3 tone; attribute float glow; attribute float flow;
      varying vec3 vWorld; varying vec3 vNormal; varying vec3 vTone; varying float vGlow; varying float vFlow;
      void main(){
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = modelMatrix * instanceMatrix;
        #endif
        vec4 w = m * vec4(position, 1.0);
        vWorld = w.xyz;
        vNormal = normalize(mat3(m) * normal);
        vTone = tone; vGlow = glow; vFlow = flow;
        gl_Position = projectionMatrix * (viewMatrix * w);
      }`,
    fragmentShader: `
      uniform vec3 uAccent; uniform vec3 uGround; uniform float uTime; uniform float uAim; uniform float uGloss; uniform float uSpeed; uniform float uSheen; uniform float uReach; uniform float uOpacity;
      varying vec3 vWorld; varying vec3 vNormal; varying vec3 vTone; varying float vGlow; varying float vFlow;
      ${SKY_GLSL}
      void main(){
        vec3 N = normalize(vNormal);
        vec3 V = normalize(cameraPosition - vWorld);
        float facing = max(dot(N, V), 0.0);
        // Form: a light from above and in front, and more from the sky than from the floor.
        float key = max(dot(N, normalize(vec3(0.35, 0.8, 0.5))), 0.0);
        float dome = 0.5 + 0.5 * N.y;
        vec3 c = vTone * (0.3 + 0.6 * dome + 0.75 * key);
        // The place reflected in it, strongest at a glancing angle, as on real metal.
        float fresnel = pow(1.0 - facing, 4.0);
        vec3 mirror = skyGlow(reflect(-V, N), uAccent, uGround);
        c += mirror * (0.1 + 0.75 * fresnel) * uGloss;
        // A rim of the place's light where the surface turns away.
        c += uAccent * pow(1.0 - facing, 3.0) * 0.16;
        // Colours that shift with the angle, for things meant to be looked at.
        if (uSheen > 0.0) {
          vec3 shift = 0.5 + 0.5 * cos(6.2831 * (facing * 1.2 + vec3(0.0, 0.33, 0.67)) + vWorld.y * 1.5);
          c = mix(c, c + shift * uAccent * 0.8 + shift * 0.1, uSheen * (0.3 + 0.7 * fresnel));
        }
        // Lights: the place's colour, with a brighter pulse travelling along them.
        if (vGlow > 0.001) {
          float run = fract(vFlow / uReach - uTime * 0.22 * uSpeed);
          float pulse = smoothstep(0.8, 1.0, run) + smoothstep(0.1, 0.0, run) * 0.6;
          vec3 light = mix(uAccent, vec3(1.0), 0.06 + 0.5 * pulse + 0.3 * uAim);
          c = mix(c, light * (0.8 + 0.6 * pulse + 0.5 * uAim), vGlow);
        }
        // Distance takes it into the ground's colour.
        float far = length(cameraPosition - vWorld);
        c = mix(c, uGround, smoothstep(55.0, 290.0, far) * (1.0 - vGlow * 0.5));
        gl_FragColor = vec4(c, uOpacity);
        #include <colorspace_fragment>
      }`
  });
  Object.defineProperty(material, "opacity", {
    get: () => material.uniforms.uOpacity.value,
    set: (value) => {
      if (material.uniforms?.uOpacity) material.uniforms.uOpacity.value = value;
    }
  });
  material.tick = (t) => {
    material.uniforms.uTime.value = t;
  };
  material.aim = (amount) => {
    material.uniforms.uAim.value = amount;
  };
  return material;
}

// packages/sdk/src/mesh.ts
import * as THREE2 from "three";
import { hypot3 } from "@nswp/core";
var va = new THREE2.Vector3();
var vb = new THREE2.Vector3();
var vc = new THREE2.Vector3();
var vd = new THREE2.Vector3();
var e1 = new THREE2.Vector3();
var e2 = new THREE2.Vector3();
var nn = new THREE2.Vector3();
var hint = new THREE2.Vector3();
var col = new THREE2.Color();
var MeshBuilder = class {
  positions = [];
  normals = [];
  tones = [];
  glows = [];
  flows = [];
  matrix = new THREE2.Matrix4();
  rotation = new THREE2.Matrix3();
  /** The colour faces take when they don't say. */
  tone = new THREE2.Color(791837);
  /** The colour of this piece's lights, for a material that reads plain vertex colours (see `geometry`). */
  light = new THREE2.Color(16777215);
  colors = [];
  get triangles() {
    return this.positions.length / 9;
  }
  /** Place and turn everything added from now on: a position, and degrees about the vertical. */
  at(position = [0, 0, 0], degrees = 0, scale = 1) {
    this.matrix.makeRotationY(THREE2.MathUtils.degToRad(degrees)).scale(vc.set(scale, scale, scale)).setPosition(position[0], position[1], position[2]);
    this.rotation.setFromMatrix4(this.matrix);
    return this;
  }
  /** Place everything added from now on by any matrix: for a piece that leans or lies on its side. */
  place(matrix) {
    this.matrix.copy(matrix);
    this.rotation.setFromMatrix4(this.matrix);
    return this;
  }
  /** Where a point given in the frame now placed (`at`, `place`) is, in this builder's own coordinates. */
  placedAt(local) {
    const v = new THREE2.Vector3(...local).applyMatrix4(this.matrix);
    return [v.x, v.y, v.z];
  }
  /** Which way the frame now placed faces, in degrees round the vertical: 0 toward +z, 90 toward +x. */
  placedFacing() {
    const e = this.matrix.elements;
    const deg = Math.atan2(e[8], e[10]) * 180 / Math.PI;
    return Math.round((deg % 360 + 360) % 360 * 1e3) / 1e3;
  }
  /** How much the frame now placed is scaled (`at`'s `scale`): a piece's size in metres is its own times this. */
  placedScale() {
    const e = this.matrix.elements;
    return hypot3(e[0], e[1], e[2]);
  }
  /** A flat four-sided face. Pass `out`, roughly which way it faces, and the corners may be given in either order. */
  quad(a, b, c, d, paint = {}, out) {
    const f = paint.flow;
    const fl = Array.isArray(f) ? f : [f ?? 0, f ?? 0, f ?? 0, f ?? 0];
    va.set(...a);
    vb.set(...b);
    vc.set(...c);
    vd.set(...d);
    nn.crossVectors(e1.subVectors(vb, va), e2.subVectors(vd, va));
    if (nn.lengthSq() < 1e-12) nn.crossVectors(e1.subVectors(vc, vb), e2.subVectors(vd, vb));
    let order = [va, vb, vc, va, vc, vd];
    let fo = [fl[0], fl[1], fl[2], fl[0], fl[2], fl[3]];
    if (out && nn.dot(hint.set(...out)) < 0) {
      nn.negate();
      order = [va, vd, vc, va, vc, vb];
      fo = [fl[0], fl[3], fl[2], fl[0], fl[2], fl[1]];
    }
    nn.applyMatrix3(this.rotation).normalize();
    col.set(paint.color ?? this.tone).multiplyScalar(paint.shade ?? 1);
    for (let i = 0; i < 6; i++) {
      const v = e1.copy(order[i]).applyMatrix4(this.matrix);
      this.positions.push(v.x, v.y, v.z);
      this.normals.push(nn.x, nn.y, nn.z);
      this.tones.push(col.r, col.g, col.b);
      this.glows.push(paint.glow ?? 0);
      const g = paint.glow ?? 0;
      this.colors.push(col.r + (this.light.r - col.r) * g, col.g + (this.light.g - col.g) * g, col.b + (this.light.b - col.b) * g);
      this.flows.push(fo[i]);
    }
  }
  tri(a, b, c, paint = {}, out) {
    this.quad(a, b, c, c, paint, out);
  }
  /** A face with a panel pressed into it. Corners in order round the face; `out` is which way it faces. */
  panel(corners, out, o, paint = {}) {
    const [a, b, c, d] = corners.map((p) => new THREE2.Vector3(...p));
    const n = new THREE2.Vector3(...out).normalize();
    const mid = new THREE2.Vector3().add(a).add(b).add(c).add(d).multiplyScalar(0.25);
    const inner = [a, b, c, d].map((p, i, all2) => {
      const next = all2[(i + 1) % 4];
      const prev = all2[(i + 3) % 4];
      return p.clone().add(next.clone().sub(p).setLength(o.margin)).add(prev.clone().sub(p).setLength(o.margin));
    });
    const deep = inner.map((p) => p.clone().addScaledVector(n, -o.depth));
    const arr = (v) => [v.x, v.y, v.z];
    const all = [a, b, c, d];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      this.quad(arr(all[i]), arr(all[j]), arr(inner[j]), arr(inner[i]), paint, out);
      const wallMid = inner[i].clone().add(inner[j]).multiplyScalar(0.5);
      const inward = mid.clone().sub(wallMid);
      this.quad(arr(inner[i]), arr(inner[j]), arr(deep[j]), arr(deep[i]), { ...paint, glow: o.glow ?? 0, shade: (paint.shade ?? 1) * (o.glow ? 1 : 0.6) }, arr(inward));
    }
    this.quad(arr(deep[0]), arr(deep[1]), arr(deep[2]), arr(deep[3]), { ...paint, shade: (paint.shade ?? 1) * 0.55 }, out);
  }
  /** A box with its edges bevelled, and panels pressed into the faces named: "x+ x- y+ y- z+ z-", or "sides". */
  box(size, at, o = {}) {
    const [hx, hy, hz] = [size[0] / 2, size[1] / 2, size[2] / 2];
    const b = Math.min(o.bevel ?? 0, hx * 0.9, hy * 0.9, hz * 0.9);
    const h = [hx, hy, hz];
    const want = (o.panel?.faces ?? "sides").replace("sides", "x+ x- z+ z-").split(/\s+/);
    const point = (axis, s) => {
      const p = [0, 0, 0];
      for (let k = 0; k < 3; k++) p[k] = at[k] + s[k] * (k === axis ? h[k] : h[k] - b);
      return p;
    };
    const signs = [-1, 1];
    for (let axis = 0; axis < 3; axis++) {
      const [u, v] = [(axis + 1) % 3, (axis + 2) % 3];
      for (const s of signs) {
        const corner = (su, sv) => {
          const q = [0, 0, 0];
          q[axis] = s;
          q[u] = su;
          q[v] = sv;
          return point(axis, q);
        };
        const out = [0, 0, 0];
        out[axis] = s;
        const face = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
        const name = `${"xyz"[axis]}${s > 0 ? "+" : "-"}`;
        if (o.panel && want.includes(name) && Math.min(h[u], h[v]) - b > o.panel.margin * 1.2) this.panel(face, out, o.panel, o);
        else this.quad(...face, o, out);
      }
    }
    if (b <= 0) return;
    for (let axis = 0; axis < 3; axis++) {
      const [u, v] = [(axis + 1) % 3, (axis + 2) % 3];
      for (const su of signs)
        for (const sv of signs) {
          const s = (along) => {
            const q = [0, 0, 0];
            q[axis] = along;
            q[u] = su;
            q[v] = sv;
            return q;
          };
          const out = [0, 0, 0];
          out[u] = su;
          out[v] = sv;
          this.quad(point(u, s(-1)), point(u, s(1)), point(v, s(1)), point(v, s(-1)), { ...o, shade: (o.shade ?? 1) * 1.25 }, out);
        }
    }
    for (const sx of signs) for (const sy of signs) for (const sz of signs) this.tri(point(0, [sx, sy, sz]), point(1, [sx, sy, sz]), point(2, [sx, sy, sz]), { ...o, shade: (o.shade ?? 1) * 1.25 }, [sx, sy, sz]);
  }
  /**
   * Sweep a profile along a path. The profile is a closed outline drawn
   * anticlockwise in each frame's own x and y; `paint(i)` colours the side that
   * runs from point i to the next. Open ends are capped.
   */
  sweep(profile, frames, paint = () => ({}), o = {}) {
    const at = (k, i) => {
      const f = frames[k];
      const [u, v] = profile[i % profile.length];
      return [f.p[0] + f.x[0] * u + f.y[0] * v, f.p[1] + f.x[1] * u + f.y[1] * v, f.p[2] + f.x[2] * u + f.y[2] * v];
    };
    const last = o.loop ? frames.length : frames.length - 1;
    for (let k = 0; k < last; k++) {
      const k2 = (k + 1) % frames.length;
      const [t1, t2] = [frames[k].t ?? k, frames[k2].t ?? k + 1];
      for (let i = 0; i < profile.length; i++) {
        const p = paint(i);
        this.quad(at(k, i), at(k, i + 1), at(k2, i + 1), at(k2, i), { ...p, flow: p.flow ?? [t1, t1, t2, t2] });
      }
    }
    if (o.loop || o.caps === false) return;
    for (const [k, dir] of [[0, -1], [frames.length - 1, 1]]) {
      const f = frames[k];
      const tangent = new THREE2.Vector3(...f.x).cross(new THREE2.Vector3(...f.y)).multiplyScalar(dir);
      for (let i = 1; i < profile.length - 1; i++) this.tri(at(k, 0), at(k, i), at(k, i + 1), paint(-1), [tangent.x, tangent.y, tangent.z]);
    }
  }
  /**
   * Turn a profile on a lathe about the vertical through `at`. The profile is
   * [radius, height] pairs from the bottom up. `sides` is how many faces round:
   * 4 makes a square column, 6 a hexagon, 24 a round one. `twist` turns it as it rises.
   * `paint(row, side)` colours each face: `row` counts up the profile, `side` round it.
   */
  lathe(profile, at, sides, paint = () => ({}), o = {}) {
    const top = profile[profile.length - 1][1];
    const ring = (row, s) => {
      const [r, y] = profile[row];
      const a = s / sides * Math.PI * 2 + (o.turn ?? 0) + (o.twist ?? 0) * (top ? y / top : 0);
      return [at[0] + Math.cos(a) * r, at[1] + y, at[2] + Math.sin(a) * r];
    };
    for (let row = 0; row < profile.length - 1; row++) {
      const [r1, y1] = profile[row];
      const [r2, y2] = profile[row + 1];
      for (let s = 0; s < sides; s++) {
        const a = (s + 0.5) / sides * Math.PI * 2 + (o.turn ?? 0);
        const out = [Math.cos(a) * (y2 - y1), -(r2 - r1), Math.sin(a) * (y2 - y1)];
        if (Math.abs(out[0]) + Math.abs(out[1]) + Math.abs(out[2]) < 1e-9) continue;
        const p = paint(row, s);
        this.quad(ring(row, s), ring(row, s + 1), ring(row + 1, s + 1), ring(row + 1, s), { ...p, flow: p.flow ?? [y1, y1, y2, y2] }, out);
      }
    }
  }
  /** A thin lit line lying just proud of a surface: from a to b, `width` wide, on a face that points `out`. */
  line(a, b, width, out, paint = {}) {
    const n = new THREE2.Vector3(...out).normalize();
    const along = new THREE2.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const side = along.clone().cross(n).setLength(width / 2);
    const lift = n.clone().multiplyScalar(4e-3);
    const A = new THREE2.Vector3(...a).add(lift);
    const B = new THREE2.Vector3(...b).add(lift);
    const len = along.length();
    this.quad(
      [A.x - side.x, A.y - side.y, A.z - side.z],
      [B.x - side.x, B.y - side.y, B.z - side.z],
      [B.x + side.x, B.y + side.y, B.z + side.z],
      [A.x + side.x, A.y + side.y, A.z + side.z],
      { glow: 1, ...paint, flow: paint.flow ?? [0, len, len, 0] },
      out
    );
  }
  /** Everything added, as one geometry. */
  geometry() {
    const g = new THREE2.BufferGeometry();
    g.setAttribute("position", new THREE2.Float32BufferAttribute(this.positions, 3));
    g.setAttribute("normal", new THREE2.Float32BufferAttribute(this.normals, 3));
    g.setAttribute("tone", new THREE2.Float32BufferAttribute(this.tones, 3));
    g.setAttribute("glow", new THREE2.Float32BufferAttribute(this.glows, 1));
    g.setAttribute("flow", new THREE2.Float32BufferAttribute(this.flows, 1));
    g.setAttribute("color", new THREE2.Float32BufferAttribute(this.colors, 3));
    g.computeBoundingSphere();
    return g;
  }
  /** Everything added, as one mesh in this material (see alloy.ts). */
  build(material) {
    return new THREE2.Mesh(this.geometry(), material);
  }
};

// packages/sdk/src/skeletons.ts
var SAME_REST = 1e-6;
function sameSkeleton(a, b) {
  if (a === b) return true;
  if (a.bones.length !== b.bones.length || a.boneInverses.length !== b.boneInverses.length) return false;
  for (let i = 0; i < a.bones.length; i++) if (a.bones[i] !== b.bones[i]) return false;
  for (let i = 0; i < a.boneInverses.length; i++) {
    const x = a.boneInverses[i].elements;
    const y = b.boneInverses[i].elements;
    for (let k = 0; k < 16; k++) if (Math.abs(x[k] - y[k]) > SAME_REST) return false;
  }
  return true;
}
function shareSkeletons(root) {
  const kept = [];
  let shared = 0;
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isSkinnedMesh || !mesh.skeleton) return;
    const same = kept.find((s) => sameSkeleton(s, mesh.skeleton));
    if (!same) {
      kept.push(mesh.skeleton);
      return;
    }
    if (same === mesh.skeleton) return;
    mesh.skeleton.dispose();
    mesh.skeleton = same;
    shared++;
  });
  return shared;
}

// packages/sdk/src/held.ts
import * as THREE3 from "three";
import { hypot } from "@nswp/core";
import { howHeld, HELD_CLOSED, HELD_ONE_HAND } from "@nswp/core";
function heldTurn(grip) {
  const p = new THREE3.Vector3(...grip.palm).normalize();
  const f = new THREE3.Vector3(...grip.fingers).projectOnPlane(p);
  if (f.lengthSq() < 1e-9) f.set(0, 0, -1).projectOnPlane(p);
  f.normalize();
  const nodeInThing = new THREE3.Matrix4().makeBasis(p.clone().cross(f), p.clone().negate(), f.clone().negate());
  return new THREE3.Quaternion().setFromRotationMatrix(nodeInThing).invert();
}
function mirroredGrip(grip) {
  const flip = (way) => [-way[0], way[1], way[2]];
  return { ...grip, at: flip(grip.at), palm: flip(grip.palm), fingers: flip(grip.fingers), ...grip.trigger ? { trigger: flip(grip.trigger) } : {} };
}
var inPalmQ = new THREE3.Quaternion();
var inPalmP = new THREE3.Vector3();
var inPalmS = new THREE3.Vector3();
function heldInPalm(thing, palm, grip, o = {}) {
  palm.updateWorldMatrix(true, false);
  palm.matrixWorld.decompose(inPalmP, inPalmQ, inPalmS);
  let turn = inPalmQ.clone().multiply(heldTurn(grip));
  if (o.along && o.along.lengthSq() > 1e-9) {
    const front = new THREE3.Vector3(0, 0, -1).applyQuaternion(turn);
    turn = new THREE3.Quaternion().setFromUnitVectors(front, o.along.clone().normalize()).multiply(turn);
  } else if (o.facing && hypot(o.facing.x, o.facing.z) > 1e-6) {
    turn = new THREE3.Quaternion().setFromAxisAngle(new THREE3.Vector3(0, 1, 0), Math.atan2(-o.facing.x, -o.facing.z));
  }
  const at = inPalmP.clone().sub(new THREE3.Vector3(...grip.at).applyQuaternion(turn));
  thing.quaternion.copy(inPalmQ.clone().invert().multiply(turn));
  thing.position.copy(palm.worldToLocal(at));
  thing.scale.set(1 / inPalmS.x, 1 / inPalmS.y, 1 / inPalmS.z);
}
function holdInHand(thing, palm, how, side, points) {
  const grip = side === "left" ? mirroredGrip(how.grips[0]) : how.grips[0];
  if (thing.parent !== palm) palm.add(thing);
  heldInPalm(thing, palm, grip, points ? how.carry === "aimed" ? { along: points } : { facing: points } : {});
  return grip;
}
function palmOnGrip(side) {
  const palm = new THREE3.Group();
  palm.name = "nswp-palm-on-grip";
  const s = side === "right" ? 1 : -1;
  palm.quaternion.setFromRotationMatrix(new THREE3.Matrix4().makeBasis(new THREE3.Vector3(0, 0, s), new THREE3.Vector3(s, 0, 0), new THREE3.Vector3(0, 1, 0)));
  return palm;
}

// packages/sdk/src/docent-screens.ts
import * as THREE5 from "three";
import { markGrid } from "@nswp/core";

// packages/sdk/src/docent-paint.ts
import * as THREE4 from "three";
var DOCENT_FINISHES = {
  matte: { metalness: 0, roughness: 0.78, clearcoat: 0, clearcoatRoughness: 0.5, sheen: 0 },
  gloss: { metalness: 0, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.04, sheen: 0 },
  sheen: { metalness: 0, roughness: 0.5, clearcoat: 0, clearcoatRoughness: 0.5, sheen: 1 }
};
function docentPaint(look) {
  return { shell: new THREE4.Color(look.color), trim: new THREE4.Color(look.accent), glow: new THREE4.Color(look.light), finish: Object.hasOwn(DOCENT_FINISHES, look.finish) ? look.finish : "gloss" };
}
function inPalette(look, palette) {
  const colours = palette.map((c) => new THREE4.Color(c));
  const near = (hex) => {
    const c = new THREE4.Color(hex);
    let best = colours[0] ?? c;
    let far = Infinity;
    for (const p of colours) {
      const d = (p.r - c.r) ** 2 + (p.g - c.g) ** 2 + (p.b - c.b) ** 2;
      if (d < far) [best, far] = [p, d];
    }
    return `#${best.getHexString()}`;
  };
  return { ...look, color: near(look.color), accent: near(look.accent), light: near(look.light) };
}
var plainPicture = null;
function docentPlainPicture() {
  if (!plainPicture) {
    plainPicture = new THREE4.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    plainPicture.needsUpdate = true;
  }
  return plainPicture;
}
function paintedBody(body, paint) {
  const f = DOCENT_FINISHES[paint.finish];
  const m = new THREE4.MeshPhysicalMaterial({
    map: body.map ?? docentPlainPicture(),
    metalnessMap: body.metalnessMap,
    roughnessMap: body.roughnessMap,
    aoMap: body.aoMap,
    normalMap: body.normalMap,
    emissive: new THREE4.Color(16777215),
    emissiveMap: body.emissiveMap,
    metalness: 1,
    roughness: 1,
    clearcoat: f.clearcoat,
    clearcoatRoughness: f.clearcoatRoughness,
    // A soft fabric-like sheen in a pale of the shell's own colour.
    sheen: f.sheen,
    sheenRoughness: 0.35,
    sheenColor: paint.shell.clone().lerp(new THREE4.Color(16777215), 0.5)
  });
  m.name = "body";
  const u = {
    pShell: { value: paint.shell.clone() },
    pTrim: { value: paint.trim.clone() },
    pGlow: { value: paint.glow.clone() },
    pMetal: { value: f.metalness },
    pRough: { value: f.roughness }
  };
  m.userData.paint = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 pShell, pTrim, pGlow; uniform float pMetal, pRough;").replace(
      "#include <map_fragment>",
      `#include <map_fragment>
int region = int(step(0.5, vMapUv.x)) + 2 * int(step(0.5, vMapUv.y)); // 0 shell, 1 trim, 2 and 3 glow
if (region == 0) diffuseColor.rgb = pShell;
else if (region == 1) diffuseColor.rgb = pTrim;
else diffuseColor.rgb = pGlow * 0.3;`
    ).replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nif (region == 0) metalnessFactor = pMetal; else if (region >= 2) metalnessFactor = 0.0;").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nif (region == 0) roughnessFactor = pRough; else if (region >= 2) roughnessFactor = 0.25;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance = region >= 2 ? pGlow * 0.7 : vec3(0.0);");
  };
  m.customProgramCacheKey = () => "nswp-docent-body";
  return m;
}

// packages/sdk/src/docent-screens.ts
var PERSON_FACES = ["idle", "smile", "happy", "curious", "thoughtful", "wink", "ok", "star"];
var EYE_DOTS = [24, 24];
var CHEST_DOTS = [36, 24];
function ledPanel(material, dots, faceU = 1, rim = null) {
  const u = {
    ledAtlas: { value: null },
    ledGrid: { value: new THREE5.Vector2(dots[0], dots[1]) },
    ledCols: { value: 1 },
    ledTile: { value: 0 },
    ledFaceU: { value: faceU },
    ledRim: { value: rim ? rim.clone() : new THREE5.Color(0, 0, 0) },
    ledRimOn: { value: rim ? 1 : 0 }
  };
  material.userData.led = u;
  material.map ??= docentPlainPicture();
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <common>",
      `#include <common>
uniform sampler2D ledAtlas; uniform vec2 ledGrid; uniform float ledCols, ledTile, ledFaceU, ledRimOn; uniform vec3 ledRim;
vec4 ledTexel(vec2 cell) {
  vec2 t = vec2(mod(ledTile, ledCols), floor(ledTile / ledCols));
  vec2 uv = (t + (cell + 0.5) / ledGrid) / vec2(ledCols);
  return texture2D(ledAtlas, uv);
}`
    ).replace(
      "#include <emissivemap_fragment>",
      `vec2 fuv = vec2(vMapUv.x / ledFaceU, vMapUv.y);
if (fuv.x <= 1.0) {
  vec2 p = fuv * ledGrid;
  vec2 cell = floor(p);
  vec4 c = ledTexel(cell);
  float dot_ = 1.0 - smoothstep(0.36, 0.48, length(fract(p) - 0.5));
  vec3 led = c.rgb * c.a * (0.25 + 0.75 * dot_);
  diffuseColor.rgb = led * 0.35;
  totalEmissiveRadiance = led * dot_ * 1.6;
} else {
  diffuseColor.rgb = mix(vec3(0.05), ledRim, ledRimOn);
  totalEmissiveRadiance = ledRim * ledRimOn * 1.2;
}`
    );
  };
  material.customProgramCacheKey = () => "nswp-docent-led";
  const show = (texture, columns, tile) => {
    const first = u.ledAtlas.value === null;
    u.ledAtlas.value = texture;
    u.ledCols.value = columns;
    u.ledTile.value = tile;
    if (first) material.needsUpdate = true;
  };
  return {
    tile: (atlas, columns, tile) => show(atlas, columns, tile),
    picture: (texture) => show(texture, 1, 0)
  };
}
function dotsTexture(canvas) {
  const t = new THREE5.CanvasTexture(canvas);
  t.magFilter = t.minFilter = THREE5.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE5.SRGBColorSpace;
  t.flipY = false;
  return t;
}
function personFace(mark) {
  const n = Number.parseInt(mark, 16);
  return PERSON_FACES[(Number.isFinite(n) ? n : 0) % PERSON_FACES.length];
}
function drawMark(g, mark, colour, x, y, cell) {
  g.fillStyle = colour;
  markGrid(mark).forEach((row, r) => row.forEach((on, c) => on && g.fillRect(x + c * cell, y + r * cell, cell, cell)));
}
function chestPicture(mark, light, banner, designation = "") {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = CHEST_DOTS;
  const g = canvas.getContext("2d");
  g.fillStyle = "#0a0f15";
  g.fillRect(0, 0, canvas.width, canvas.height);
  if (designation) {
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `20px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    g.fillText(designation, canvas.width / 2, canvas.height / 2 + 1);
  } else if (banner) {
    g.drawImage(banner, 0, 0, canvas.width, canvas.height);
    g.fillStyle = "#0a0f15";
    g.fillRect(canvas.width - 7, canvas.height - 7, 7, 7);
    drawMark(g, mark, light, canvas.width - 6, canvas.height - 6, 1);
  } else drawMark(g, mark, light, (canvas.width - 20) / 2, (canvas.height - 20) / 2, 4);
  return canvas;
}
var atlases = /* @__PURE__ */ new Map();
function faceAtlas(at) {
  let got = atlases.get(at);
  if (!got) {
    got = Promise.all([
      fetch(`${at}docent-faces.json`, { credentials: "omit" }).then((r) => r.ok ? r.json() : null),
      new THREE5.TextureLoader().loadAsync(`${at}docent-faces.png`)
    ]).then(([data, texture]) => {
      const faces = data?.faces;
      if (!faces) return null;
      texture.magFilter = texture.minFilter = THREE5.NearestFilter;
      texture.generateMipmaps = false;
      texture.colorSpace = THREE5.SRGBColorSpace;
      texture.flipY = false;
      const first = Object.fromEntries(Object.entries(faces).flatMap(([name, f]) => typeof f.tiles?.[0] === "number" ? [[name, f.tiles[0]]] : []));
      return { texture, columns: data.columns ?? 16, first };
    }).catch(() => null);
    atlases.set(at, got);
  }
  return got;
}
function emojiDots(emoji, dots = EYE_DOTS) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = dots;
  const g = canvas.getContext("2d");
  if (!g) return null;
  g.fillStyle = "#0a0f15";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `${Math.round(dots[1] * (20 / 24))}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
  g.fillText(emoji, canvas.width / 2, canvas.height / 2 + 1);
  return canvas;
}

// packages/sdk/src/docent.ts
import * as THREE8 from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";

// packages/sdk/src/docent-far.ts
import * as THREE6 from "three";
var PARTS = { body: 0, eye: 1, screen: 2 };
var LED = (p) => `uniform sampler2D ${p}Atlas; uniform vec2 ${p}Grid; uniform float ${p}Cols, ${p}Tile, ${p}FaceU, ${p}RimOn, ${p}Rough, ${p}Metal; uniform vec3 ${p}Rim;`;
var LED_CALL = (p) => `ledAt(vMapUv, ${p}Atlas, ${p}Grid, ${p}Cols, ${p}Tile, ${p}FaceU, ${p}RimOn, ${p}Rim, ledDiffuse, ledEmit)`;
function farDocentMaterial(body, eye, screen) {
  const paint = body.userData.paint;
  const eyeLed = eye.userData.led;
  const screenLed = screen.userData.led;
  if (!paint || !eyeLed || !screenLed) return null;
  const m = body.clone();
  m.userData = {};
  m.name = "one";
  const own = (p, led, of) => ({
    [`${p}Atlas`]: led.ledAtlas,
    [`${p}Grid`]: led.ledGrid,
    [`${p}Cols`]: led.ledCols,
    [`${p}Tile`]: led.ledTile,
    [`${p}FaceU`]: led.ledFaceU,
    [`${p}Rim`]: led.ledRim,
    [`${p}RimOn`]: led.ledRimOn,
    [`${p}Rough`]: { value: of.roughness },
    [`${p}Metal`]: { value: of.metalness }
  });
  const uniforms = { ...paint, ...own("e", eyeLed, eye), ...own("c", screenLed, screen) };
  m.userData.uniforms = uniforms;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float part;\nvarying float vPart;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPart = part;");
    s.fragmentShader = s.fragmentShader.replace(
      "#include <common>",
      `#include <common>
varying float vPart;
uniform vec3 pShell, pTrim, pGlow; uniform float pMetal, pRough;
${LED("e")}
${LED("c")}
void ledAt(vec2 muv, sampler2D atlas, vec2 grid, float cols, float tile, float faceU, float rimOn, vec3 rim, out vec3 diffuse, out vec3 emit) {
  vec2 fuv = vec2(muv.x / faceU, muv.y);
  if (fuv.x <= 1.0) {
    vec2 p = fuv * grid;
    vec2 cell = floor(p);
    vec2 t = vec2(mod(tile, cols), floor(tile / cols));
    vec4 c = texture2D(atlas, (t + (cell + 0.5) / grid) / vec2(cols));
    float dot_ = 1.0 - smoothstep(0.36, 0.48, length(fract(p) - 0.5));
    vec3 led = c.rgb * c.a * (0.25 + 0.75 * dot_);
    diffuse = led * 0.35;
    emit = led * dot_ * 1.6;
  } else {
    diffuse = mix(vec3(0.05), rim, rimOn);
    emit = rim * rimOn * 1.2;
  }
}`
    ).replace(
      "#include <map_fragment>",
      `#include <map_fragment>
int region = int(step(0.5, vMapUv.x)) + 2 * int(step(0.5, vMapUv.y)); // 0 shell, 1 trim, 2 and 3 glow
if (region == 0) diffuseColor.rgb = pShell;
else if (region == 1) diffuseColor.rgb = pTrim;
else diffuseColor.rgb = pGlow * 0.3;`
    ).replace(
      "#include <metalnessmap_fragment>",
      "#include <metalnessmap_fragment>\nif (vPart > 1.5) metalnessFactor = cMetal; else if (vPart > 0.5) metalnessFactor = eMetal; else if (region == 0) metalnessFactor = pMetal; else if (region >= 2) metalnessFactor = 0.0;"
    ).replace(
      "#include <roughnessmap_fragment>",
      "#include <roughnessmap_fragment>\nif (vPart > 1.5) roughnessFactor = cRough; else if (vPart > 0.5) roughnessFactor = eRough; else if (region == 0) roughnessFactor = pRough; else if (region >= 2) roughnessFactor = 0.25;"
    ).replace("#include <normal_fragment_maps>", "if (vPart < 0.5) {\n#include <normal_fragment_maps>\n}").replace("#include <aomap_fragment>", "if (vPart < 0.5) {\n#include <aomap_fragment>\n}").replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
vec3 ledDiffuse = diffuseColor.rgb;
vec3 ledEmit = vec3(0.0);
if (vPart > 1.5) { ${LED_CALL("c")}; diffuseColor.rgb = ledDiffuse; totalEmissiveRadiance = ledEmit; }
else if (vPart > 0.5) { ${LED_CALL("e")}; diffuseColor.rgb = ledDiffuse; totalEmissiveRadiance = ledEmit; }
else totalEmissiveRadiance = region >= 2 ? pGlow * 0.7 : vec3(0.0);`
    ).replace(
      "#include <lights_physical_fragment>",
      `#include <lights_physical_fragment>
if (vPart > 0.5) {
#ifdef USE_CLEARCOAT
  material.clearcoat = 0.0;
#endif
#ifdef USE_SHEEN
  material.sheenColor = vec3(0.0);
#endif
}`
    );
  };
  m.customProgramCacheKey = () => "nswp-docent-one";
  return m;
}
function oneFarMesh(level, material) {
  const partOf = (o) => PARTS[o.material.name];
  const parts = level.children.filter((o) => {
    const m = o.material;
    return !!o.isSkinnedMesh && !Array.isArray(m) && m.name in PARTS;
  }).sort((a, b) => partOf(a) - partOf(b));
  if (parts.length !== 3) return null;
  const first = parts[0];
  if (!parts.every((p) => p.skeleton === first.skeleton && p.bindMatrix.equals(first.bindMatrix) && p.matrix.equals(first.matrix) && p.geometry.index)) return null;
  const names = ["position", "normal", "uv", "skinIndex", "skinWeight"];
  if (!parts.every((p) => names.every((n) => p.geometry.attributes[n]))) return null;
  const geometry = farGeometry(parts, names);
  const mesh = new THREE6.SkinnedMesh(geometry, material);
  mesh.name = `${level.name}-one`;
  mesh.position.copy(first.position);
  mesh.quaternion.copy(first.quaternion);
  mesh.scale.copy(first.scale);
  mesh.frustumCulled = first.frustumCulled;
  mesh.userData = { ...first.userData };
  mesh.bind(first.skeleton, first.bindMatrix);
  for (const p of parts) p.removeFromParent();
  level.add(mesh);
  return mesh;
}
var farShapes = /* @__PURE__ */ new WeakMap();
function farGeometry(parts, names) {
  const first = parts[0];
  const made = farShapes.get(first.geometry);
  if (made) return made;
  let vertices = 0;
  let indices = 0;
  for (const p of parts) {
    vertices += p.geometry.attributes.position.count;
    indices += p.geometry.index.count;
  }
  const geometry = new THREE6.BufferGeometry();
  for (const n of names) {
    const a0 = first.geometry.attributes[n];
    const Out = a0.array.constructor;
    const out = new Out(vertices * a0.itemSize);
    let at2 = 0;
    for (const p of parts) {
      const a = p.geometry.attributes[n];
      for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) out[(at2 + i) * a.itemSize + c] = a.getComponent(i, c);
      at2 += a.count;
    }
    geometry.setAttribute(n, new THREE6.BufferAttribute(out, a0.itemSize, a0.normalized));
  }
  const part = new Float32Array(vertices);
  const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  let at = 0;
  let ai = 0;
  for (const p of parts) {
    const n = p.geometry.attributes.position.count;
    part.fill(PARTS[p.material.name], at, at + n);
    const idx = p.geometry.index;
    for (let i = 0; i < idx.count; i++) index[ai + i] = idx.getX(i) + at;
    at += n;
    ai += idx.count;
  }
  geometry.setAttribute("part", new THREE6.BufferAttribute(part, 1));
  geometry.setIndex(new THREE6.BufferAttribute(index, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  farShapes.set(first.geometry, geometry);
  return geometry;
}
function accessoryInOneDraw(levels, accessory) {
  const meshes = [];
  accessory.traverse((o) => {
    const m = o;
    if (m.isMesh) meshes.push(m);
  });
  const fits = (m) => !m.isSkinnedMesh && !Array.isArray(m.material) && m.material.name === "body" && !!m.geometry.index && ["position", "normal", "uv"].every((n) => m.geometry.attributes[n]);
  if (!meshes.length || !meshes.every(fits) || !levels.length) return null;
  accessory.updateWorldMatrix(true, true);
  const views = [];
  for (const level of levels) {
    if (level.bindMode !== THREE6.AttachedBindMode || !level.geometry.index || !level.geometry.attributes.part) return null;
    let bone = accessory;
    while (bone && !level.skeleton.bones.includes(bone)) bone = bone.parent;
    if (!bone) return null;
    const b = level.skeleton.bones.indexOf(bone);
    const shape = withAccessory(level, accessory.name, meshes, bone, b);
    const view = new THREE6.BufferGeometry();
    for (const [n, a] of Object.entries(shape.geometry.attributes)) view.setAttribute(n, a);
    view.setIndex(shape.geometry.index);
    view.boundingBox = shape.geometry.boundingBox;
    view.boundingSphere = shape.geometry.boundingSphere;
    views.push({ view, body: shape.body, all: shape.geometry.index.count });
  }
  levels.forEach((level, i) => level.geometry = views[i].view);
  let node = accessory;
  if (accessory.isMesh && accessory.parent) {
    node = new THREE6.Object3D();
    node.name = accessory.name;
    node.position.copy(accessory.position);
    node.quaternion.copy(accessory.quaternion);
    node.scale.copy(accessory.scale);
    node.visible = accessory.visible;
    const parent = accessory.parent;
    parent.children.splice(parent.children.indexOf(accessory), 1, node);
    node.parent = parent;
    accessory.parent = null;
    accessory.position.set(0, 0, 0);
    accessory.quaternion.identity();
    accessory.scale.set(1, 1, 1);
    accessory.name = `${node.name}-shape`;
    node.add(accessory);
    node.updateMatrixWorld(true);
  }
  for (const m of meshes) m.visible = false;
  return {
    node,
    show: (shown) => {
      for (const v of views) v.view.setDrawRange(0, shown ? v.all : v.body);
    }
  };
}
var withAccessories = /* @__PURE__ */ new WeakMap();
function withAccessory(level, name, meshes, bone, b) {
  const one = level.geometry;
  let made = withAccessories.get(one);
  if (!made) withAccessories.set(one, made = /* @__PURE__ */ new Map());
  const had = made.get(name);
  if (had) return had;
  const toBone = new THREE6.Matrix4().copy(bone.matrixWorld).invert();
  const into = new THREE6.Matrix4().copy(level.bindMatrix).invert().multiply(new THREE6.Matrix4().copy(level.skeleton.boneInverses[b]).invert());
  const body = one.attributes.position.count;
  const added = meshes.reduce((n, m) => n + m.geometry.attributes.position.count, 0);
  const geometry = new THREE6.BufferGeometry();
  for (const [n, a] of Object.entries(one.attributes)) {
    const Out = a.array.constructor;
    const out = new Out((body + added) * a.itemSize);
    out.set(a.array);
    geometry.setAttribute(n, new THREE6.BufferAttribute(out, a.itemSize, a.normalized));
  }
  const at = new THREE6.Matrix4();
  const turn = new THREE6.Matrix3();
  const v = new THREE6.Vector3();
  let k = body;
  const indices = [];
  for (const m of meshes) {
    at.multiplyMatrices(toBone, m.matrixWorld).premultiply(into);
    turn.getNormalMatrix(at);
    const g = m.geometry;
    const n = g.attributes.position.count;
    const set = (attr, i, ...c) => c.forEach((x, j) => geometry.attributes[attr].setComponent(k + i, j, x));
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(at);
      set("position", i, v.x, v.y, v.z);
      v.fromBufferAttribute(g.attributes.normal, i).applyMatrix3(turn).normalize();
      set("normal", i, v.x, v.y, v.z);
      const uv = g.attributes.uv;
      set("uv", i, uv.getX(i), uv.getY(i));
      set("skinIndex", i, b, 0, 0, 0);
      set("skinWeight", i, 1, 0, 0, 0);
      set("part", i, PARTS.body);
    }
    for (let i = 0; i < g.index.count; i++) indices.push(g.index.getX(i) + k);
    k += n;
  }
  const oneIndex = one.index;
  const all = oneIndex.count + indices.length;
  const index = body + added > 65535 ? new Uint32Array(all) : new Uint16Array(all);
  index.set(oneIndex.array);
  index.set(indices, oneIndex.count);
  geometry.setIndex(new THREE6.BufferAttribute(index, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const shape = { geometry, body: oneIndex.count };
  made.set(name, shape);
  return shape;
}

// packages/sdk/src/docent.ts
import { hypot as hypot4, emojiOnly, generatedLook } from "@nswp/core";

// packages/sdk/src/docent-walk.ts
import * as THREE7 from "three";
import { hypot as hypot2, hypot3 as hypot32 } from "@nswp/core";
var NECK = { turn: 80, up: 45, down: 60 };
var WALK_STANDING = 0.995;
var WALK_BOB = 0.018;
var vAdd = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
var vSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
var vMul = (a, k) => ({ x: a.x * k, y: a.y * k, z: a.z * k });
var vLen = (a) => hypot32(a.x, a.y, a.z);
var vMix = (a, b, t) => vAdd(a, vMul(vSub(b, a), t));
var walkClamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
var walkSmooth = (lo, hi, v) => {
  const t = walkClamp((v - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
function twoBone(root, end, upper, lower, bendsToward) {
  const reach = upper + lower - 1e-4;
  const least = Math.abs(upper - lower) + 1e-4;
  let to = vSub(end, root);
  const far = vLen(to);
  let short = 0;
  let d = far;
  if (far > reach) {
    short = far - reach;
    d = reach;
  } else if (far < least) d = least;
  to = far > 1e-6 ? vMul(to, d / far) : { x: 0, y: -d, z: 0 };
  const at = vAdd(root, to);
  const along = (upper * upper - lower * lower + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  const dir = vMul(to, 1 / d);
  const dot = bendsToward.x * dir.x + bendsToward.y * dir.y + bendsToward.z * dir.z;
  let bend = vSub(bendsToward, vMul(dir, dot));
  const bendLen = vLen(bend);
  bend = bendLen > 1e-6 ? vMul(bend, 1 / bendLen) : { x: 0, y: 0, z: 1 };
  return { mid: vAdd(vAdd(root, vMul(dir, along)), vMul(bend, out)), end: at, short };
}
function gaitAt(speed, legLength) {
  const scale = Math.sqrt(0.92 / legLength);
  const frequency = (0.7 + 0.4 * speed) * scale;
  const duty = walkClamp(0.62 - 0.24 * walkSmooth(1.6, 3, speed * scale * scale), 0.3, 0.75);
  return { frequency, duty, travel: speed * duty / frequency };
}
var Walker = class {
  shape;
  /** Steps taken since the start: for tests. */
  steps = 0;
  position;
  heading;
  velocity = { x: 0, y: 0, z: 0 };
  phase = 0;
  height;
  legs;
  /** How fast the hips swing round as the body turns, in metres a second. */
  spin = 0;
  armSwing = [0, 0];
  armReach = 0;
  leanNow = 0;
  last = null;
  constructor(at, heading, shape) {
    this.shape = shape;
    this.position = { x: at.x, y: 0, z: at.z };
    this.heading = heading;
    this.height = this.standing;
    const leg = (side, offset) => {
      const home = this.homeOf(side);
      return { side, offset, planted: true, at: home, from: { ...home }, swing: 0 };
    };
    this.legs = [leg(-1, 0), leg(1, 0.5)];
  }
  get reach() {
    return this.shape.thigh + this.shape.shin;
  }
  /** The height of the hips, standing: a little short of straight. */
  get standing() {
    return this.reach * WALK_STANDING;
  }
  get forward() {
    return { x: Math.sin(this.heading), y: 0, z: Math.cos(this.heading) };
  }
  /** To the body's left (+x when it faces +z, as the model's axes are). */
  get left() {
    return { x: Math.cos(this.heading), y: 0, z: -Math.sin(this.heading) };
  }
  homeOf(side) {
    return vAdd(this.position, vMul(this.left, side * this.shape.hipWidth));
  }
  get speed() {
    return hypot2(this.velocity.x, this.velocity.z);
  }
  /** Whether both feet are on the ground under their hips: standing still. */
  get settled() {
    return this.legs.every((l) => {
      const home = this.homeOf(l.side);
      return l.planted && hypot2(l.at.x - home.x, l.at.z - home.z) <= 0.07;
    });
  }
  /** The body is here now, facing this way: where its legs are, `dt` seconds on. */
  follow(at, heading, dt) {
    if (dt > 0) {
      const now = { x: (at.x - this.position.x) / dt, y: 0, z: (at.z - this.position.z) / dt };
      this.velocity = vMix(this.velocity, now, walkClamp(dt / 0.12, 0, 1));
      const turned = Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading));
      const spin = Math.min(1.4, Math.abs(turned) / dt * this.shape.hipWidth);
      this.spin += (spin - this.spin) * walkClamp(dt / 0.12, 0, 1);
    }
    this.position = { x: at.x, y: 0, z: at.z };
    this.heading = heading;
    const speed = Math.max(this.speed, this.spin);
    const moving = speed > 0.08;
    const gait = gaitAt(speed, this.reach);
    if (moving) this.phase = (this.phase + gait.frequency * dt) % 1;
    const half = gait.travel / 2;
    const reachable = Math.sqrt(Math.max(0.01, this.reach ** 2 - half ** 2));
    const want = moving ? Math.min(this.standing, reachable * 0.95 - WALK_BOB) : this.standing;
    this.height += (want - this.height) * walkClamp(dt / 0.15, 0, 1);
    const swingTime = moving ? (1 - gait.duty) / gait.frequency : 0.28;
    const outOfReach = Math.sqrt(Math.max(0, (this.reach * 0.98) ** 2 - (this.height + WALK_BOB) ** 2)) - 0.05;
    for (const leg of this.legs) {
      const home = this.homeOf(leg.side);
      const other = this.legs.find((l) => l !== leg);
      let local = (this.phase + leg.offset) % 1;
      if (moving) {
        if (leg.planted && other.planted && local < gait.duty && hypot2(leg.at.x - home.x, leg.at.z - home.z) > Math.min(half + 0.12, outOfReach)) {
          this.phase = (gait.duty - leg.offset + 1) % 1;
          local = gait.duty;
        }
        const onGround = local < gait.duty;
        if (leg.planted && !onGround) this.lift(leg);
        if (!leg.planted) {
          leg.swing = onGround ? 1 : (local - gait.duty) / (1 - gait.duty);
          const left = (1 - leg.swing) * swingTime;
          const direction = vMul(this.velocity, 1 / Math.max(speed, 1e-6));
          const target = vAdd(vAdd(home, vMul(this.velocity, left)), vMul(direction, half));
          if (onGround) this.plant(leg, target);
          else leg.at = this.arc(leg.from, target, leg.swing);
        }
      } else if (leg.planted) {
        if (hypot2(leg.at.x - home.x, leg.at.z - home.z) > 0.06 && other.planted) this.lift(leg);
      } else {
        leg.swing = Math.min(1, leg.swing + dt / swingTime);
        if (leg.swing >= 1) this.plant(leg, home);
        else leg.at = this.arc(leg.from, home, leg.swing);
      }
    }
    const bob = moving ? Math.cos(this.phase * 4 * Math.PI) * WALK_BOB * Math.min(1, speed) : 0;
    const sway = moving ? Math.sin(this.phase * 2 * Math.PI) * 0.02 : 0;
    const pelvis = vAdd({ x: this.position.x, y: this.height + bob, z: this.position.z }, vMul(this.left, sway));
    const legs = this.legs.map((leg) => {
      const hip = vAdd(pelvis, vMul(this.left, leg.side * this.shape.hipWidth));
      const solved = twoBone(hip, leg.at, this.shape.thigh, this.shape.shin, this.forward);
      return { hip, knee: solved.mid, foot: solved.end, planted: leg.planted };
    });
    this.swingArms(moving, speed, gait.duty, dt);
    this.leanNow += ((moving ? Math.min(0.14, 0.035 * speed) : 0) - this.leanNow) * walkClamp(dt / 0.12, 0, 1);
    this.last = { pelvis, heading: this.heading, lean: this.leanNow, legs };
    return this.last;
  }
  /** Each arm swings against the leg on its own side: forward as that foot is behind, back as it is ahead. */
  swingArms(moving, speed, duty, dt) {
    if (dt <= 0) return;
    const reach = Math.max(0, Math.min(0.7, moving ? 0.2 + 0.12 * speed : 0));
    this.armReach += (reach - this.armReach) * walkClamp(dt / 0.25, 0, 1);
    this.legs.forEach((leg, i) => {
      const local = (this.phase + leg.offset) % 1;
      const want = -this.armReach * Math.cos(2 * Math.PI * (local - (duty - 0.5) / 2));
      this.armSwing[i] += (want - this.armSwing[i]) * walkClamp(dt / 0.05, 0, 1);
    });
  }
  /**
   * Where the arms are, for the last pose, right then left: hanging from the shoulders and swung forward or back,
   * the elbow bending a little more as the arm comes forward and never backward.
   */
  arms(shape) {
    const pose = this.last;
    if (!pose) return [];
    const forward = this.forward;
    const way = (a) => ({ x: forward.x * Math.sin(a), y: -Math.cos(a), z: forward.z * Math.sin(a) });
    return this.legs.map((leg, i) => {
      const swing = this.armSwing[i];
      const shoulder = vAdd(
        vAdd(pose.pelvis, { x: forward.x * Math.sin(pose.lean) * shape.shoulderHeight, y: shape.shoulderHeight * Math.cos(pose.lean), z: forward.z * Math.sin(pose.lean) * shape.shoulderHeight }),
        vMul(this.left, leg.side * shape.shoulderWidth)
      );
      const bend = 0.12 + 0.6 * Math.max(0, swing);
      const elbow = vAdd(shoulder, vMul(way(swing), shape.upper));
      const hand = vAdd(elbow, vMul(way(swing + bend), shape.fore));
      return { shoulder, elbow, hand, swing };
    });
  }
  lift(leg) {
    leg.planted = false;
    leg.from = { ...leg.at };
    leg.swing = 0;
  }
  plant(leg, at) {
    leg.planted = true;
    leg.at = { x: at.x, y: 0, z: at.z };
    leg.swing = 0;
    this.steps++;
  }
  /** Through the air from one spot to another: slow off the ground, slow onto it. */
  arc(from, to, t) {
    const at = vMix(from, to, t * t * (3 - 2 * t));
    return { x: at.x, y: Math.sin(Math.PI * t) * this.shape.lift, z: at.z };
  }
};
function torsoAt(p, t) {
  const sl = t.slices;
  if (!sl?.length) {
    if (p.y < t.minY || p.y > t.maxY) return null;
    return { a: t.halfX, b: t.halfZ };
  }
  if (p.y < sl[0].y || p.y > sl[sl.length - 1].y) return null;
  let i = 0;
  while (i < sl.length - 2 && sl[i + 1].y < p.y) i++;
  const lo = sl[i];
  const hi = sl[Math.min(i + 1, sl.length - 1)];
  const k = hi.y > lo.y ? (p.y - lo.y) / (hi.y - lo.y) : 0;
  const mix = (x, y) => x + (y - x) * k;
  return { a: mix(lo.halfX, hi.halfX), b: p.z >= 0 ? mix(lo.front, hi.front) : mix(lo.back, hi.back) };
}
var LIMB_DEG = Math.PI / 180;
var MOST_BEND = 150 * LIMB_DEG;
var limbA = new THREE7.Vector3();
var limbB = new THREE7.Vector3();
var limbC = new THREE7.Vector3();
function limbAtLength(from, p, length) {
  limbA.subVectors(p, from);
  if (limbA.lengthSq() < 1e-12) limbA.set(0, -1, 0);
  p.copy(from).addScaledVector(limbA.normalize(), length);
}
function insideTorso(p, t, gap = 0.03) {
  const at = torsoAt(p, t);
  if (!at) return false;
  return (p.x / (at.a + gap)) ** 2 + (p.z / (at.b + gap)) ** 2 < 1;
}
function outOfTorsoAt(p, side, t, gap = 0.03) {
  if (!insideTorso(p, t, gap)) return false;
  const at = torsoAt(p, t);
  const a = at.a + gap;
  const b = at.b + gap;
  if (Math.abs(p.x) < 1e-6 && Math.abs(p.z) < 1e-6) p.x = side * 1e-3;
  const k = 1 / Math.sqrt((p.x / a) ** 2 + (p.z / b) ** 2);
  p.x *= k * 1.001;
  p.z *= k * 1.001;
  return true;
}
function reElbow(shoulder, elbow, hand, upper, fore, toward) {
  const to = limbA.subVectors(hand, shoulder);
  const d = to.length();
  if (d >= upper + fore - 1e-4 || d <= Math.abs(upper - fore) + 1e-4) return false;
  const dir = to.clone().divideScalar(d);
  const along = (upper * upper - fore * fore + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  const bend = toward.clone().sub(shoulder);
  bend.addScaledVector(dir, -bend.dot(dir));
  if (bend.lengthSq() < 1e-9) return false;
  bend.normalize();
  elbow.copy(shoulder).addScaledVector(dir, along).addScaledVector(bend, out);
  return true;
}
function limbHinge(root, mid, end, lower, bendsToward) {
  const up = limbB.subVectors(mid, root).normalize();
  const down = limbC.subVectors(end, mid);
  if (down.lengthSq() < 1e-12) return;
  down.normalize();
  let bend = Math.acos(THREE7.MathUtils.clamp(up.dot(down), -1, 1));
  const across = new THREE7.Vector3().subVectors(end, root);
  const fromRoot = new THREE7.Vector3().subVectors(mid, root);
  const off = fromRoot.clone().sub(across.clone().multiplyScalar(fromRoot.dot(across) / Math.max(1e-9, across.lengthSq())));
  const wrongWay = off.lengthSq() > 1e-6 && off.dot(bendsToward) < 0;
  if (!wrongWay && bend <= MOST_BEND) return;
  if (bend > MOST_BEND) bend = MOST_BEND;
  const axis = new THREE7.Vector3().crossVectors(up, bendsToward);
  if (axis.lengthSq() < 1e-9) axis.set(1, 0, 0);
  axis.normalize();
  end.copy(mid).addScaledVector(up.clone().applyAxisAngle(axis, -bend), lower);
}
function limitArm(side, shoulder, elbow, hand, upper, fore, torso) {
  if (elbow.x * side < 0.04) elbow.x = side * 0.04;
  if (hand.x * side < -0.2) hand.x = side * -0.2;
  const pushed = elbow.clone();
  if (outOfTorsoAt(pushed, side, torso)) {
    if (!reElbow(shoulder, elbow, hand, upper, fore, pushed) || insideTorso(elbow, torso, 0.02)) elbow.copy(pushed);
  }
  limbAtLength(shoulder, elbow, upper);
  const bendsToward = new THREE7.Vector3(side * 0.6, -0.4, -0.7).normalize();
  for (let n = 0; n < 3; n++) {
    if (outOfTorsoAt(hand, side, torso)) {
      const before = elbow.clone();
      if (!reElbow(shoulder, elbow, hand, upper, fore, before) || insideTorso(elbow, torso, 0.02)) elbow.copy(before);
    }
    limbAtLength(elbow, hand, fore);
    limbHinge(shoulder, elbow, hand, fore, bendsToward);
  }
  for (let n = 0; n < 6; n++) {
    const push = forearmInside(elbow, hand, side, torso);
    if (!push) break;
    const toward = elbow.clone().addScaledVector(push, 3);
    if (n === 5 || !reElbow(shoulder, elbow, hand, upper, fore, toward)) {
      hand.add(push);
      elbow.add(push);
      limbAtLength(shoulder, elbow, upper);
      limbAtLength(elbow, hand, fore);
    }
  }
  limbHinge(shoulder, elbow, hand, fore, bendsToward);
}
function forearmInside(elbow, hand, side, torso) {
  let most = null;
  for (const f of [0.15, 0.3, 0.45, 0.6, 0.75, 0.9]) {
    const p = elbow.clone().lerp(hand, f);
    const q = p.clone();
    if (!outOfTorsoAt(q, side, torso, 0.02)) continue;
    const d = q.sub(p);
    if (!most || d.lengthSq() > most.lengthSq()) most = d;
  }
  return most && most.lengthSq() > 1e-8 ? most.multiplyScalar(1.05) : null;
}
function limitLeg(side, hip, knee, foot, thigh, shin) {
  const d = new THREE7.Vector3().subVectors(knee, hip);
  if (d.lengthSq() > 1e-12) {
    d.normalize();
    const forward = Math.atan2(d.z, -d.y);
    const out = Math.atan2(d.x * side, -d.y);
    const f = THREE7.MathUtils.clamp(forward, -40 * LIMB_DEG, 125 * LIMB_DEG);
    const o = THREE7.MathUtils.clamp(out, -20 * LIMB_DEG, 50 * LIMB_DEG);
    if (f !== forward || o !== out) knee.copy(hip).addScaledVector(new THREE7.Vector3(Math.tan(o) * side, -1, Math.tan(f)).normalize(), thigh);
  }
  limbAtLength(hip, knee, thigh);
  limbHinge(hip, knee, foot, shin, new THREE7.Vector3(0, 0, 1));
  limbAtLength(knee, foot, shin);
}

// packages/sdk/src/docent.ts
var DOCENT_LIMITS = { rigs: 16, lod1: 4, lod2: 12, glide: 30, farHz: 5 };
var DOCENT_MESH = { height: 1.75, finest: 600, middle: 160, hysteresis: 0.1 };
function docentMeshBySize(pixels, previous, m = DOCENT_MESH) {
  if (!(pixels >= 0)) return previous ?? 0;
  const at = (k2) => k2 === 0 ? m.finest : m.middle;
  if (previous === void 0) return pixels >= m.finest ? 0 : pixels >= m.middle ? 1 : 2;
  let k = previous;
  while (k > 0 && pixels >= at(k - 1) * (1 + m.hysteresis)) k = k - 1;
  while (k < 2 && pixels < at(k) * (1 - m.hysteresis)) k = k + 1;
  return k;
}
var DOCENT_HAND_REST = { pose: "relaxed", amount: 0.5 };
function docentHandPose(c, holdsTrigger = false) {
  const t = Math.min(1, Math.max(0, c.trigger / 0.9));
  const q = Math.min(1, Math.max(0, c.squeeze / 0.9));
  if (holdsTrigger) return { pose: "trigger", amount: t };
  if (q > 0 && t > 0) return { pose: "wrap", amount: q };
  if (q > 0) return { pose: "point", amount: q };
  if (t > 0) return { pose: "pinch", amount: t };
  return { ...DOCENT_HAND_REST };
}
var DOCENT_PERFORM_MOST = { sway: 0.25, breath: 1, nod: 0.3, lean: 0.3 };
var clampTo = (v, most) => Math.max(-most, Math.min(most, Number.isFinite(v) ? v : 0));
var DOCENT_STANDING_EYES = 1.6;
var DOCENT_SPEAKING = { faces: ["smile", "curious"], flip: 0.16 };
var DOCENT_EASE = 0.02;
var DOCENT_NECK_SHARE = 0.3;
var DOCENT_TURN_AT = 45 * Math.PI / 180;
var DOCENT_SEAT = { radius: 0.17, belowHips: 0.06, feetForward: 0.9 };
var DOCENT_AIMED_AT = { out: 0.1, down: 0.4, before: 0.08 };
var DOCENT_HANG_FORWARD = 0.05;
var DOCENT_HANG_PLUMB = 0.7;
var DOCENT_DOWN = new THREE8.Vector3(0, -1, 0);
var DOCENT_HANG_DOWN = Math.cos(Math.PI / 6);
var DOCENT_TURNED_ROUND = new THREE8.Quaternion().setFromAxisAngle(new THREE8.Vector3(0, 1, 0), Math.PI);
var DOCENT_RAY_IN_GRIP = [-0.1219, -0.7018, -0.7018];
var DOCENT_RAY_IN_PALM = new THREE8.Vector3(DOCENT_RAY_IN_GRIP[2], DOCENT_RAY_IN_GRIP[0], DOCENT_RAY_IN_GRIP[1]).normalize();
var DOCENT_JUMP = 1.5;
var DOCENT_LIMBS = {
  legs: [
    { side: 1, up: "leftUpperLeg", low: "leftLowerLeg", end: "leftFoot" },
    { side: -1, up: "rightUpperLeg", low: "rightLowerLeg", end: "rightFoot" }
  ],
  arms: [
    { side: 1, up: "leftUpperArm", low: "leftLowerArm", end: "leftHand" },
    { side: -1, up: "rightUpperArm", low: "rightLowerArm", end: "rightHand" }
  ]
};
var DOCENT_RANGES = {
  upper_arm: { kmin: 0.8, kmax: 1.25, moves: ["<side>LowerArm", "<side>UpperArmSlide"] },
  forearm: { kmin: 0.8, kmax: 1.341, moves: ["<side>Hand", "<side>LowerArmSlide"] },
  thigh: { kmin: 0.78, kmax: 1.294, moves: ["<side>LowerLeg", "<side>UpperLegSlide"] },
  shin: { kmin: 0.78, kmax: 1.22, moves: ["<side>Foot", "<side>LowerLegSlide"] }
};
var DOCENT_BODY_SCALE = [0.92, 1.075];
function docentRanges(extras) {
  const limbs = extras?.bitportal?.limbs;
  const one = (name) => {
    const r = limbs?.[name];
    const ok = r && typeof r.kmin === "number" && typeof r.kmax === "number" && r.kmin > 0 && r.kmin <= 1 && r.kmax >= 1 && r.kmax < 3 && Array.isArray(r.moves) && r.moves.length === 2 && r.moves.every((m) => typeof m === "string" && /^<side>[A-Za-z]+$/.test(m));
    return ok ? { kmin: r.kmin, kmax: r.kmax, moves: r.moves } : DOCENT_RANGES[name];
  };
  return { upper_arm: one("upper_arm"), forearm: one("forearm"), thigh: one("thigh"), shin: one("shin") };
}
function docentFit(file, size) {
  const fitWithin = (k, r) => Math.min(r.kmax, Math.max(r.kmin, k));
  const share = (want, a, ra, b, rb) => {
    const k = 1 + want / (a + b);
    let ka = fitWithin(k, ra);
    let kb = fitWithin(k, rb);
    const left = want - (ka - 1) * a - (kb - 1) * b;
    if (Math.abs(left) > 1e-9) {
      if (ka === fitWithin(ka + left / a, ra)) kb = fitWithin(kb + left / b, rb);
      else ka = fitWithin(ka + left / a, ra);
    }
    return [ka, kb];
  };
  const eye = Number.isFinite(size.eye) && size.eye > 0 ? size.eye : file.eyes;
  const [thigh, shin] = share((eye - file.eyes) / WALK_STANDING, file.legs.thigh, file.ranges.thigh, file.legs.shin, file.ranges.shin);
  const legsEye = file.eyes + ((thigh - 1) * file.legs.thigh + (shin - 1) * file.legs.shin) * WALK_STANDING;
  const body = Math.min(DOCENT_BODY_SCALE[1], Math.max(DOCENT_BODY_SCALE[0], eye / legsEye));
  const built = file.arms.upper + file.arms.fore;
  const reach = Number.isFinite(size.reach) && size.reach > 0 ? size.reach : built * body;
  const [upperArm, forearm] = share(reach / body - built, file.arms.upper, file.ranges.upper_arm, file.arms.fore, file.ranges.forearm);
  return { legs: { thigh, shin }, upperArm, forearm, body, eye: legsEye * body, reach: (upperArm * file.arms.upper + forearm * file.arms.fore) * body };
}
var docentLoader = null;
var docentFiles = /* @__PURE__ */ new Map();
var docentLoaded = /* @__PURE__ */ new Map();
var docentFolder = (at) => {
  const a = at ?? "/docent/kit/";
  return a.endsWith("/") ? a : `${a}/`;
};
function docentFile(at) {
  const base = docentFolder(at);
  let got = docentFiles.get(base);
  if (!got) {
    got = (docentLoader ??= new GLTFLoader()).loadAsync(`${base}docent.glb`).then((gltf) => measureDocent(gltf.scene, gltf.animations, gltf.userData)).catch(() => null).then((file) => {
      docentLoaded.set(base, file);
      return file;
    });
    docentFiles.set(base, got);
  }
  return got;
}
function docentFileNow(at) {
  return docentLoaded.get(docentFolder(at));
}
function docentTorso(model) {
  let mesh = null;
  let most = 0;
  model.traverse((o) => {
    const m = o;
    if (m.isSkinnedMesh && m.geometry.attributes.position.count > most) {
      most = m.geometry.attributes.position.count;
      mesh = m;
    }
  });
  const skinned = mesh;
  if (!skinned) return null;
  const torsoBones = new Set(skinned.skeleton.bones.flatMap((b, i) => /^(hips|spine|chest|upperChest)$/i.test(b.name) ? [i] : []));
  const geo = skinned.geometry;
  const pos = geo.attributes.position;
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight;
  if (!torsoBones.size || !si || !sw) return null;
  const toModel = new THREE8.Matrix4().copy(model.matrixWorld).invert().multiply(skinned.matrixWorld).multiply(skinned.bindMatrix);
  const pts = [];
  for (let i = 0; i < pos.count; i++) {
    let best = -1;
    let w = 0;
    for (let k = 0; k < 4; k++)
      if (sw.getComponent(i, k) > w) {
        w = sw.getComponent(i, k);
        best = si.getComponent(i, k);
      }
    if (torsoBones.has(best)) pts.push(new THREE8.Vector3().fromBufferAttribute(pos, i).applyMatrix4(toModel));
  }
  if (pts.length < 20) return null;
  const halfX = Math.max(...pts.map((p) => Math.abs(p.x)));
  const ys = pts.filter((p) => Math.abs(p.x) >= halfX * 0.85).map((p) => p.y);
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const fronts = pts.filter((p) => p.y >= lo && p.y <= hi).map((p) => p.z).sort((a, b) => b - a);
  const halfZ = fronts[Math.min(fronts.length - 1, Math.floor(fronts.length * 0.02))];
  const bottom = Math.min(...pts.map((p) => p.y));
  const BANDS = 10;
  const near = (q, f) => q.sort((a, b) => b - a)[Math.min(q.length - 1, Math.floor(q.length * f))];
  const slices = [];
  for (let i = 0; i <= BANDS; i++) {
    const y = bottom + (hi - bottom) * i / BANDS;
    const h = (hi - bottom) / BANDS * 0.75;
    const band = pts.filter((p) => Math.abs(p.y - y) <= h);
    if (band.length < 6) continue;
    slices.push({ y, halfX: near(band.map((p) => Math.abs(p.x)), 0.02), front: Math.max(0.02, near(band.map((p) => p.z), 0.02)), back: Math.max(0.02, near(band.map((p) => -p.z), 0.02)) });
  }
  return { halfX, minY: lo, maxY: hi, halfZ, ...slices.length >= 2 ? { slices } : {} };
}
function measureDocent(scene, clips, extras) {
  const names = [...DOCENT_LIMBS.legs, ...DOCENT_LIMBS.arms].flatMap((l) => [l.up, l.low, l.end]);
  names.push("hips", "spine", "neck", "head");
  if (names.some((n) => !scene.getObjectByName(n))) return null;
  const hipsBone = scene.getObjectByName("hips");
  if (typeof hipsBone.userData.nswpRestY === "number") hipsBone.position.y = hipsBone.userData.nswpRestY;
  else hipsBone.userData.nswpRestY = hipsBone.position.y;
  scene.updateMatrixWorld(true);
  const at = (name) => scene.worldToLocal(scene.getObjectByName(name).getWorldPosition(new THREE8.Vector3()));
  const hipY = at("leftUpperLeg").y;
  const ankleY = at("leftFoot").y;
  const thigh = at("leftUpperLeg").distanceTo(at("leftLowerLeg"));
  const shin = at("leftLowerLeg").distanceTo(at("leftFoot"));
  const legs = { thigh, shin, hipWidth: Math.abs(at("leftUpperLeg").x), lift: 0.08 };
  const arms = {
    upper: at("leftUpperArm").distanceTo(at("leftLowerArm")),
    fore: at("leftLowerArm").distanceTo(at("leftHand")),
    shoulderWidth: Math.abs(at("leftUpperArm").x),
    shoulderHeight: at("leftUpperArm").y - hipY
  };
  const hips = scene.getObjectByName("hips");
  hips.position.y -= hipY - ((thigh + shin) * WALK_STANDING + ankleY);
  scene.userData.ankleY = ankleY;
  scene.updateMatrixWorld(true);
  const shoulder = at("leftUpperArm");
  const torso = docentTorso(scene) ?? {
    halfX: Math.abs(shoulder.x) * 0.72,
    minY: hipY - (hipY - ankleY) * 0.15,
    maxY: shoulder.y + 0.06,
    halfZ: Math.max(0.12, Math.abs(shoulder.x) * 0.62)
  };
  const eye = scene.getObjectByName("eye") ? at("eye") : at("head");
  return { scene, clips, legs, arms, torso, ankleY, eyes: eye.y, eyeZ: Math.max(0, eye.z), ranges: docentRanges(extras) };
}
function docentPlan(distances, limits = DOCENT_LIMITS, perMetre = docentPixelsPerMetre()) {
  const order = distances.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0]);
  const plan = new Array(distances.length);
  const tall = (d) => perMetre > 0 ? { onScreen: d > 0 ? DOCENT_MESH.height * perMetre / d : Infinity } : {};
  let full = 0;
  for (const [d, i] of order) {
    if (d < limits.lod2 && full < limits.rigs) {
      full++;
      plan[i] = { level: d < limits.lod1 ? 0 : 1, moves: "full", ...tall(d) };
    } else plan[i] = { level: 2, moves: d < limits.glide ? "far" : "glide", ...tall(d) };
  }
  return plan;
}
var docQ = new THREE8.Quaternion();
var docP = new THREE8.Vector3();
var docD = new THREE8.Vector3();
var headEuler = new THREE8.Euler();
var wrapTurn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var docVec = (v) => new THREE8.Vector3(v.x, v.y, v.z);
var docS = new THREE8.Vector3();
var docentPlaceOf = (o, v = new THREE8.Vector3()) => v.setFromMatrixPosition(o.matrixWorld);
var docentTurnOf = (o, q = new THREE8.Quaternion()) => (o.matrixWorld.decompose(docP, q, docS), q);
function aimBone(bone, rest, target) {
  bone.updateWorldMatrix(false, false);
  docD.subVectors(target, docentPlaceOf(bone, new THREE8.Vector3()));
  if (docD.lengthSq() < 1e-10) return;
  docD.normalize().applyQuaternion(docentTurnOf(bone.parent, docQ).invert());
  bone.quaternion.setFromUnitVectors(rest, docD);
  bone.updateWorldMatrix(false, false);
}
var heldWay = (way) => new THREE8.Vector3(-way[0], way[1], -way[2]).normalize();
var hangsAtSide = (how) => how.carry === "side" || how.carry === "shoulder";
function carriedGrip(side, grip, inPalm, shoulder, b, model, scale, socket) {
  if (side !== inPalm.by) {
    socket.updateWorldMatrix(true, true);
    const toModel = docentTurnOf(model, new THREE8.Quaternion()).invert();
    const way = (wayIn) => new THREE8.Vector3(...wayIn).transformDirection(inPalm.thing.matrixWorld).applyQuaternion(toModel);
    return { at: model.worldToLocal(inPalm.thing.localToWorld(new THREE8.Vector3(...grip.at))), fingers: way(grip.fingers), palm: way(grip.palm) };
  }
  const fingers = heldWay(grip.fingers);
  const palm = heldWay(grip.palm);
  const { upper } = b.arms;
  if (inPalm.how.carry === "front") {
    const depth = (inPalm.box.max.z - inPalm.box.min.z) / scale;
    const place = new THREE8.Vector3(0, shoulder.y - upper - 0.06, b.file.torso.halfZ + 0.04 + depth * 0.25);
    return { at: place.add(new THREE8.Vector3(-grip.at[0], grip.at[1], -grip.at[2]).divideScalar(scale)), fingers, palm };
  }
  return { at: new THREE8.Vector3(shoulder.x * DOCENT_AIMED_AT.out, shoulder.y - upper * DOCENT_AIMED_AT.down, b.file.torso.halfZ + DOCENT_AIMED_AT.before), fingers, palm };
}
var DOCENT_UNSEEN = new THREE8.MeshBasicMaterial({ visible: false });
var docentPlace = () => {
  const m = new THREE8.Mesh(new THREE8.BufferGeometry(), DOCENT_UNSEEN);
  m.userData.nswpNoHit = true;
  return m;
};
function makeDocentBody(file, look) {
  const model = cloneSkinned(file.scene);
  shareSkeletons(model);
  model.name = "docent";
  model.userData.nswpNoHit = true;
  const bone = (name) => model.getObjectByName(name);
  model.updateMatrixWorld(true);
  const at = (name) => model.worldToLocal(docentPlaceOf(bone(name)));
  const limb = (l) => ({
    side: l.side,
    up: bone(l.up),
    low: bone(l.low),
    end: bone(l.end),
    upRest: at(l.low).sub(at(l.up)).normalize(),
    lowRest: at(l.end).sub(at(l.low)).normalize()
  });
  const own = /* @__PURE__ */ new Map();
  const paint = docentPaint(look);
  model.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    mesh.userData.nswpNoHit = true;
    if (Array.isArray(mesh.material)) return;
    const name = mesh.material.name;
    if (!own.has(name)) own.set(name, name === "body" ? paintedBody(mesh.material, paint) : mesh.material.clone());
    mesh.material = own.get(name);
  });
  const fingerTracks = { 1: {}, [-1]: {} };
  for (const [sideNum, side] of [[1, "left"], [-1, "right"]]) {
    for (const pose of ["relaxed", "wrap", "pinch", "point", "trigger", "flat"]) {
      const clip = file.clips.find((c) => c.name === `hand-${pose}-${side}`);
      if (!clip) continue;
      fingerTracks[sideNum][pose] = clip.tracks.flatMap((t) => {
        const [name, path] = t.name.split(".");
        const b = name ? model.getObjectByName(name) : void 0;
        return b && path === "quaternion" ? [{ bone: b, at: t.createInterpolant(), duration: clip.duration }] : [];
      });
    }
  }
  const fingerWant = new THREE8.Quaternion();
  const closeHand = (side, pose, amount, k) => {
    const tracks = fingerTracks[side]?.[pose] ?? fingerTracks[side]?.relaxed ?? [];
    for (const t of tracks) {
      fingerWant.fromArray(t.at.evaluate(t.duration * Math.min(1, Math.max(0, amount))));
      if (k >= 1) t.bone.quaternion.copy(fingerWant);
      else t.bone.quaternion.slerp(fingerWant, k);
    }
  };
  closeHand(1, DOCENT_HAND_REST.pose, DOCENT_HAND_REST.amount, 1);
  closeHand(-1, DOCENT_HAND_REST.pose, DOCENT_HAND_REST.amount, 1);
  const hands = { 1: bone("leftHand"), [-1]: bone("rightHand") };
  const palmOf = (side, name) => {
    const node = model.getObjectByName(name);
    if (!node) return { along: 0.0635, out: 0.03 };
    const off = at(name).sub(at(side === 1 ? "leftHand" : "rightHand"));
    return { along: off.x * side, out: -off.y };
  };
  const palms = { 1: palmOf(1, "leftPalm"), [-1]: palmOf(-1, "rightPalm") };
  const palmNodes = {};
  for (const [side, name] of [[1, "leftPalm"], [-1, "rightPalm"]]) {
    let node = model.getObjectByName(name);
    if (!node) {
      node = new THREE8.Group();
      node.name = name;
      node.position.set(side * palms[side].along, -palms[side].out, 0);
      node.rotation.y = -side * Math.PI / 2;
      hands[side].add(node);
    }
    palmNodes[side] = node;
  }
  const limbs = { legs: DOCENT_LIMBS.legs.map(limb), arms: DOCENT_LIMBS.arms.map(limb) };
  let accessory = null;
  model.traverse((o) => {
    if (!/^accessory-[a-z]+$/.test(o.name)) return;
    o.visible = o.name === `accessory-${look.accessory}`;
    if (o.visible) accessory = o;
  });
  const legs = { ...file.legs };
  const arms = { ...file.arms };
  const hipsBone = bone("hips");
  const hipsRest = hipsBone.position.y;
  const rests = /* @__PURE__ */ new Map();
  const moved = (r) => ["left", "right"].flatMap((side) => r.moves.map((m) => model.getObjectByName(m.replace("<side>", side))).filter((o) => !!o));
  for (const r of Object.values(file.ranges)) for (const o of moved(r)) rests.set(o, o.position.clone());
  const eye = own.get("eye") ? ledPanel(own.get("eye"), EYE_DOTS, 0.75, new THREE8.Color(look.light)) : null;
  const chest = own.get("screen") ? ledPanel(own.get("screen"), CHEST_DOTS) : null;
  let far = null;
  let accessoryDrawn = null;
  if (eye && chest && own.get("body") instanceof THREE8.MeshPhysicalMaterial) {
    far = farDocentMaterial(own.get("body"), own.get("eye"), own.get("screen"));
    const joined = [];
    for (const name of ["LOD0", "LOD1", "LOD2"]) {
      const level = model.getObjectByName(name);
      const one2 = far && level ? oneFarMesh(level, far) : null;
      if (one2) joined.push(one2);
    }
    if (far && !joined.length) {
      far.dispose();
      far = null;
    }
    const one = accessory && joined.length === 3 ? accessoryInOneDraw(joined, accessory) : null;
    if (one) {
      accessory = one.node;
      accessoryDrawn = one.show;
      one.show(one.node.visible);
    }
  }
  return {
    model,
    file,
    limbs,
    legs,
    arms,
    fit(f) {
      const set = (r, k) => {
        for (const o of moved(r)) o.position.copy(rests.get(o)).multiplyScalar(k);
      };
      set(file.ranges.thigh, f?.legs.thigh ?? 1);
      set(file.ranges.shin, f?.legs.shin ?? 1);
      set(file.ranges.upper_arm, f?.upperArm ?? 1);
      set(file.ranges.forearm, f?.forearm ?? 1);
      hipsBone.position.y = hipsRest + (f ? ((f.legs.thigh - 1) * file.legs.thigh + (f.legs.shin - 1) * file.legs.shin) * WALK_STANDING : 0);
      model.scale.setScalar(f?.body ?? 1);
      model.updateMatrixWorld(true);
    },
    // A segment's length is how far its next joint sits along it: the translation phase 2 sets.
    measure() {
      legs.thigh = limbs.legs[0].low.position.length();
      legs.shin = limbs.legs[0].end.position.length();
      arms.upper = limbs.arms[0].low.position.length();
      arms.fore = limbs.arms[0].end.position.length();
    },
    spine: bone("spine"),
    neck: bone("neck"),
    head: bone("head"),
    lods: ["LOD0", "LOD1", "LOD2"].map((n) => model.getObjectByName(n)),
    palms,
    palmNodes,
    closeHand,
    accessory,
    accessoryDrawn,
    materials: [...own.values(), ...far ? [far] : []],
    eye,
    chest,
    // At rest a left hand's fingers run along +x and a right hand's along -x, the palms down.
    turnHand(side, fingers, palm) {
      const f = fingers.clone().normalize();
      const p = palm.clone().sub(f.clone().multiplyScalar(palm.dot(f)));
      if (p.lengthSq() < 1e-9) return;
      p.normalize();
      const restX = new THREE8.Vector3(side, 0, 0);
      const rest = new THREE8.Matrix4().makeBasis(restX, new THREE8.Vector3(0, -1, 0), restX.clone().cross(new THREE8.Vector3(0, -1, 0)));
      const want = new THREE8.Matrix4().makeBasis(f, p, f.clone().cross(p));
      const inModel = new THREE8.Quaternion().setFromRotationMatrix(want.multiply(rest.transpose()));
      const h = hands[side];
      const world = docentTurnOf(model).multiply(inModel);
      h.quaternion.copy(docentTurnOf(h.parent).invert().multiply(world));
      h.updateWorldMatrix(false, false);
    }
  };
}
function createDocent(look, options = {}) {
  const wearing = typeof look === "string" ? generatedLook(look) : look;
  const group = new THREE8.Group();
  const head = new THREE8.Group();
  const torso = docentPlace();
  const hands = [docentPlace(), docentPlace()];
  hands.forEach((h) => h.visible = false);
  const holder = new THREE8.Group();
  holder.userData.nswpNoHit = true;
  const headSocket = new THREE8.Group();
  headSocket.name = "head-socket";
  group.add(head, torso, ...hands, holder);
  let body = null;
  let walker = null;
  let heading = 0;
  let turning = false;
  let wait = 0;
  let posed = false;
  const walkedAt = new THREE8.Vector3();
  let disposed = false;
  const materials = [];
  let sized = null;
  let floorSaid = null;
  let seatSaid = null;
  const seatUnder = new THREE8.Mesh(new THREE8.CylinderGeometry(DOCENT_SEAT.radius, DOCENT_SEAT.radius * 1.15, 1, 24), new THREE8.MeshStandardMaterial({ color: new THREE8.Color(wearing.light), emissive: new THREE8.Color(wearing.light), emissiveIntensity: 0.25, roughness: 0.6 }));
  seatUnder.name = "seat-under";
  seatUnder.userData.nswpNoHit = true;
  seatUnder.visible = false;
  group.add(seatUnder);
  let handsSaid = null;
  let triggerIn = null;
  const closing = { left: { ...DOCENT_HAND_REST }, right: { ...DOCENT_HAND_REST } };
  let inPalm = null;
  const trackedOf = (side) => hands[side === 1 ? 0 : 1];
  const socketBy = (turnedBy) => {
    if (!inPalm) return;
    heldSocket.quaternion.copy(turnedBy);
    heldSocket.position.copy(inPalm.at).applyQuaternion(turnedBy).negate().divideScalar(scale);
    heldSocket.scale.setScalar(1 / scale);
  };
  const heldSocket = new THREE8.Group();
  heldSocket.name = "held-socket";
  heldSocket.userData.nswpNoHit = true;
  let fitted = null;
  let scale = 1;
  let easingTo = null;
  const refit = () => {
    fitted = sized && body ? docentFit(body.file, sized) : null;
    scale = fitted?.body ?? 1;
    body?.fit(fitted);
  };
  const worldLegs = { thigh: 0, shin: 0, hipWidth: 0, lift: 0 };
  const worldArms = { upper: 0, fore: 0, shoulderWidth: 0, shoulderHeight: 0 };
  const toWorld = (b) => {
    worldLegs.thigh = b.legs.thigh * scale;
    worldLegs.shin = b.legs.shin * scale;
    worldLegs.hipWidth = b.legs.hipWidth * scale;
    worldLegs.lift = b.legs.lift * scale;
    worldArms.upper = b.arms.upper * scale;
    worldArms.fore = b.arms.fore * scale;
    worldArms.shoulderWidth = b.arms.shoulderWidth * scale;
    worldArms.shoulderHeight = b.arms.shoulderHeight * scale;
  };
  let hat = null;
  let hatMoves = null;
  let hatStill = () => false;
  let drawnAt = 0;
  let sizedMesh;
  const showWorn = (level) => {
    if (body?.accessory) {
      body.accessory.visible = level < 2 && !hat;
      body.accessoryDrawn?.(body.accessory.visible);
    }
    if (hat) hat.visible = level < 2;
  };
  let faceWanted = null;
  let faceNamed = null;
  let speakingLeft = 0;
  let spokenFor = 0;
  let faceAfter = null;
  let bannerWanted = null;
  const designated = emojiOnly(options.designation?.emoji ?? "")?.[0] ?? "";
  const shown = { face: null, chest: null };
  const swap = (which, next) => {
    shown[which]?.dispose();
    shown[which] = next;
  };
  const showFace = () => {
    const b = body;
    if (!b?.eye) return;
    if (faceNamed) {
      const named = faceNamed;
      swap("face", null);
      void faceAtlas(docentFolder(options.at)).then((atlas) => {
        if (!atlas || body !== b || faceNamed !== named || disposed) return;
        b.eye.tile(atlas.texture, atlas.columns, atlas.first[named] ?? atlas.first.idle ?? 0);
      });
      return;
    }
    if (faceWanted) {
      const t = dotsTexture(faceWanted);
      swap("face", t);
      return b.eye.picture(t);
    }
    swap("face", null);
    void faceAtlas(docentFolder(options.at)).then((atlas) => {
      if (!atlas || body !== b || faceWanted || faceNamed || disposed) return;
      b.eye.tile(atlas.texture, atlas.columns, atlas.first[personFace(wearing.mark)] ?? atlas.first.idle ?? 0);
    });
  };
  const showChest = () => {
    const b = body;
    if (!b?.chest || typeof document === "undefined") return;
    const t = dotsTexture(chestPicture(wearing.mark, wearing.light, bannerWanted, designated));
    swap("chest", t);
    b.chest.picture(t);
  };
  const dress = (file) => {
    if (!file || disposed) return false;
    body = makeDocentBody(file, wearing);
    (body.model.getObjectByName("headTop") ?? body.head).add(headSocket);
    body.palmNodes[inPalm?.by ?? -1].add(heldSocket);
    showWorn(drawnAt);
    if (sized) refit();
    holder.add(body.model);
    materials.push(...body.materials);
    figure.metal = body.materials.find((m) => m.name === "body") ?? body.materials[0];
    showFace();
    showChest();
    return true;
  };
  const now = docentFileNow(options.at);
  const ready = now !== void 0 ? Promise.resolve(now !== null) : docentFile(options.at).then(dress);
  const local = (v, at, rise) => docVec(v).sub(at).setY(v.y - rise).applyAxisAngle(THREE8.Object3D.DEFAULT_UP, -heading).divideScalar(scale);
  let performWant = null;
  const performNow = { sway: 0, breath: 0, nod: 0, lean: 0 };
  let performBones = null;
  const performOn = (b, dt, seated) => {
    const want = performWant && !seated ? performWant : { sway: 0, breath: 0, nod: 0, lean: 0 };
    const k = 1 - Math.exp(-Math.max(0, dt) / 0.08);
    for (const key of ["sway", "breath", "nod", "lean"]) {
      performNow[key] += (want[key] - performNow[key]) * k;
      if (Math.abs(want[key] - performNow[key]) < 1e-4) performNow[key] = want[key];
    }
    if (!performBones || performBones.body !== b) {
      const bones = ["chest", "upperChest", "leftShoulder", "rightShoulder"].flatMap((name) => {
        const bone = b.model.getObjectByName(name);
        return bone ? [{ bone, rest: bone.quaternion.clone(), name }] : [];
      });
      performBones = { body: b, bones };
    }
    const turn = new THREE8.Quaternion();
    const upper = performBones.bones.some((x) => x.name === "upperChest");
    for (const { bone, rest, name } of performBones.bones) {
      const e = name === "chest" ? new THREE8.Euler(upper ? 0 : -0.08 * performNow.breath, 0, performNow.sway) : name === "upperChest" ? new THREE8.Euler(-0.08 * performNow.breath, 0, 0) : new THREE8.Euler(0, 0, (name === "leftShoulder" ? 1 : -1) * 0.1 * performNow.breath);
      bone.quaternion.copy(rest).multiply(turn.setFromEuler(e));
    }
    b.neck.rotation.x += performNow.nod;
    b.spine.rotation.x += performNow.lean;
  };
  const stopSpeaking = () => {
    speakingLeft = 0;
    faceNamed = faceAfter;
    faceAfter = null;
    showFace();
  };
  const step = (dt, level = 0, moves = "full", onScreen) => {
    if (speakingLeft > 0) {
      speakingLeft -= dt;
      spokenFor += dt;
      if (speakingLeft <= 0) stopSpeaking();
      else {
        const face = DOCENT_SPEAKING.faces[Math.floor(spokenFor / DOCENT_SPEAKING.flip) % DOCENT_SPEAKING.faces.length];
        if (face !== faceNamed) {
          faceNamed = face;
          showFace();
        }
      }
    }
    const b = body;
    if (!b) return;
    const { file, model } = b;
    if (onScreen !== void 0) sizedMesh = docentMeshBySize(onScreen, sizedMesh);
    const mesh = onScreen === void 0 ? level : Math.max(level, sizedMesh);
    b.lods.forEach((l, i) => l && (l.visible = i === mesh));
    drawnAt = level;
    showWorn(level);
    if (hatMoves && level < 2 && !hatStill()) hatMoves.update(dt);
    if (easingTo && sized) {
      const by2 = DOCENT_EASE * dt;
      const toward = (from, to) => from + Math.max(-by2, Math.min(by2, to - from));
      sized = { eye: toward(sized.eye, easingTo.eye), reach: toward(sized.reach, easingTo.reach), sitting: easingTo.sitting };
      if (sized.eye === easingTo.eye && sized.reach === easingTo.reach) easingTo = null;
      refit();
    }
    b.measure();
    toWorld(b);
    headEuler.setFromQuaternion(head.quaternion, "YXZ");
    const want = headEuler.y + Math.PI;
    const turned = wrapTurn(want - heading);
    const moving = (walker?.speed ?? 0) > 0.3;
    if (!walker) heading = want;
    else if (moving) heading += turned * (1 - Math.exp(-dt * 6));
    else {
      if (Math.abs(turned) > DOCENT_TURN_AT) turning = true;
      if (turning) heading += turned * (1 - Math.exp(-dt * 5));
      if (Math.abs(turned) < 0.08) turning = false;
    }
    heading = wrapTurn(heading);
    const eyes = sized ? sized.eye : DOCENT_STANDING_EYES;
    const at = new THREE8.Vector3(head.position.x - Math.sin(heading) * file.eyeZ * scale, head.position.y - eyes, head.position.z - Math.cos(heading) * file.eyeZ * scale);
    if (!walker || hypot4(at.x - walkedAt.x, at.z - walkedAt.z) > DOCENT_JUMP) {
      walker = new Walker({ x: at.x, z: at.z }, heading, worldLegs);
      walkedAt.copy(at);
    }
    if (!posed) moves = "full";
    if (moves === "glide") {
      model.position.copy(at);
      model.rotation.set(0, heading, 0);
      return;
    }
    if (moves === "far") {
      wait += dt;
      if (wait < 1 / DOCENT_LIMITS.farHz) {
        model.position.set(at.x, model.position.y, at.z);
        model.rotation.set(0, heading, 0);
        return;
      }
      dt = wait;
    }
    wait = 0;
    posed = true;
    const pose = walker.follow({ x: at.x, z: at.z }, heading, dt);
    walkedAt.copy(at);
    const seated = sized?.sitting === true;
    const rise = seated ? 0 : pose.pelvis.y - walker.standing;
    model.position.set(at.x, at.y + rise, at.z);
    model.rotation.set(0, heading, 0);
    b.spine.rotation.x = seated ? 0 : pose.lean;
    model.updateWorldMatrix(true, true);
    const ground = new THREE8.Vector3(at.x, 0, at.z);
    const lift = new THREE8.Vector3(0, file.ankleY, 0);
    const jointAt = (o) => model.worldToLocal(docentPlaceOf(o));
    seatUnder.visible = seated && seatSaid === null;
    if (seated) {
      let hipsWorld = docentPlaceOf(b.limbs.legs[0].up).add(docentPlaceOf(b.limbs.legs[1].up)).multiplyScalar(0.5);
      if (seatSaid !== null) {
        model.position.y += seatSaid - (hipsWorld.y - DOCENT_SEAT.belowHips * scale);
        model.updateWorldMatrix(true, true);
        hipsWorld = docentPlaceOf(b.limbs.legs[0].up).add(docentPlaceOf(b.limbs.legs[1].up)).multiplyScalar(0.5);
      }
      const seatTop = hipsWorld.y - DOCENT_SEAT.belowHips * scale;
      const natural = seatTop - (b.legs.shin + file.ankleY) * scale;
      const floor = Math.min(seatTop - 0.05 * scale, floorSaid ?? natural);
      const floorLocal = model.worldToLocal(new THREE8.Vector3(hipsWorld.x, floor, hipsWorld.z)).y;
      b.limbs.legs.forEach((m) => {
        const hip = jointAt(m.up);
        const foot = new THREE8.Vector3(hip.x, Math.min(hip.y - 0.05, floorLocal + file.ankleY), hip.z + b.legs.thigh * DOCENT_SEAT.feetForward);
        const solved = twoBone(hip, foot, b.legs.thigh, b.legs.shin, { x: 0, y: 1, z: 1 });
        aimBone(m.up, m.upRest, model.localToWorld(docVec(solved.mid)));
        aimBone(m.low, m.lowRest, model.localToWorld(docVec(solved.end)));
        m.end.quaternion.copy(docentTurnOf(m.low, docQ).invert()).multiply(docentTurnOf(model));
      });
      const tall = Math.max(0.05, seatTop - floor);
      seatUnder.scale.set(scale, tall, scale);
      seatUnder.position.copy(group.worldToLocal(new THREE8.Vector3(hipsWorld.x, floor + tall / 2, hipsWorld.z)));
      seatUnder.rotation.set(0, heading, 0);
    } else pose.legs.forEach((l, i) => {
      const m = b.limbs.legs.find((x) => x.side === (i === 0 ? -1 : 1));
      const knee = local(l.knee, ground, rise).add(lift);
      const foot = local(l.foot, ground, rise).add(lift);
      limitLeg(m.side, jointAt(m.up), knee, foot, b.legs.thigh, b.legs.shin);
      aimBone(m.up, m.upRest, model.localToWorld(knee.clone()));
      aimBone(m.low, m.lowRest, model.localToWorld(foot.clone()));
      m.end.quaternion.copy(docentTurnOf(m.low, docQ).invert()).multiply(docentTurnOf(model));
    });
    const swung = walker.arms(worldArms);
    if (inPalm) socketBy(trackedOf(inPalm.by).visible && inPalm.how.carry === "aimed" ? inPalm.aimTurn : inPalm.turn);
    const by = inPalm?.by ?? -1;
    (by === -1 ? [0, 1] : [1, 0]).forEach((i) => {
      const a = swung[i];
      const m = b.limbs.arms.find((x) => x.side === (i === 0 ? -1 : 1));
      const tracked = hands[m.side === 1 ? 0 : 1];
      const shoulder = jointAt(m.up);
      let elbow;
      let hand;
      let gripped = null;
      let hangsPalm = null;
      let hangsFingers = null;
      const grip = inPalm ? inPalm.how.grips[m.side === by ? 0 : 1] ?? null : null;
      const carrying = grip && inPalm && !tracked.visible && (m.side === by || !trackedOf(by).visible && level < 2) ? { grip, inPalm } : null;
      if (carrying && !(m.side === by && hangsAtSide(carrying.inPalm.how))) {
        const palmTo = carriedGrip(m.side, carrying.grip, carrying.inPalm, shoulder, b, model, scale, heldSocket);
        const reach = b.palms[m.side];
        const to = palmTo.at.clone().addScaledVector(palmTo.fingers, -reach.along).addScaledVector(palmTo.palm, -reach.out);
        const solved = twoBone(shoulder, to, b.arms.upper, b.arms.fore, { x: m.side * 0.3, y: -1, z: -0.3 });
        elbow = docVec(solved.mid);
        hand = docVec(solved.end);
        gripped = { fingers: palmTo.fingers, palm: palmTo.palm };
      } else if (tracked.visible) {
        const toModel = docentTurnOf(model, new THREE8.Quaternion()).invert().multiply(docentTurnOf(group)).multiply(tracked.quaternion);
        const fingers = new THREE8.Vector3(0, -1, 0).applyQuaternion(toModel);
        const palm = new THREE8.Vector3(m.side, 0, 0).applyQuaternion(toModel);
        gripped = { fingers, palm };
        const reach = b.palms[m.side];
        const to = model.worldToLocal(group.localToWorld(tracked.position.clone())).addScaledVector(fingers, -reach.along).addScaledVector(palm, -reach.out);
        const elbowAt = to.clone().addScaledVector(fingers, -b.arms.fore).sub(shoulder);
        const solved = twoBone(shoulder, to, b.arms.upper, b.arms.fore, { x: elbowAt.x + m.side * 0.035, y: Math.min(elbowAt.y, 0) - 0.05, z: elbowAt.z - 0.02 });
        elbow = docVec(solved.mid);
        hand = docVec(solved.end);
      } else {
        elbow = local(a.elbow, ground, rise).add(lift);
        hand = local(a.hand, ground, rise).add(lift);
        elbow.x += m.side * 0.03;
        hand.x += m.side * 0.05;
        hand.z += b.arms.fore * (carrying ? DOCENT_HANG_FORWARD : 0.3);
        if (carrying) {
          const out = Math.max(0, (carrying.inPalm.box.max.x - carrying.inPalm.box.min.x) / 2 - 0.03) / scale;
          hand.x += m.side * out;
          elbow.x += m.side * out * 0.5;
          hangsPalm = heldWay(carrying.grip.palm);
          hangsFingers = heldWay(carrying.grip.fingers);
        }
      }
      limitArm(m.side, shoulder, elbow, hand, b.arms.upper, b.arms.fore, file.torso);
      aimBone(m.up, m.upRest, model.localToWorld(elbow.clone()));
      aimBone(m.low, m.lowRest, model.localToWorld(hand.clone()));
      if (gripped) b.turnHand(m.side, gripped.fingers, gripped.palm);
      else if (hangsPalm && hangsFingers) {
        const fingers = hangsFingers.dot(DOCENT_DOWN) > DOCENT_HANG_DOWN ? hand.clone().sub(elbow).normalize().lerp(hangsFingers, DOCENT_HANG_PLUMB) : hangsFingers;
        b.turnHand(m.side, fingers, hangsPalm);
      } else b.turnHand(m.side, hand.clone().sub(elbow), new THREE8.Vector3(-m.side, 0, -0.35));
    });
    if (inPalm && trackedOf(inPalm.by).visible && inPalm.how.carry !== "aimed") {
      const palm = b.palmNodes[inPalm.by];
      palm.updateWorldMatrix(true, false);
      const upright = docentTurnOf(model, new THREE8.Quaternion()).multiply(DOCENT_TURNED_ROUND);
      const place = docentPlaceOf(palm).sub(inPalm.at.clone().applyQuaternion(upright));
      heldSocket.quaternion.copy(docentTurnOf(palm, new THREE8.Quaternion()).invert().multiply(upright));
      heldSocket.position.copy(palm.worldToLocal(place));
      heldSocket.updateMatrixWorld(true);
    }
    const closeBy = 1 - Math.exp(-dt * 14);
    const secondOn = !!inPalm?.how.grips[1] && !hands[0].visible && !hands[1].visible && level < 2;
    for (const [side, name] of [[1, "left"], [-1, "right"]]) {
      const grip = inPalm ? side === inPalm.by ? inPalm.how.grips[0] : secondOn ? inPalm.how.grips[1] : void 0 : void 0;
      const saidHand = handsSaid?.[name];
      let handPose = saidHand ? docentHandPose(saidHand, triggerIn === name || !!grip?.trigger) : { ...DOCENT_HAND_REST };
      if (grip) {
        const gripPose = { pose: grip.trigger ? "trigger" : grip.close, amount: grip.closed };
        const pressing = !!saidHand && (saidHand.trigger > 0 || saidHand.squeeze > 0);
        handPose = !pressing ? gripPose : handPose.pose === gripPose.pose ? { pose: gripPose.pose, amount: Math.max(gripPose.amount, handPose.amount) } : handPose;
      }
      closing[name] = handPose;
      if (level < 2) b.closeHand(side, handPose.pose, handPose.amount, closeBy);
    }
    const yaw = THREE8.MathUtils.clamp(wrapTurn(want - heading), -NECK.turn * Math.PI / 180, NECK.turn * Math.PI / 180);
    const pitch = THREE8.MathUtils.clamp(headEuler.x, -NECK.down * Math.PI / 180, NECK.up * Math.PI / 180);
    b.neck.rotation.set(-pitch * DOCENT_NECK_SHARE, yaw * DOCENT_NECK_SHARE, 0);
    b.head.rotation.set(-pitch * (1 - DOCENT_NECK_SHARE), yaw * (1 - DOCENT_NECK_SHARE), 0);
    if (performWant || performNow.sway || performNow.breath || performNow.nod || performNow.lean) performOn(b, dt, seated);
  };
  const figure = {
    group,
    head,
    torso,
    hands,
    metal: DOCENT_UNSEEN,
    look: wearing,
    options,
    ready,
    headSocket,
    get model() {
      return holder;
    },
    get materials() {
      return materials;
    },
    get steps() {
      return walker?.steps ?? 0;
    },
    step,
    setSeat(top) {
      seatSaid = top !== null && Number.isFinite(top) ? top : null;
    },
    setFloor(y) {
      floorSaid = y;
    },
    get seatUnder() {
      return seatUnder;
    },
    setHands(next, o = {}) {
      handsSaid = next;
      triggerIn = o.trigger ?? null;
    },
    get closing() {
      return { left: { ...closing.left }, right: { ...closing.right } };
    },
    hold(thing, said, side = "right") {
      if (inPalm && inPalm.thing !== thing && inPalm.thing.parent === heldSocket) heldSocket.remove(inPalm.thing);
      inPalm = null;
      if (!thing || !said?.grips.length) return;
      const by = side === "left" ? 1 : -1;
      const how = by === 1 ? { ...said, grips: said.grips.map(mirroredGrip) } : said;
      if (body && heldSocket.parent !== body.palmNodes[by]) body.palmNodes[by].add(heldSocket);
      thing.removeFromParent();
      thing.position.set(0, 0, 0);
      thing.quaternion.identity();
      thing.scale.setScalar(1);
      thing.updateMatrixWorld(true);
      const box = new THREE8.Box3().setFromObject(thing);
      const turn = heldTurn(how.grips[0]);
      const front = new THREE8.Vector3(0, 0, -1).applyQuaternion(turn);
      const aimTurn = new THREE8.Quaternion().setFromUnitVectors(front, DOCENT_RAY_IN_PALM).multiply(turn);
      heldSocket.add(thing);
      inPalm = { thing, how, said, by, box, at: new THREE8.Vector3(...how.grips[0].at), turn, aimTurn };
      socketBy(turn);
    },
    get held() {
      return inPalm ? { thing: inPalm.thing, how: inPalm.said, side: inPalm.by === 1 ? "left" : "right" } : null;
    },
    setSize(next, o = {}) {
      if (o.ease && next) {
        sized ??= { eye: DOCENT_STANDING_EYES, reach: body ? body.file.arms.upper + body.file.arms.fore : 0.5, sitting: false };
        easingTo = { ...next };
        refit();
        return;
      }
      easingTo = null;
      sized = next ? { ...next } : null;
      refit();
    },
    get size() {
      return sized;
    },
    get fit() {
      return fitted;
    },
    wear(next, o = {}) {
      if (hat === next) return;
      hatMoves?.stopAllAction();
      hatMoves = null;
      hat?.removeFromParent();
      hat = next;
      if (next) {
        headSocket.add(next);
        hatStill = o.still ?? (() => false);
        const idle = o.clips?.find((c) => c.name === (o.idle ?? "idle"));
        if (idle) {
          hatMoves = new THREE8.AnimationMixer(next);
          hatMoves.clipAction(idle).play();
        }
      }
      showWorn(drawnAt);
    },
    get worn() {
      return hat;
    },
    get showing() {
      return {
        face: faceNamed ? "named" : faceWanted ? "picture" : "set",
        chest: designated ? "designation" : bannerWanted ? "banner" : "mark",
        head: hat?.visible ? "hat" : body?.accessory?.visible ? "accessory" : "none"
      };
    },
    setFace(picture) {
      faceWanted = picture;
      showFace();
    },
    showFace(name) {
      if (speakingLeft > 0) return void (faceAfter = name);
      if (name === faceNamed) return;
      faceNamed = name;
      showFace();
    },
    speaking(seconds) {
      const s = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
      if (s === 0) return void (speakingLeft > 0 && stopSpeaking());
      if (speakingLeft <= 0) {
        faceAfter = faceNamed;
        spokenFor = 0;
        faceNamed = DOCENT_SPEAKING.faces[0];
        showFace();
      }
      speakingLeft = s;
    },
    get isSpeaking() {
      return speakingLeft > 0;
    },
    perform(p) {
      performWant = p ? { sway: clampTo(p.sway, DOCENT_PERFORM_MOST.sway), breath: Math.max(0, Math.min(1, p.breath)), nod: clampTo(p.nod, DOCENT_PERFORM_MOST.nod), lean: clampTo(p.lean, DOCENT_PERFORM_MOST.lean) } : null;
    },
    setChest(banner) {
      bannerWanted = banner;
      showChest();
    },
    tick() {
    },
    dispose() {
      disposed = true;
      hatMoves?.stopAllAction();
      hat?.removeFromParent();
      swap("face", null);
      swap("chest", null);
      for (const m of materials) m.dispose();
      materials.length = 0;
      holder.clear();
      body = null;
      torso.geometry.dispose();
      for (const h of hands) h.geometry.dispose();
    }
  };
  if (now) dress(now);
  return figure;
}
function docentStance(figure) {
  const model = figure.model.getObjectByName("docent");
  if (!model) return null;
  model.updateWorldMatrix(true, true);
  const at = (name) => docentPlaceOf(model.getObjectByName(name));
  const deg = (r) => Math.round(r * 1800 / Math.PI) / 10;
  const knee = (side) => {
    const [hip, knee2, foot] = [at(`${side}UpperLeg`), at(`${side}LowerLeg`), at(`${side}Foot`)];
    return deg(knee2.clone().sub(hip).angleTo(foot.clone().sub(knee2)));
  };
  const arm = (side) => {
    const d = at(`${side}LowerArm`).sub(at(`${side}UpperArm`)).normalize();
    return deg(Math.asin(THREE8.MathUtils.clamp(d.y, -1, 1)));
  };
  const feet = at("rightFoot").add(at("leftFoot")).multiplyScalar(0.5);
  const hips = at("hips");
  const floor = figure.group.localToWorld(figure.head.position.clone()).y - (figure.size?.eye ?? DOCENT_STANDING_EYES);
  const eye = model.getObjectByName("eye") ?? model.getObjectByName("head");
  return {
    knees: [knee("right"), knee("left")],
    arms: [arm("right"), arm("left")],
    hipsOff: Math.round(hypot4(hips.x - feet.x, hips.z - feet.z) * 1e3) / 1e3,
    feetUp: Math.round((Math.min(at("rightFoot").y, at("leftFoot").y) - (Number(model.userData.ankleY) || 0) * model.scale.y - floor) * 1e3) / 1e3,
    // How high its eye is above that floor: its own height, as drawn.
    eye: Math.round((docentPlaceOf(eye).y - floor) * 1e3) / 1e3,
    // How far each of its palms is from the grip it reaches for, [left, right] (its wrist, where the file has no
    // palm): null where no hand is tracked.
    handsOff: ["left", "right"].map((side, i) => {
      const h = figure.hands[i];
      const palm = model.getObjectByName(`${side}Palm`) ? `${side}Palm` : `${side}Hand`;
      return h.visible ? Math.round(figure.group.localToWorld(h.position.clone()).distanceTo(at(palm)) * 1e3) / 1e3 : null;
    }),
    // Each hand's angle off its forearm, [left, right], in degrees: how far its fingers run from the line of the
    // forearm. Measured in the world, so a hand turned by the body's own turn twice over would show here.
    handAngle: ["left", "right"].map((side, i) => {
      const hand = model.getObjectByName(`${side}Hand`);
      const fingers = new THREE8.Vector3(i === 0 ? 1 : -1, 0, 0).applyQuaternion(docentTurnOf(hand, new THREE8.Quaternion()));
      return deg(fingers.angleTo(at(`${side}Hand`).sub(at(`${side}LowerArm`))));
    }),
    // How far its body is turned from where its head faces, in degrees: the neck takes a turn up to 45° before the
    // body follows.
    bodyOffHead: (() => {
      const body = new THREE8.Vector3(0, 0, 1).applyQuaternion(docentTurnOf(model, new THREE8.Quaternion())).setY(0);
      const look = new THREE8.Vector3(0, 0, -1).applyQuaternion(figure.head.getWorldQuaternion(new THREE8.Quaternion())).setY(0);
      return body.lengthSq() && look.lengthSq() ? deg(body.angleTo(look)) : 0;
    })(),
    // The seat under it, while seated: whether it shows, and the world heights of its top and its foot, of its hips
    // (between the two hip joints) and of its lower sole.
    seat: (() => {
      const box = new THREE8.Box3().setFromObject(figure.seatUnder);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      const hipJoints = at("leftUpperLeg").add(at("rightUpperLeg")).multiplyScalar(0.5);
      return { shown: figure.seatUnder.visible, top: r(box.max.y), bottom: r(box.min.y), hips: r(hipJoints.y), feet: r(Math.min(at("rightFoot").y, at("leftFoot").y) - (Number(model.userData.ankleY) || 0) * model.scale.y) };
    })(),
    held: (() => {
      const h = figure.held;
      if (!h) return null;
      const r = (n) => Math.round(n * 1e3) / 1e3;
      h.thing.updateWorldMatrix(true, true);
      const turn = h.thing.getWorldQuaternion(new THREE8.Quaternion());
      const up = new THREE8.Vector3(0, 1, 0).applyQuaternion(turn);
      const front = new THREE8.Vector3(0, 0, -1).applyQuaternion(turn).setY(0);
      const body = new THREE8.Vector3(0, 0, 1).applyQuaternion(docentTurnOf(model, new THREE8.Quaternion())).setY(0);
      const grips = h.side === "left" ? h.how.grips.map(mirroredGrip) : h.how.grips;
      const gripAt = (i) => h.thing.localToWorld(new THREE8.Vector3(...grips[i].at));
      const [mainPalm, otherPalm] = h.side === "left" ? ["leftPalm", "rightPalm"] : ["rightPalm", "leftPalm"];
      const second = grips[1] ? gripAt(1).distanceTo(at(otherPalm)) : null;
      const ahead = new THREE8.Vector3(0, 0, -1).applyQuaternion(turn);
      return {
        front: [r(ahead.x), r(ahead.y), r(ahead.z)],
        tilt: deg(up.angleTo(new THREE8.Vector3(0, 1, 0))),
        facing: front.lengthSq() && body.lengthSq() ? deg(front.angleTo(body)) : 0,
        lowest: r(new THREE8.Box3().setFromObject(h.thing).min.y - floor),
        side: h.side,
        palmOff: r(gripAt(0).distanceTo(at(mainPalm))),
        support: second === null ? null : r(second)
      };
    })(),
    // For each tracked hand: how far it is from its shoulder, and how long the arm is as drawn, in metres.
    reaching: ["left", "right"].flatMap((side, i) => {
      const h = figure.hands[i];
      if (!h.visible) return [];
      const shoulder = at(`${side}UpperArm`);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      return [{ to: r(figure.group.localToWorld(h.position.clone()).distanceTo(shoulder)), arm: r(shoulder.distanceTo(at(`${side}LowerArm`)) + at(`${side}LowerArm`).distanceTo(at(`${side}Hand`))) }];
    })
  };
}
function isDocent(figure) {
  return typeof figure.step === "function";
}

// packages/sdk/src/gate-size.ts
import { PRESS } from "@nswp/core";
var PORTAL_WIDTH = 1.5;
var PORTAL_HEIGHT = 2.1;
var PORTAL_SPRING = PORTAL_HEIGHT - PORTAL_WIDTH / 2;
var PORTAL_SIGN_HEIGHT = PORTAL_HEIGHT + 0.72;
var DOOR_REACH = PRESS.doorReach;
var DOOR_SPACING = 2.5;
var DOOR_GLOW_FADE_S = 0.6;
var DOOR_GLOW_STRENGTH = 1.8;
var MAIN_DOOR_SCALE = 1.25;
var MAIN_DOOR_HEIGHT = PORTAL_HEIGHT * MAIN_DOOR_SCALE;
var MAIN_DOOR_SPRING = MAIN_DOOR_HEIGHT - PORTAL_WIDTH / 2;
var MAIN_DOOR_SIGN_HEIGHT = MAIN_DOOR_HEIGHT + 1.12;
var MAIN_DOOR_NEON = "#ffb45c";
var MAIN_DOOR_HYPERSPACE = "#5aa8ff";

// packages/sdk/src/models.ts
import * as THREE9 from "three";
import { hypot as hypot5 } from "@nswp/core";
function mouldingProfile(hw, hd, bev, c, cd) {
  return [
    [-hw, -hd + bev],
    [-hw + bev, -hd],
    [-c, -hd],
    [-c, -hd + cd],
    [c, -hd + cd],
    [c, -hd],
    [hw - bev, -hd],
    [hw, -hd + bev],
    [hw, hd - bev],
    [hw - bev, hd],
    [c, hd],
    [c, hd - cd],
    [-c, hd - cd],
    [-c, hd],
    [-hw + bev, hd],
    [-hw, hd - bev]
  ];
}
function mouldingPaint(side) {
  if (side === 3 || side === 11) return { glow: 1 };
  if (side === 2 || side === 4 || side === 10 || side === 12) return { shade: 0.55 };
  if (side === 0 || side === 6 || side === 8 || side === 14) return { shade: 1.35 };
  return side === 15 ? { shade: 0.8 } : {};
}
function footprintOf(b, x, z, w, d, height) {
  const [px, , pz] = b.placedAt([x, 0, z]);
  const k = b.placedScale();
  const r = (n) => Math.round(n * 1e3) / 1e3;
  return { at: [r(px), r(pz)], w: r(w * k), d: r(d * k), facing: b.placedFacing(), height: r(height * k) };
}
function addArchFrame(b) {
  const hw = 0.09;
  const hd = 0.11;
  const bev = 0.028;
  const R = PORTAL_WIDTH / 2 + hw;
  const foot = 0.2;
  const profile = mouldingProfile(hw, hd, bev, 0.017, 0.022);
  const frames = [];
  let t = 0;
  const add = (p, x) => {
    const prev = frames[frames.length - 1];
    if (prev) t += hypot5(p[0] - prev.p[0], p[1] - prev.p[1]);
    frames.push({ p, x, y: [0, 0, 1], t });
  };
  add([-R, foot, 0], [-1, 0, 0]);
  const STEPS = 30;
  for (let i = 0; i <= STEPS; i++) {
    const a = Math.PI - i / STEPS * Math.PI;
    add([Math.cos(a) * R, PORTAL_SPRING + Math.sin(a) * R, 0], [Math.cos(a), Math.sin(a), 0]);
  }
  add([R, foot, 0], [1, 0, 0]);
  b.sweep(profile, frames, mouldingPaint);
  for (const x of [-R, R]) {
    b.box([0.3, foot, 0.36], [x, foot / 2, 0], { bevel: 0.025, panel: { margin: 0.05, depth: 0.018, faces: "z+ z-" } });
    b.box([0.34, 0.03, 0.4], [x, foot + 5e-3, 0], { bevel: 0.01, shade: 1.3 });
  }
  b.box([PORTAL_WIDTH + 0.02, 0.05, 0.42], [0, 0.025, 0], { bevel: 0.015 });
  b.line([-PORTAL_WIDTH / 2, 0.051, 0.17], [PORTAL_WIDTH / 2, 0.051, 0.17], 0.03, [0, 1, 0]);
  b.line([-PORTAL_WIDTH / 2, 0.051, -0.17], [PORTAL_WIDTH / 2, 0.051, -0.17], 0.03, [0, 1, 0]);
  for (const x of [-R, R]) b.box([0.24, 0.1, 0.28], [x, PORTAL_SPRING, 0], { bevel: 0.02, shade: 1.2 });
  const top = PORTAL_SPRING + R;
  b.box([0.24, 0.26, 0.28], [0, top + 0.02, 0], { bevel: 0.03, shade: 1.15 });
  for (const z of [0.141, -0.141])
    b.quad([0, top + 0.09, z], [0.05, top + 0.02, z], [0, top - 0.05, z], [-0.05, top + 0.02, z], { glow: 1 }, [0, 0, z > 0 ? 1 : -1]);
}
var MD_HW = 0.09;
var MD_HD = 0.12;
var MD_R = PORTAL_WIDTH / 2 + MD_HW;
var MD_FOOT = 0.2;
var MD_WING_R = MD_R + MD_HW + 0.2;
var MD_WING_SPRING = 1.02;
var MD_WING_HW = 0.05;
var MD_WING_HD = 0.08;
function addMainDoorFrame(b) {
  b.tone.set(3291716);
  const arch = [];
  let t = 0;
  const add = (path, p, x) => {
    const prev = path[path.length - 1];
    if (prev) t += Math.hypot(p[0] - prev.p[0], p[1] - prev.p[1]);
    path.push({ p, x, y: [0, 0, 1], t });
  };
  add(arch, [-MD_R, MD_FOOT, 0], [-1, 0, 0]);
  const STEPS = 20;
  for (let i = 0; i <= STEPS; i++) {
    const a = Math.PI - i / STEPS * Math.PI;
    add(arch, [Math.cos(a) * MD_R, MAIN_DOOR_SPRING + Math.sin(a) * MD_R, 0], [Math.cos(a), Math.sin(a), 0]);
  }
  add(arch, [MD_R, MD_FOOT, 0], [1, 0, 0]);
  b.sweep(mouldingProfile(MD_HW, MD_HD, 0.028, 0.017, 0.022), arch, mouldingPaint);
  for (const z of [MD_HD + 1e-3, -MD_HD - 1e-3]) {
    const r = PORTAL_WIDTH / 2 + 0.012;
    let prev = [-r, MD_FOOT, z];
    const lit = (to) => {
      b.line(prev, to, 0.014, [0, 0, Math.sign(z)]);
      prev = to;
    };
    lit([-r, MAIN_DOOR_SPRING, z]);
    for (let i = 1; i <= STEPS; i++) {
      const a = Math.PI - i / STEPS * Math.PI;
      lit([Math.cos(a) * r, MAIN_DOOR_SPRING + Math.sin(a) * r, z]);
    }
    lit([r, MD_FOOT, z]);
  }
  const meet = Math.acos(-(MD_R + MD_HW) / MD_WING_R);
  for (const side of [-1, 1]) {
    const points = [[[-MD_WING_R, 0.06, -0.02], [-1, 0, 0]]];
    const W = 8;
    for (let i = 0; i <= W; i++) {
      const a = Math.PI - i / W * (Math.PI - meet);
      points.push([[Math.cos(a) * MD_WING_R, MD_WING_SPRING + Math.sin(a) * MD_WING_R, -0.02], [Math.cos(a), Math.sin(a), 0]]);
    }
    const placed = side < 0 ? points : points.map(([p, x]) => [[-p[0], p[1], p[2]], [-x[0], x[1], x[2]]]).reverse();
    const wing = [];
    t = 0;
    for (const [p, x] of placed) add(wing, p, x);
    b.sweep(mouldingProfile(MD_WING_HW, MD_WING_HD, 0.016, 0.01, 0.014), wing, mouldingPaint);
    b.box([0.3, 0.06, 0.3], [side * MD_WING_R, 0.03, -0.02], { bevel: 0.012, shade: 1.2 });
  }
  for (const x of [-MD_R, MD_R]) {
    b.box([0.3, MD_FOOT, 0.4], [x, MD_FOOT / 2, 0], { bevel: 0.025, panel: { margin: 0.05, depth: 0.018, faces: "z+ z-" } });
    b.box([0.34, 0.03, 0.44], [x, MD_FOOT + 5e-3, 0], { bevel: 0.01, shade: 1.3 });
  }
  b.box([PORTAL_WIDTH + 0.02, 0.05, 0.46], [0, 0.025, 0], { bevel: 0.015 });
  for (const z of [0.19, -0.19]) b.line([-PORTAL_WIDTH / 2, 0.051, z], [PORTAL_WIDTH / 2, 0.051, z], 0.03, [0, 1, 0]);
  const crown = MAIN_DOOR_SPRING + MD_R + MD_HW;
  for (const [x, w, h] of [[-0.1, 0.05, 0.3], [0, 0.07, 0.46], [0.1, 0.05, 0.3]]) {
    b.box([w, h, 0.12], [x, crown - 0.05 + h / 2, 0], { bevel: 0.01, shade: 1.1 });
    for (const z of [0.0605, -0.0605]) b.line([x, crown - 0.02, z], [x, crown - 0.05 + h - 0.015, z], 0.012, [0, 0, Math.sign(z)]);
  }
}
function addWall(b, length, height, o = {}) {
  const bays = Math.max(1, Math.round(length / 2));
  const bay = length / bays;
  const paint = { color: o.color };
  b.box([length, 0.2, 0.3], [0, 0.1, 0], { ...paint, bevel: 0.03, shade: 1.15 });
  b.box([length, 0.14, 0.34], [0, height - 0.07, 0], { ...paint, bevel: 0.03, shade: 1.2 });
  b.line([-length / 2, 0.205, 0.13], [length / 2, 0.205, 0.13], 0.025, [0, 1, 0], { glow: 0.9 });
  for (let i = 0; i < bays; i++) {
    const x = -length / 2 + bay * (i + 0.5);
    b.box([bay - 0.16, height - 0.34, 0.16], [x, height / 2, 0], { ...paint, bevel: 0.02, panel: { margin: 0.16, depth: 0.035, faces: "z+" } });
    b.box([bay - 0.9, 0.05, 0.02], [x, height - 0.62, 0.062], { glow: 0.55 });
  }
  for (let i = 0; i <= bays; i++) {
    const x = -length / 2 + bay * i;
    b.box([0.16, height - 0.3, 0.26], [x, height / 2, 0.02], { ...paint, bevel: 0.025, shade: 1.1 });
    b.line([x, 0.24, 0.151], [x, height - 0.2, 0.151], 0.022, [0, 0, 1], { glow: 0.8 });
  }
}
function addPlinth(b) {
  b.box([0.7, 0.08, 0.7], [0, 0.04, 0], { bevel: 0.02, shade: 1.15 });
  b.box([0.54, 0.76, 0.54], [0, 0.46, 0], { bevel: 0.02, panel: { margin: 0.07, depth: 0.02 } });
  b.box([0.46, 0.04, 0.46], [0, 0.86, 0], { glow: 0.85 });
  b.box([0.66, 0.1, 0.66], [0, 0.95, 0], { bevel: 0.03, shade: 1.2 });
  return { footprint: footprintOf(b, 0, 0, 0.7, 0.7, 1) };
}
var BENCH_LENGTH = 1.4;
var BENCH_SHORTEST = 0.6;
var BENCH_LONGEST = 12;
var BENCH_SPAN = 1.6;
function addBench(b, soft, options = {}) {
  const back = options.back !== false;
  const r = (n) => Math.round(n * 1e3) / 1e3;
  const asked = options.length;
  const L = r(typeof asked === "number" && Number.isFinite(asked) ? Math.min(BENCH_LONGEST, Math.max(BENCH_SHORTEST, asked)) : BENCH_LENGTH);
  b.box([L, 0.07, 0.46], [0, 0.45, 0], { bevel: 0.02, color: soft });
  const glow = r(L / 2 - 0.04);
  b.line([-glow, 0.412, 0.2], [glow, 0.412, 0.2], 0.018, [0, -1, 0], { glow: 0.9 });
  const slats = Math.max(2, Math.floor((L - 0.19) / 0.23 + 1e-9) + 1);
  if (back) {
    for (let i = 0; i < slats; i++) b.box([0.17, 0.3, 0.03], [r((i - (slats - 1) / 2) * 0.23), 0.69, -0.2], { bevel: 8e-3, color: soft });
    b.box([L, 0.05, 0.06], [0, 0.88, -0.2], { bevel: 0.015, shade: 1.2 });
  }
  const end = r(L / 2 - 0.06);
  const pairs = Math.max(2, Math.ceil(2 * end / BENCH_SPAN - 1e-9) + 1);
  for (let i = 0; i < pairs; i++) {
    const x = r(-end + 2 * end * i / (pairs - 1));
    if (back) b.box([0.05, 0.86, 0.05], [x, 0.45, -0.2], { bevel: 0.012 });
    else b.box([0.05, 0.42, 0.05], [x, 0.21, -0.18], { bevel: 0.012 });
    b.box([0.05, 0.42, 0.05], [x, 0.21, 0.18], { bevel: 0.012 });
    b.box([0.06, 0.04, 0.46], [x, 0.02, 0], { bevel: 0.01, shade: 1.2 });
    b.box([0.05, 0.035, 0.36], [x, 0.4, 0], { bevel: 8e-3 });
  }
  const [sx, sy, sz] = b.placedAt([0, 0.485, 0.03]);
  const k = b.placedScale();
  return { footprint: footprintOf(b, 0, -0.01, L, 0.48, back ? 0.9 : 0.5), seat: { at: [r(sx), r(sy), r(sz)], facing: b.placedFacing(), height: r(0.485 * k), w: r(L * k) } };
}
var STOOL_HEIGHT = 0.72;
function addStool(b, soft, options = {}) {
  const r = (n) => Math.round(n * 1e3) / 1e3;
  const asked = options.height;
  const h = r(typeof asked === "number" && Number.isFinite(asked) ? Math.min(0.9, Math.max(0.45, asked)) : STOOL_HEIGHT);
  b.box([0.38, 0.05, 0.38], [0, h - 0.025, 0], { bevel: 0.015, color: soft });
  b.line([-0.15, h - 0.056, 0.17], [0.15, h - 0.056, 0.17], 0.014, [0, -1, 0], { glow: 0.9 });
  for (const [x, z] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) b.box([0.04, h - 0.05, 0.04], [x, (h - 0.05) / 2, z], { bevel: 0.01 });
  const foot = r(Math.min(0.32, h - 0.3));
  b.box([0.34, 0.025, 0.03], [0, foot, 0.15], { bevel: 6e-3, shade: 1.2 });
  b.box([0.34, 0.025, 0.03], [0, foot, -0.15], { bevel: 6e-3, shade: 1.2 });
  b.box([0.03, 0.025, 0.34], [0.15, foot, 0], { bevel: 6e-3, shade: 1.2 });
  b.box([0.03, 0.025, 0.34], [-0.15, foot, 0], { bevel: 6e-3, shade: 1.2 });
  const [sx, sy, sz] = b.placedAt([0, h, 0]);
  const k = b.placedScale();
  return { footprint: footprintOf(b, 0, 0, 0.4, 0.4, h), seat: { at: [r(sx), r(sy), r(sz)], facing: b.placedFacing(), height: r(h * k), w: r(0.4 * k) } };
}
function addTable(b, soft) {
  b.box([1.2, 0.05, 0.7], [0, 0.725, 0], { bevel: 0.018, color: soft });
  const y = 0.751;
  const [x, z] = [0.5, 0.25];
  b.line([-x, y, z], [x, y, z], 0.014, [0, 1, 0]);
  b.line([x, y, z], [x, y, -z], 0.014, [0, 1, 0]);
  b.line([x, y, -z], [-x, y, -z], 0.014, [0, 1, 0]);
  b.line([-x, y, -z], [-x, y, z], 0.014, [0, 1, 0]);
  b.box([1.06, 0.07, 0.56], [0, 0.665, 0], { bevel: 0.012, shade: 0.8 });
  for (const [lx, lz] of [[-0.5, -0.24], [0.5, -0.24], [-0.5, 0.24], [0.5, 0.24]])
    b.lathe([[0.022, 0], [0.03, 0.04], [0.04, 0.63]], [lx, 0, lz], 4, () => ({ shade: 1.1 }), { turn: Math.PI / 4 });
  return { footprint: footprintOf(b, 0, 0, 1.2, 0.7, 0.75) };
}
function addLamp(b) {
  b.lathe([[0.21, 0], [0.21, 0.03], [0.1, 0.07], [0.035, 0.11]], [0, 0, 0], 8, (row) => ({ shade: row === 1 ? 1.3 : 1 }));
  b.lathe([[0.03, 0.11], [0.022, 1.42]], [0, 0, 0], 6);
  b.lathe([[0.022, 1.42], [0.15, 1.46], [0.15, 1.49], [0.13, 1.49]], [0, 0, 0], 8, () => ({ shade: 1.2 }));
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    b.box([0.022, 0.3, 0.022], [Math.cos(a) * 0.13, 1.64, Math.sin(a) * 0.13], { bevel: 5e-3 });
  }
  b.lathe([[1e-3, 1.5], [0.085, 1.64], [1e-3, 1.78]], [0, 0, 0], 4, () => ({ glow: 1 }), { turn: Math.PI / 4 });
  b.lathe([[0.16, 1.79], [0.16, 1.82], [0.06, 1.88], [1e-3, 1.9]], [0, 0, 0], 8, () => ({ shade: 1.2 }));
  return { footprint: footprintOf(b, 0, 0, 0.42, 0.42, 1.9) };
}
function addPlant(b, soft, seed = 1) {
  b.lathe([[0.17, 0], [0.25, 0.32], [0.27, 0.34], [0.27, 0.37], [0.22, 0.37]], [0, 0, 0], 4, (row) => ({ shade: row >= 2 ? 1.3 : 1 }), { turn: Math.PI / 4 });
  b.line([-0.2, 0.2, 0.211], [0.2, 0.2, 0.211], 0.016, [0, 0, 1], { glow: 0.7 });
  b.line([0.2, 0.2, -0.211], [-0.2, 0.2, -0.211], 0.016, [0, 0, -1], { glow: 0.7 });
  let s = seed * 9301 + 49297;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const blades = 11;
  for (let i = 0; i < blades; i++) {
    const turn = i / blades * Math.PI * 2 + rand() * 0.5;
    const lean = 0.18 + rand() * 0.75;
    const long = 0.55 + rand() * 0.5;
    const wide = 0.07 + rand() * 0.04;
    const [cx, cz] = [Math.cos(turn), Math.sin(turn)];
    const out = (d, h, side) => [cx * d - cz * side, 0.37 + h, cz * d + cx * side];
    const base = out(0.05, 0, 0);
    const mid = long * 0.55;
    const [l, r] = [out(Math.sin(lean) * mid, Math.cos(lean) * mid, wide), out(Math.sin(lean) * mid, Math.cos(lean) * mid, -wide)];
    const keel = out(Math.sin(lean) * mid * 0.86, Math.cos(lean) * mid * 0.86 - 0.03, 0);
    const tip = out(Math.sin(lean * 1.25) * long, Math.cos(lean * 1.25) * long, 0);
    const up = [cx * Math.cos(lean), Math.sin(lean), cz * Math.cos(lean)];
    const down = [-up[0], -up[1], -up[2]];
    b.tri(base, l, keel, { color: soft, shade: 1.15 }, up);
    b.tri(base, keel, r, { color: soft, shade: 0.9 }, up);
    b.tri(l, tip, keel, { color: soft, shade: 1.3, glow: 0.12 }, up);
    b.tri(keel, tip, r, { color: soft, shade: 1.05, glow: 0.12 }, up);
    b.tri(base, l, keel, { color: soft, shade: 0.6 }, down);
    b.tri(base, keel, r, { color: soft, shade: 0.5 }, down);
    b.tri(l, tip, keel, { color: soft, shade: 0.7 }, down);
    b.tri(keel, tip, r, { color: soft, shade: 0.6 }, down);
  }
  return { footprint: footprintOf(b, 0, 0, 0.54, 0.54, 1) };
}
function addPictureFrame(b, w, h) {
  const bar = 0.07;
  b.box([w + bar * 2, bar, 0.06], [0, h / 2 + bar / 2, 0], { bevel: 0.014, shade: 1.15 });
  b.box([w + bar * 2, bar, 0.06], [0, -h / 2 - bar / 2, 0], { bevel: 0.014, shade: 1.15 });
  b.box([bar, h, 0.06], [-w / 2 - bar / 2, 0, 0], { bevel: 0.014, shade: 1.15 });
  b.box([bar, h, 0.06], [w / 2 + bar / 2, 0, 0], { bevel: 0.014, shade: 1.15 });
  b.box([w + 0.02, h + 0.02, 0.02], [0, 0, -0.02], { shade: 0.5 });
  b.line([-w / 2, -h / 2 - bar - 1e-3, 0.02], [w / 2, -h / 2 - bar - 1e-3, 0.02], 0.014, [0, -1, 0], { glow: 0.8 });
}
function loopFrames(at, steps) {
  const pts = Array.from({ length: steps }, (_, i) => new THREE9.Vector3(...at(i / steps)));
  const middle = pts.reduce((sum, p) => sum.add(p), new THREE9.Vector3()).multiplyScalar(1 / steps);
  let length = 0;
  return pts.map((p, i) => {
    const next = pts[(i + 1) % steps];
    const prev = pts[(i + steps - 1) % steps];
    const tangent = next.clone().sub(prev).normalize();
    const away = p.clone().sub(middle);
    const y = tangent.clone().cross(away).normalize();
    const x = y.clone().cross(tangent).normalize();
    if (i > 0) length += p.distanceTo(prev);
    return { p: [p.x, p.y, p.z], x: [x.x, x.y, x.z], y: [y.x, y.y, y.z], t: length };
  });
}
function bandProfile(wide, thick) {
  const [w, t, e] = [wide / 2, thick / 2, Math.min(thick, wide) * 0.3];
  return [[-t, -w + e], [-t + e, -w], [t - e, -w], [t, -w + e], [t, -0.012], [t + 4e-3, -0.012], [t + 4e-3, 0.012], [t, 0.012], [t, w - e], [t - e, w], [-t + e, w], [-t, w - e]];
}
function metalTone(ground) {
  return new THREE9.Color(ground).multiplyScalar(2.4).lerp(new THREE9.Color(1450542), 0.5);
}
function addKnot(b, size = 0.7, p = 2, q = 3) {
  const [R, r] = [1, 0.48];
  const k = size / (2 * (R + r));
  const frames = loopFrames((u) => {
    const t = u * Math.PI * 2;
    const out = R + r * Math.cos(q * t);
    return [out * Math.cos(p * t) * k, out * Math.sin(p * t) * k, r * Math.sin(q * t) * k * 1.3];
  }, 60 * Math.max(p, q));
  const wide = size * (q > 3 ? 0.1 : 0.14);
  b.sweep(bandProfile(wide, size * 0.04), frames, (side) => side === 5 ? { glow: 1 } : side === 1 || side === 9 ? { shade: 1.35 } : side === 11 || side === 0 || side === 10 ? { shade: 0.75 } : {}, { loop: true });
}
function addHelix(b, size = 0.8) {
  const radius = size * 0.2;
  const turns = 1.5;
  const steps = 64;
  for (const start of [0, Math.PI]) {
    const frames = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const a = start + u * turns * Math.PI * 2;
      const out = radius * (0.25 + 0.75 * Math.sin(u * Math.PI));
      const x = new THREE9.Vector3(Math.cos(a), 0, Math.sin(a));
      const travel = new THREE9.Vector3(-Math.sin(a) * out * turns * Math.PI * 2, size, Math.cos(a) * out * turns * Math.PI * 2).normalize();
      const y = travel.clone().cross(x).normalize();
      frames.push({ p: [x.x * out, size * (u - 0.5), x.z * out], x: [x.x, x.y, x.z], y: [y.x, y.y, y.z], t: u * size * 3 });
    }
    b.sweep(bandProfile(size * 0.1, size * 0.03), frames, (side) => side === 5 ? { glow: 1 } : side === 1 || side === 9 ? { shade: 1.35 } : side >= 10 || side === 0 ? { shade: 0.7 } : {});
  }
  for (let i = 1; i < 9; i++) {
    const u = i / 9;
    const a = u * turns * Math.PI * 2;
    const out = radius * (0.25 + 0.75 * Math.sin(u * Math.PI));
    b.place(new THREE9.Matrix4().makeRotationY(-a).setPosition(0, size * (u - 0.5), 0));
    b.box([out * 2, size * 0.012, size * 0.012], [0, 0, 0], { glow: 0.8 });
  }
  b.at();
}
function addGyro(b, size = 0.7) {
  const hoops = [
    [0.5, [1, 0, 0], [0, 1, 0]],
    [0.39, [0, 0, 1], [0.34, 0.94, 0]],
    [0.28, [0.8, 0, 0.6], [-0.3, 0.87, 0.4]]
  ];
  for (const [radius, e1raw, e2raw] of hoops) {
    const e12 = new THREE9.Vector3(...e1raw).normalize();
    const n = e12.clone().cross(new THREE9.Vector3(...e2raw)).normalize();
    const e22 = n.clone().cross(e12);
    const frames = [];
    const steps = 48;
    for (let i = 0; i < steps; i++) {
      const a = i / steps * Math.PI * 2;
      const out = e12.clone().multiplyScalar(Math.cos(a)).addScaledVector(e22, Math.sin(a));
      frames.push({ p: [out.x * radius * size, out.y * radius * size, out.z * radius * size], x: [out.x, out.y, out.z], y: [-n.x, -n.y, -n.z], t: a * radius * size });
    }
    b.sweep(bandProfile(size * 0.075, size * 0.03), frames, (side) => side === 5 ? { glow: 1 } : side === 1 || side === 9 ? { shade: 1.35 } : side >= 10 || side === 0 ? { shade: 0.7 } : {}, { loop: true });
  }
  const r = size * 0.1;
  b.lathe([[5e-4, -r * 1.5], [r, 0], [5e-4, r * 1.5]], [0, 0, 0], 4, () => ({ glow: 0.9 }));
}
function addCrystal(b, size = 0.8, seed = 1, at = [0, 0, 0], degrees = 0) {
  let s = seed * 9301 + 49297;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const base = new THREE9.Matrix4().makeRotationY(THREE9.MathUtils.degToRad(degrees)).setPosition(...at);
  const shard = (lean, turn, long, thick, sides) => {
    const m = new THREE9.Matrix4().makeRotationY(turn).multiply(new THREE9.Matrix4().makeRotationZ(lean));
    b.place(base.clone().multiply(m));
    const lit = 0.1 + rand() * 0.15;
    b.lathe([[5e-4, 0], [thick, long * 0.1], [thick * 0.92, long * 0.72], [5e-4, long]], [0, 0, 0], sides, (row) => row === 2 ? { shade: 1.5, glow: lit } : row === 0 ? { shade: 0.7 } : { shade: 0.95 + rand() * 0.3 }, { turn: rand() * 3 });
  };
  shard(0.04, 0, size, size * 0.13, 6);
  const more = 6;
  for (let i = 0; i < more; i++) shard(0.35 + rand() * 0.5, i / more * Math.PI * 2 + rand() * 0.6, size * (0.35 + rand() * 0.4), size * (0.05 + rand() * 0.045), 5);
}
function addSpiral(b, size = 0.8) {
  const count = 17;
  const bar = size * 0.02;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const half = size * (0.1 + 0.2 * Math.sin(u * Math.PI));
    b.place(new THREE9.Matrix4().makeRotationY(u * 2.4).setPosition(0, size * (u - 0.5), 0));
    const lit = i % 3 === 1 ? { glow: 0.9 } : { bevel: bar * 0.3, shade: 1 + i % 2 * 0.25 };
    for (const k of [1, -1]) {
      b.box([half * 2 + bar, bar, bar], [0, 0, k * half], lit);
      b.box([bar, bar, half * 2 - bar], [k * half, 0, 0], lit);
    }
  }
  b.at();
  b.lathe([[size * 0.012, -size * 0.5], [size * 0.012, size * 0.5]], [0, 0, 0], 4);
  for (const k of [1, -1]) b.lathe([[5e-4, k * size * 0.5 - size * 0.05], [size * 0.035, k * size * 0.5], [5e-4, k * size * 0.5 + size * 0.05]], [0, 0, 0], 4, () => ({ glow: 1 }));
}
function addTree(b, leaf, seed = 1, tall = 2.4) {
  let s = seed * 9301 + 49297;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const turn = rand() * Math.PI;
  b.lathe([[0.2, 0], [0.13, 0.22], [0.1, tall * 0.5], [0.07, tall]], [0, 0, 0], 6, (row) => ({ shade: row === 0 ? 1.2 : 0.9 }), { twist: 0.9, turn });
  for (let i = 0; i < 3; i++) {
    const a = turn + i / 3 * Math.PI * 2;
    const [cx, cz] = [Math.cos(a), Math.sin(a)];
    const side = [-cz * 0.05, 0, cx * 0.05];
    for (const k of [1, -1])
      b.tri([cx * 0.14 + side[0] * k, 0, cz * 0.14 + side[2] * k], [cx * 0.42, 0, cz * 0.42], [cx * 0.12, 0.3, cz * 0.12], { shade: k > 0 ? 1.1 : 0.8 }, [side[0] * k, 0.02, side[2] * k]);
  }
  const tiers = 3 + seed % 2;
  let y = tall * 0.58;
  for (let i = 0; i < tiers; i++) {
    const u = i / tiers;
    const r = (1.02 - u * 0.7) * (0.9 + rand() * 0.2);
    const high = 0.62 - u * 0.12;
    b.lathe(
      [[r * 0.2, y + 0.06], [r, y], [r * 0.985, y + 0.035], [r * 0.42, y + high * 0.6], [0.03, y + high]],
      [0, 0, 0],
      7,
      (row) => row === 0 ? { color: leaf, glow: 0.22, shade: 1.2 } : row === 1 ? { glow: 0.9 } : { color: leaf, shade: row === 2 ? 1 : 0.7 },
      { turn: turn + i * 0.45 }
    );
    y += high * 0.62;
  }
  b.lathe([[5e-4, y + 0.16], [0.07, y + 0.27], [5e-4, y + 0.4]], [0, 0, 0], 4, () => ({ glow: 1 }), { turn });
}

export {
  watchDocentView,
  SKY_GLSL,
  createAlloy,
  MeshBuilder,
  shareSkeletons,
  inPalette,
  torsoAt,
  heldTurn,
  mirroredGrip,
  heldInPalm,
  holdInHand,
  palmOnGrip,
  howHeld,
  HELD_CLOSED,
  HELD_ONE_HAND,
  PERSON_FACES,
  EYE_DOTS,
  CHEST_DOTS,
  emojiDots,
  DOCENT_LIMITS,
  DOCENT_MESH,
  docentMeshBySize,
  DOCENT_STANDING_EYES,
  DOCENT_SPEAKING,
  docentFile,
  docentFileNow,
  docentPlan,
  createDocent,
  docentStance,
  isDocent,
  PORTAL_WIDTH,
  PORTAL_HEIGHT,
  PORTAL_SPRING,
  PORTAL_SIGN_HEIGHT,
  DOOR_REACH,
  DOOR_SPACING,
  DOOR_GLOW_FADE_S,
  DOOR_GLOW_STRENGTH,
  MAIN_DOOR_SCALE,
  MAIN_DOOR_HEIGHT,
  MAIN_DOOR_SPRING,
  MAIN_DOOR_SIGN_HEIGHT,
  MAIN_DOOR_NEON,
  MAIN_DOOR_HYPERSPACE,
  mouldingProfile,
  mouldingPaint,
  addArchFrame,
  addMainDoorFrame,
  addWall,
  addPlinth,
  BENCH_LENGTH,
  BENCH_SHORTEST,
  BENCH_LONGEST,
  addBench,
  STOOL_HEIGHT,
  addStool,
  addTable,
  addLamp,
  addPlant,
  addPictureFrame,
  loopFrames,
  bandProfile,
  metalTone,
  addKnot,
  addHelix,
  addGyro,
  addCrystal,
  addSpiral,
  addTree
};
