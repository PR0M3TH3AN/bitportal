import {
  askAgain,
  createPressPointer,
  lastHit,
  noteHit,
  onceQuiet
} from "./shared_WWDKFZVK.js";
import {
  PAYMENT_FIRST,
  outOfVr,
  refusedWords,
  whenScreenGone,
  worldSigner
} from "./shared_CYB66FR6.js";
import {
  SHEET_LOOK,
  askAnswerFirst,
  askedName,
  controlsOf,
  sayStays,
  sayWhole
} from "./shared_YB3HQIRI.js";
import {
  LEAD_HAND,
  createLeadHand
} from "./shared_GIGW6D57.js";
import {
  leavingOnPurpose
} from "./shared_VSBXP4I7.js";

// packages/sdk/src/said-line.ts
import * as THREE from "three";
import { hypot } from "@nswp/core";
var SAID_LINE = {
  /** How far ahead of the eyes, and how far below them, in metres. */
  ahead: 0.8,
  below: 0.36,
  /** How wide, in metres, and in the canvas's own pixels (the menu's words come out a little larger than the sheet's). */
  wide: 0.36,
  px: 360,
  /** The most rows a long line wraps to; past that it ends in "…". */
  rows: 3,
  /** The most rows the whole of a line takes once its More is pressed (the room's notice is six). */
  opened: 8,
  /** Seconds to come up, and to go. */
  fadeIn: 0.15,
  fadeOut: 0.3,
  /** How far, in metres, where it would be now is from where it is before it moves there. */
  settle: 0.35,
  /** What a line that waits took the place of comes back within so many seconds, and with so many left at least. */
  keeps: 10,
  worth: 1,
  /** Drawn after the menu (30) and before the hands (40). */
  order: 35
};
var SAID_MORE = "said-more";
var MORE_ROUND = 8;
var SHARP = 2;
var PAD = [10, 14];
var TEXT = 15;
var LINE = TEXT * SHEET_LOOK.text.line;
function createSaidLine(controls) {
  const canvas = document.createElement("canvas");
  canvas.width = SAID_LINE.px * SHARP;
  canvas.height = Math.ceil((PAD[0] * 2 + LINE * Math.max(SAID_LINE.rows, SAID_LINE.opened)) * SHARP);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    opacity: 0
  });
  const tall = SAID_LINE.wide * canvas.height / canvas.width;
  const object = new THREE.Mesh(
    new THREE.PlaneGeometry(SAID_LINE.wide, tall),
    material
  );
  object.name = "nswp-said";
  object.renderOrder = SAID_LINE.order;
  object.visible = false;
  object.raycast = () => {
  };
  let words = "";
  let line = "";
  let more = "";
  let opened = false;
  let painted = 1;
  let moreAt = { x: 0, y: 0, w: 0, h: 0 };
  let since = 0;
  let until = 0;
  const now = () => performance.now() / 1e3;
  let placed = false;
  let settling = false;
  const at2 = new THREE.Vector3();
  const want = new THREE.Vector3();
  const local = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const parentScale = new THREE.Vector3();
  const parentTurn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const lineUp = new THREE.Vector3();
  const paint = () => {
    const t = controls.theme;
    const c = canvas.getContext("2d");
    c.setTransform(SHARP, 0, 0, SHARP, 0, 0);
    c.clearRect(0, 0, SAID_LINE.px, canvas.height / SHARP);
    c.font = `500 ${TEXT}px ${SHEET_LOOK.text.family}`;
    const room = SAID_LINE.px - 2 * PAD[1] - 4;
    const rows = [];
    let line2 = "";
    const asks2 = !!more && !opened;
    const most = opened ? SAID_LINE.opened : SAID_LINE.rows;
    for (const word of `${words}${asks2 ? " More" : ""}`.replace(/\s+/g, " ").trim().split(" ")) {
      const next = line2 ? `${line2} ${word}` : word;
      if (!line2 || c.measureText(next).width <= room) line2 = next;
      else {
        rows.push(line2);
        line2 = word;
      }
    }
    if (line2) rows.push(line2);
    if (rows.length > most) {
      rows.length = most;
      let last = rows[most - 1];
      const end = asks2 ? "\u2026 More" : "\u2026";
      while (last && c.measureText(`${last}${end}`).width > room)
        last = last.slice(0, -1);
      rows[most - 1] = `${last.trimEnd()}${end}`;
    }
    const widest = Math.max(...rows.map((r) => c.measureText(r).width));
    const w = Math.min(SAID_LINE.px, widest + 2 * PAD[1] + 4);
    const h = PAD[0] * 2 + rows.length * LINE;
    painted = h / (canvas.height / SHARP);
    const x = (SAID_LINE.px - w) / 2;
    c.beginPath();
    c.roundRect(x, 1, w, h - 2, 10);
    c.globalAlpha = 0.9;
    c.fillStyle = t.glass;
    c.fill();
    c.globalAlpha = 1;
    c.lineWidth = 1.5;
    c.strokeStyle = t.accent;
    c.globalAlpha = 0.55;
    c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = t.accent;
    c.fillRect(x + 1, 10, 3, h - 20);
    c.fillStyle = t.ink;
    c.textBaseline = "middle";
    rows.forEach((r, i) => {
      const y = PAD[0] + LINE * (i + 0.5);
      const tail = asks2 && i === rows.length - 1 && r.endsWith("More");
      const head = tail ? r.slice(0, -4) : r;
      c.fillStyle = t.ink;
      c.fillText(head, x + PAD[1] + 4, y);
      if (!tail) return;
      const at3 = x + PAD[1] + 4 + c.measureText(head).width;
      c.font = `700 ${TEXT}px ${SHEET_LOOK.text.family}`;
      c.fillStyle = t.accent;
      c.fillText("More", at3, y);
      const wide = c.measureText("More").width;
      c.fillRect(at3, y + TEXT * 0.55, wide, 1.5);
      const [left, top] = [at3 - MORE_ROUND, y - LINE / 2 - MORE_ROUND];
      const high = canvas.height / SHARP;
      moreAt = { x: left / SAID_LINE.px, y: Math.max(0, top / high), w: (wide + 2 * MORE_ROUND) / SAID_LINE.px, h: (LINE + 2 * MORE_ROUND) / high };
      c.font = `500 ${TEXT}px ${SHEET_LOOK.text.family}`;
    });
    texture.needsUpdate = true;
  };
  controls.onSay((text, rest) => {
    const next = String(text ?? "").trim();
    if (!next) return;
    if (!words) placed = false;
    if (!words || next !== words) since = now();
    asks = false;
    aside = null;
    before = controls.rowsNow?.waits ?? "";
    words = line = next;
    more = String(rest ?? "").trim();
    opened = false;
    until = now() + sayStays(sayWhole(next, more)) / 1e3;
    paint();
  });
  controls.onUnsay?.((text) => {
    if (text.trim() !== line) return;
    if (aside) aside = null;
    else if (words && !asks) until = Math.min(until, now() + SAID_LINE.fadeOut);
  });
  controls.onSignal((name) => {
    if (name !== "said:more" || !more || opened || !words) return;
    opened = true;
    words = sayWhole(words, more);
    until = now() + sayStays(words) / 1e3;
    paint();
  });
  let asks = false;
  const asking = () => {
    const now2 = controls.rowsNow?.asks();
    return now2?.is === "asking" ? `${now2.words}.` : controls.rowsNow?.waits ?? "";
  };
  let aside = null;
  let before = "";
  const hits2 = [];
  return {
    object,
    get showing() {
      return words;
    },
    get pressable() {
      return !!more && !opened && !!words && object.visible;
    },
    hit(raycaster) {
      if (!(more && !opened && words && object.visible)) return false;
      hits2.length = 0;
      THREE.Mesh.prototype.raycast.call(object, raycaster, hits2);
      const on = hits2.find(({ uv }) => !!uv && uv.x >= moreAt.x && uv.x <= moreAt.x + moreAt.w && 1 - uv.y >= moreAt.y && 1 - uv.y <= moreAt.y + moreAt.h);
      if (on) noteHit(raycaster, on);
      return !!on;
    },
    board: () => more && !opened && words && object.visible ? { surface: object, width: 1, height: 1, boxes: [{ id: SAID_MORE, ...moreAt, careful: true }], areas: [moreAt], menu: false } : null,
    update(dt, head, facing, parent, presenting, beside) {
      const waits = presenting ? controls.rowsNow?.waits ?? "" : "";
      if (waits !== before) {
        before = "";
        if (waits && words && !asks) {
          aside = { words, more, opened, left: until - now(), at: now() };
          words = "";
        }
      }
      const stands = presenting && (asks || !words) ? asking() : "";
      if (asks && !stands) {
        words = "";
        asks = false;
        if (aside && aside.left > SAID_LINE.worth && now() - aside.at < SAID_LINE.keeps) {
          ({ words, more, opened } = aside);
          since = now();
          until = since + aside.left;
          paint();
        }
        aside = null;
      } else if (stands && stands !== words && (!words || stands === waits)) {
        asks = true;
        if (!aside && !words) placed = false;
        words = stands;
        more = "";
        since = now();
        until = Infinity;
        paint();
      }
      if (!presenting || !words) {
        object.visible = false;
        material.opacity = 0;
        if (!presenting) {
          words = "";
          asks = false;
          aside = null;
        }
        return;
      }
      const t = now();
      const left = until - t;
      const age = t - since;
      if (left <= 0) {
        words = "";
        object.visible = false;
        material.opacity = 0;
        return;
      }
      let size = 1;
      if (beside) {
        size = Math.max(
          beside.lies ? 0.3 : 0.5,
          beside.lies ? beside.at.distanceTo(head) / hypot(SAID_LINE.ahead, SAID_LINE.below) : hypot(beside.at.x - head.x, beside.at.z - head.z) / SAID_LINE.ahead
        );
        at2.copy(beside.at);
        if (beside.up) at2.y += painted * tall * size;
        placed = false;
      } else {
        const flat = hypot(facing.x, facing.z) || 1;
        want.set(
          head.x + facing.x / flat * SAID_LINE.ahead,
          head.y - SAID_LINE.below,
          head.z + facing.z / flat * SAID_LINE.ahead
        );
        if (!placed) {
          at2.copy(want);
          placed = true;
          settling = false;
        } else {
          if (at2.distanceTo(want) > SAID_LINE.settle) settling = true;
          if (settling) {
            at2.lerp(want, Math.min(1, dt * 6));
            if (at2.distanceTo(want) < 0.02) settling = false;
          }
        }
      }
      if (beside?.lies) turn.copy(beside.lies);
      else turn.setFromAxisAngle(up, Math.atan2(head.x - at2.x, head.z - at2.z));
      parent.updateWorldMatrix(true, false);
      lineUp.copy(up);
      if (beside?.lies) lineUp.applyQuaternion(turn);
      local.copy(at2).addScaledVector(lineUp, -tall / 2 * size);
      parent.getWorldScale(parentScale);
      object.scale.setScalar(size / Math.max(1e-8, Math.abs(parentScale.x)));
      parent.worldToLocal(local);
      object.position.copy(local);
      parent.getWorldQuaternion(parentTurn);
      object.quaternion.copy(parentTurn.invert().multiply(turn));
      const motion = controls.theme.motion;
      material.opacity = Math.min(
        motion ? Math.min(1, age / SAID_LINE.fadeIn) : 1,
        Math.min(1, left / SAID_LINE.fadeOut)
      );
      object.visible = true;
    }
  };
}

// packages/sdk/src/menu-aim.ts
import * as THREE2 from "three";
var MENU_AIM = {
  /** Degrees off a menu's edge within which the way to it shows, and over how many of them it fades in. */
  near: 15,
  fadesOver: 5,
  /** Degrees beside a button within which a press is still that button's; two whose distances differ by less than `tie` are as near. */
  beside: 1.5,
  tie: 0.2,
  /** The tick as a hand arrives on a button: how strong, and for how many milliseconds; and the least time between two. */
  tick: [0.18, 12],
  apartMs: 50,
  /** And as a key of the keyboard goes down. */
  pressed: [0.5, 20],
  /**
   * How long a hand keeps the line on an empty place of a menu, with the other on a button: longer than an arm's sway off
   * a button and back, or the line hops from hand to hand while both only sway (at 0.4 s, 32 times in 20 s; BitPortal,
   * 2026-12-24). The other's press takes it at once, a clear movement as it arrives.
   */
  keepsS: 1.5,
  /** A hand clearly moved has arrived, and takes the line, once it turns by less than this, in degrees a second. */
  arrives: 25
};
var aimS = {
  origin: new THREE2.Vector3(),
  toward: new THREE2.Vector3(),
  a: new THREE2.Vector3(),
  b: new THREE2.Vector3(),
  side: new THREE2.Vector3(),
  at: new THREE2.Vector3(),
  edge: new THREE2.Vector3(),
  middle: new THREE2.Vector3(),
  back: new THREE2.Matrix4(),
  ray: new THREE2.Ray()
};
var aimAreas = (b) => b.areas ?? [{ x: 0, y: 0, w: b.width, h: b.height }];
function boardPoint(b, x, y, into) {
  const g = b.surface.geometry;
  if (!g.boundingBox) g.computeBoundingBox();
  const { min, max } = g.boundingBox;
  return into.set(min.x + x / b.width * (max.x - min.x), max.y - y / b.height * (max.y - min.y), 0).applyMatrix4(b.surface.matrixWorld);
}
function boardMet(b, ray) {
  const g = b.surface.geometry;
  if (!g.boundingBox) g.computeBoundingBox();
  const { min, max } = g.boundingBox;
  const { origin: o, direction: d } = aimS.ray.copy(ray).applyMatrix4(aimS.back.copy(b.surface.matrixWorld).invert());
  const t = Math.abs(d.z) < 1e-9 ? -1 : -o.z / d.z;
  if (!(t > 0)) return false;
  const x = (o.x + d.x * t - min.x) / (max.x - min.x) * b.width;
  const y = (max.y - o.y - d.y * t) / (max.y - min.y) * b.height;
  return aimAreas(b).some((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
}
function offEdge(b, r, ray, into) {
  const { origin, toward, a, b: next, side, at: at2 } = aimS;
  origin.copy(ray.origin);
  toward.copy(ray.direction).normalize();
  let most = -2;
  for (let i = 0; i < 4; i++) {
    const corner = (n, v) => boardPoint(b, r.x + (n === 1 || n === 2 ? r.w : 0), r.y + (n === 2 || n === 3 ? r.h : 0), v);
    corner(i, a);
    side.copy(corner((i + 1) % 4, next)).sub(a);
    a.sub(origin);
    const [A, B, C, D, E] = [a.dot(toward), side.dot(toward), a.lengthSq(), a.dot(side), side.lengthSq()];
    const under = B * D - A * E;
    const flat = Math.abs(under) < 1e-12 ? 0 : (A * D - B * C) / under;
    for (const t of [0, Math.min(1, Math.max(0, flat)), 1]) {
      at2.copy(a).addScaledVector(side, t);
      const far = at2.length();
      const cos = far > 1e-9 ? at2.dot(toward) / far : 1;
      if (cos <= most) continue;
      most = cos;
      into.copy(at2).add(origin);
    }
  }
  return THREE2.MathUtils.radToDeg(Math.acos(Math.min(1, Math.max(-1, most))));
}
function besideButton(boards, ray, into) {
  const on = boards.find((b) => boardMet(b, ray));
  let least = Infinity;
  let next = Infinity;
  let of = null;
  let found = null;
  for (const b of on ? [on] : boards) {
    if (b !== on && Math.min(...aimAreas(b).map((r) => offEdge(b, r, ray, aimS.edge))) > MENU_AIM.beside) continue;
    for (const box of b.boxes) {
      const off = offEdge(b, box, ray, aimS.edge);
      const same = found?.id === box.id;
      if (off < least) {
        if (!same) next = least;
        [least, of, found] = [off, b, box];
      } else if (off < next && !same) next = off;
    }
  }
  if (!of || !found || found.careful || found.off || least > MENU_AIM.beside || next - least < MENU_AIM.tie) return null;
  offEdge(of, found, ray, into);
  into.lerp(boardPoint(of, found.x + found.w / 2, found.y + found.h / 2, aimS.middle), 0.04);
  return found;
}
var handsHeldBy = null;
function holdHands(aim) {
  handsHeldBy = aim;
}
function createMenuAim(parent, o) {
  const pointer = createPressPointer(parent);
  const meant = new THREE2.Vector3();
  const was = new THREE2.Vector3();
  const from = new THREE2.Vector3();
  const along = new THREE2.Vector3();
  const edge = new THREE2.Vector3();
  const met = { point: new THREE2.Vector3(), facing: new THREE2.Vector3() };
  let felt = "";
  const onKey = /* @__PURE__ */ new Map();
  let sinceTick = Infinity;
  let clock = 0;
  let lead = createLeadHand();
  let leads = null;
  let lentAt = 0;
  let holder = null;
  let holderOnAt = -Infinity;
  let claims = false;
  let past = [];
  const body = new THREE2.Matrix4();
  const at2 = new THREE2.Vector3();
  const toward = new THREE2.Vector3();
  const wasDown = /* @__PURE__ */ new Set();
  const pulls = /* @__PURE__ */ new Map();
  const places = [];
  const resting = () => !!handsHeldBy && handsHeldBy !== made;
  const through = [];
  let throughs = 0;
  const layers = () => {
    const card = o.crossing?.boards() ?? [];
    if (card.length) return [[o.crossing, card]];
    const panels = o.panels?.boards() ?? [];
    const keys = panels.filter((b) => b.boxes[0]?.id.startsWith("kb:"));
    const all = keys.length ? [[o.panels, keys]] : [];
    if (o.typing?.()) return all;
    if (o.console) all.push([o.console, o.console.boards()]);
    for (const own of o.own?.() ?? []) all.push([own, own.boards()]);
    if (o.panels) all.push([o.panels, panels.filter((b) => !keys.includes(b))]);
    return all;
  };
  const boards = () => layers().flatMap(([, b]) => b);
  const whoseIs = (on) => on.of === "card" ? o.crossing : on.of === "menu" ? o.console : on.of === "own" ? on.own : o.panels;
  const ask = (raycaster) => {
    const card = o.crossing?.pick(raycaster);
    if (card) return { of: "card", id: card };
    const key = o.panels?.keyboard.pick(raycaster);
    if (key) return { of: "panel", id: key };
    if (o.typing?.()) return null;
    const row = o.console?.pick(raycaster);
    if (row) return { of: "menu", id: row };
    return askPanels(raycaster);
  };
  const askPanels = (raycaster) => {
    for (const own of o.own?.() ?? []) {
      const id = own.pick(raycaster);
      if (id) return { of: "own", id, own };
    }
    const panel = o.panels?.pick(raycaster);
    return panel ? { of: "panel", id: panel } : null;
  };
  const pick = (raycaster) => {
    const up = boards();
    if (!up.length) {
      const on2 = ask(raycaster);
      return on2 && { ...on2, button: false };
    }
    const boxOf2 = (on2) => on2 ? up.flatMap((b) => b.boxes).find((b) => b.id === on2.id) : void 0;
    let on = ask(raycaster);
    let box = boxOf2(on);
    if (on?.id === SAID_MORE && !resting()) {
      const behind = askPanels(raycaster);
      const its = boxOf2(behind);
      if (behind && its && !its.off) [on, box] = [behind, its];
      else if (behind) ask(raycaster);
    }
    if (on && box) return { ...on, button: !box.off };
    if (besideButton(on ? up : up.filter((b) => b.menu), raycaster.ray, meant)) {
      was.copy(raycaster.ray.direction);
      raycaster.ray.direction.copy(meant).sub(raycaster.ray.origin).normalize();
      const beside = ask(raycaster);
      raycaster.ray.direction.copy(was);
      const there = boxOf2(beside);
      if (beside && there && !there.off && !there.careful) return { ...beside, button: true };
      if (on) ask(raycaster);
    }
    return on && { ...on, button: false };
  };
  const look = (hand, frame, slot) => {
    const f = places[slot] ??= { hand, worth: 0, on: null, what: null, says: null, from: new THREE2.Vector3(), hit: { point: new THREE2.Vector3(), facing: new THREE2.Vector3() } };
    Object.assign(f, { hand, worth: 0, on: null, what: null, says: null });
    const keep = (hit2) => {
      if (hit2) f.hit.point.copy(hit2.point), f.hit.facing.copy(hit2.facing);
    };
    const raycaster = frame.ray(hand.hand);
    f.on = pick(raycaster);
    const hit = f.on ? lastHit(raycaster) : null;
    f.from.copy(raycaster.ray.origin);
    let seen = null;
    if (f.on?.id === SAID_MORE) {
      if (hit) keep(hit);
      seen = resting() ? null : frame.world?.(hand.hand) ?? null;
      if (seen && (seen.hit || seen.what !== "floor")) {
        f.on = null;
        (through[throughs++] ??= new THREE2.Vector3()).copy(f.from);
      } else {
        f.worth = 3;
        if (frame.shows?.(hand.hand, f.on) !== false) f.says = "button";
        return f;
      }
    }
    if (f.on) {
      keep(hit);
      f.worth = f.on.button ? 3 : 2;
      if (frame.shows?.(hand.hand, f.on) !== false) f.says = f.on.button ? "button" : "empty";
      return f;
    }
    seen ??= frame.world?.(hand.hand) ?? null;
    if (!seen) return f;
    f.what = seen.what;
    f.worth = seen.hit ? 3 : seen.what === "floor" ? 1 : 2;
    if (seen.hit && frame.shows?.(hand.hand, null) !== false) {
      keep(seen.hit);
      f.says = "button";
    }
    return f;
  };
  const slowed = (hand, now) => {
    const [older, newer] = past[hand] ?? [];
    const was2 = newer && clock - newer.t >= 0.05 ? newer : older;
    if (!was2) return false;
    const most = MENU_AIM.arrives * (clock - was2.t);
    const turned = from.set(...was2.pose.toward).angleTo(along.set(...now.toward)) * 180 / Math.PI;
    return turned <= most && from.set(...was2.pose.at).distanceTo(along.set(...now.at)) <= most / 100;
  };
  const whose = (hands, frame, camera) => {
    if (camera.parent) body.copy(camera.parent.matrixWorld).invert();
    else body.identity();
    const poses = [];
    if (lead.lead === null && hands[0]) lead.pressed(hands[0].hand);
    for (const h of hands) {
      const { origin, direction } = frame.ray(h.hand).ray;
      at2.copy(origin).applyMatrix4(body);
      toward.copy(direction).transformDirection(body);
      poses[h.hand] = { at: [at2.x, at2.y, at2.z], toward: [toward.x, toward.y, toward.z] };
      if (h.down && !wasDown.has(h.hand)) lead.pressed(holder = h.hand);
      if (h.down) wasDown.add(h.hand);
      else wasDown.delete(h.hand);
    }
    const order = lead.order(poses, clock);
    const held = holder !== null && wasDown.has(holder) && order.includes(holder);
    if (order[0] !== leads) {
      [leads, lentAt] = [order[0] ?? null, clock];
      claims = leads !== holder && !held;
    }
    const arrives = claims && leads !== null && !!poses[leads] && slowed(leads, poses[leads]);
    const first = arrives ? leads : holder;
    if (first !== null && order.includes(first)) order.sort((a, b) => Number(b === first) - Number(a === first));
    poses.forEach((pose, i) => {
      const [, newer] = past[i] ?? [];
      if (pose && (!newer || clock - newer.t >= 0.05)) past[i] = [newer, { pose, t: clock }];
    });
    let best = null;
    let last = null;
    let slot = 0;
    for (const i of order) {
      const h = hands.find((x) => x.hand === i);
      if (!h) continue;
      const f = last = look(h, frame, slot++);
      if (arrives && i === leads && f.worth >= 2) [holder, holderOnAt] = [i, clock];
      const stays = best?.on && best.worth === 2 && best.hand.hand === holder && (best.hand.down || clock - holderOnAt < MENU_AIM.keepsS);
      if (!best || f.worth > best.worth && !stays) best = f;
      if (best.worth === 3) break;
    }
    if (best?.on && last !== best) pick(frame.ray(best.hand.hand));
    holder = best && best.worth >= 2 ? best.hand.hand : null;
    if (holder === leads) claims = false;
    if (best?.worth === 3) holderOnAt = clock;
    if (holder !== null && holder !== leads && !claims) lead.given(leads = holder);
    if (holder === null || holder === leads) lentAt = clock;
    else if (clock - lentAt >= LEAD_HAND.restS) lead.pressed(holder);
    return best?.worth ? best : null;
  };
  const board = () => o.panels?.keyboard;
  const keyAtHand = (raycaster) => {
    const on = pick(raycaster);
    return on?.of === "panel" && on.id.startsWith("kb:") ? on.id : null;
  };
  const handsOnKeys = (hands, frame, seen, has) => {
    const kb = board();
    if (!kb?.aim) return;
    const up = boards().some((b) => b.boxes[0]?.id.startsWith("kb:"));
    if (!up && !onKey.size) return;
    const now = /* @__PURE__ */ new Set();
    for (const { hand } of up ? hands : []) {
      const key = hand === has ? seen?.of === "panel" && seen.id.startsWith("kb:") ? seen.id : null : keyAtHand(frame.ray(hand));
      if (!key) continue;
      now.add(hand);
      kb.aim(key, hand);
      if (hand !== has && key.length > 3 && onKey.get(hand) !== key) o.tick?.(hand);
      onKey.set(hand, key);
    }
    for (const hand of [...onKey.keys()]) if (!now.has(hand)) kb.aim(null, hand), onKey.delete(hand);
  };
  const made = {
    pointer,
    pick(raycaster) {
      const on = pick(raycaster);
      return on?.id === SAID_MORE && through.some((at3, i) => i < throughs && at3.distanceToSquared(raycaster.ray.origin) < 0.01) ? null : on;
    },
    down(raycaster, hand) {
      const there = /* @__PURE__ */ new Map();
      for (const [who, its] of layers()) {
        const known = there.get(who) ?? { page: who.onPage ?? "", buttons: /* @__PURE__ */ new Map() };
        for (const b of its) for (const box of b.boxes) known.buttons.set(box.id, box.means);
        there.set(who, known);
      }
      pulls.set(hand, there);
      const kb = board();
      const key = kb?.down ? keyAtHand(raycaster) : null;
      if (!key) return false;
      if (kb.down(key, hand)) o.pressed?.(hand);
      return true;
    },
    up(raycaster, hand) {
      const began = pulls.get(hand);
      pulls.delete(hand);
      if (board()?.up?.(keyAtHand(raycaster), hand)) return true;
      const on = began && made.pick(raycaster);
      if (!on?.button) return false;
      const who = whoseIs(on);
      const was2 = who && began.get(who);
      if (!was2?.buttons.has(on.id)) return true;
      const now = layers().filter(([its]) => its === who).flatMap(([, b]) => b).flatMap((b) => b.boxes).find((b) => b.id === on.id);
      if (now && now.means !== was2.buttons.get(on.id)) return true;
      return on.id !== SAID_MORE && was2.page !== (who.onPage ?? "");
    },
    drop(hand) {
      pulls.delete(hand);
      board()?.drop?.(hand);
    },
    press(on) {
      whoseIs(on)?.press(on.id);
    },
    boards,
    update(dt, camera, given, frame) {
      clock += dt;
      throughs = 0;
      const hands = resting() ? given.filter((h) => o.crossing?.pick(frame.ray(h.hand)) || o.console?.pick(frame.ray(h.hand))) : given;
      const found = whose(hands, frame, camera);
      const on = found?.on ?? null;
      const what = found?.what ?? null;
      const hand = found?.hand.hand ?? null;
      let says = found?.says ?? null;
      let down = found?.hand.down ?? false;
      let clear = 1;
      if (found) {
        from.copy(found.from);
        if (says) met.point.copy(found.hit.point), met.facing.copy(found.hit.facing);
      }
      along.set(0, 0, 0);
      if (!says && !on) {
        const up = boards().filter((b) => b.menu);
        for (const h of up.length ? hands : []) {
          if (frame.shows?.(h.hand, null) === false) continue;
          const raycaster = frame.ray(h.hand);
          const { ray } = raycaster;
          let least = MENU_AIM.near;
          for (const b of up) {
            if (b.worn && b.worn === h.side) continue;
            for (const r of aimAreas(b)) {
              const off = offEdge(b, r, ray, edge);
              if (off >= least) continue;
              least = off;
              met.point.copy(edge);
              met.facing.setFromMatrixColumn(b.surface.matrixWorld, 2).normalize();
              if (met.facing.dot(edge.sub(ray.origin)) > 0) met.facing.negate();
            }
          }
          if (least >= MENU_AIM.near) continue;
          o.console?.pointedBeside?.(raycaster);
          says = "near";
          clear = Math.min(1, (MENU_AIM.near - least) / MENU_AIM.fadesOver);
          from.copy(ray.origin);
          along.copy(ray.direction);
          down = h.down;
          break;
        }
      }
      o.crossing?.aim(on?.of === "card" ? on.id : null);
      o.console?.aim(on?.of === "menu" ? on.id : null);
      o.panels?.aim(on?.of === "panel" ? on.id : null);
      for (const own of o.own?.() ?? []) own.aim(on?.own === own ? on.id : null);
      sinceTick += dt * 1e3;
      const now = on?.button ? `${hand}:${on.of}:${on.id}` : "";
      if (now && now !== felt && sinceTick >= MENU_AIM.apartMs) {
        sinceTick = 0;
        o.tick?.(hand);
      }
      felt = now;
      handsOnKeys(hands, frame, on, hand);
      pointer.update(dt, camera, says ? { from, hit: met, down, says, clear, ...says === "near" ? { along } : {} } : null);
      return { hand, on, what, says };
    },
    hide() {
      throughs = 0;
      felt = "";
      holder = leads = null;
      lead = createLeadHand();
      claims = false;
      past = [];
      wasDown.clear();
      pulls.clear();
      for (const hand of onKey.keys()) board()?.drop?.(hand);
      onKey.clear();
      pointer.hide();
    },
    dispose: () => pointer.dispose()
  };
  return made;
}

// packages/sdk/src/fresh.ts
import { LOCAL_BUILD_PATH, onLocalHost } from "@nswp/core";
function localBuilds(fn) {
  if (!onLocalHost() || typeof EventSource !== "function") return () => {
  };
  let heard;
  try {
    heard = new EventSource(LOCAL_BUILD_PATH);
  } catch {
    return () => {
    };
  }
  heard.addEventListener("built", fn);
  return () => heard.close();
}
async function reloadAfresh(ready = () => true, prepare) {
  const url = location.href;
  try {
    const response = await fetch(url, { cache: "reload", credentials: "same-origin", redirect: "error", signal: AbortSignal.timeout(5e3) });
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) return false;
    await response.arrayBuffer();
    if (!ready() || prepare && !await prepare() || !ready() || location.href !== url) return false;
    leavingOnPurpose();
    location.reload();
    return true;
  } catch {
    return false;
  }
}
var valid = (v) => typeof v === "string" && /^[a-f0-9]{32}$/.test(v) ? v : null;
var runningBuild = () => typeof document === "undefined" || !document.querySelector ? null : valid(document.querySelector('meta[name="nswp-build"]')?.content);
async function siteBuild() {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch("/nswp-build.json", { cache: "no-store", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(4e3) });
      if (r.ok) return valid((await r.json())?.build);
      if (r.status < 500) break;
    } catch {
    }
  }
  return null;
}
var LEAST_MS = 3e4;
var EVERY_MS = 6e4;
async function markOf(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(4e3), cache: "no-store", credentials: "same-origin" });
    if (!res.ok) return null;
    const mark = res.headers.get("etag") ?? res.headers.get("last-modified");
    return mark ? `${mark}` : null;
  } catch {
    return null;
  }
}
async function pageStamp() {
  const page = `${location.origin}${location.pathname}`;
  const script = (document.querySelector('script[type="module"][src]') ?? document.querySelector("script[src]"))?.src ?? "";
  const marks = await Promise.all([markOf(page), script && new URL(script).origin === location.origin ? markOf(script) : null]);
  return marks.every((m) => m !== null) || !script && marks[0] ? marks.join("|") : null;
}
function watchFresh(o = {}) {
  const running = o.running ?? (o.stamp ? null : runningBuild());
  const stamp = o.stamp ?? (running ? siteBuild : pageStamp);
  const now = o.now ?? (() => Date.now());
  const reload = o.reload ?? (() => {
    void reloadAfresh(() => !stopped && !o.busy?.());
  });
  let first = running ?? void 0;
  let stale = false;
  let told = false;
  let asked = -Infinity;
  let asking = null;
  let stopped = false;
  const check = (returning = false) => {
    if (stopped) return Promise.resolve(stale);
    if (stale) {
      if (returning && !o.busy?.()) reload();
      return Promise.resolve(true);
    }
    if (asking) return asking;
    if (now() - asked < LEAST_MS && first !== void 0) return Promise.resolve(false);
    asked = now();
    asking = stamp().catch(() => null).then((mark) => {
      asking = null;
      if (stopped) return stale;
      if (first == null) {
        first = mark;
        return false;
      }
      if (mark === null || mark === first) return false;
      stale = true;
      if (returning && !o.busy?.()) reload();
      else if (!told) {
        told = true;
        o.onStale?.();
      }
      return true;
    });
    return asking;
  };
  const built = () => {
    if (stopped) return;
    stale = true;
    if (!o.busy?.()) return reload();
    if (!told) {
      told = true;
      o.onStale?.();
    }
  };
  const onVisible = () => {
    if (document.visibilityState === "visible") void check(true);
  };
  const onShow = (e) => {
    if (e.persisted) void check(true);
  };
  let timer;
  const unhear = o.builds ? o.builds(built) : !o.manual ? localBuilds(built) : () => {
  };
  if (!o.manual && typeof document !== "undefined") {
    document.addEventListener("visibilitychange", onVisible);
    addEventListener("pageshow", onShow);
    timer = setInterval(() => {
      if (document.visibilityState === "visible") void check(false);
    }, EVERY_MS);
    void check(false);
  }
  return {
    get stale() {
      return stale;
    },
    check,
    reload,
    stop() {
      stopped = true;
      unhear();
      clearInterval(timer);
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", onVisible);
        removeEventListener("pageshow", onShow);
      }
    }
  };
}

// packages/sdk/src/floor-clear.ts
import * as THREE3 from "three";
var RUN = 128;
var runsOf = /* @__PURE__ */ new WeakMap();
var runsFor = (g) => {
  const known = runsOf.get(g);
  const position = g.attributes.position;
  const triangles = (g.index ? g.index.count : position.count) / 3;
  if (known && known.triangles === triangles) return known;
  const runs = Math.ceil(triangles / RUN);
  const boxes = new Float32Array(runs * 6);
  for (let r = 0; r < runs; r++) {
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let t = r * RUN; t < Math.min(triangles, (r + 1) * RUN); t++)
      for (let k = 0; k < 3; k++) {
        const v = g.index ? g.index.getX(t * 3 + k) : t * 3 + k;
        const x = position.getX(v), y = position.getY(v), z = position.getZ(v);
        if (x < x0) x0 = x;
        if (y < y0) y0 = y;
        if (z < z0) z0 = z;
        if (x > x1) x1 = x;
        if (y > y1) y1 = y;
        if (z > z1) z1 = z;
      }
    boxes.set([x0, y0, z0, x1, y1, z1], r * 6);
  }
  const made = { boxes, triangles };
  runsOf.set(g, made);
  return made;
};
var localRay = new THREE3.Ray();
var inverse = new THREE3.Matrix4();
var runBox = new THREE3.Box3();
var va = new THREE3.Vector3();
var vb = new THREE3.Vector3();
var vc = new THREE3.Vector3();
var hitAt = new THREE3.Vector3();
var crossedNearer = (mesh, ray, reach, raycaster) => {
  const g = mesh.geometry;
  const material = mesh.material;
  if (Array.isArray(material) || g.groups.length > 1 || g.morphAttributes.position || g.drawRange.count !== Infinity || g.drawRange.start !== 0) {
    hits.length = 0;
    mesh.raycast(raycaster, hits);
    return hits.some((h) => h.distance < reach);
  }
  const { boxes, triangles } = runsFor(g);
  inverse.copy(mesh.matrixWorld).invert();
  localRay.copy(ray).applyMatrix4(inverse);
  const position = g.attributes.position;
  const side = material.side;
  for (let r = 0; r * RUN < triangles; r++) {
    runBox.min.fromArray(boxes, r * 6);
    runBox.max.fromArray(boxes, r * 6 + 3);
    if (!localRay.intersectsBox(runBox)) continue;
    for (let t = r * RUN; t < Math.min(triangles, (r + 1) * RUN); t++) {
      const a = g.index ? g.index.getX(t * 3) : t * 3;
      const b = g.index ? g.index.getX(t * 3 + 1) : t * 3 + 1;
      const c = g.index ? g.index.getX(t * 3 + 2) : t * 3 + 2;
      va.fromBufferAttribute(position, a);
      vb.fromBufferAttribute(position, b);
      vc.fromBufferAttribute(position, c);
      const hit = side === THREE3.BackSide ? localRay.intersectTriangle(vc, vb, va, true, hitAt) : localRay.intersectTriangle(va, vb, vc, side === THREE3.FrontSide, hitAt);
      if (!hit) continue;
      hitAt.applyMatrix4(mesh.matrixWorld);
      const d = ray.origin.distanceTo(hitAt);
      if (d >= raycaster.near && d < reach) return true;
    }
  }
  return false;
};
var boxOf = new THREE3.Box3();
var at = new THREE3.Vector3();
var bonesAt = /* @__PURE__ */ new Map();
var hits = [];
function floorIsClear(raycaster, floorPoint, roots, o = {}) {
  const ray = raycaster.ray;
  const reach = ray.origin.distanceTo(floorPoint) - (o.short ?? 0.05);
  if (reach <= 0) return true;
  const large = o.large ?? 6;
  const flesh = o.flesh ?? 0.15;
  const far = raycaster.far;
  raycaster.far = reach;
  bonesAt.clear();
  let clear = true;
  const tryOne = (mesh) => {
    const skinned = mesh.isSkinnedMesh ? mesh : null;
    if (skinned?.skeleton) {
      let box = bonesAt.get(skinned.skeleton);
      if (!box) {
        box = new THREE3.Box3();
        for (const bone of skinned.skeleton.bones) box.expandByPoint(at.setFromMatrixPosition(bone.matrixWorld));
        box.expandByScalar(flesh);
        bonesAt.set(skinned.skeleton, box);
      }
      if (box.containsPoint(ray.origin)) {
        hits.length = 0;
        skinned.raycast(raycaster, hits);
        return !hits.some((h) => h.distance < reach);
      }
      return !(ray.intersectBox(box, at) && ray.origin.distanceTo(at) < reach);
    }
    const g = mesh.geometry;
    if (!g) return true;
    if (!g.boundingBox) g.computeBoundingBox();
    if (mesh.isInstancedMesh) {
      const copies = mesh;
      const m = new THREE3.Matrix4();
      for (let i = 0; i < copies.count; i++) {
        copies.getMatrixAt(i, m);
        boxOf.copy(g.boundingBox).applyMatrix4(m.premultiply(mesh.matrixWorld));
        if (!blocksBy(boxOf, mesh)) continue;
        return false;
      }
      return true;
    }
    boxOf.copy(g.boundingBox).applyMatrix4(mesh.matrixWorld);
    return !blocksBy(boxOf, mesh);
  };
  const blocksBy = (box, mesh) => {
    const round = box.containsPoint(ray.origin);
    if (!round) {
      if (!ray.intersectBox(box, at) || ray.origin.distanceTo(at) >= reach) return false;
      const size = box.getSize(at);
      if (Math.max(size.x, size.y, size.z) < large) return true;
    }
    if (mesh.isInstancedMesh) {
      hits.length = 0;
      mesh.raycast(raycaster, hits);
      return hits.some((h) => h.distance < reach);
    }
    return crossedNearer(mesh, ray, reach, raycaster);
  };
  const walk = (obj) => {
    if (!clear || !obj.visible || obj.userData.nswpFar || o.skip?.(obj)) return;
    const mesh = obj;
    if (mesh.isMesh && !(mesh.material && mesh.material.transparent) && !tryOne(mesh)) {
      clear = false;
      return;
    }
    for (const c of obj.children) walk(c);
  };
  try {
    for (const r of roots) walk(r);
  } finally {
    raycaster.far = far;
    bonesAt.clear();
    hits.length = 0;
  }
  return clear;
}

// packages/sdk/src/signer-ask.ts
var askers = /* @__PURE__ */ new WeakMap();
function askWorldSigner(controls, opts) {
  const made = askers.get(controlsOf(controls));
  if (made) return made;
  const waitingFor = /* @__PURE__ */ new Map();
  let watchingSigner = false;
  const askSigner = (what, to, then) => {
    const signer = worldSigner();
    if (!watchingSigner) {
      watchingSigner = true;
      signer.onChange(() => {
        for (const [name, was] of [...waitingFor]) {
          if (!signer.more.includes(name)) continue;
          waitingFor.delete(name);
          if (Date.now() - was.at < 3e5 && (was.who === null || was.who === signer.pubkey)) was.then();
        }
      });
    }
    const where = signer.host ?? "your sign-in address";
    if (signer.offers && !signer.offers.includes(what)) return `${where} doesn't let a world ${to} yet. It can be done at your home.`;
    if (signer.paymentFirst?.()) return refusedWords(PAYMENT_FIRST);
    if (askAnswerFirst()) return `Answer ${askedName(where)} first.`;
    waitingFor.set(what, { then, at: Date.now(), who: signer.pubkey ?? null });
    signer.want([...signer.more, what]);
    const here = signer.panel;
    const inVr = opts.presenting();
    const toWindow = () => outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(here) }), "allow").shown;
    if (inVr && signer.allowInVr) {
      void signer.askAllow().then((asked) => {
        if (asked === "drawn") return;
        controls.say(`${where} asks it outside VR for a moment.`);
        toWindow();
      });
      return `This world needs your say before it can ${to}: once. ${where} asks it here, in VR.`;
    }
    const shown = toWindow();
    if (!here && controlsOf(controls).rowsNow?.asks()) return "";
    if (inVr) return `This world needs your say before it can ${to}: once. ${where} asks it outside VR for a moment.`;
    return shown ? here ? `This world needs your say before it can ${to}: once. ${where} is asking, here.` : `This world needs your say before it can ${to}: once, in the window of ${where} that has opened.` : `Your browser held the window of ${where} back. Allow windows for this site.`;
  };
  askers.set(controlsOf(controls), askSigner);
  return askSigner;
}

// packages/sdk/src/comment-row.ts
var COMMENT_BOOK = { most: 20, chars: 6e5, key: "nswp:comments:v1:", went: "nswp:comments-went:v1:", tried: "nswp:comments:try", room: 4e3 };
var COMMENT_ROW_SAYS = {
  row: "Comment to an agent",
  waiting: (n) => `Comments not sent \xB7 ${n}`,
  onItsWay: (n) => `Comments on their way \xB7 ${n}`,
  coming: "One moment, it's loading\u2026",
  failed: "That didn't load. Press it again, or refresh the page.",
  ready: "Ready now. Press it again."
};
var COMMENT_PRESS_MS = 15e3;
var COMMENT_SLOW_MS = 600;
var commentPlace = (o) => o.place?.() ?? (typeof location === "undefined" ? "/" : location.pathname);
function commentShelf(o) {
  if (o.store !== void 0) return o.store;
  try {
    return localStorage;
  } catch {
    return null;
  }
}
function countComments(place, store) {
  try {
    const raw = store?.getItem(COMMENT_BOOK.key + place);
    if (!raw || raw.length > COMMENT_BOOK.chars) return { all: 0, went: 0 };
    const kept = JSON.parse(raw);
    const ids = Array.isArray(kept) ? kept.slice(0, COMMENT_BOOK.most).map((c) => c?.id) : [];
    const gone = Object.keys(JSON.parse(store?.getItem(COMMENT_BOOK.went + place) ?? "{}"));
    return { all: ids.length, went: ids.filter((id) => gone.includes(id)).length };
  } catch {
    return { all: 0, went: 0 };
  }
}
function commentRows(o) {
  const S = COMMENT_ROW_SAYS;
  return [
    { id: "comment", section: "travel", icon: "note", label: S.row, short: "Comment", careful: false, act: o.start },
    {
      id: "comments-waiting",
      section: "travel",
      icon: "pin",
      label: () => {
        const { all, went } = o.count();
        return all - went || !all ? S.waiting(all - went) : S.onItsWay(all);
      },
      short: "Comments",
      hidden: () => o.count().all === 0,
      // Both rows only open something here: nothing is sent before "Send to an agent".
      careful: false,
      act: o.next
    }
  ];
}
function addCommentRows(controls, o, late = {}) {
  const load = late.load ?? askAgain(() => import("./shared_63HAP65K.js"), import.meta.url);
  const S = COMMENT_ROW_SAYS;
  let tool = null;
  let coming = null;
  let gone = false;
  let pressed = null;
  let slow;
  let session = null;
  let ears = null;
  const come = () => coming ??= load().then(
    ({ addCommentTool }) => {
      clearTimeout(slow);
      if (gone || tool) return;
      tool = addCommentTool(controls, o);
      if (session) ears = tool.hear(session);
      const was = pressed;
      pressed = null;
      if (!was) return;
      if (performance.now() - was.at > COMMENT_PRESS_MS) controls.say(S.ready);
      else tool[was.row]();
    },
    (e) => {
      clearTimeout(slow);
      coming = null;
      if (pressed && !gone) controls.say(S.failed);
      pressed = null;
      throw e;
    }
  );
  const press = (row) => () => {
    if (tool) return tool[row]();
    pressed = { at: performance.now(), row };
    clearTimeout(slow);
    slow = setTimeout(() => controls.say(S.coming), COMMENT_SLOW_MS);
    come().catch(() => {
    });
  };
  const count = () => countComments(commentPlace(o), commentShelf(o));
  controls.add(...commentRows({ count, start: press("start"), next: press("next") }));
  const callOff = onceQuiet(come, { frames: () => o.renderer.info.render.frame, soon: count().all > 0, ...late.after ? { after: late.after } : {} });
  return {
    get tool() {
      return tool;
    },
    watch(now) {
      session = now;
      ears = tool?.hear(now) ?? null;
      const tell = (name) => now.addEventListener(name, (e) => void (session === now && ears?.[name](e)));
      tell("selectstart");
      tell("select");
      tell("selectend");
      now.addEventListener("end", () => {
        if (session !== now) return;
        ears?.end();
        session = ears = null;
      });
    },
    dispose() {
      gone = true;
      clearTimeout(slow);
      callOff();
      if (tool) return tool.dispose();
      controls.remove("comment");
      controls.remove("comments-waiting");
    }
  };
}

export {
  SAID_LINE,
  SAID_MORE,
  createSaidLine,
  MENU_AIM,
  boardPoint,
  offEdge,
  besideButton,
  holdHands,
  createMenuAim,
  reloadAfresh,
  runningBuild,
  watchFresh,
  RUN,
  runsFor,
  floorIsClear,
  askWorldSigner,
  COMMENT_BOOK,
  COMMENT_ROW_SAYS,
  commentPlace,
  commentShelf,
  commentRows,
  addCommentRows
};
