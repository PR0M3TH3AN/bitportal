import {
  COMMENT_BOOK,
  COMMENT_ROW_SAYS,
  MENU_AIM,
  RUN,
  askWorldSigner,
  commentPlace,
  commentRows,
  commentShelf,
  createMenuAim,
  holdHands,
  runningBuild,
  runsFor
} from "./shared_TQFQSTLU.js";
import {
  createKeyboard,
  createVoice,
  kitBoard,
  noteHit,
  onKitFront
} from "./shared_WWDKFZVK.js";
import "./shared_OVPR3JCM.js";
import {
  freeMouseForTool
} from "./shared_PHZUXQL2.js";
import {
  addViewCover
} from "./shared_5WQJYRBA.js";
import {
  outOfVr,
  refusedForNow,
  refusedWords,
  worldSigner
} from "./shared_CYB66FR6.js";
import {
  windowsShownInVr
} from "./shared_VE3CIOSI.js";
import "./shared_CJDMDG76.js";
import "./shared_WKX4CVEF.js";
import {
  ICONS,
  SHEET_LOOK
} from "./shared_YB3HQIRI.js";
import {
  askOwn,
  clientBelieved,
  learnFrom
} from "./shared_GIGW6D57.js";
import "./shared_RQ4ZPILV.js";
import "./shared_VSBXP4I7.js";
import {
  CLIENT_WORD_MS,
  clientMouse,
  framed
} from "./shared_SVWJED46.js";
import "./shared_QDREWCLE.js";

// packages/sdk/src/comment-tool.ts
import * as THREE4 from "three";
import { COMMENT_LIMITS, COMMENT_NOT_GONE as COMMENT_NOT_GONE2 } from "@nswp/core";

// packages/sdk/src/comment-book.ts
import { cleanLine, COMMENT_TO_SESSION, isCommentId, readSpatialComment, SESSION_KINDS } from "@nswp/core";
var commentRefusal = (e) => /quota/i.test(e?.name ?? "") ? "no-room" : "not-kept";
function newCommentId() {
  return [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function readKeptComment(raw) {
  const words = raw?.text;
  if (words !== "") return readSpatialComment(raw);
  const read = readSpatialComment({ ...raw, text: "." });
  return read && { ...read, text: "" };
}
function createCommentBook(place, store) {
  const key = COMMENT_BOOK.key + place;
  const take = () => {
    try {
      const raw = store?.getItem(key);
      if (!raw || raw.length > COMMENT_BOOK.chars) return raw ? null : [];
      const kept = JSON.parse(raw);
      return Array.isArray(kept) ? kept.slice(0, COMMENT_BOOK.most).flatMap((c) => readKeptComment(c) ?? []) : [];
    } catch {
      return null;
    }
  };
  let list = take() ?? [];
  const fresh = () => {
    const there = take();
    if (there) list = [...list.filter((c) => unkept.has(c.id) && !there.some((t) => t.id === c.id)), ...there];
  };
  const unkept = /* @__PURE__ */ new Set();
  const write = () => {
    const raw = JSON.stringify(list.filter((c) => !unkept.has(c.id)));
    if (!store || raw.length > COMMENT_BOOK.chars) return "not-kept";
    try {
      if (raw === "[]") store.removeItem(key);
      else store.setItem(key, raw);
      return "kept";
    } catch (e) {
      return commentRefusal(e);
    }
  };
  const wentKey = COMMENT_BOOK.went + place;
  const takeWent = () => {
    const out = /* @__PURE__ */ new Map();
    try {
      for (const [id, to] of Object.entries(JSON.parse(store?.getItem(wentKey) ?? "{}"))) {
        const name = cleanLine(to?.name, COMMENT_TO_SESSION.name);
        const kind = SESSION_KINDS.find((k) => k === to?.kind);
        const computer = cleanLine(to?.computer, COMMENT_TO_SESSION.name);
        if (isCommentId(id) && name && out.size < COMMENT_BOOK.most) out.set(id, { name, ...kind ? { kind } : {}, ...computer ? { computer } : {}, ...to?.off === true ? { off: true } : {} });
      }
    } catch {
    }
    return out;
  };
  const went = takeWent();
  const setWent = (id, to) => {
    if (!to && !went.has(id)) return;
    if (to) went.set(id, to);
    else went.delete(id);
    const all = new Map([...takeWent(), ...went]);
    if (!to) all.delete(id);
    try {
      if (all.size) store?.setItem(wentKey, JSON.stringify(Object.fromEntries(all)));
      else store?.removeItem(wentKey);
    } catch {
    }
  };
  return {
    went: (id) => went.get(id) ?? null,
    setWent,
    get list() {
      return list;
    },
    put(comment, was = comment.id) {
      fresh();
      const at = list.findIndex((c) => c.id === was);
      if (at < 0 && list.length >= COMMENT_BOOK.most) return "full";
      unkept.delete(was);
      list = at < 0 ? [comment, ...list] : list.map((c, i) => i === at ? comment : c);
      const how = write();
      if (how === "kept") return how;
      unkept.add(comment.id);
      write();
      return how;
    },
    remove(id) {
      fresh();
      unkept.delete(id);
      setWent(id, null);
      list = list.filter((c) => c.id !== id);
      write();
    },
    room() {
      if (!store) return "not-kept";
      try {
        store.setItem(COMMENT_BOOK.tried, "-".repeat(COMMENT_BOOK.room));
        return "kept";
      } catch (e) {
        return commentRefusal(e);
      } finally {
        try {
          store.removeItem(COMMENT_BOOK.tried);
        } catch {
        }
      }
    }
  };
}

// packages/sdk/src/comment-ink.ts
import * as THREE from "three";
var COMMENT_COLOURS = [
  { name: "Amber", hex: "#ffbb32" },
  { name: "Aqua", hex: "#1beaff" },
  { name: "Rose", hex: "#ff4380" },
  { name: "White", hex: "#ffffff" }
];
var COMMENT_INK = { width: { of: 5e-3, least: 5e-3, most: 0.4 }, pin: { of: 0.05, least: 0.09, most: 3 } };
var inkFar = (c) => Math.hypot(...c.view.positionMm.map((v, i) => v - c.anchorMm[i])) / 1e3;
var inkSize = (far, s) => Math.min(s.most, Math.max(s.least, far * s.of));
var commentWidth = (c) => inkSize(inkFar(c), COMMENT_INK.width) * c.weight;
var commentPinHeight = (c) => inkSize(inkFar(c), COMMENT_INK.pin);
function commentPinHead(c, into) {
  const h = commentPinHeight(c);
  into.center.set(c.anchorMm[0] / 1e3, c.anchorMm[1] / 1e3 + h * 0.8, c.anchorMm[2] / 1e3);
  into.radius = h * 0.32;
  return into;
}
var inkBall = new THREE.OctahedronGeometry(1, 1);
function createCommentInk() {
  const geometry = new THREE.BufferGeometry();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false, toneMapped: false }));
  mesh.name = "nswp-comments";
  mesh.raycast = () => {
  };
  mesh.visible = false;
  mesh.frustumCulled = false;
  let at = new Float32Array(0);
  let shade = new Float32Array(0);
  let index = new Uint32Array(0);
  let points = 0;
  let corners = 0;
  const colour = new THREE.Color();
  const last = new THREE.Vector3();
  const side = new THREE.Vector3();
  const along = new THREE.Vector3();
  const up = new THREE.Vector3();
  const p = new THREE.Vector3();
  const eye = new THREE.Vector3();
  let half = 0;
  let inLine = 0;
  const room = (morePoints, moreCorners) => {
    const grown = (old, need) => {
      if (need <= old.length) return old;
      const next = new old.constructor(Math.max(need, old.length * 2, 1536));
      next.set(old);
      return next;
    };
    const [a, s, i] = [grown(at, (points + morePoints) * 3), grown(shade, (points + morePoints) * 3), grown(index, corners + moreCorners)];
    if (a === at && s === shade && i === index) return;
    [at, shade, index] = [a, s, i];
    geometry.dispose();
    geometry.setAttribute("position", new THREE.BufferAttribute(at, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("color", new THREE.BufferAttribute(shade, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setIndex(new THREE.BufferAttribute(index, 1).setUsage(THREE.DynamicDrawUsage));
  };
  const vertex = (x, y, z) => {
    at.set([x, y, z], points * 3);
    shade.set([colour.r, colour.g, colour.b], points * 3);
    return points++;
  };
  const ball = (c, r) => {
    const from = inkBall.getAttribute("position");
    room(from.count, from.count);
    for (let i = 0; i < from.count; i++) index[corners++] = vertex(c.x + from.getX(i) * r, c.y + from.getY(i) * r, c.z + from.getZ(i) * r);
  };
  const ring = (c, joined) => {
    up.crossVectors(along, side);
    for (let k = 0; k < 3; k++) {
      const [x, y] = [Math.cos(k * Math.PI * 2 / 3) * half, Math.sin(k * Math.PI * 2 / 3) * half];
      vertex(c.x + side.x * x + up.x * y, c.y + side.y * x + up.y * y, c.z + side.z * x + up.z * y);
    }
    if (!joined) return;
    const [now, was] = [points - 3, points - 6];
    for (let k = 0; k < 3; k++) {
      const n = (k + 1) % 3;
      index.set([was + k, was + n, now + k, was + n, now + n, now + k], corners);
      corners += 6;
    }
  };
  const lifted = (point) => p.copy(eye).sub(point).normalize().multiplyScalar(half).add(point);
  const extend = (point) => {
    lifted(point);
    if (inLine === 0) {
      ball(p, half * 2.4);
    } else {
      along.subVectors(p, last);
      if (along.lengthSq() < 1e-12) return;
      along.normalize();
      if (inLine > 1) side.addScaledVector(along, -side.dot(along));
      if (inLine === 1 || side.lengthSq() < 1e-6) {
        side.set(0, 0, 0).setComponent([Math.abs(along.x), Math.abs(along.y), Math.abs(along.z)].reduce((m, v, i, all) => v < all[m] ? i : m, 0), 1);
        side.addScaledVector(along, -side.dot(along));
      }
      side.normalize();
      room(6, 6 * 3);
      if (inLine === 1) ring(last, false);
      ring(p, true);
    }
    last.copy(p);
    inLine++;
  };
  const begin = (c) => {
    colour.set(c.color);
    half = commentWidth(c) / 2;
    eye.fromArray(c.view.positionMm).divideScalar(1e3);
    inLine = 0;
  };
  const drawn = (firstPoint = 0, firstCorner = 0) => {
    geometry.setDrawRange(0, corners);
    mesh.visible = corners > 0;
    if (!corners) return;
    for (const name of ["position", "color"]) {
      const a = geometry.getAttribute(name);
      a.addUpdateRange(firstPoint * 3, (points - firstPoint) * 3);
      a.needsUpdate = true;
    }
    geometry.index.addUpdateRange(firstCorner, corners - firstCorner);
    geometry.index.needsUpdate = true;
  };
  const head = new THREE.Sphere();
  const q = new THREE.Vector3();
  return {
    mesh,
    show(waiting, hand) {
      points = corners = 0;
      for (const c of waiting) {
        if (c.id === hand?.id) continue;
        colour.set(c.color);
        commentPinHead(c, head);
        ball(head.center, head.radius);
        room(4, 12);
        const [r, y] = [head.radius * 0.8, head.center.y - head.radius * 0.45];
        const tip = vertex(head.center.x, c.anchorMm[1] / 1e3, head.center.z);
        const around = [0, 1, 2].map((k) => vertex(head.center.x + Math.cos(k * Math.PI * 2 / 3) * r, y, head.center.z + Math.sin(k * Math.PI * 2 / 3) * r));
        for (let k = 0; k < 3; k++) index.set([tip, around[k], around[(k + 1) % 3]], corners), corners += 3;
      }
      for (const mark of hand?.marks ?? []) {
        begin(hand);
        for (const point of mark.pointsMm) extend(q.fromArray(point).divideScalar(1e3));
      }
      drawn();
    },
    add(point) {
      const [firstPoint, firstCorner] = [points, corners];
      extend(point);
      if (points > firstPoint) drawn(firstPoint, firstCorner);
    },
    beneath(on) {
      mesh.material.depthWrite = !on;
      mesh.renderOrder = on ? 1e3 : 0;
    },
    dispose() {
      mesh.removeFromParent();
      geometry.dispose();
      mesh.material.dispose();
    }
  };
}

// packages/sdk/src/comment-reach.ts
import * as THREE2 from "three";
var COMMENT_REACH = { far: 400, restFor: 8, large: 3e3, lookAgainMs: 1500 };
var reachRay = new THREE2.Ray();
var reachBack = new THREE2.Matrix4();
var reachBox = new THREE2.Box3();
var reachNormals = new THREE2.Matrix3();
var [reachA, reachB, reachC, reachAt] = [new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Vector3()];
function isCommentable(mesh) {
  if (!mesh.isMesh || mesh.isSkinnedMesh || !mesh.geometry?.getAttribute("position")) return false;
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  return materials.some((m) => m && m.visible && m.depthWrite && m.colorWrite);
}
function commentMeshHit(mesh, ray, most, into) {
  const g = mesh.geometry;
  const { boxes, triangles } = runsFor(g);
  reachRay.copy(ray).applyMatrix4(reachBack.copy(mesh.matrixWorld).invert());
  const position = g.getAttribute("position");
  const side = mesh.material.side;
  let nearest = null;
  for (let r = 0; r * RUN < triangles; r++) {
    reachBox.min.fromArray(boxes, r * 6);
    reachBox.max.fromArray(boxes, r * 6 + 3);
    if (!reachRay.intersectsBox(reachBox)) continue;
    for (let t = r * RUN; t < Math.min(triangles, (r + 1) * RUN); t++) {
      const corner = (k) => g.index ? g.index.getX(t * 3 + k) : t * 3 + k;
      reachA.fromBufferAttribute(position, corner(0));
      reachB.fromBufferAttribute(position, corner(1));
      reachC.fromBufferAttribute(position, corner(2));
      const hit = side === THREE2.BackSide ? reachRay.intersectTriangle(reachC, reachB, reachA, true, reachAt) : reachRay.intersectTriangle(reachA, reachB, reachC, side === THREE2.FrontSide, reachAt);
      if (!hit) continue;
      const far = reachAt.applyMatrix4(mesh.matrixWorld).distanceTo(ray.origin);
      if (far >= (nearest ?? most)) continue;
      nearest = far;
      into.point.copy(reachAt);
      into.facing.crossVectors(reachB.sub(reachA), reachC.sub(reachA)).applyMatrix3(reachNormals.getNormalMatrix(mesh.matrixWorld)).normalize();
    }
  }
  return nearest;
}
function createCommentReach(scene, skip) {
  let things = [];
  let gatheredAt = -Infinity;
  let restUntil = -Infinity;
  const clock = () => performance.now();
  const one = [];
  const spare = { point: new THREE2.Vector3(), facing: new THREE2.Vector3() };
  const gather = (o) => {
    if (!o.visible || skip(o)) return;
    if (isCommentable(o)) things.push(o);
    for (const c of o.children) gather(c);
  };
  const cast = (raycaster) => {
    const now = clock();
    if (now - gatheredAt > COMMENT_REACH.lookAgainMs) {
      gatheredAt = now;
      things = [];
      gather(scene);
    }
    let far = COMMENT_REACH.far;
    let found = null;
    const was = raycaster.far;
    for (const mesh of things) {
      const g = mesh.geometry;
      const count = (g.index ?? g.getAttribute("position")).count / 3;
      raycaster.far = far;
      const plain = !mesh.isInstancedMesh && !Array.isArray(mesh.material) && g.groups.length < 2 && !g.morphAttributes.position && g.drawRange.start === 0 && g.drawRange.count === Infinity;
      if (count > COMMENT_REACH.large && plain) {
        const at = commentMeshHit(mesh, raycaster.ray, far, spare);
        if (at === null) continue;
        far = at;
        found ??= { point: new THREE2.Vector3(), facing: new THREE2.Vector3() };
        found.point.copy(spare.point);
        found.facing.copy(spare.facing);
        continue;
      }
      one.length = 0;
      mesh.raycast(raycaster, one);
      for (const hit of one) {
        if (hit.distance >= far) continue;
        far = hit.distance;
        found ??= { point: new THREE2.Vector3(), facing: new THREE2.Vector3() };
        found.point.copy(hit.point);
        found.facing.copy(raycaster.ray.direction).negate();
        if (!hit.face) continue;
        found.facing.copy(hit.face.normal);
        if (hit.instanceId !== void 0) {
          mesh.getMatrixAt(hit.instanceId, reachBack);
          found.facing.applyMatrix3(reachNormals.getNormalMatrix(reachBack));
        }
        found.facing.applyMatrix3(reachNormals.getNormalMatrix(mesh.matrixWorld)).normalize();
      }
    }
    raycaster.far = was;
    if (found && found.facing.dot(raycaster.ray.direction) > 0) found.facing.negate();
    return found;
  };
  return {
    cast,
    look(raycaster, now = clock) {
      const from = now();
      if (from < restUntil) return void 0;
      const hit = cast(raycaster);
      const to = now();
      restUntil = to + (to - from) * COMMENT_REACH.restFor;
      return hit;
    }
  };
}

// packages/sdk/src/comment-sheet.ts
import * as THREE3 from "three";
var sheetRgba = (css, a) => {
  const n = parseInt(css.slice(1), 16);
  return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`;
};
function commentButtonRows(buttons) {
  const rows = [];
  const rest = buttons.filter((b) => !b.swatch);
  for (let i = 0; i < rest.length; i++) {
    const [b, next] = [rest[i], rest[i + 1]];
    if (b.wide || !next || next.wide) rows.push([b]);
    else {
      rows.push([b, next]);
      i++;
    }
  }
  return { swatches: buttons.filter((b) => b.swatch), rows };
}
var SETTLES_MS = 500;
function createCommentCard(o) {
  const host = document.createElement("div");
  host.setAttribute("data-nswp-comment", "");
  const root = host.attachShadow({ mode: "open" });
  const L = SHEET_LOOK;
  const css = `
:host { position: fixed; left: 0; right: 0; bottom: calc(max(12px, env(safe-area-inset-bottom)) + var(--nswp-cover-bottom, 0px)); z-index: 2147482000; pointer-events: none;
  display: grid; justify-items: center; padding: 0 10px; color: var(--ink); font: 500 calc(${L.text.size}px * var(--s)) / ${L.text.line} ${L.text.family}; }
:host([hidden]) { display: none; }
* { box-sizing: border-box; }
/* The menu's own glass, corners and lit top edge (hud.ts, .glass and .sheet). */
section { position: relative; overflow: hidden; pointer-events: auto; -webkit-user-select: none; user-select: none; width: min(100%, ${L.sheet.narrow}px); display: grid; gap: 8px; padding: ${L.rows.pad}px; background: var(--glass); border: 1px solid var(--edge); border-radius: ${L.sheet.corners.map((n) => `${n}px`).join(" ")};
  -webkit-backdrop-filter: blur(12px) saturate(1.25); backdrop-filter: blur(12px) saturate(1.25); }
section::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: ${L.sheet.top.line}px; pointer-events: none; background: linear-gradient(90deg, transparent, var(--on), transparent); box-shadow: 0 0 ${L.sheet.top.glow}px var(--on); }
h2 { margin: 0; font: inherit; font-weight: 650; }
p { margin: 0; color: var(--soft); }
p:empty { display: none; }
/* A press that slides over the card marks none of its words, only those they write. */
textarea { -webkit-user-select: text; user-select: text; width: 100%; min-height: 64px; resize: vertical; font: inherit; font-size: max(16px, 1em); color: inherit; background: var(--box); border: 1px solid var(--line); border-radius: ${L.field.boxCorners}px; padding: 8px 10px; }
/* Two columns of one width: no button moves or grows with what another one says. */
div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: ${L.rows.gap}px; }
div div { grid-column: 1 / -1; display: flex; flex-wrap: wrap; }
button { min-width: 0; min-height: 44px; padding: 6px 12px; font: inherit; color: inherit; background: var(--fill); border: 1px solid var(--line); border-radius: ${L.row.corners}px; cursor: pointer; touch-action: manipulation;
  display: inline-flex; gap: 7px; align-items: center; justify-content: center; -webkit-tap-highlight-color: transparent; }
button svg { width: 1.4em; height: 1.4em; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
button i { width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--line); }
button.swatch { flex: 0 0 44px; padding: 0; }
button[aria-pressed="true"] { border-color: var(--on); background: var(--onfill); }
button.alone { grid-column: 1 / -1; }
button.wide { justify-content: flex-start; text-align: left; }
button svg { flex: none; }
button span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; }
button small { display: block; overflow: hidden; text-overflow: ellipsis; font-size: .85em; font-weight: 500; color: var(--soft); }
button.main { font-weight: 650; border-color: var(--strong); }
button:hover:not(:disabled), button:focus-visible, textarea:focus-visible { border-color: var(--ink); outline: 0; box-shadow: 0 0 0 1px var(--ink); }
button:disabled { opacity: .45; cursor: default; }
/* A small phone: no more than half of it is the card's. The box still grows by its corner. */
@media (max-height: 700px) { section { gap: 6px; } textarea { height: 48px; min-height: 48px; } }`;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement("style");
    style.textContent = css;
    root.append(style);
  }
  const section = document.createElement("section");
  section.setAttribute("aria-label", "Your comment");
  const title = document.createElement("h2");
  const box = document.createElement("textarea");
  const note = document.createElement("p");
  note.setAttribute("role", "status");
  const row = document.createElement("div");
  section.append(title, box, note, row);
  root.append(section);
  host.hidden = true;
  box.addEventListener("input", () => o.onWords(box.value));
  for (const by of ["keydown", "keyup", "keypress", "paste"]) host.addEventListener(by, (e) => e.key !== "Escape" && e.stopPropagation());
  row.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.dataset.careful !== void 0 && performance.now() - changed < SETTLES_MS) return;
    if (!b?.dataset.id) return;
    pressing = true;
    try {
      o.onPress(b.dataset.id);
    } finally {
      pressing = false;
    }
  });
  let drawn = "";
  let changed = -Infinity;
  let pressing = false;
  let ids = "";
  const uncover = addViewCover(() => host.hidden ? [] : [section.getBoundingClientRect()], "card");
  return {
    show(view, t) {
      const wasHidden = host.hidden;
      host.hidden = false;
      const look = {
        "--ink": t.ink,
        "--s": String(t.scale),
        "--glass": sheetRgba(t.glass, L.glass.fill),
        "--edge": sheetRgba(t.accent, L.glass.edge),
        "--soft": sheetRgba(t.ink, 0.78),
        "--line": sheetRgba(t.ink, L.row.edge),
        "--strong": sheetRgba(t.ink, 0.7),
        "--box": sheetRgba(t.glass, 0.6),
        "--fill": sheetRgba(t.ink, L.row.fill),
        "--on": t.accent,
        "--onfill": sheetRgba(t.accent, L.row.primaryFill)
      };
      for (const [name, value] of Object.entries(look)) host.style.setProperty(name, value);
      if (!host.isConnected) document.body.append(host);
      title.textContent = view.title;
      note.textContent = view.note;
      const hadBox = !box.hidden && !wasHidden;
      box.hidden = !view.words;
      if (view.words) {
        box.maxLength = view.words.most;
        box.placeholder = view.words.empty;
        box.setAttribute("aria-label", view.words.empty);
        if (box.value !== view.words.value) box.value = view.words.value;
        if (!hadBox && !matchMedia("(pointer: coarse)").matches) box.focus({ preventScroll: true });
      }
      const next = JSON.stringify(view.buttons);
      if (next === drawn) return;
      drawn = next;
      const now = view.buttons.map((b) => b.id).join();
      if (now !== ids && pressing) changed = performance.now();
      ids = now;
      const held = root.activeElement?.dataset.id;
      const { swatches, rows } = commentButtonRows(view.buttons);
      const made = (b, alone = false) => {
        const el = document.createElement("button");
        el.type = "button";
        el.dataset.id = b.id;
        if (b.careful) el.dataset.careful = "";
        el.disabled = !!b.off;
        el.className = [b.swatch ? "swatch" : "", alone ? "alone" : "", b.wide ? "wide" : "", b.main ? "main" : ""].filter(Boolean).join(" ");
        if (b.on !== void 0) el.setAttribute("aria-pressed", String(b.on));
        if (b.swatch) {
          el.setAttribute("aria-label", b.label);
          const dot = document.createElement("i");
          dot.style.background = b.swatch;
          el.append(dot);
        } else {
          if (b.icon) el.append(sheetIcon(b.icon));
          if (b.detail) {
            const both = document.createElement("span");
            const under = document.createElement("small");
            under.textContent = b.detail;
            both.append(b.label, under);
            el.append(both);
          } else el.append(b.label);
        }
        return el;
      };
      const inks = document.createElement("div");
      inks.append(...swatches.map((b) => made(b)));
      row.replaceChildren(...swatches.length ? [inks] : [], ...rows.flatMap((r) => r.map((b) => made(b, r.length === 1))));
      if (held) row.querySelector(`[data-id="${held}"]`)?.focus();
    },
    hide() {
      host.hidden = true;
    },
    dispose() {
      uncover();
      host.remove();
    }
  };
}
function sheetIcon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ICONS[name]);
  svg.append(path);
  return svg;
}
var COMMENT_BOARD = { wide: 480, pad: 16, row: 52, gap: 8, swatch: 52, px: 2, tall: 60, metres: 0.46, ahead: 0.6, below: 0.34, tilt: -35, order: 30, foot: -0.2 };
function commentButtonBoxes(buttons, top) {
  const B = COMMENT_BOARD;
  const boxes = [];
  const room = B.wide - B.pad * 2;
  let y = top;
  const { swatches, rows } = commentButtonRows(buttons);
  swatches.forEach((b, i) => boxes.push({ ...b, x: B.pad + i * (B.swatch + B.gap), y, w: B.swatch, h: B.swatch }));
  if (swatches.length) y += B.swatch + B.gap;
  for (const r of rows) {
    const w = (room - B.gap * (r.length - 1)) / r.length;
    const h = r.some((b) => b.detail) ? B.tall : B.row;
    r.forEach((b, i) => boxes.push({ ...b, x: B.pad + i * (w + B.gap), y, w, h }));
    y += h + B.gap;
  }
  return { boxes, bottom: y - B.gap };
}
function sheetWrap(g, text, most, lines) {
  const out = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    let rest = word;
    while (line === "" && rest.length > 1 && g.measureText(rest).width > most) {
      let n = rest.length - 1;
      while (n > 1 && g.measureText(rest.slice(0, n)).width > most) n--;
      out.push(rest.slice(0, n));
      rest = rest.slice(n);
    }
    const next = line ? `${line} ${rest}` : rest;
    if (g.measureText(next).width <= most) line = next;
    else {
      if (line) out.push(line);
      line = rest;
    }
  }
  if (line) out.push(line);
  return out.length > lines ? [...out.slice(0, lines - 1), `${out[lines - 1]}\u2026`] : out;
}
function createCommentBoard(scene, onPress) {
  const B = COMMENT_BOARD;
  const L = SHEET_LOOK;
  const canvas = document.createElement("canvas");
  const g = canvas.getContext("2d");
  const group = new THREE3.Group();
  group.name = "nswp-comment-board";
  group.visible = false;
  const material = new THREE3.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
  const sheet = new THREE3.Mesh(new THREE3.PlaneGeometry(1, 1), material);
  sheet.renderOrder = B.order;
  sheet.frustumCulled = false;
  group.add(sheet);
  scene.add(group);
  const unread = kitBoard(group);
  let texture = null;
  let boxes = [];
  let kept = [];
  let height = 0;
  let aimed = null;
  let now = null;
  let drawn = "";
  let placed = false;
  const font = (size, weight = 500) => `${weight} ${size}px ${L.text.family}`;
  const paint = () => {
    if (!now) return;
    const { view, theme: t } = now;
    const key = JSON.stringify([view, t, aimed]);
    if (key === drawn) return;
    drawn = key;
    const room = B.wide - B.pad * 2;
    g.font = font(18);
    const words = view.words ? sheetWrap(g, view.words.value || view.words.empty, room - 20, 6) : [];
    g.font = font(15);
    const note = view.note ? sheetWrap(g, view.note, room, 4) : [];
    g.font = font(17, 650);
    const title = sheetWrap(g, view.title, room, 2);
    const wordsTop = B.pad + title.length * 24 + 6;
    const wordsHigh = view.words ? words.length * 26 + 20 : 0;
    const noteTop = wordsTop + (wordsHigh ? wordsHigh + 10 : 0);
    const laid = commentButtonBoxes(view.buttons, noteTop + (note.length ? note.length * 21 + 8 : 0));
    boxes = laid.boxes;
    height = Math.ceil(laid.bottom + B.pad);
    kept = [];
    if (canvas.width !== B.wide * B.px || canvas.height !== height * B.px || !texture) {
      canvas.width = B.wide * B.px;
      canvas.height = height * B.px;
      texture?.dispose();
      texture = new THREE3.CanvasTexture(canvas);
      texture.colorSpace = THREE3.SRGBColorSpace;
      texture.anisotropy = 4;
      if (!material.map) material.needsUpdate = true;
      material.map = texture;
    } else texture.needsUpdate = true;
    sheet.scale.set(B.metres, B.metres * height / B.wide, 1);
    sheet.position.y = B.foot + sheet.scale.y / 2;
    g.setTransform(B.px, 0, 0, B.px, 0, 0);
    g.clearRect(0, 0, B.wide, height);
    const round = (x, y, w, h, r) => {
      g.beginPath();
      g.roundRect(x, y, w, h, r);
    };
    round(0.5, 0.5, B.wide - 1, height - 1, [...L.sheet.corners]);
    g.fillStyle = sheetRgba(t.glass, 0.95);
    g.fill();
    g.lineWidth = 1;
    g.strokeStyle = sheetRgba(t.accent, L.glass.edge);
    g.stroke();
    g.save();
    g.clip();
    const lit = g.createLinearGradient(0, 0, B.wide, 0);
    lit.addColorStop(0, sheetRgba(t.accent, 0));
    lit.addColorStop(0.5, t.accent);
    lit.addColorStop(1, sheetRgba(t.accent, 0));
    g.fillStyle = lit;
    g.shadowColor = t.accent;
    g.shadowBlur = L.sheet.top.glow * B.px;
    g.fillRect(L.sheet.corners[0], 0, B.wide - 2 * L.sheet.corners[0], L.sheet.top.line);
    g.restore();
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.fillStyle = t.ink;
    g.font = font(17, 650);
    title.forEach((line, i) => g.fillText(line, B.pad, B.pad + 12 + i * 24));
    if (view.words) {
      round(B.pad, wordsTop, room, wordsHigh, L.field.boxCorners);
      g.strokeStyle = sheetRgba(t.ink, L.field.boxEdge);
      g.stroke();
      g.font = font(18);
      g.fillStyle = sheetRgba(t.ink, view.words.value ? 1 : 0.6);
      words.forEach((line, i) => g.fillText(line, B.pad + 10, wordsTop + 23 + i * 26));
    }
    g.font = font(15);
    g.fillStyle = sheetRgba(t.ink, 0.8);
    note.forEach((line, i) => g.fillText(line, B.pad, noteTop + 10 + i * 21));
    for (const b of boxes) {
      const hot = aimed === `cm:${b.id}` && !b.off;
      g.globalAlpha = b.off ? 0.45 : 1;
      round(b.x, b.y, b.w, b.h, L.row.corners);
      g.fillStyle = b.on ? sheetRgba(t.accent, L.row.primaryFill) : sheetRgba(t.ink, L.row.fill);
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = b.on ? t.accent : sheetRgba(t.ink, b.main ? 0.7 : L.row.edge);
      g.stroke();
      if (hot) {
        g.fillStyle = sheetRgba(t.ink, L.aimed.fill);
        g.fill();
        g.lineWidth = L.aimed.line;
        g.strokeStyle = sheetRgba(t.ink, L.aimed.edge);
        g.stroke();
      }
      if (b.swatch) {
        g.beginPath();
        g.arc(b.x + b.w / 2, b.y + b.h / 2, 14, 0, Math.PI * 2);
        g.fillStyle = b.swatch;
        g.fill();
      } else {
        g.fillStyle = t.ink;
        g.font = font(17, b.main ? 650 : 500);
        if (b.wide) {
          const most = b.w - 28;
          const mid = b.y + b.h / 2;
          g.fillText(sheetWrap(g, b.label, most, 1)[0] ?? "", b.x + 14, b.detail ? mid - 11 : mid, most);
          if (b.detail) {
            g.font = font(15);
            g.fillStyle = sheetRgba(t.ink, 0.8);
            g.fillText(sheetWrap(g, b.detail, most, 1)[0] ?? "", b.x + 14, mid + 12, most);
          }
        } else {
          g.textAlign = "center";
          const mid = b.y + b.h / 2;
          g.fillText(b.label, b.x + b.w / 2, b.detail ? mid - 11 : mid, b.w - 16);
          if (b.detail) {
            g.font = font(15);
            g.fillStyle = sheetRgba(t.ink, 0.8);
            g.fillText(sheetWrap(g, b.detail, b.w - 16, 1)[0] ?? "", b.x + b.w / 2, mid + 12, b.w - 16);
          }
          g.textAlign = "left";
        }
      }
      g.globalAlpha = 1;
    }
  };
  const eye = new THREE3.Vector3();
  const facing = new THREE3.Vector3();
  const to = new THREE3.Vector3();
  const api = {
    group,
    get up() {
      return group.visible;
    },
    show(view, theme) {
      now = { view, theme };
      if (!group.visible) placed = false;
      group.visible = true;
      paint();
    },
    hide() {
      group.visible = false;
      aimed = null;
    },
    follow(camera) {
      if (!group.visible) return;
      eye.setFromMatrixPosition(camera.matrixWorld);
      facing.setFromMatrixColumn(camera.matrixWorld, 2).negate().setY(0);
      if (facing.lengthSq() < 1e-4) return;
      facing.normalize();
      to.copy(group.position).sub(eye).setY(0);
      if (placed && to.length() < 1.1 && to.normalize().dot(facing) > 0.35) return;
      placed = true;
      group.position.copy(eye).addScaledVector(facing, B.ahead);
      group.position.y -= B.below;
      group.rotation.set(THREE3.MathUtils.degToRad(B.tilt), Math.atan2(-facing.x, -facing.z), 0, "YXZ");
      group.updateMatrixWorld(true);
    },
    pick(raycaster) {
      if (!group.visible) return null;
      const hit = raycaster.intersectObject(sheet, false)[0];
      if (!hit?.uv) return null;
      noteHit(raycaster, hit);
      const [x, y] = [hit.uv.x * B.wide, (1 - hit.uv.y) * height];
      return `cm:${boxes.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)?.id ?? ""}`;
    },
    aim(hit) {
      if (hit === aimed) return;
      aimed = hit;
      if (group.visible) paint();
    },
    press(hit) {
      const b = boxes.find((k) => hit === `cm:${k.id}`);
      if (b && !b.off) onPress(b.id);
    },
    boards() {
      if (!group.visible) return [];
      if (!kept.length)
        kept = [{ surface: sheet, width: B.wide, height, menu: true, boxes: boxes.map((b) => ({ id: `cm:${b.id}`, x: b.x, y: b.y, w: b.w, h: b.h, ...b.careful ? { careful: true } : {}, ...b.off ? { off: true } : {} })) }];
      return kept;
    },
    dispose() {
      unread();
      group.removeFromParent();
      sheet.geometry.dispose();
      material.dispose();
      texture?.dispose();
    }
  };
  return api;
}

// packages/sdk/src/comment-words.ts
function createCommentWords(o) {
  const voice = o.voice ?? createVoice({ session: o.session });
  let keyboard = null;
  return {
    get canSpeak() {
      return !!voice.source;
    },
    get speaking() {
      return voice.state;
    },
    speak: (onText, say) => voice.toggle({ onText, say }),
    type(ask) {
      voice.cancel();
      keyboard ??= createKeyboard({ scene: o.scene, camera: o.camera, accent: o.accent(), session: o.session, voice });
      return keyboard.ask(ask).finally(() => voice.cancel());
    },
    get keys() {
      return keyboard?.open ? keyboard : null;
    },
    stop() {
      voice.cancel();
      keyboard?.cancel();
    },
    onChange: (fn) => void voice.subscribe(fn),
    dispose() {
      voice.cancel();
      keyboard?.dispose();
      keyboard = null;
    }
  };
}

// packages/sdk/src/comment-choice.ts
import { COMMENT_NOT_GONE, SESSION_KIND_NAMES, SESSION_KINDS as SESSION_KINDS2, SESSION_STATE_WORDS } from "@nswp/core";
var COMMENT_CHOICE = {
  /** A computer that hasn't answered for this long is taken to be off, in seconds. */
  offS: 120,
  /** A sent comment with no word from its computer for this long is said to have none, in ms. */
  quietMs: 8e3,
  /** How often, in ms, and how many times at most, the comment that started a session is asked about with no news of it. */
  startAskMs: 6e4,
  startAsks: 12
};
var COMMENT_CHOICE_SAYS = {
  looking: "Looking for your sessions\u2026",
  none: "None of your sessions takes a comment now.",
  /** The list holds no computer at all. Most people have none, so only their own press brings it up (`CommentChoice.nobody`). */
  noComputer: "No computers found. If you've added one, open BitPortal once.",
  unread: "Your sessions couldn't be read. Try again in a moment.",
  notAllowed: "BitLogin asks you once if this world may.",
  asking: "Asking BitLogin\u2026",
  /** In a headset where no page of BitLogin's can be shown. */
  onPhone: (site) => `Allow ${site} on your phone, under Sites you allowed. Then press again.`,
  notYes: "Not allowed yet, so nothing went. Press again to be asked.",
  /** The question wasn't put to them: their sign-in puts only so many in a minute, and pressing again at once brings none up. */
  tooSoon: "You were asked a moment ago, so nothing went. Try again in a minute.",
  off: "Your computer is off. It gets there when it's back on.",
  quiet: "Sent. Your computer hasn't answered yet.",
  unsure: "Not confirmed. Look at the chat before you send it again.",
  unreached: "No relay could be reached. Try again in a moment.",
  old: "This computer needs a newer BitAgents.",
  gone: "That session is gone. Choose another.",
  late: "It came too late, so your agent didn't get it. Send it again.",
  limited: "That's many comments at once. Try again in a minute.",
  field: "This comment can't be sent from here.",
  /** Sent with leave to build here, and that was wrong or over. The world makes a new one at their next press. */
  build: "It didn't go: the leave to build here has run out. Press again.",
  unanswered: "No answer yet. Press again: it never arrives twice.",
  onItsWay: (name) => `On its way to ${name}.`,
  waiting: (name) => `Waiting its turn in ${name}.`,
  given: (name) => `Sent to ${name}.`,
  /** A session that isn't there yet, as a row names it. */
  newChat: "New chat that can build",
  /** Of a comment that is to start one (`CommentTarget.starts`), where the words above wouldn't be true. */
  starting: "Starting a new chat\u2026",
  started: "Your new chat has it.",
  notThere: "That computer isn't there now, so no chat was started.",
  tooLate: "It came too late, so no chat was started.",
  manyChats: "No chat was started: that's many new ones at once. Try again in a few minutes.",
  /** The computer has as many at work as it takes. One is sent away only in the world it builds in, so the place is named. */
  enoughBuild: "Enough agents are building already. Send one away in the world it builds in, or wait until it's done.",
  /** The leave to build given with the same comment before still stands. */
  sameBuild: "An agent is still building that comment. Send that agent away first, then send the comment again.",
  /** Where it isn't known why, or the reason is one that nobody here can do anything about. */
  noneStarted: "No chat was started just now. Try again in a minute.",
  cantTake: "Your computer can't take it just now. Try again in a minute.",
  startUnsure: "It may have started. Look again in a moment.",
  takenBack: "Taken back. It wasn't sent.",
  /** The new session was to go on from one that it can't go on from. */
  cantGoOn: "It can't go on from that chat, so no new one was started.",
  /** It is open to nobody but ChatGPT, and gets the comment there. */
  inChatGpt: (agent, on) => `${agent} gets this when you open the chat in ChatGPT on ${on}.`,
  /** The allowance is used up, `until` that hour; "" where nobody said it. Then whether the comment stands in the chat. */
  spent: (agent, until) => until ? `${agent} can't answer until ${until}.` : `${agent} has used up its allowance.`,
  kept: "Your comment is in the chat.",
  notKept: "Look at the chat before you send it again.",
  /** On the row of a new one, before the press. */
  spentRow: (agent, when) => when ? `${agent} can build again ${when}` : `${agent} has used up its allowance.`,
  /** Why an agent that is on that computer can't be started there. */
  checking: (agent) => `${agent} was updated. We're checking first that it can touch only your world.`,
  notProven: (agent, on) => `${agent} on ${on} can't build since its update. We couldn't make sure that it touches only your world. It can still answer.`,
  tooOld: (agent, on) => `${agent} on ${on} is too old to build here. Update it there.`,
  cannotCheck: (agent, on) => `${agent} on ${on} can't build yet. It can still answer.`,
  /** The button beside `notProven` (`CommentChoice.look` with `check`). */
  tryAgain: "Try again"
};
var commentNotYes = () => refusedForNow() ? COMMENT_CHOICE_SAYS.tooSoon : refusedWords(COMMENT_CHOICE_SAYS.notYes);
var SPENT_MOST_S = 8 * 86400;
var spentAhead = (until, now) => !!until && until > now && until - now <= SPENT_MOST_S;
function spentHour(until, now = Date.now() / 1e3) {
  if (!spentAhead(until, now)) return { until: "", at: "" };
  const then = new Date(until * 1e3);
  const time = then.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s/g, " ");
  const day = (ms) => new Date(ms).toDateString();
  if (day(now * 1e3) === then.toDateString()) return { until: time, at: `at ${time}` };
  const next = new Date(now * 1e3);
  next.setDate(next.getDate() + 1);
  if (day(next.getTime()) === then.toDateString()) return { until: `tomorrow at ${time}`, at: `tomorrow at ${time}` };
  const name = then.toLocaleDateString("en", { weekday: "long" });
  return { until: `${name} at ${time}`, at: `on ${name} at ${time}` };
}
var computerSaid = (name) => /^(a )?computer$/i.test(name) ? "a computer" : name;
var startsNotSaid = (why, kind, computer) => {
  const W = COMMENT_CHOICE_SAYS;
  const [agent, on] = [SESSION_KIND_NAMES[kind], computerSaid(computer)];
  return why === "checking" ? W.checking(agent) : why === "not-proven" ? W.notProven(agent, on) : why === "too-old" ? W.tooOld(agent, on) : W.cannotCheck(agent, on);
};
var agoWords = (s) => {
  const [n, unit] = s < 3600 ? [Math.max(1, Math.round(s / 60)), "minute"] : s < 86400 ? [Math.round(s / 3600), "hour"] : [Math.round(s / 86400), "day"];
  return `last heard ${n} ${unit}${n === 1 ? "" : "s"} ago`;
};
function commentTargets(list) {
  return list.computers.flatMap((c) => {
    const since = list.asOf - c.heard;
    const off = !c.heard || since > COMMENT_CHOICE.offS;
    return c.sessions.map((s) => ({ lastUsed: s.lastUsed, id: s.id, name: s.name, kind: s.kind, computer: c.name, off, detail: `${c.name} \xB7 ${off ? c.heard ? agoWords(since) : "never heard" : SESSION_STATE_WORDS[s.state].toLowerCase()}`, ...s.builds ? { builds: s.builds } : {}, ...s.buildsIn ? { buildsIn: s.buildsIn } : {}, ...c.spent?.[s.kind] !== void 0 ? { spent: c.spent[s.kind] } : {} }));
  }).sort((a, b) => b.lastUsed - a.lastUsed).map(({ lastUsed: _lastUsed, ...t }) => t);
}
function startsOn(list, c) {
  const off = !c.heard || list.asOf - c.heard > COMMENT_CHOICE.offS;
  return (c.starts ?? []).map((s) => {
    const spent = c.spent?.[s.kind];
    return { id: s.id, name: COMMENT_CHOICE_SAYS.newChat, kind: s.kind, computer: c.name, off, detail: `${SESSION_KIND_NAMES[s.kind]} \xB7 ${c.name}${off ? ` \xB7 ${c.heard ? agoWords(list.asOf - c.heard) : "never heard"}` : ""}`, starts: true, ...s.ask ? { ask: true } : {}, ...spent !== void 0 ? { spent } : {} };
  });
}
var commentStarts = (list) => list.computers.flatMap((c) => startsOn(list, c));
function commentBuilders(list, here) {
  const on = list.computers.filter((c) => c.heard && list.asOf - c.heard <= COMMENT_CHOICE.offS);
  const all = commentTargets(list);
  const newest = (of, kind, which = () => true) => Math.max(-1, ...of.flatMap((c) => c.sessions.filter((s) => s.kind === kind && which(s)).map((s) => s.lastUsed)));
  const rows = [];
  const others = [];
  const not = [];
  for (const kind of SESSION_KINDS2) {
    const built = on.flatMap((c2) => c2.sessions).filter((s) => s.kind === kind && s.builds !== "no" && s.buildsIn && here(s.buildsIn)).sort((a, b) => b.lastUsed - a.lastUsed)[0];
    const fresh = [...on].sort((a, b) => newest([b], kind) - newest([a], kind) || b.heard - a.heard).flatMap((c2) => startsOn(list, c2).filter((s) => s.kind === kind));
    const row = built ? all.find((t) => t.id === built.id) : fresh.shift();
    others.push(...fresh);
    if (row) rows.push({ row, at: [built?.lastUsed ?? -1, newest(list.computers, kind, (s) => !!s.buildsIn), newest(list.computers, kind)] });
    const c = row ? void 0 : [...on].filter((c2) => c2.startsNot?.[kind]).sort((a, b) => newest([b], kind) - newest([a], kind) || b.heard - a.heard)[0];
    const why = c?.startsNot?.[kind];
    if (c && why) not.push({ kind, computer: c.name, why, said: startsNotSaid(why, kind, c.name), ...why === "not-proven" ? { again: true } : {} });
  }
  const top = rows.sort((a, b) => b.at[0] - a.at[0] || b.at[1] - a.at[1] || b.at[2] - a.at[2]).map((r) => r.row);
  return { top, others, not };
}
function commentGoesOn(list, session) {
  const c = list.computers.find((c2) => c2.sessions.some((s) => s.id === session));
  const from = c?.sessions.find((s) => s.id === session);
  if (!c || !from) return [];
  const may = (c.starts ?? []).filter((s) => s.after?.includes(from.kind)).map((s) => s.id);
  return startsOn(list, c).filter((t) => !t.off && may.includes(t.id));
}
function commentWhySaid(step, to, about) {
  const W = COMMENT_CHOICE_SAYS;
  const { why } = about;
  if (step === "gone" && why === "taken-back") return W.takenBack;
  if (step === "gone" && why === "after") return W.cantGoOn;
  if (!to.kind) return "";
  const agent = SESSION_KIND_NAMES[to.kind];
  if (step === "unsure" && why === "allowance") return `${W.spent(agent, spentHour(about.until).until)} ${about.kept ? W.kept : W.notKept}`;
  if (!to.computer) return "";
  if (step === "waiting" && why === "chatgpt") return W.inChatGpt(agent, computerSaid(to.computer));
  if ((step === "gone" || step === "limited") && (why === "checking" || why === "not-proven" || why === "too-old" || why === "cannot-check")) return startsNotSaid(why, to.kind, to.computer);
  return "";
}
function commentStandingSaid(step, to, quiet = false, about) {
  const W = COMMENT_CHOICE_SAYS;
  const more = typeof about === "string" ? { why: about } : about ?? {};
  const { why } = more;
  const said = commentWhySaid(step, to, more);
  if (said) return said;
  if (step === "limited" && !to.starts && why !== "many") return W.cantTake;
  if (to.starts) {
    if (step === "sent" || step === "waiting") return quiet && step === "sent" ? W.quiet : W.starting;
    const own = { given: W.started, unsure: W.startUnsure, unreached: W.notThere, late: W.tooLate, limited: why === "building" ? W.enoughBuild : why === "seat" ? W.sameBuild : why === "many" ? W.manyChats : W.noneStarted };
    if (own[step]) return own[step];
  }
  if (step === "sent") return to.off ? W.off : quiet ? W.quiet : W.onItsWay(to.name);
  if (step === "waiting") return W.waiting(to.name);
  if (step === "given") return W.given(to.name);
  return W[step];
}
var commentWent = (to) => ({ name: to.name, kind: to.kind, computer: to.computer, ...to.off ? { off: true } : {}, ...to.starts ? { starts: true } : {} });
function createCommentChoice(o) {
  const W = COMMENT_CHOICE_SAYS;
  let state = "looking";
  let targets = [];
  let starts = [];
  let known = null;
  let chosen = null;
  let startedBy = "";
  let started = "";
  let asks = 0;
  let next;
  const letGo = () => {
    clearTimeout(next);
    startedBy = "";
  };
  const askLater = () => {
    clearTimeout(next);
    if (startedBy && asks++ < COMMENT_CHOICE.startAsks) next = setTimeout(() => (askLater(), follow()), COMMENT_CHOICE.startAskMs);
  };
  const follow = () => {
    if (startedBy) void choice.standing([startedBy]).catch(() => {
    });
  };
  let shown = false;
  let bare = false;
  let bareSaid = false;
  let looking = null;
  const watchers = /* @__PURE__ */ new Set();
  const tell = (news = false) => {
    for (const fn of [...watchers]) fn(news);
  };
  let heardFrom = null;
  let whose = null;
  let stop = () => {
  };
  const line = () => {
    const now = o.line();
    if (now === heardFrom && o.who() === whose) return now;
    stop();
    letGo();
    whose = o.who();
    [heardFrom, state, targets, chosen, shown, looking, bare, bareSaid] = [now, "looking", [], null, false, null, false, false];
    [starts, started, known] = [[], "", null];
    stop = now?.onChange(() => (follow(), tell(true))) ?? (() => {
    });
    return now;
  };
  const refusedAs = (no) => {
    if (no === "not-allowed") {
      state = "ask";
      return W.notAllowed;
    }
    if (no === "no-session") {
      [chosen, shown] = [null, true];
      return W.gone;
    }
    return no === "unreadable" ? W.field : no === "slow" ? W.limited : no === "build" ? W.build : no === "after" ? W.cantGoOn : no === "unread" ? W.unread : W.unanswered;
  };
  const heardOf = (s) => {
    if (!startedBy || s.id !== startedBy) return;
    if (!s.session) return COMMENT_NOT_GONE.includes(s.step) ? letGo() : void 0;
    letGo();
    started = s.session;
    if (chosen) return void (started = "");
    const one = targets.find((t) => t.id === started);
    if (one) {
      [chosen, started] = [one, ""];
      tell();
    } else void choice.look(true);
  };
  const choice = {
    get offered() {
      return !!line();
    },
    get state() {
      return line() ? state : "looking";
    },
    get targets() {
      return targets;
    },
    get starts() {
      return line() ? starts : [];
    },
    get chosen() {
      return chosen;
    },
    builders: (here) => line() && state === "ready" && known ? commentBuilders(known, here) : { top: [], others: [], not: [] },
    goesOn: (session) => line() && state === "ready" && known ? commentGoesOn(known, session) : [],
    get noComputer() {
      return !!line() && state === "ready" && bare;
    },
    get nobody() {
      if (!line() || state !== "ready" || targets.length) return "";
      return !bare ? W.none : bareSaid ? W.noComputer : "";
    },
    choose(id) {
      const one = [...targets, ...starts].find((t) => t.id === id);
      if (!one) return;
      [chosen, shown] = [one, true];
      letGo();
      started = "";
      tell();
    },
    look(asked = false, o2) {
      const at = line();
      if (!at) return Promise.resolve(null);
      if (looking && !asked) return looking;
      const mine = at.sessions(...o2?.check ? [{ check: o2.check }] : []).catch(() => ({ refused: "unanswered" })).then((got) => {
        if (at !== line() || looking !== mine) return null;
        if ("refused" in got) {
          if (got.refused === "not-allowed") [state, targets, starts, chosen, shown, known] = ["ask", [], [], null, false, null];
          else if (state === "looking") state = "unread";
          return got.refused === "not-allowed" ? "ask" : "unread";
        } else {
          state = "ready";
          known = got;
          targets = commentTargets(got);
          starts = commentStarts(got);
          bare = !got.computers.length;
          bareSaid = bare && (bareSaid || asked);
          const was = chosen;
          chosen = shown && was ? [...targets, ...starts].find((t) => t.id === was.id) ?? null : shown ? null : targets[0] ?? null;
          const fresh = !chosen && started ? targets.find((t) => t.id === started) : void 0;
          if (fresh) [chosen, started] = [fresh, ""];
          if (targets.length) shown = true;
          return "ready";
        }
      }).finally(() => {
        if (looking !== mine) return;
        looking = null;
        tell();
      });
      return looking = mine;
    },
    async allow(o2) {
      const at = line();
      const of = whose;
      if (!at || !await (o2?.start ? at.allow({ start: true }) : at.allow()) || at !== line() || of !== whose) return false;
      if (!o2?.start) {
        state = "looking";
        tell();
      }
      await choice.look(true);
      return true;
    },
    async send(comment, build, o2) {
      const at = line();
      const to = chosen;
      if (!at || !to) return { went: false, step: null, said: W.gone };
      const after = o2?.after;
      if (after !== void 0 && !choice.goesOn(after).some((t) => t.id === to.id)) return { went: false, step: null, said: W.cantGoOn, refused: "after" };
      const said = await (after !== void 0 ? at.send(to.id, comment, build, { after }) : build === void 0 ? at.send(to.id, comment) : at.send(to.id, comment, build));
      if ("refused" in said) {
        const words = to.starts && said.refused === "slow" ? W.manyChats : to.starts && said.refused === "not-allowed" ? W.notAllowed : refusedAs(said.refused);
        if (to.starts && !to.ask && said.refused === "not-allowed") void choice.look(true);
        tell();
        return { went: false, step: null, said: words, refused: said.refused };
      }
      if (said.step === "gone" && said.why !== "taken-back" && said.why !== "after") [chosen, shown] = [null, true];
      const went = !COMMENT_NOT_GONE.includes(said.step);
      if (to.starts && went && at === line()) {
        if (chosen?.id === to.id) {
          [chosen, shown, startedBy, started, asks] = [null, true, said.id, "", 0];
          askLater();
        }
        tell();
        heardOf(said);
      }
      return { went, step: said.step, said: commentStandingSaid(said.step, commentWent(to), false, said), ...said.why ? { why: said.why } : {}, ...said.until ? { until: said.until } : {}, ...said.kept ? { kept: true } : {}, ...said.session ? { session: said.session } : {}, ...build === void 0 ? {} : { build: said.build === true } };
    },
    async standing(ids) {
      const at = line();
      const got = await at?.standing(ids) ?? null;
      if (at === line()) for (const s of got ?? []) heardOf(s);
      return got;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    dispose() {
      stop();
      letGo();
      watchers.clear();
    }
  };
  return choice;
}

// packages/sdk/src/spatial-comment.ts
import { commentParts, commentWord, commentWrapTags, COMMENTS_ADDRESS, DEFAULT_RELAYS, MESSAGE_RELAYS_KIND, publishEvent, queryRelays, readCommentAnswer, readMessageRelays, readSpatialComment as readSpatialComment2, verifyEvent, wrapSeal } from "@nswp/core";
var COMMENT_SAID = {
  waiting: "Waiting in BitAgents. Open it to send.",
  signIn: "Sign in to send this to an agent.",
  slow: "Try again in a minute.",
  noInbox: "Open your messages in BitPortal once, then send it again.",
  full: "BitAgents holds as many comments as it can. Send or remove some there first.",
  off: "BitAgents isn't taking comments now.",
  unreached: "No relay could be reached. Try again in a moment.",
  notTaken: "No relay took it. Try again in a moment.",
  unreadable: "This comment can't be sent from here.",
  changed: "You signed in as someone else. Press Send again.",
  noWindow: "Your browser held the window back. Allow windows for this site, then press Send again."
};
var commentNo = (said) => ({ ok: false, said });
var commentsGoing = /* @__PURE__ */ new Map();
function sendCommentToAgents(o) {
  const comment = readSpatialComment2({ ...o.comment, site: typeof location === "undefined" ? "" : location.origin });
  if (!comment) return Promise.resolve(commentNo(COMMENT_SAID.unreadable));
  const going = commentsGoing.get(comment.id);
  if (going) return going;
  const sending = commentAcross(o, comment).catch(() => commentNo(COMMENT_SAID.notTaken)).finally(() => commentsGoing.delete(comment.id));
  commentsGoing.set(comment.id, sending);
  return sending;
}
async function commentAcross(o, comment) {
  const above = commentClient();
  const answer = above ? await commentUp(comment, above) : null;
  if (answer?.t === "comment-kept") return { ok: true, said: COMMENT_SAID.waiting };
  if (answer) return commentNo(COMMENT_SAID[answer.why]);
  return commentByMessage(o, comment);
}
function commentClient() {
  if (!framed()) return "";
  const { origin } = clientMouse();
  return clientBelieved(origin) ? origin : "";
}
var commentGoesUp = () => !!commentClient();
function commentUp(comment, origin) {
  return new Promise((ok) => {
    const done = (answer) => {
      clearTimeout(late);
      removeEventListener("message", hear);
      ok(answer);
    };
    const hear = (e) => {
      if (e.source !== window.parent || e.origin !== origin) return;
      const answer = readCommentAnswer(e.data);
      if (answer?.id === comment.id) done(answer);
    };
    const late = setTimeout(() => done(null), CLIENT_WORD_MS);
    addEventListener("message", hear);
    try {
      window.parent.postMessage(commentWord(comment), origin);
    } catch {
      done(null);
    }
  });
}
function commentAsk(o) {
  const { signer } = o;
  if (o.ask) {
    const said = o.ask(() => {
      void sendCommentToAgents(o).then((sent) => o.later?.(sent));
    });
    return { ok: false, said, asking: true };
  }
  const where = signer.host ?? "your sign-in address";
  if (signer.offers && !signer.offers.includes("messages")) return commentNo(`${where} doesn't let a world send messages yet.`);
  signer.want([...signer.more, "messages"]);
  return signer.unlock() ? { ok: false, said: `Allow messages at ${where}, then press Send again.`, asking: true } : commentNo(COMMENT_SAID.noWindow);
}
async function commentByMessage(o, comment) {
  const { signer } = o;
  const query = o.query ?? queryRelays;
  const publish = o.publish ?? publishEvent;
  const now = o.now ?? (() => Date.now());
  const me = signer.state === "unlocked" && signer.guest !== true ? signer.pubkey : null;
  if (!me) return commentNo(COMMENT_SAID.signIn);
  if (!signer.more.includes("messages")) return commentAsk(o);
  const same = () => signer.state === "unlocked" && signer.pubkey === me;
  const [parts, list] = await Promise.all([
    commentParts(comment).catch(() => null),
    askOwn({ kinds: [MESSAGE_RELAYS_KIND], authors: [me], limit: 4 }, me, { usual: o.relays ?? DEFAULT_RELAYS, mine: { kept: null }, query, publish, now }).catch(() => null)
  ]);
  if (!same()) return commentNo(COMMENT_SAID.changed);
  if (!parts) return commentNo(COMMENT_SAID.unreadable);
  const inbox = readMessageRelays((list?.events ?? []).filter((e) => verifyEvent(e)), me);
  if (!inbox.length) return commentNo(list && list.state !== "unreached" ? COMMENT_SAID.noInbox : COMMENT_SAID.unreached);
  const wraps = [];
  for (const part of parts) {
    const sealed = await signer.seal(COMMENTS_ADDRESS, part).catch(() => null);
    if (!same()) return commentNo(COMMENT_SAID.changed);
    if (!sealed) return commentNo(refusedForNow() ? COMMENT_SAID.slow : refusedWords(COMMENT_SAID.slow));
    const t = now() / 1e3;
    const mine = wrapSeal(sealed.seals[1], me, { now: t, tags: commentWrapTags(t) });
    if (!mine) return commentNo(COMMENT_SAID.notTaken);
    wraps.push(mine);
  }
  const sent = await Promise.all(wraps.map((wrap) => publish(inbox, wrap).catch(() => null)));
  for (const s of sent) if (s) learnFrom(s.relays, now());
  const answers = sent.map((s) => Object.values(s?.relays ?? {}));
  if (answers.every((said) => said.includes("ok"))) return { ok: true, said: COMMENT_SAID.waiting };
  return commentNo(answers.some((said) => !said.includes("ok") && said.some((s) => /no open inbox/i.test(s))) ? COMMENT_SAID.noInbox : COMMENT_SAID.notTaken);
}

// packages/sdk/src/comment-tool.ts
var COMMENT_TOOL = {
  /** Where a pin or a line hangs with nothing to draw on, in metres from the eyes or the hand. */
  arm: 0.7,
  /** How far in front of a hand's ray it draws in the air, in metres. */
  tip: 0.03,
  /** The least between two points of a line, in metres, and in widths of the line. */
  step: 8e-3,
  stepWidths: 1.5,
  /** A line on a surface that leaps further than this, in metres or as a share of how far off it is, is lifted and set down again. */
  leap: 0.3,
  leapOf: 0.2,
  /** How long typed words rest before they are written down, in ms. */
  settle: 400,
  /** The sessions on one page of the list, and on the board in a headset, which has to stay within reach. */
  sessions: 6,
  sessionsVr: 4,
  /** For this long after the card has become another one, or its Send names another session, a press that sends or throws away is meant for what stood there before, in ms. */
  still: 500,
  /** How long one thrown away can be brought back, in ms. */
  bringBack: 8e3
};
var COMMENT_TOOL_WORDS = {
  row: COMMENT_ROW_SAYS.row,
  waiting: COMMENT_ROW_SAYS.waiting,
  point: "Point at a spot, or hold and draw",
  pointVr: "Trigger on a spot, or hold it and draw",
  look: "Drag to look round. Press Draw to go on.",
  comment: "Your comment",
  ask: "What should the agent know?",
  needsWords: "Say or type a few words, then send it.",
  most: "That is all one comment holds. Press Done.",
  full: `${COMMENT_BOOK.most} comments wait here. Send or throw away one first.`,
  saved: "Saved in this browser. Its pin stays where you made it.",
  notKept: "This browser won't keep it. It is here until you leave.",
  noRoom: "This browser's store is full. You can send, but not save.",
  noStore: "This browser saves nothing here. You can still send.",
  noRoomSave: "Not saved: this browser's store is full. Send it from here.",
  noStoreSave: "Not saved: this browser keeps nothing here. Send it from here.",
  thrown: "Thrown away.",
  thrownNote: "Pressed by mistake? You can bring it back for a few seconds.",
  bringBack: "Bring it back",
  allThatFits: `That is all that fits: ${COMMENT_LIMITS.text} characters.`,
  sending: "Laying it ready\u2026",
  failed: "It couldn't be sent. Try again.",
  onItsWay: COMMENT_ROW_SAYS.onItsWay,
  who: "Who gets it?",
  sendTo: (name) => `Send to: ${name}`,
  /** In the list of who gets it: choosing sends. */
  sendNow: (name) => `Send to ${name}`,
  sendingTo: "Sending\u2026",
  others: "Another agent",
  toAgent: "Send to an agent",
  inBitAgents: "You choose which one in BitAgents.",
  /** Why "Another agent" can't be pressed yet, or what else is behind it. */
  thereIn: "in BitAgents",
  afterYes: "after your yes",
  oneMoment: "one moment\u2026",
  more: (n) => n === 1 ? "1 other" : `${n} others`,
  known: (n) => n === 1 ? "1 session" : `${n} sessions`,
  orLeave: "or leave it in BitAgents",
  outNote: "and come back in one press",
  chooseOne: "Choose who gets it",
  leave: "Leave it in BitAgents",
  allowOut: "Leave VR to allow it",
  lookAgain: "Look again",
  lookFirst: "Press to look for your computers.",
  sentOne: (text) => text ? `You sent: ${text}` : "The drawing you sent",
  unpinned: "Its pin is gone. What you sent stays sent."
};
var commentMm = (p) => {
  const to = (n) => Math.round(Math.min(COMMENT_LIMITS.mm, Math.max(-COMMENT_LIMITS.mm, n * 1e3))) + 0;
  return [to(p.x), to(p.y), to(p.z)];
};
var commentSays = (c) => !!c.text.trim() || c.marks.some((m) => m.pointsMm.length > 1);
function addCommentTool(controls, o) {
  const { renderer, camera } = o;
  const canvas = renderer.domElement;
  const W = COMMENT_TOOL_WORDS;
  let stage = "off";
  let page = 0;
  let turned = -Infinity;
  let hand = null;
  let bin = null;
  const emptyBin = () => {
    if (bin) clearTimeout(bin.timer);
    bin = null;
  };
  const tooSoon = () => performance.now() - turned < COMMENT_TOOL.still;
  let colour = COMMENT_COLOURS[0].hex;
  let air = false;
  let looking = false;
  let note = "";
  let sending = false;
  let refused = null;
  let toldOf = "";
  let menuUp = false;
  let session = null;
  let gone = false;
  const presenting = () => renderer.xr.isPresenting;
  const taking = () => stage !== "off" && !menuUp && !gone;
  let bookOf = "";
  let bookNow = null;
  const book = () => {
    const place = commentPlace(o);
    if (!bookNow || place !== bookOf) {
      bookOf = place;
      bookNow = createCommentBook(place, commentShelf(o));
    }
    return bookNow;
  };
  let settling = null;
  const heard = (how) => {
    refused = how === "no-room" || how === "not-kept" ? how : null;
    return how;
  };
  const keep = () => {
    if (settling) clearTimeout(settling);
    settling = null;
    return hand ? heard(book().put(hand)) : "kept";
  };
  const change = (to, soon = false) => {
    if (!hand) return;
    const was = hand.id;
    hand = { ...hand, ...to, id: newCommentId() };
    heard(book().put(hand, was));
    if (soon) return;
    draw();
  };
  let ink = null;
  let counted = 0;
  const draw = () => {
    const { list } = book();
    if (list.length !== counted) {
      counted = list.length;
      controls.add(waitingRow);
    }
    if (!ink && !list.length && !hand) return;
    ink ??= createCommentInk();
    ink.show(list, hand);
    const scene = o.scene();
    if (!ink.mesh.visible) ink.mesh.removeFromParent();
    else if (ink.mesh.parent !== scene) scene.add(ink.mesh);
  };
  const raycaster = new THREE4.Raycaster();
  raycaster.camera = camera;
  let reachMade = null;
  const reach = () => reachMade ??= createCommentReach(o.scene(), (x) => x === o.rig || x === camera || x === ink?.mesh || x === board?.group || x === pen);
  const seenFrom = () => {
    const at = new THREE4.Vector3();
    const turn = new THREE4.Quaternion();
    camera.matrixWorld.decompose(at, turn, new THREE4.Vector3());
    return { positionMm: commentMm(at), xyzw: turn.normalize().toArray(), projection: camera.projectionMatrix.toArray(), scale: 1, xr: presenting() };
  };
  const newComment = (mark) => {
    const { title, address } = controls.view();
    const revision = runningBuild();
    const said = { name: title, address, revision: revision ?? "", ...o.world?.() };
    const token = (v) => v && v.length <= COMMENT_LIMITS.token && /^[\x21-\x7e]+$/.test(v) ? v : null;
    const [id, at, build] = [token(said.id), token(said.address), token(said.revision)];
    const site = o.site ?? location.origin;
    return {
      type: "spatial-comment",
      version: 1,
      id: newCommentId(),
      created: Math.floor(Date.now() / 1e3),
      site,
      world: { name: [...said.name.trim()].slice(0, COMMENT_LIMITS.name).join("") || new URL(site).host, ...id ? { id } : {}, ...at ? { address: at } : {}, ...build ? { revision: build } : {} },
      frame: "world-mm-y-up",
      anchorMm: mark.pointsMm[0],
      view: seenFrom(),
      marks: [mark],
      color: colour,
      weight: 1,
      text: ""
    };
  };
  let stroke = null;
  const goesOn = /* @__PURE__ */ new WeakSet();
  const point = new THREE4.Vector3();
  const tipOf = (ray, into) => into.copy(ray.origin).addScaledVector(ray.direction, COMMENT_TOOL.tip);
  const setDown = (by, mode, at, plane) => {
    if ((hand?.marks.length ?? 0) >= COMMENT_LIMITS.marks) {
      note = W.most;
      refresh();
      return false;
    }
    const mark = { mode, pointsMm: [commentMm(at)] };
    hand = hand ? { ...hand, marks: [...hand.marks, mark] } : newComment(mark);
    stroke = { by, mark, plane, last: at.clone() };
    draw();
    return true;
  };
  const penDown = (by) => {
    if (stroke) return;
    note = "";
    if (!hand && book().list.length >= COMMENT_BOOK.most) {
      note = W.full;
      return refresh();
    }
    const { ray } = raycaster;
    if (air && presenting()) return void (setDown(by, "tip", tipOf(ray, point), null) && refresh());
    const hit = air ? null : reach().cast(raycaster);
    if (hit) return void (setDown(by, "surface", hit.point, null) && refresh());
    point.copy(ray.origin).addScaledVector(ray.direction, COMMENT_TOOL.arm);
    const facing = camera.getWorldDirection(new THREE4.Vector3());
    if (setDown(by, "plane", point, new THREE4.Plane().setFromNormalAndCoplanarPoint(facing, point))) refresh();
  };
  const penMove = () => {
    if (!stroke || !hand) return;
    const { ray } = raycaster;
    const { mark, plane, last, by } = stroke;
    if (plane) {
      if (!ray.intersectPlane(plane, point) || point.distanceTo(ray.origin) > COMMENT_TOOL.arm * 6) return;
    } else if (mark.mode === "tip") tipOf(ray, point);
    else {
      const hit = reach().look(raycaster);
      if (!hit) return;
      point.copy(hit.point);
    }
    const gap = point.distanceTo(last);
    if (gap < Math.max(COMMENT_TOOL.step, commentWidth(hand) * COMMENT_TOOL.stepWidths)) return;
    const leapt = mark.mode === "surface" && gap > Math.max(COMMENT_TOOL.leap, COMMENT_TOOL.leapOf * point.distanceTo(ray.origin));
    if (leapt || mark.pointsMm.length >= COMMENT_LIMITS.points) {
      const from = leapt ? point.clone() : last.clone();
      penUp();
      if (setDown(by, mark.mode, from, plane)) goesOn.add(stroke.mark);
      return;
    }
    mark.pointsMm.push(commentMm(point));
    last.copy(point);
    ink.add(point);
  };
  const penUp = () => {
    if (!stroke) return;
    stroke = null;
    change({});
    refresh();
  };
  const head = new THREE4.Sphere();
  const pinAt = () => {
    const { ray } = raycaster;
    let near = Infinity;
    let found = null;
    for (const c of book().list) {
      if (!ray.intersectSphere(commentPinHead(c, head), point)) continue;
      const far = point.distanceTo(ray.origin);
      if (far < near) [near, found] = [far, c];
    }
    if (!found || controls.view().playing) return null;
    const before2 = reach().cast(raycaster);
    return before2 && before2.point.distanceTo(ray.origin) < near ? null : found;
  };
  const open = (c) => {
    if (hand && stage !== "sent") keep();
    emptyBin();
    const sentOne = !!book().went(c.id);
    [hand, stage, note, looking] = [c, sentOne ? "sent" : "words", "", false];
    if (sentOne) void lookAfter();
    else lookWho();
    heard(book().room());
    draw();
    refresh();
  };
  let wordsMade = null;
  const words = () => {
    if (!wordsMade) {
      wordsMade = o.words?.() ?? createCommentWords({ scene: o.scene(), camera, accent: () => controls.theme.accent, session: () => session });
      wordsMade.onChange(() => stage === "words" && refresh());
    }
    return wordsMade;
  };
  const setWords = (text) => {
    if (!hand || text === hand.text) return;
    const fits = [...text].slice(0, COMMENT_LIMITS.text).join("");
    if (fits !== text) note = W.allThatFits;
    hand = { ...hand, text: fits };
    if (settling) clearTimeout(settling);
    settling = setTimeout(settleWords, COMMENT_TOOL.settle);
  };
  const settleWords = () => {
    if (!settling) return;
    clearTimeout(settling);
    settling = null;
    change({}, true);
  };
  const typeWords = () => {
    settleWords();
    const c = hand;
    if (!c) return;
    note = "";
    void words().type({ title: W.ask, value: c.text, maxLength: COMMENT_LIMITS.text }).then((text) => {
      if (text !== null && hand === c) setWords(text.trim());
      settleWords();
      refresh();
    });
    refresh();
  };
  const speakWords = () => words().speak(
    (text) => {
      if (hand && stage === "words") setWords(`${hand.text} ${text}`.trim());
      settleWords();
      refresh();
    },
    (line) => {
      if (stage !== "words") return;
      if (line || note !== W.allThatFits) note = line;
      refresh();
    }
  );
  const putAway = () => {
    wordsMade?.stop();
    emptyBin();
    [stage, hand, note, looking, stroke] = ["off", null, "", false, null];
    reachMade = null;
    draw();
    refresh();
  };
  const throwAway = () => {
    if (settling) clearTimeout(settling);
    settling = null;
    if (!hand) return putAway();
    book().remove(hand.id);
    wordsMade?.stop();
    emptyBin();
    bin = { one: hand, from: stage, timer: setTimeout(putAway, COMMENT_TOOL.bringBack) };
    [stage, hand, note, looking, stroke] = ["thrown", null, "", false, null];
    draw();
    refresh();
  };
  const bringBack = () => {
    if (!bin) return putAway();
    [hand, stage] = [bin.one, bin.from];
    emptyBin();
    heard(book().put(hand));
    if (stage === "words") lookWho();
    draw();
  };
  const save = () => {
    settleWords();
    const how = keep();
    if (hand && how !== "kept" && (how === "full" || toldOf !== hand.id)) {
      toldOf = hand.id;
      wordsMade?.stop();
      [stage, looking, note] = ["words", false, how === "full" ? W.full : how === "no-room" ? W.noRoomSave : W.noStoreSave];
      return refresh();
    }
    putAway();
    controls.say(how === "kept" ? W.saved : W.notKept);
  };
  const wentAcross = (id, sent) => {
    if (sent.ok) {
      book().remove(id);
      if (hand?.id === id) putAway();
      else draw();
      controls.say(sent.said);
      refresh();
    } else if (hand?.id === id && stage === "words") {
      note = sent.said;
      refresh();
    } else controls.say(sent.said);
  };
  const send = o.send ?? ((comment, later) => sendCommentToAgents({ signer: worldSigner(), comment, ask: (then) => askWorldSigner(controls, { presenting })("messages", "send your comment to your agents", then), later }));
  let choiceMade = null;
  let stopSigner = null;
  const stands = /* @__PURE__ */ new Map();
  const quiet = /* @__PURE__ */ new Map();
  const lineNow = o.toSession === false ? () => null : o.line ?? (() => o.send || commentGoesUp() ? null : worldSigner().commentLine);
  const choice = () => {
    if (!choiceMade) {
      choiceMade = createCommentChoice({ line: lineNow, who: o.who ?? (() => o.line ? "" : worldSigner().pubkey) });
      let named;
      choiceMade.onChange((news) => {
        if (gone) return;
        const now = choiceMade.chosen?.id;
        if (now !== named) turned = performance.now();
        named = now;
        if (choiceMade.state === "ready") {
          phoneSaid = false;
          if (note === onPhone() || note === COMMENT_CHOICE_SAYS.unread || note === COMMENT_CHOICE_SAYS.noComputer && !choiceMade.noComputer) note = "";
        }
        if (news) {
          void lookAfter();
          if (stage === "words" || stage === "choose") void choiceMade.look();
        }
        refresh();
      });
      let offered = choiceMade.offered;
      stopSigner = (o.onSigner ?? ((fn) => o.line || o.send ? () => {
      } : worldSigner().onChange(fn)))(() => {
        const now = choiceMade.offered;
        if (gone || now === offered) return;
        offered = now;
        void lookAfter();
        if (stage === "words" || stage === "choose") lookWho();
        refresh();
      });
    }
    return choiceMade;
  };
  const lookWho = () => {
    if (choice().offered) void choice().look();
  };
  const isUp = (id) => stage === "sent" && hand?.id === id;
  const stood = ({ id, ...now }, pressed2 = false) => {
    const { step: step2 } = now;
    const to = book().went(id);
    if (!to) return;
    const was = stands.get(id);
    const news = was?.step !== step2 || was.why !== now.why || was.until !== now.until || was.kept !== now.kept;
    stands.set(id, now);
    const line = commentStandingSaid(step2, to, false, now);
    if (step2 === "given") {
      book().remove(id);
      if (hand?.id === id) putAway();
      else draw();
    } else if (COMMENT_NOT_GONE2.includes(step2)) {
      book().setWent(id, null);
      if (isUp(id)) {
        [stage, note] = ["words", line];
        lookWho();
      }
    }
    if (news && (step2 !== "sent" || pressed2)) controls.say(line);
    refresh();
  };
  const lookAfter = async () => {
    const ids = book().list.flatMap((c) => book().went(c.id) ? [c.id] : []);
    if (!ids.length || !choice().offered) return;
    for (const one of await choice().standing(ids) ?? []) if (!gone) stood(one);
  };
  const noWindow = () => presenting() && !windowsShownInVr();
  let phoneSaid = false;
  const onPhone = () => COMMENT_CHOICE_SAYS.onPhone(o.siteName || "this site");
  const askHere = async () => {
    sending = true;
    note = COMMENT_CHOICE_SAYS.asking;
    refresh();
    const found = await choice().look(true);
    sending = false;
    if (gone) return;
    if (found !== "unread") phoneSaid = found === "ask";
    if (found === "ready") return goOn(hand?.id);
    if (stage === "words") note = found === "ask" ? onPhone() : found === "unread" ? COMMENT_CHOICE_SAYS.unread : bareNow();
    refresh();
  };
  const goOn = (id) => {
    if (stage !== "words" || !hand || hand.id !== id || !commentSays(hand)) return refresh();
    const { targets, chosen } = choice();
    if (targets.length === 1 && chosen) return void sendStraight();
    note = bareNow();
    if (targets.length) [stage, note, page, turned] = ["choose", "", 0, performance.now()];
    refresh();
  };
  const bareNow = () => choice().noComputer ? choice().nobody : "";
  const lookNow = async () => {
    await choice().look(true);
    if (gone) return;
    if (stage === "words" && !note) note = bareNow();
    refresh();
  };
  const askThem = () => {
    let asked = Promise.resolve(false);
    const id = hand?.id;
    outOfVr(
      controls,
      () => {
        asked = choice().allow();
        void asked.then((yes) => {
          if (yes) return goOn(id);
          if (stage === "words") note = commentNotYes();
          refresh();
        });
        return { shown: true, gone: asked.then(() => {
        }) };
      },
      "allow"
    );
  };
  const sendStraight = async () => {
    const c = hand;
    const to = choice().chosen;
    if (!c || !to) return;
    keep();
    sending = true;
    note = W.sendingTo;
    refresh();
    const sent = await choice().send(c).catch(() => ({ went: false, step: null, said: W.failed }));
    sending = false;
    if (gone) return;
    if (!sent.went || !sent.step) {
      if (hand?.id === c.id && stage === "words") note = sent.said;
      else controls.say(sent.said);
      return refresh();
    }
    if (hand?.id === c.id) putAway();
    book().setWent(c.id, commentWent(to));
    stands.delete(c.id);
    draw();
    stood({ id: c.id, step: sent.step, ...sent.why ? { why: sent.why } : {}, ...sent.until ? { until: sent.until } : {}, ...sent.kept ? { kept: true } : {} }, true);
    if (sent.step !== "sent" || to.off) return;
    quiet.set(
      c.id,
      setTimeout(() => {
        quiet.delete(c.id);
        if (!gone && stands.get(c.id)?.step === "sent" && book().went(c.id)) controls.say(COMMENT_CHOICE_SAYS.quiet);
      }, COMMENT_CHOICE.quietMs)
    );
  };
  const sendIt = async (leave = false) => {
    settleWords();
    if (!hand || sending || !commentSays(hand)) return;
    wordsMade?.stop();
    if (!leave && choice().offered) return choice().state === "ask" ? noWindow() ? askHere() : askThem() : sendStraight();
    keep();
    const { id } = hand;
    sending = true;
    note = W.sending;
    refresh();
    const sent = await send(hand, (later) => wentAcross(id, later)).catch(() => ({ ok: false, said: W.failed }));
    sending = false;
    wentAcross(id, sent);
  };
  const view = () => {
    const inVr = presenting();
    const cantSave = refused === "no-room" ? W.noRoom : refused ? W.noStore : "";
    if (stage === "draw") {
      const drawn = !!hand?.marks.length;
      return {
        title: looking && !inVr ? W.look : inVr ? W.pointVr : W.point,
        note: note || cantSave,
        buttons: [
          ...COMMENT_COLOURS.map((c) => ({ id: `ink:${c.hex}`, label: c.name, swatch: c.hex, on: c.hex === (hand?.color ?? colour) })),
          { id: "air", label: air ? "Pen: in the air" : "Pen: on things", icon: "size", on: air },
          ...inVr ? [] : [{ id: "look", label: looking ? "Draw" : "Look round", icon: "turn", on: looking }],
          { id: "undo", label: "Undo", icon: "rewind", off: !drawn },
          { id: "away", label: drawn ? "Throw away" : "Cancel", icon: "exit", careful: true },
          { id: "done", label: "Done", icon: "check", main: true, off: !drawn }
        ]
      };
    }
    if (stage === "sent") {
      const at = hand ? stands.get(hand.id) : void 0;
      const step2 = at?.step ?? "sent";
      const to = hand && book().went(hand.id);
      return {
        title: W.sentOne(hand?.text ?? ""),
        note: to ? commentStandingSaid(step2, to, !!hand && !quiet.has(hand.id), at) : "",
        buttons: [
          // One that was found in the chat would stand there twice.
          ...step2 === "unsure" && !at?.kept ? [{ id: "again", label: "Send again", icon: "chat" }] : [],
          { id: "unpin", label: "Take the pin away", icon: "exit", careful: true },
          { id: "close", label: "Close", icon: "check", main: true }
        ]
      };
    }
    if (stage === "thrown")
      return {
        title: W.thrown,
        note: W.thrownNote,
        buttons: [
          { id: "bring-back", label: W.bringBack, icon: "rewind", main: true },
          { id: "close", label: "Close", icon: "check" }
        ]
      };
    if (stage === "choose") {
      const { targets, chosen, state } = choice();
      const most = inVr ? COMMENT_TOOL.sessionsVr : COMMENT_TOOL.sessions;
      const pages = Math.max(1, Math.ceil(targets.length / most));
      const at = page % pages;
      return {
        title: W.who,
        note: targets.length ? "" : state === "unread" ? COMMENT_CHOICE_SAYS.unread : state === "ready" ? choice().nobody : COMMENT_CHOICE_SAYS.looking,
        buttons: [
          ...targets.slice(at * most, (at + 1) * most).map((t) => ({ id: `to:${t.id}`, label: hand && commentSays(hand) ? W.sendNow(t.name) : t.name, detail: t.detail, wide: true, on: t.id === chosen?.id })),
          ...pages > 1 ? [{ id: "next", label: `More (${at + 1} of ${pages})`, icon: "look", wide: true }] : [],
          { id: "leave", label: W.leave, icon: "chat", careful: true, off: sending },
          { id: "back", label: "Back", icon: "rewind" }
        ]
      };
    }
    const w = words();
    const says = !!hand && commentSays(hand);
    const who = choice();
    const sends = () => {
      const { chosen, state, targets } = who;
      const off = !says || sending;
      const row = (b) => ({ id: "send", label: W.toAgent, icon: "chat", wide: true, main: true, careful: true, off, ...b });
      const beside = (detail, there = false) => ({ id: "choose", label: W.others, detail, icon: "people", off: !there || sending });
      if (!who.offered) return [row({ detail: W.inBitAgents }), beside(W.thereIn)];
      if (state === "ask") return [row({ detail: COMMENT_CHOICE_SAYS.notAllowed }), phoneSaid && noWindow() ? { id: "allow-out", label: W.allowOut, detail: W.outNote, icon: "exit", careful: true, off: sending } : beside(W.afterYes)];
      if (state === "looking") return [row({ detail: COMMENT_CHOICE_SAYS.looking, off: true }), beside(W.oneMoment)];
      if (chosen) return [row({ label: W.sendTo(chosen.name), detail: chosen.detail }), beside(targets.length > 1 ? W.more(targets.length - 1) : W.orLeave, true)];
      if (targets.length) return [row({ id: "pick", label: W.chooseOne, detail: W.known(targets.length), icon: "people", careful: false, off: sending }), beside(W.orLeave, true)];
      if (who.noComputer) return [row({ id: "look-again", detail: W.lookFirst, careful: false, off: sending }), beside(W.orLeave, true)];
      return [row({ id: "look-again", label: W.lookAgain, detail: state === "unread" ? COMMENT_CHOICE_SAYS.unread : COMMENT_CHOICE_SAYS.none, icon: "turn", careful: false, off: sending }), beside(W.orLeave, true)];
    };
    return {
      title: W.comment,
      words: { value: hand?.text ?? "", most: COMMENT_LIMITS.text, empty: W.ask },
      note: note || cantSave || (says ? "" : W.needsWords),
      buttons: [
        ...w.canSpeak ? [{ id: "say", label: w.speaking === "listening" ? "Stop" : w.speaking === "asking" ? "Go ahead" : w.speaking === "kept" ? "Try again" : "Say it", icon: "mic", on: w.speaking === "listening", off: w.speaking === "working" || sending }] : [],
        ...inVr ? [{ id: "type", label: "Type it", icon: "note", off: sending }] : [],
        ...sends(),
        { id: "save", label: "Save for later", icon: "save" },
        { id: "more", label: "Draw more", icon: "look", off: sending },
        { id: "away", label: "Throw away", icon: "exit", careful: true, off: sending }
      ]
    };
  };
  const press = (id) => {
    const was = stage;
    pressed(id);
    if (stage !== was) turned = performance.now();
  };
  const pressed = (id) => {
    if (stage === "off") return;
    if (tooSoon() && (id === "send" || id.startsWith("to:") || id === "leave" || id === "away" || stage === "thrown" && id === "close")) return;
    if (id.startsWith("to:")) {
      if (sending) return;
      choice().choose(id.slice(3));
      [stage, note] = ["words", ""];
      if (hand && commentSays(hand) && choice().chosen?.id === id.slice(3)) return void sendStraight();
    } else if (id === "choose" || id === "pick") {
      settleWords();
      wordsMade?.stop();
      [stage, note, page] = ["choose", "", 0];
      void lookNow();
    } else if (id === "next") [page, turned] = [page + 1, performance.now()];
    else if (id === "back") [stage, note] = ["words", ""];
    else if (id === "look-again") {
      note = "";
      void lookNow();
    } else if (id === "leave") {
      stage = "words";
      return void sendIt(true);
    } else if (id === "allow-out") {
      if (sending) return;
      settleWords();
      wordsMade?.stop();
      return askThem();
    } else if (id === "bring-back") bringBack();
    else if (id === "close") return putAway();
    else if (id === "again" && hand) {
      const next2 = { ...hand, id: newCommentId() };
      book().setWent(hand.id, null);
      heard(book().put(next2, hand.id));
      [hand, stage, note] = [next2, "words", ""];
      lookWho();
      draw();
    } else if (id === "unpin" && hand) {
      book().remove(hand.id);
      putAway();
      return void controls.say(W.unpinned);
    } else if (id.startsWith("ink:")) {
      colour = id.slice(4);
      if (hand) change({ color: colour });
    } else if (id === "air") air = !air;
    else if (id === "look") looking = !looking;
    else if (id === "undo" && hand && !stroke) {
      note = "";
      let left = hand.marks.length - 1;
      while (left > 0 && goesOn.has(hand.marks[left])) left--;
      if (left) change({ marks: hand.marks.slice(0, left) });
      else {
        book().remove(hand.id);
        hand = null;
        draw();
      }
    } else if (id === "done" && hand) {
      [stage, note, looking] = ["words", "", false];
      lookWho();
      if (presenting() && !hand.text) return typeWords();
    } else if (id === "more") {
      settleWords();
      wordsMade?.stop();
      [stage, note] = ["draw", ""];
    } else if (id === "say") return speakWords();
    else if (id === "type") return typeWords();
    else if (id === "send") return void sendIt();
    else if (id === "save") return save();
    else if (id === "away") return throwAway();
    refresh();
  };
  let card = null;
  let board = null;
  const refresh = () => {
    const now = taking();
    const inVr = presenting();
    freeMouseForTool(stage !== "off" && !inVr && !gone);
    listen(!gone && (stage !== "off" || book().list.length > 0));
    if (now && !inVr) {
      card ??= createCommentCard({ onPress: press, onWords: (text) => (setWords(text), refresh()) });
      card.show(view(), controls.theme);
    } else card?.hide();
    if (now && inVr && !wordsMade?.keys) {
      board ??= createCommentBoard(o.scene(), press);
      board.show(view(), controls.theme);
    } else board?.hide();
    ink?.beneath(now && inVr && !!wordsMade?.keys);
    if (now && inVr) run();
    else rest();
  };
  let mine = null;
  const alongPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE4.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
  };
  const stopped = (e) => {
    e.stopImmediatePropagation();
    if (e.cancelable) e.preventDefault();
  };
  const drawing = () => taking() && stage === "draw" && !looking && !presenting();
  let swallow = false;
  const onPointer = (e) => {
    if (e.type === "pointerdown") {
      if (mine !== null && drawing() && e.target === canvas) return stopped(e);
      swallow = false;
      if (e.target !== canvas || e.button !== 0 || presenting() || menuUp || document.pointerLockElement) return;
      if (stage === "thrown" && !tooSoon()) putAway();
      if (!drawing() && !book().list.length) return;
      alongPointer(e);
      if (onKitFront(raycaster)) return;
      if (drawing()) penDown("page");
      else {
        if (stage === "draw") return;
        const pin = pinAt();
        if (!pin || pin.id === hand?.id) return;
        settleWords();
        open(pin);
      }
      mine = e.pointerId;
      swallow = true;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
      }
      return stopped(e);
    }
    if (e.pointerId !== mine) return;
    if (stroke?.by === "page") {
      if (e.type === "pointermove") {
        for (const at of e.getCoalescedEvents?.() ?? []) alongPointer(at), penMove();
        alongPointer(e);
        penMove();
      } else penUp();
    }
    if (e.type !== "pointermove") mine = null;
    stopped(e);
  };
  const onMouse = (e) => {
    if (e.target !== canvas) return;
    if (e.type === "contextmenu" ? drawing() : swallow) stopped(e);
  };
  const onKey = (e) => {
    if (!taking() || presenting()) return;
    if (e.key === "Escape") {
      stopped(e);
      if (stage === "choose") return press("back");
      return hand && stage !== "sent" ? save() : putAway();
    }
    if (stage === "draw" && e.key.toLowerCase() === "z" && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
      stopped(e);
      press("undo");
    }
  };
  const onLeave = () => {
    penUp();
    settleWords();
  };
  let listening = false;
  const listen = (on) => {
    if (on === listening || typeof window === "undefined") return;
    listening = on;
    const way = on ? "addEventListener" : "removeEventListener";
    const first = { capture: true };
    for (const by of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) window[way](by, onPointer, first);
    for (const by of ["mousedown", "mouseup", "click", "dblclick", "contextmenu"]) window[way](by, onMouse, first);
    window[way]("keydown", onKey, first);
    window[way]("pagehide", onLeave);
  };
  const downBy = /* @__PURE__ */ new Map();
  const pose = new THREE4.Matrix4();
  const alongHand = (source, frame) => {
    const space = renderer.xr.getReferenceSpace();
    const at = space && source.targetRaySpace ? frame?.getPose(source.targetRaySpace, space) : null;
    if (!at) return false;
    pose.fromArray(at.transform.matrix).premultiply((camera.parent ?? o.rig).matrixWorld);
    raycaster.ray.origin.setFromMatrixPosition(pose);
    raycaster.ray.direction.set(0, 0, -1).transformDirection(pose);
    return true;
  };
  const pulse = (source, strong, ms) => void source?.gamepad?.hapticActuators?.[0]?.pulse?.(strong, ms);
  const noKeys = { pick: () => null };
  let menus = null;
  const aim = () => menus ??= createMenuAim(o.scene(), {
    own: () => board?.up ? [board] : [],
    panels: {
      get keyboard() {
        return wordsMade?.keys ?? noKeys;
      },
      pick: (r) => wordsMade?.keys?.pick(r) ?? null,
      aim() {
      },
      // each hand's key is lit by `keyboard.aim`
      press: (hit) => wordsMade?.keys?.press(hit),
      boards: () => wordsMade?.keys?.boards() ?? []
    },
    tick: (i) => pulse(session?.inputSources[i], ...MENU_AIM.tick),
    pressed: (i) => pulse(session?.inputSources[i], ...MENU_AIM.pressed)
  });
  let pen = null;
  const rays = [0, 1, 2, 3].map(() => new THREE4.Ray());
  const met = [];
  let penHand = -1;
  let ticking = false;
  let before = 0;
  const step = (t, frame) => {
    ticking = false;
    if (!session || !taking() || !presenting()) return;
    const dt = Math.min(0.1, Math.max(0, (t - before) / 1e3));
    before = t;
    const hands = [];
    let i = -1;
    for (const source of session.inputSources) {
      i++;
      if (i >= rays.length || source.targetRayMode !== "tracked-pointer" || !alongHand(source, frame)) continue;
      if (stroke?.by !== source && onKitFront(raycaster)) continue;
      rays[i].copy(raycaster.ray);
      hands.push({ hand: i, side: source.handedness, down: downBy.has(source) });
      if (stroke?.by === source) penMove();
    }
    const along = (n) => {
      raycaster.ray.copy(rays[n]);
      return raycaster;
    };
    if (!hands.some((h) => h.hand === penHand)) penHand = (hands.find((h) => h.side === "right") ?? hands[0])?.hand ?? -1;
    const drawingNow = stage === "draw";
    const seen = aim().update(dt, camera, stroke ? [] : [...hands].sort((a, b) => Number(b.hand === penHand) - Number(a.hand === penHand)), {
      ray: along,
      world: (n) => {
        if (!drawingNow || air) return null;
        const hit = reach().look(along(n));
        if (hit !== void 0) met[n] = hit;
        return met[n] ? { hit: met[n], what: "mark" } : null;
      }
    });
    if (seen.what === "mark" && seen.hand !== null) penHand = seen.hand;
    board?.follow(camera);
    wordsMade?.keys?.update(t / 1e3);
    if (drawingNow && penHand >= 0) {
      if (!pen) {
        pen = new THREE4.Mesh(new THREE4.SphereGeometry(4e-3, 10, 8), new THREE4.MeshBasicMaterial({ fog: false, toneMapped: false }));
        pen.name = "nswp-comment-pen";
        pen.raycast = () => {
        };
        o.scene().add(pen);
      }
      pen.material.color.set(hand?.color ?? colour);
      tipOf(rays[penHand], pen.position);
      pen.visible = true;
    } else if (pen) pen.visible = false;
    again();
  };
  const again = () => {
    if (ticking || !session) return;
    ticking = true;
    session.requestAnimationFrame(step);
  };
  const run = () => {
    holdHands(aim());
    again();
  };
  const rest = () => {
    if (!menus) return;
    holdHands(null);
    menus.hide();
    if (pen) pen.visible = false;
  };
  const hear = (now) => {
    session = now;
    ticking = false;
    downBy.clear();
    return {
      selectstart(e) {
        const source = e.inputSource;
        if (taking() && presenting()) {
          const along = alongHand(source, e.frame);
          if (along && onKitFront(raycaster)) return;
          stopped(e);
          downBy.set(source, "none");
          if (!along) return;
          const at = [...now.inputSources].indexOf(source);
          if (aim().down(raycaster, at)) return void downBy.set(source, "keys");
          if (aim().pick(raycaster)) return void downBy.set(source, "board");
          if (stage !== "draw" || stroke) return;
          penHand = at;
          downBy.set(source, "pen");
          penDown(source);
          pulse(source, 0.3, 15);
        } else if (stage === "off" && !menuUp && presenting() && book().list.length && alongHand(source, e.frame) && !onKitFront(raycaster)) {
          const pin = pinAt();
          if (!pin) return;
          stopped(e);
          downBy.set(source, "none");
          pulse(source, 0.5, 30);
          open(pin);
        }
      },
      // A press is the tool's to its end, whatever has come up meanwhile; one that began before it, the world's.
      select(e) {
        const how = downBy.get(e.inputSource);
        if (!how) return;
        stopped(e);
        if (how !== "board" && how !== "keys" || !taking() || !alongHand(e.inputSource, e.frame)) return;
        if (how === "keys") {
          aim().up(raycaster, [...now.inputSources].indexOf(e.inputSource));
          return refresh();
        }
        const on = aim().pick(raycaster);
        if (!on) return;
        if (on.button) pulse(e.inputSource, 0.5, 30);
        aim().press(on);
        refresh();
      },
      selectend(e) {
        if (!downBy.delete(e.inputSource)) return;
        stopped(e);
        menus?.drop([...now.inputSources].indexOf(e.inputSource));
        if (stroke?.by === e.inputSource) penUp();
      },
      end() {
        if (session !== now) return;
        onLeave();
        session = null;
        ticking = false;
        downBy.clear();
        wordsMade?.stop();
      }
    };
  };
  const watch = (now) => {
    const ears = hear(now);
    now.addEventListener("selectstart", ears.selectstart);
    now.addEventListener("select", ears.select);
    now.addEventListener("selectend", ears.selectend);
    now.addEventListener("end", ears.end);
  };
  const onSession = () => refresh();
  renderer.xr.addEventListener("sessionstart", onSession);
  renderer.xr.addEventListener("sessionend", onSession);
  const stopSignals = controls.onSignal((name) => {
    if (name !== "menuOpen" && name !== "menuClose") return;
    menuUp = name === "menuOpen";
    if (stage === "off") return;
    if (menuUp) penUp();
    refresh();
  });
  const start = () => {
    emptyBin();
    if (stage === "off" || stage === "thrown") {
      const { list } = book();
      if (list.length >= COMMENT_BOOK.most) {
        open(list[0]);
        note = W.full;
      } else {
        [stage, note, looking] = ["draw", "", false];
        heard(book().room());
      }
    }
    refresh();
    controls.signal("closeMenu");
  };
  const next = () => {
    const { list } = book();
    const one = list[(list.findIndex((c) => c.id === hand?.id) + 1) % list.length];
    settleWords();
    if (one) open(one);
    controls.signal("closeMenu");
  };
  const [startRow, waitingRow] = commentRows({
    count: () => {
      const { list } = book();
      return { all: list.length, went: list.filter((c) => book().went(c.id)).length };
    },
    start,
    next
  });
  controls.add(startRow, waitingRow);
  if (book().list.length) {
    draw();
    refresh();
    void lookAfter();
  }
  return {
    start,
    next,
    hear,
    watch,
    press,
    get state() {
      return { stage, hand, waiting: book().list, note };
    },
    get sheet() {
      return stage === "off" ? null : view();
    },
    dispose() {
      onLeave();
      emptyBin();
      gone = true;
      stage = "off";
      refresh();
      stopSignals();
      stopSigner?.();
      choiceMade?.dispose();
      for (const t of quiet.values()) clearTimeout(t);
      renderer.xr.removeEventListener("sessionstart", onSession);
      renderer.xr.removeEventListener("sessionend", onSession);
      controls.remove("comment");
      controls.remove("comments-waiting");
      ink?.dispose();
      card?.dispose();
      board?.dispose();
      menus?.dispose();
      wordsMade?.dispose();
      pen?.removeFromParent();
    }
  };
}
export {
  COMMENT_TOOL,
  COMMENT_TOOL_WORDS,
  addCommentTool
};
