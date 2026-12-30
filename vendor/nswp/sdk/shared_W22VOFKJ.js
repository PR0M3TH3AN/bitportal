import {
  LISTEN_MOST_S,
  LISTEN_ORDER,
  LiveKeys,
  TextEntry,
  cleanSpoken,
  endsWriting,
  hearWith,
  keyMeant,
  kindOfKey,
  placeLiveKeys,
  shifted,
  soundTo16k
} from "./shared_DBCC6XTV.js";
import {
  pressMeans,
  skinOf,
  tabMovedAway,
  wholeTabShown,
  wholeTabsBand
} from "./shared_DSK6ISAW.js";
import {
  PAYMENT_FIRST,
  outOfVr,
  refusedWords,
  whenScreenGone,
  worldSigner
} from "./shared_H45I4FTA.js";
import {
  DEFAULT_THEME,
  FAINT_KEY,
  ICONS,
  LEAD_HAND,
  SHEET_LOOK,
  askAnswerFirst,
  askedName,
  chatParts,
  controlsOf,
  createLeadHand,
  createListHold,
  litProgress,
  loadVisitorTheme,
  rgb,
  sayStays,
  sayWhole,
  scrollMore
} from "./shared_DTEHATQB.js";
import {
  copiedRefused,
  holdFullscreen,
  leavingOnPurpose
} from "./shared_KC445JCP.js";

// packages/sdk/src/press-boxes.ts
var PRESS_BESIDE = `
  bag-again bag-look bag-more bag-nohold bag-taking door-back door-detail:# files-# files-back files-refresh wallet-back
  wallet-copy-invoice wallet-refresh figure following-& following-again following-more messages-& messages-look
  messages-requests sessions-again person-& room-chat log-copy log-read refresh-later desk-casual desk-intense how-casual
  how-intense fov fps jump turn turn-mode vr-performance look-motion look-own look-size look-speed look-wrist move-fade
  move-hand move-mode move-narrow move-style item-swap-hands item-thumbs seat-sit seat-stand your-look-back your-look-done
  your-look-part-hat panel-hide panel-library panel-note sound-all sound-delay sound-echo sound-effects sound-hear sound-hum
  bag-check-again sound-music sound-nudge sound-piece sound-shared sound-voices sound-words juke-back juke-bar juke-forward juke-next
  juke-place juke-play juke-previous juke-repeat juke-shuffle wavlake-after wavlake-all wavlake-back wavlake-next
  wavlake-playing wavlake-release-# wavlake-search wavlake-track-#`;
var PRESS_EXACT = `
  bitlogin-asks-* bitlogin-asks-yes bitlogin-asks-no bitlogin-asks-more bitlogin-asks-close bitlogin-asks-again bitlogin-own-page vr-way *-tip *-tip-* gate-buy gate-buy-* bag-buy your-look-hat-buy
  wallet-receive wallet-send wallet-take following-let following-key following-toggle following-write person-follow person-write
  messages-let messages-setup scores-post-* achievements-show feed *-ask-* camera-picture camera-selfie camera-clip camera-save
  room-mic room-screen room-invite room-join room-everyone sound-share juke-add juke-remove wavlake-whole panel-file
  person-block person-mute person-mute-items person-music person-simple person-watch unblock-* guests-allow-* guests-block-* guests-copied
  bag-items bag-items-on bag-shows-bought bag-files-makers files-own-hosts people-models people-pictures room-chat-show room-arrive-unseen
  bag-*-* bag-kept-*-* bag-try-* bag-offer-*-* bag-tint-* bag-add bag-away bag-hold bag-keep bag-off bag-remove bag-take bag-wear
  your-look-hat-* your-look-hat-offered-* your-look-hat-none your-look-keep look-reset log-clear log-on item-use item-second
  identity signer sign-in-* sign-in-other sessions-sign-in keep-guest switch-account other-save-* world-sign-in world-sign-out world-secure
  account agents files library wallet fresh refresh-world fullscreen home main vr door-travel hall-see-* hall-check-* brought-terminal
  offer-*-show offer-*-not-now lent:*`;
var pressRows = () => ({ beside: PRESS_BESIDE.trim().split(/\s+/), exact: PRESS_EXACT.trim().split(/\s+/) });
var pressFits = (ids, filled) => {
  const some = ids.filter((id) => /[#&*]/.test(id) === filled).map((id) => id.replace(/[#&*]/g, (c) => c === "#" ? "\\d+" : c === "&" ? "[0-9a-f]{8,}" : ".+"));
  return new RegExp(`^(?:${some.join("|")})$`);
};
var pressListsNow = () => {
  const { beside, exact } = pressRows();
  return { exact: [pressFits(exact, false), pressFits(exact, true)], beside: [pressFits(beside, false), pressFits(beside, true)] };
};
var pressLists = null;
function exactById(id) {
  const L = pressLists ??= pressListsNow();
  for (const n of [0, 1]) {
    if (L.exact[n].test(id)) return true;
    if (L.beside[n].test(id)) return false;
  }
  return null;
}
function carefulRow(item) {
  if (!item) return false;
  if (item.careful !== void 0) return item.careful;
  if (item.tone === "warn") return true;
  return (item.id ? exactById(item.id) : null) ?? item.kind !== "slider";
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
function soft(at2, shade, index) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at2, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(shade, 4));
  g.setIndex(index);
  return g;
}
function lineShape() {
  const { begins, ends, width } = PRESS_POINTER;
  const steps = 10;
  const at2 = [];
  const shade = [];
  const index = [];
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const half = (width[0] + (width[1] - width[0]) * k) / 2 * (i === 0 ? 0.3 : 1);
    const clear = (1 - k) ** 1.4;
    for (const [x, a] of [[-half, 0], [0, clear], [half, 0]]) {
      at2.push(x, 0, begins + (ends - begins) * k);
      shade.push(1, 1, 1, a);
    }
    if (i < steps) for (const j of [i * 3, i * 3 + 1]) index.push(j, j + 1, j + 3, j + 1, j + 4, j + 3);
  }
  return soft(at2, shade, index);
}
var quietDot = () => [[0.46, 1, 1], [0.5, 1, 1], [0.52, 0, 0.8], [0.58, 0, 0.7], [0.68, 0, 0]];
var buttonDot = () => {
  const [m, v] = [PRESS_POINTER.middle / 2, PRESS_POINTER.veil];
  return [[m * 0.92, 1, 1], [m, 1, 1], [m * 1.06, 0, 0.7], [m * 1.3, 0, 0.45], [m * 1.5, 1, v], [0.4, 1, v * 0.85], [0.5, 1, v * 0.4], [0.58, 1, 0]];
};
function dotShape(rings) {
  const around = 28;
  const at2 = [0, 0, 0];
  const shade = [1, 1, 1, 1];
  const index = [];
  rings.forEach(([out, light, solid], r) => {
    for (let i = 0; i < around; i++) {
      const a = i / around * Math.PI * 2;
      at2.push(Math.cos(a) * out, Math.sin(a) * out, 0);
      shade.push(light, light, light, solid);
      const [me, next] = [1 + r * around + i, 1 + r * around + (i + 1) % around];
      if (r === 0) index.push(0, me, next);
      else index.push(me - around, me, next, me - around, next, next - around);
    }
  });
  return soft(at2, shade, index);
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

// packages/sdk/src/said-line.ts
import * as THREE2 from "three";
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
  const texture = new THREE2.CanvasTexture(canvas);
  texture.colorSpace = THREE2.SRGBColorSpace;
  const material = new THREE2.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    opacity: 0
  });
  const tall = SAID_LINE.wide * canvas.height / canvas.width;
  const object = new THREE2.Mesh(
    new THREE2.PlaneGeometry(SAID_LINE.wide, tall),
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
  const at2 = new THREE2.Vector3();
  const want = new THREE2.Vector3();
  const local = new THREE2.Vector3();
  const turn2 = new THREE2.Quaternion();
  const parentScale = new THREE2.Vector3();
  const parentTurn = new THREE2.Quaternion();
  const up = new THREE2.Vector3(0, 1, 0);
  const lineUp = new THREE2.Vector3();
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
  const asking2 = () => {
    const now2 = controls.rowsNow?.asks();
    return now2?.is === "asking" ? `${now2.words}.` : controls.rowsNow?.waits ?? "";
  };
  let aside = null;
  let before = "";
  const hits3 = [];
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
      hits3.length = 0;
      THREE2.Mesh.prototype.raycast.call(object, raycaster, hits3);
      const on = hits3.find(({ uv }) => !!uv && uv.x >= moreAt.x && uv.x <= moreAt.x + moreAt.w && 1 - uv.y >= moreAt.y && 1 - uv.y <= moreAt.y + moreAt.h);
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
      const stands = presenting && (asks || !words) ? asking2() : "";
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
      if (beside?.lies) turn2.copy(beside.lies);
      else turn2.setFromAxisAngle(up, Math.atan2(head.x - at2.x, head.z - at2.z));
      parent.updateWorldMatrix(true, false);
      lineUp.copy(up);
      if (beside?.lies) lineUp.applyQuaternion(turn2);
      local.copy(at2).addScaledVector(lineUp, -tall / 2 * size);
      parent.getWorldScale(parentScale);
      object.scale.setScalar(size / Math.max(1e-8, Math.abs(parentScale.x)));
      parent.worldToLocal(local);
      object.position.copy(local);
      parent.getWorldQuaternion(parentTurn);
      object.quaternion.copy(parentTurn.invert().multiply(turn2));
      const motion = controls.theme.motion;
      material.opacity = Math.min(
        motion ? Math.min(1, age / SAID_LINE.fadeIn) : 1,
        Math.min(1, left / SAID_LINE.fadeOut)
      );
      object.visible = true;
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

// packages/sdk/src/menu-aim.ts
import * as THREE3 from "three";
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
  origin: new THREE3.Vector3(),
  toward: new THREE3.Vector3(),
  a: new THREE3.Vector3(),
  b: new THREE3.Vector3(),
  side: new THREE3.Vector3(),
  at: new THREE3.Vector3(),
  edge: new THREE3.Vector3(),
  middle: new THREE3.Vector3(),
  back: new THREE3.Matrix4(),
  ray: new THREE3.Ray()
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
  return THREE3.MathUtils.radToDeg(Math.acos(Math.min(1, Math.max(-1, most))));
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
  const meant = new THREE3.Vector3();
  const was = new THREE3.Vector3();
  const from = new THREE3.Vector3();
  const along = new THREE3.Vector3();
  const edge = new THREE3.Vector3();
  const met = { point: new THREE3.Vector3(), facing: new THREE3.Vector3() };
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
  const body = new THREE3.Matrix4();
  const at2 = new THREE3.Vector3();
  const toward = new THREE3.Vector3();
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
    const f = places[slot] ??= { hand, worth: 0, on: null, what: null, says: null, from: new THREE3.Vector3(), hit: { point: new THREE3.Vector3(), facing: new THREE3.Vector3() } };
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
        (through[throughs++] ??= new THREE3.Vector3()).copy(f.from);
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
    const at2 = e.target instanceof Element ? e.target : null;
    const onStay = !!at2 && flat.contains(at2);
    if (onStay && (e.type !== "keydown" || key === "Enter" || key === " ")) return;
    if (at2 && !scrim.contains(at2) && at2 !== document.body && at2 !== document.documentElement && !(at2 instanceof HTMLCanvasElement)) return;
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
  let at2 = NaN;
  return (seconds, moving) => {
    if (!moving) return at2 = NaN, 0;
    const now = hyperspaceTime(day());
    const own = at2 + Math.max(0, seconds) * HYPERSPACE.pace;
    const off = now - own;
    return at2 = Math.abs(off) < HYPERSPACE.slack ? own + off * 0.05 : now;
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
  const corners2 = gl.createBuffer();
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
  gl.bindBuffer(gl.ARRAY_BUFFER, corners2);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  const blue = linear(HYPERSPACE.blue);
  const [r, g, b] = HYPERSPACE.ground.map((v) => v / 255);
  let at2 = null;
  let done = false;
  return {
    draw(views, { time, front: front2 = [0, -1], open = 0 }) {
      if (done || gl.isContextLost()) return "lost";
      if (!at2 && (!parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return "lost";
        at2 = Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(program, n)]));
      }
      const alpha = open > 0 ? 0 : 1;
      gl.clearColor(r * alpha, g * alpha, b * alpha, alpha);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!at2) return "ground";
      gl.useProgram(program);
      gl.bindVertexArray(shape);
      gl.uniform3f(at2.front, front2[0], 0, front2[1]);
      gl.uniform3f(at2.uBlue, blue[0], blue[1], blue[2]);
      gl.uniform1f(at2.uTime, time);
      gl.uniform1f(at2.uLayers, o.layers ?? HYPERSPACE.layers);
      gl.uniform1f(at2.opening, Math.min(1, Math.max(0, open)));
      for (const v of views) {
        gl.viewport(v.x, v.y, v.width, v.height);
        gl.uniformMatrix4fv(at2.proj, false, v.proj);
        gl.uniformMatrix4fv(at2.view, false, v.view);
        gl.uniform3f(at2.eye, v.eye?.[0] ?? 0, v.eye?.[1] ?? 0, v.eye?.[2] ?? 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.bindVertexArray(null);
      return "stars";
    },
    dispose() {
      if (done) return;
      done = true;
      gl.deleteProgram(program);
      gl.deleteBuffer(corners2);
      gl.deleteVertexArray(shape);
    }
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
  note: 44,
  ground: "#101e34",
  edge: "#6784a5",
  soft: "#b2c7df",
  corner: 66,
  line: 4
};
var fontOf = (px, bold) => `${bold ? "600 " : ""}${px}px ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`;
function layCrossingSign(measure, lines, foot = 0) {
  const S2 = CROSSING_SIGN;
  const [title = "", address = "", note = ""] = lines;
  const rowsOf = (text, sizes, bold) => {
    if (!text) return [];
    const px = sizes.find((v) => measure(text, fontOf(v, bold)) <= S2.across) ?? sizes[sizes.length - 1];
    return wrapWhole(measure, text, fontOf(px, bold), S2.across).map((t) => ({ text: t, px, bold, soft: !bold }));
  };
  const room = S2.most - S2.pad - S2.under - foot;
  const high = (rs) => rs.reduce((h, r) => h + r.px, 0);
  const own = [...rowsOf(title, S2.title, true), ...rowsOf(address, S2.address, false)];
  const all = [...own, ...rowsOf(note, [S2.note], false)];
  const rows = high(all) * 1.25 <= room ? all : own;
  const step = Math.min(1.25, room / Math.max(1, high(rows)));
  let y = S2.pad;
  return {
    rows: rows.map((r) => {
      const at2 = y + r.px * step / 2;
      y += r.px * step;
      return { ...r, y: at2 };
    }),
    tall: Math.max(S2.least, Math.min(S2.most, Math.ceil(y + foot + S2.under))),
    end: y
  };
}
function crossingGround(g, w, h) {
  const S2 = CROSSING_SIGN;
  g.beginPath();
  g.roundRect(S2.line / 2, S2.line / 2, w - S2.line, h - S2.line, S2.corner);
  g.fillStyle = S2.ground;
  g.fill();
  g.lineWidth = S2.line;
  g.strokeStyle = S2.edge;
  g.stroke();
}
function drawCrossingSign(lines, ink, foot = 0) {
  const S2 = CROSSING_SIGN;
  const canvas = document.createElement("canvas");
  const g = canvas.getContext("2d");
  const measure = (t, f) => {
    if (!g) return 0;
    g.font = f;
    return g.measureText(t).width;
  };
  const { rows, tall, end } = layCrossingSign(measure, lines, foot);
  canvas.width = S2.px;
  canvas.height = tall;
  if (g) {
    crossingGround(g, S2.px, tall);
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (const r of rows) {
      g.font = fontOf(r.px, r.bold);
      g.fillStyle = r.soft ? S2.soft : ink;
      g.fillText(r.text, S2.px / 2, r.y);
    }
  }
  return { canvas, tall: tall * S2.wide / S2.px, end };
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
      const at2 = turnWaiting.indexOf(go);
      if (at2 >= 0) turnWaiting.splice(at2, 1);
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
      const at2 = performance.now();
      const from = middle;
      const views = pose.views.flatMap((view) => {
        const vp = layer.getViewport(view);
        const eye = view.transform.position;
        return vp ? [{ x: vp.x, y: vp.y, width: vp.width, height: vp.height, proj: view.projectionMatrix, view: view.transform.inverse.matrix, eye: [eye.x - from.x, eye.y - from.y, eye.z - from.z] }] : [];
      });
      stars?.draw(views, { time: clock((at2 - last) / 1e3, moving), front: ahead });
      last = at2;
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
  let asked2 = -Infinity;
  let asking2 = null;
  let stopped = false;
  const check = (returning = false) => {
    if (stopped) return Promise.resolve(stale);
    if (stale) {
      if (returning && !o.busy?.()) reload();
      return Promise.resolve(true);
    }
    if (asking2) return asking2;
    if (now() - asked2 < LEAST_MS && first !== void 0) return Promise.resolve(false);
    asked2 = now();
    asking2 = stamp().catch(() => null).then((mark) => {
      asking2 = null;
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
    return asking2;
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
import * as THREE4 from "three";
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
var localRay = new THREE4.Ray();
var inverse = new THREE4.Matrix4();
var runBox = new THREE4.Box3();
var va = new THREE4.Vector3();
var vb = new THREE4.Vector3();
var vc = new THREE4.Vector3();
var hitAt = new THREE4.Vector3();
var crossedNearer = (mesh, ray, reach, raycaster) => {
  const g = mesh.geometry;
  const material = mesh.material;
  if (Array.isArray(material) || g.groups.length > 1 || g.morphAttributes.position || g.drawRange.count !== Infinity || g.drawRange.start !== 0) {
    hits2.length = 0;
    mesh.raycast(raycaster, hits2);
    return hits2.some((h) => h.distance < reach);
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
      const hit = side === THREE4.BackSide ? localRay.intersectTriangle(vc, vb, va, true, hitAt) : localRay.intersectTriangle(va, vb, vc, side === THREE4.FrontSide, hitAt);
      if (!hit) continue;
      hitAt.applyMatrix4(mesh.matrixWorld);
      const d = ray.origin.distanceTo(hitAt);
      if (d >= raycaster.near && d < reach) return true;
    }
  }
  return false;
};
var boxOf = new THREE4.Box3();
var at = new THREE4.Vector3();
var bonesAt = /* @__PURE__ */ new Map();
var hits2 = [];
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
        box = new THREE4.Box3();
        for (const bone of skinned.skeleton.bones) box.expandByPoint(at.setFromMatrixPosition(bone.matrixWorld));
        box.expandByScalar(flesh);
        bonesAt.set(skinned.skeleton, box);
      }
      if (box.containsPoint(ray.origin)) {
        hits2.length = 0;
        skinned.raycast(raycaster, hits2);
        return !hits2.some((h) => h.distance < reach);
      }
      return !(ray.intersectBox(box, at) && ray.origin.distanceTo(at) < reach);
    }
    const g = mesh.geometry;
    if (!g) return true;
    if (!g.boundingBox) g.computeBoundingBox();
    if (mesh.isInstancedMesh) {
      const copies = mesh;
      const m = new THREE4.Matrix4();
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
      hits2.length = 0;
      mesh.raycast(raycaster, hits2);
      return hits2.some((h) => h.distance < reach);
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
    hits2.length = 0;
  }
  return clear;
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
        for (let at2 = 0; at2 < sound.length; at2 += HEADSET_MOST.piece) {
          const piece = sound.slice(at2, at2 + HEADSET_MOST.piece);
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
      let at2 = 0;
      for (const c of chunks) {
        all.set(c.subarray(0, Math.min(c.length, length - at2)), at2);
        at2 += c.length;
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
      const at2 = list.indexOf(source);
      if (at2 >= 0) list.splice(at2, 1);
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

// packages/sdk/src/keyboard.ts
import * as THREE9 from "three";

// packages/sdk/src/key-marks.ts
import * as THREE5 from "three";
var MARKS_MOST = 4;
var MARK_CORNER = 5;
var MARK_PRESSED = 0.62;
function createKeyMarks() {
  const round = MARK_CORNER * 4;
  const each = round * 3 + 1;
  const place = new THREE5.BufferAttribute(new Float32Array(MARKS_MOST * each * 3), 3).setUsage(THREE5.DynamicDrawUsage);
  const colour = new THREE5.BufferAttribute(new Float32Array(MARKS_MOST * each * 4), 4).setUsage(THREE5.DynamicDrawUsage);
  const index = [];
  for (let m = 0; m < MARKS_MOST; m++)
    for (let i = 0; i < round; i++) {
      const at2 = m * each;
      const next = (i + 1) % round;
      index.push(at2 + round * 3, at2 + round * 2 + i, at2 + round * 2 + next);
      index.push(at2 + i, at2 + next, at2 + round + i, at2 + next, at2 + round + next, at2 + round + i);
    }
  const geometry = new THREE5.BufferGeometry();
  geometry.setAttribute("position", place).setAttribute("color", colour).setIndex(index);
  const material = new THREE5.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, side: THREE5.DoubleSide });
  const mesh = new THREE5.Mesh(geometry, material);
  mesh.name = "nswp-key-marks";
  mesh.renderOrder = 0.5;
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.raycast = () => {
  };
  let shown = "";
  return {
    mesh,
    show(marks, { round: keyRound2, edge: keyEdge } = { round: 0, edge: 0 }) {
      const some = marks.slice(0, MARKS_MOST);
      const now = some.map((k) => `${k.x},${k.y},${k.w},${k.h},${k.pressed}`).join(" ") + keyRound2;
      if (now === shown) return;
      shown = now;
      mesh.visible = some.length > 0;
      some.forEach((k, m) => {
        const ring = (from, inset, [r, g, b], a) => {
          const radius = Math.max(1, keyRound2 - inset);
          for (let i = 0; i < round; i++) {
            const corner = Math.floor(i / MARK_CORNER);
            const angle = (corner + i % MARK_CORNER / (MARK_CORNER - 1)) * Math.PI / 2;
            const cx = corner === 0 || corner === 3 ? k.x + k.w - inset - radius : k.x + inset + radius;
            const cy = corner < 2 ? k.y - inset - radius : k.y - k.h + inset + radius;
            const v = m * each + from + i;
            place.setXYZ(v, cx + radius * Math.cos(angle), cy + radius * Math.sin(angle), 0);
            colour.setXYZW(v, r, g, b, a);
          }
        };
        const L = SHEET_LOOK.aimed;
        const face = k.pressed ? MARK_PRESSED : L.fill;
        ring(0, 0, [1, 1, 1], L.edge);
        ring(round, keyEdge, [1, 1, 1], L.edge);
        ring(round * 2, 0, [1, 1, 1], face);
        const middle = m * each + round * 3;
        place.setXYZ(middle, k.x + k.w / 2, k.y - k.h / 2, 0);
        colour.setXYZW(middle, 1, 1, 1, face);
      });
      geometry.setDrawRange(0, some.length * round * 9);
      place.needsUpdate = colour.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    }
  };
}

// packages/sdk/src/in-front.ts
import * as THREE6 from "three";
var IN_FRONT = {
  /** Metres from the eyes, and how far under straight ahead, in degrees: where the field meets the keys. */
  away: 0.66,
  below: 14,
  /** Turned this far from it, in degrees, or this many metres off its distance, it comes after them, until so near its place. */
  turned: 40,
  off: 0.3,
  there: 0.02,
  /** Seconds it takes to come forward. */
  comes: 0.3
};
function createInFront() {
  const eye = new THREE6.Vector3();
  const ahead = new THREE6.Vector3();
  const want = new THREE6.Vector3();
  const lies = new THREE6.Quaternion();
  const turn2 = new THREE6.Matrix4();
  const moved = new THREE6.Quaternion();
  const was = new THREE6.Matrix4();
  const UP = new THREE6.Vector3(0, 1, 0);
  const down = IN_FRONT.below * Math.PI / 180;
  let coming = Infinity;
  let known = false;
  let after = false;
  let atOnce = true;
  return {
    begin(eased) {
      atOnce = !eased;
      coming = 0;
      known = after = false;
    },
    update(dt, camera, thing) {
      const body = camera.parent;
      if (body) {
        body.updateWorldMatrix(true, false);
        if (known && !was.equals(body.matrixWorld)) {
          turn2.copy(body.matrixWorld).multiply(was.invert());
          thing.position.applyMatrix4(turn2);
          thing.quaternion.premultiply(moved.setFromRotationMatrix(turn2));
        }
        was.copy(body.matrixWorld);
        known = true;
      }
      camera.getWorldPosition(eye);
      camera.getWorldDirection(ahead);
      ahead.y = 0;
      if (ahead.lengthSq() < 1e-6) ahead.set(0, 0, -1);
      ahead.normalize();
      want.copy(eye).addScaledVector(ahead, Math.cos(down) * IN_FRONT.away);
      want.y = Math.max(0.45, eye.y - Math.sin(down) * IN_FRONT.away);
      lies.setFromRotationMatrix(turn2.lookAt(eye, want, UP));
      coming += dt;
      if (!atOnce && coming >= IN_FRONT.comes && !after) {
        const x = thing.position.x - eye.x;
        const z = thing.position.z - eye.z;
        const far = Math.sqrt(x * x + z * z) || 1;
        const cos = (x * ahead.x + z * ahead.z) / far;
        after = cos < Math.cos(IN_FRONT.turned * Math.PI / 180) || Math.abs(far - Math.cos(down) * IN_FRONT.away) > IN_FRONT.off || Math.abs(thing.position.y - want.y) > IN_FRONT.off;
        if (!after) return;
      }
      const share = atOnce ? 1 : 1 - Math.exp(-dt * 14);
      atOnce = false;
      thing.position.lerp(want, share);
      thing.quaternion.slerp(lies, share);
      if (after && thing.position.distanceTo(want) < IN_FRONT.there) after = false;
    }
  };
}

// packages/sdk/src/key-sheet.ts
import * as THREE8 from "three";

// packages/sdk/src/menu-drawing.ts
var S = SHEET_LOOK.text.size;
var LH = SHEET_LOOK.text.line;
var skinNow = { roundness: 1, font: SHEET_LOOK.text.family, iconWeight: 1, size: 1, typed: false };
function useSkin(view, piece) {
  const v = view.looks ? skinOf(view.looks, piece, view.theme) : { colours: {} };
  skinNow = { roundness: v.roundness ?? 1, font: v.font ?? SHEET_LOOK.text.family, iconWeight: v.iconWeight ?? 1, size: v.size ?? 1, typed: v.font !== void 0 };
  return { accent: v.colours.accent ?? view.theme.accent, ink: v.colours.ink ?? view.theme.ink, glass: v.colours.glass ?? view.theme.glass, warn: v.colours.warn ?? view.theme.warn };
}
var font = (scale, size = 1, weight = 500, mono = false) => `${skinNow.typed && !mono ? Math.max(weight, 600) : weight} ${size * S * scale}px ${mono ? SHEET_LOOK.text.mono : skinNow.font}`;
function wrapWords(measure, text, f, width) {
  const out = [];
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const word of para.split(/ +/)) {
      const next = line ? `${line} ${word}` : word;
      if (!line || measure(next, f) <= width + 0.01) line = next;
      else {
        out.push(line);
        line = word;
      }
    }
    out.push(line);
  }
  return out;
}
var unreachable = (kind) => {
  throw new Error(`the headset's menu doesn't draw a row of kind ${String(kind)}`);
};
function kindLaid(item) {
  switch (item.kind) {
    case "button":
    case "copy":
    case "save":
      return item.tone === "primary" ? "full" : "half";
    case "swatch":
    case "tile":
      return "run";
    case "line":
    case "field":
    case "file":
    case "slider":
      return "full";
    default:
      return unreachable(item.kind);
  }
}
function writingBox(m, scale, w, o) {
  const W2 = SHEET_LOOK.writing;
  const f = font(scale, W2.text);
  const key = `${w} ${f} ${o.words}`;
  if (wrapped?.key === key && wrapped.m === m) return wrapped.box;
  const room = w - 2 - 2 * W2.pad[1] - 4;
  const lines = [];
  let from = 0;
  let last = -1;
  for (let i = 0; i < o.words.length; i++) {
    if (o.words[i] === "\n") {
      lines.push({ from, text: o.words.slice(from, i) });
      from = i + 1;
      last = -1;
      continue;
    }
    if (o.words[i] === " ") last = i;
    if (m(o.words.slice(from, i + 1), f) <= room || i === from) continue;
    const to = last > from ? last + 1 : i;
    lines.push({ from, text: o.words.slice(from, to) });
    from = to;
    last = -1;
  }
  lines.push({ from, text: o.words.slice(from) });
  const box = { lines, h: 2 + 2 * W2.pad[0] + Math.min(W2.most, lines.length) * W2.text * S * scale * LH };
  wrapped = { key, m, box };
  return box;
}
var wrapped = null;
function writingLines(lines, o) {
  const caret = Math.max(0, Math.min(o.words.length, o.caret ?? o.words.length));
  const at2 = lines.reduce((n, l, i) => l.from <= caret ? i : n, 0);
  return { caret, at: at2, from: Math.max(0, Math.min(lines.length - SHEET_LOOK.writing.most, at2 - SHEET_LOOK.writing.most + 1)) };
}
function caretAt(view, piece, m, words, o, x, y) {
  useSkin(view, piece);
  const scale = (view.theme.scale || 1) * skinNow.size;
  const W2 = SHEET_LOOK.writing;
  const { lines } = writingBox(m, scale, words.w, o);
  const shown = writingLines(lines, o).from;
  const line = lines[Math.max(0, Math.min(lines.length - 1, shown + Math.floor((y - words.y - 1 - W2.pad[0]) / (W2.text * S * scale * LH))))];
  const f = font(scale, W2.text);
  let [near, off] = [0, Infinity];
  for (let i = 0; i <= line.text.length; i++) {
    const d = Math.abs(words.x + 1 + W2.pad[1] + m(line.text.slice(0, i), f) - x);
    if (d < off) [near, off] = [i, d];
  }
  return line.from + near;
}
var writingTall = (m, view, w, o) => (useSkin(view, "console"), writingBox(m, (view.theme.scale || 1) * skinNow.size, w, o).h);
function layKeys(width, top, o) {
  const K = SHEET_LOOK.keys;
  const unit = (width - 2 - 2 * K.pad[1] + K.gap) / K.across;
  const height = K.pad[0] + 5 * (K.height + K.gap) - K.gap + K.pad[2];
  if (o.layer === "number" || o.layer === "color") return { keys: layPad(unit, top, o.layer, o.does), height };
  const each = (s) => [...s].map((c) => [`kb:${c}`, o.shift ? shifted(c, o.byHand) : c]);
  const act = ["kb:done", o.does, 2];
  const last = [["kb:layer", (o.layer ?? "letters") === "letters" ? "#+=" : o.pad ? PADS[o.pad].name : "ABC", 1.5], ["kb:mic", "Speak", 2.5], ["kb:space", "space", o.lines ? 3 : 4], ...o.lines ? [["kb:enter", "", 1]] : [], ["kb:left", ""], ["kb:right", ""], ["kb:close", ""]];
  const rows = o.layer === "more" ? [[...each("1234567890"), ["kb:back", ""]], each("\xE9\xE8\xEA\xEB\xE0\xE2\xE4\xE1\xE3\xE5\xE6"), [...each("\xFC\xF9\xFB\xFA\xF6\xF4\xF3\xF2\xF5"), act], [["kb:more", "#+=", 2], ...each("\xE7\xF1\xDF\u20AC\xA3\xA5\xB0\u2026\u2013")], last] : o.layer === "symbols" ? [[...each("1234567890"), ["kb:back", ""]], each("@#$%&*-+=/\\"), [...each("()[]{}<>|"), act], [["kb:more", "\xE9 \xFC \u20AC", 2], ...each(':;"_~^`!?')], last] : [[...each("1234567890"), ["kb:back", ""]], each("qwertyuiop'"), [...each("asdfghjkl"), act], [["kb:shift", "", 2], ...each("zxcvbnm,.")], last];
  const keys = rows.flatMap((row, r) => {
    let x = 1 + K.pad[1];
    return row.map(([id, words, wide = 1]) => {
      const b = { id, kind: "typekey", x, y: top + K.pad[0] + r * (K.height + K.gap), w: wide * unit - K.gap, h: K.height, lines: [words] };
      x += wide * unit;
      return b;
    });
  });
  return { keys, height };
}
var PADS = {
  number: { name: "123", rows: ["789", "456", "123", ".0-"] },
  color: { name: "0\u2013F", rows: ["cdef", "89ab", "4567", "0123"] }
};
function layPad(unit, top, pad, does) {
  const K = SHEET_LOOK.keys;
  const tall = (5 * K.height + 4 * K.gap - 3 * K.gap) / 4;
  const at2 = (id, words, x, wide, r, rows2 = 1) => ({
    id,
    kind: "typekey",
    x: 1 + K.pad[1] + x * unit,
    y: top + K.pad[0] + r * (tall + K.gap),
    w: wide * unit - K.gap,
    h: rows2 * (tall + K.gap) - K.gap,
    lines: [words]
  });
  const { rows } = PADS[pad];
  const each = 6 / rows[0].length;
  return [
    ...pad === "color" ? [at2("kb:layer", "ABC", 0, 1.5, 0), at2("kb:#", "#", 1.5, 1, 0)] : [at2("kb:layer", "ABC", 0, 2.5, 0)],
    at2("kb:mic", "Speak", 0, 2.5, 1, 2),
    at2("kb:close", "", 0, 2.5, 3),
    ...rows.flatMap((row, r) => [...row].map((c, i) => at2(`kb:${c}`, c.toUpperCase(), 2.5 + i * each, each, r))),
    at2("kb:back", "", 8.5, 2.5, 0),
    at2("kb:done", does, 8.5, 2.5, 1, 2),
    at2("kb:left", "", 8.5, 1.25, 3),
    at2("kb:right", "", 9.75, 1.25, 3)
  ];
}
var SAYS_MOST_LINES = 4;
function rowParts(measure, scale, item, w) {
  const P = SHEET_LOOK.row;
  const icon = item.icon ? SHEET_LOOK.text.icon * S * scale : 0;
  const state = item.on === null ? 0 : measure(item.on ? "On" : "Off", font(scale, P.state));
  const key = item.key ? Math.max(1.6 * 0.82 * S * scale, measure(item.key, font(scale, 0.82, 400, true)) + 10) : 0;
  const room = w - 2 - 2 * P.pad[1] - (icon ? icon + P.gap : 0) - (state ? state + P.gap : 0) - (key ? key + P.gap : 0);
  const lines = wrapWords(measure, item.label, item.tone === "primary" ? font(scale, 1, P.primaryWeight) : font(scale), room);
  const detail = item.detail ? wrapWords(measure, item.detail, font(scale, P.detail), room) : [];
  const h = Math.max(P.height, 2 + 2 * P.pad[0] + Math.max(icon, lines.length * S * scale * LH + (detail.length ? P.detailAt : 0) + detail.length * P.detail * S * scale * LH));
  return { lines, detail, h, icon, state, key };
}
function nowKeys(measure, scale, now) {
  const B = SHEET_LOOK.now.button;
  const wide = now.buttons.map((b) => 2 + 2 * B.padX + measure(b.label, font(scale, 1, b.main && now.is !== "asking" ? SHEET_LOOK.row.primaryWeight : 400)));
  return { wide, all: wide.reduce((a, b) => a + b + B.gap, -B.gap), h: Math.max(B.height, 2 + S * scale * LH) };
}
function nowParts(measure, scale, item, now, w) {
  const N = SHEET_LOOK.now;
  const keys = nowKeys(measure, scale, now);
  const icon = SHEET_LOOK.text.icon * S * scale;
  const inside = w - 2 - 2 * SHEET_LOOK.row.pad[1] - icon - SHEET_LOOK.row.gap;
  const beside = inside - (now.buttons.length ? keys.all + SHEET_LOOK.row.gap : 0);
  const under = now.buttons.length > 0 && beside < N.words * scale;
  const room = under ? inside : beside;
  const lines = wrapWords(measure, now.words, font(scale, 1, now.small ? N.weight : 400), room);
  const detail = now.small ? wrapWords(measure, now.small, font(scale, SHEET_LOOK.row.detail), room) : [];
  const words = Math.max(icon, lines.length * S * scale * LH + detail.length * SHEET_LOOK.row.detail * S * scale * LH);
  const was = item.kind === "field" ? 2 + 2 * SHEET_LOOK.field.pad[0] + SHEET_LOOK.field.box : rowParts(measure, scale, { ...item, label: now.was, now: void 0 }, w).h;
  const h = Math.max(was, SHEET_LOOK.row.height, 2 + 2 * N.pad + (under ? words + N.button.under + keys.h : Math.max(words, now.buttons.length ? keys.h : 0)));
  return { lines, detail, h, words, under };
}
function nowBoxes(measure, scale, b) {
  const now = b.item.now;
  const keys = nowKeys(measure, scale, now);
  const { under } = nowParts(measure, scale, b.item, now, b.w);
  let x = b.x + b.w - 1 - SHEET_LOOK.row.pad[1] - keys.all;
  return now.buttons.map((button, n) => {
    const box = { id: `now:${b.item.id}:${n}`, kind: "nowkey", item: b.item, x, y: under ? b.y + b.h - 1 - SHEET_LOOK.now.pad - keys.h : b.y + (b.h - keys.h) / 2, w: keys.wide[n], h: keys.h, lines: [button.label], careful: true, ...now.ready ? {} : { off: true } };
    x += keys.wide[n] + SHEET_LOOK.now.button.gap;
    return box;
  });
}
var takesPress = (b) => !!b.item && b.kind !== "line" && b.kind !== "now";
var writingWords = (o) => o.says ? [] : [["kb:clear", "Clear"], ...o.paste === false ? [] : [["kb:paste", "Paste"]], ...o.system ? [["kb:system", "Headset's keys"]] : []];
function writingButtons(m, scale, x, y, w, o) {
  const B = SHEET_LOOK.writing.button;
  let right = x + w;
  return writingWords(o).map(([id, words]) => {
    const bw = 2 + 2 * B.padX + m(words, font(scale, B.text));
    right -= bw;
    const b = { id, kind: "typekey", x: right, y: y + (SHEET_LOOK.writing.head - B.height) / 2 - 1, w: bw, h: B.height, lines: [words] };
    right -= SHEET_LOOK.rows.gap;
    return b;
  });
}
function writingPlaces(m, scale, keys, field, x, y, w, o) {
  return { keys, field, buttons: writingButtons(m, scale, x, y, w, o), words: { x, y: y + SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap, w, h: writingBox(m, scale, w, o).h } };
}
function layRows(o, s, scale, inner) {
  const m = o.measure;
  const two = (o.width ?? SHEET_LOOK.sheet.wide) >= SHEET_LOOK.sheet.wide;
  const gap = SHEET_LOOK.rows.gap;
  if (s.world && s.toolRail && inner >= 444 && scale <= 1.25) {
    const tools = s.items.filter((i) => i.kind === "tile");
    const fields = s.items.filter((i) => i.kind !== "tile");
    if (tools.length && fields.some((i) => i.kind === "slider")) {
      const rail = tools.length > 4 || inner >= 600 ? 216 : 110;
      const column = (items, width) => layRows({ ...o, width }, { ...s, items, toolRail: false }, scale, width);
      const left = column(tools, rail);
      const right = column(fields, inner - rail - gap);
      for (const b of right.boxes) b.x += rail + gap;
      return { boxes: [...left.boxes, ...right.boxes], height: Math.max(left.height, right.height) };
    }
  }
  const colW = two ? (inner - gap) / 2 : inner;
  const boxes = [];
  let y = 0;
  let open = [];
  const close = () => {
    if (!open.length) return;
    const h = Math.max(...open.map((b) => b.h));
    for (const b of open) b.h = h;
    y += h + gap;
    open = [];
  };
  const full = (b) => {
    close();
    const box = { ...b, x: 0, y, w: inner };
    boxes.push(box);
    open = [box];
    close();
    return box;
  };
  const half = (b) => {
    if (!two) return full(b);
    const box = { ...b, x: open.length ? colW + gap : 0, y, w: colW };
    boxes.push(box);
    open.push(box);
    if (open.length === 2) close();
    return box;
  };
  if (s.card) full(layCard(m, scale, s.card, inner, two));
  let whose = "";
  let run = null;
  const flushRun = () => {
    if (!run) return;
    const r = run;
    run = null;
    if (r.kind === "swatch") {
      const W2 = SHEET_LOOK.swatch;
      const pad = SHEET_LOOK.swatches.pad;
      const per = Math.max(1, Math.floor((inner - pad[1] * 2 + SHEET_LOOK.swatches.gap[1]) / (W2.width + SHEET_LOOK.swatches.gap[1])));
      const each = W2.arch[1] + W2.gap + Math.max(0, W2.sill[1] + W2.sillAt) + W2.gap + W2.text * S * scale * LH;
      const rows = Math.ceil(r.items.length / per);
      const box = full({ id: `swatches:${r.items[0].id}`, kind: "swatches", h: pad[0] + rows * each + (rows - 1) * SHEET_LOOK.swatches.gap[0] + pad[2] });
      r.items.forEach((item, i) => boxes.push({ id: `act:${item.id}`, kind: "swatch", item, x: box.x + pad[1] + i % per * (W2.width + SHEET_LOOK.swatches.gap[1]), y: box.y + pad[0] + Math.floor(i / per) * (each + SHEET_LOOK.swatches.gap[0]), w: W2.width, h: each, lines: [item.label] }));
    } else {
      const T = SHEET_LOOK.tile;
      const min = two ? SHEET_LOOK.tiles.min : SHEET_LOOK.tiles.narrowMin;
      const per = Math.max(1, Math.floor((inner + SHEET_LOOK.tiles.gap) / (min + SHEET_LOOK.tiles.gap)));
      const tw = (inner - (per - 1) * SHEET_LOOK.tiles.gap) / per;
      const words = (item) => wrapWords(m, item.label, font(scale, T.text), tw - 2 - 2 * T.pad[1]);
      const pic = tw - 2 - 2 * T.pad[1];
      const heights = r.items.map((item) => 2 + T.pad[0] + T.pad[2] + pic + T.gap + words(item).length * T.text * S * scale * T.line);
      const rows = Math.ceil(r.items.length / per);
      const rowH = Array.from({ length: rows }, (_, k) => Math.max(...heights.slice(k * per, k * per + per)));
      const box = full({ id: `tiles:${r.items[0].id}`, kind: "tiles", h: SHEET_LOOK.tiles.pad[0] + rowH.reduce((a, b) => a + b, 0) + (rows - 1) * SHEET_LOOK.tiles.gap + SHEET_LOOK.tiles.pad[2] });
      let ty = box.y + SHEET_LOOK.tiles.pad[0];
      for (let k = 0; k < rows; k++) {
        r.items.slice(k * per, k * per + per).forEach((item, i) => boxes.push({ id: `act:${item.id}`, kind: "tile", item, x: i * (tw + SHEET_LOOK.tiles.gap), y: ty, w: tw, h: rowH[k], lines: words(item) }));
        ty += rowH[k] + SHEET_LOOK.tiles.gap;
      }
    }
  };
  for (const item of s.items) {
    if ((item.from ?? "") !== whose) {
      flushRun();
      whose = item.from ?? "";
      if (whose) full({ id: `from:${whose}`, kind: "from", h: SHEET_LOOK.from.top + SHEET_LOOK.from.text * S * scale * LH, lines: [whose.toUpperCase()] });
    }
    const laid = kindLaid(item);
    if (laid === "run") {
      if (run && run.kind !== item.kind) flushRun();
      run ??= { kind: item.kind, items: [] };
      run.items.push(item);
      continue;
    }
    flushRun();
    if (item.now && item.kind !== "slider" && item.kind !== "line") {
      const parts = nowParts(m, scale, item, item.now, laid === "full" ? inner : colW);
      (laid === "full" ? full : half)({ id: `act:${item.id}`, kind: "now", item, lines: parts.lines, detail: parts.detail, h: parts.h });
    } else if (item.kind === "line") {
      const icon = item.icon ? SHEET_LOOK.text.icon * S * scale : 0;
      const lines = wrapWords(m, item.label, font(scale), inner - 2 * SHEET_LOOK.line.pad[1] - (icon ? icon + SHEET_LOOK.line.gap : 0));
      full({ id: `line:${item.id}`, kind: "line", item, lines, h: 2 * SHEET_LOOK.line.pad[0] + Math.max(lines.length * S * scale * LH, icon ? SHEET_LOOK.line.iconAt + icon : 0) + (item.progress !== void 0 ? SHEET_LOOK.far.gap + SHEET_LOOK.far.bar : 0) });
    } else if (item.kind === "field" && o.writing?.id === `act:${item.id}`) {
      const F = SHEET_LOOK.field;
      full({ id: `act:${item.id}`, kind: "field", item, h: 2 + 2 * F.pad[0] + SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap + writingBox(m, scale, inner - 2 - 2 * F.pad[1], o.writing).h });
    } else if (item.kind === "field") {
      const F = SHEET_LOOK.field;
      const to = o.title ? [`What you type here goes to ${o.title}.`] : [];
      full({ id: `act:${item.id}`, kind: "field", item, lines: to, h: 2 + 2 * F.pad[0] + F.box + (to.length ? F.gap[0] + F.to * S * scale * LH : 0) });
    } else if (item.kind === "slider") {
      const D = SHEET_LOOK.slide;
      full({ id: `act:${item.id}`, kind: "slider", item, h: 2 + 2 * D.pad[0] + Math.max(SHEET_LOOK.text.icon * S * scale, S * scale * LH) + D.gap[0] + D.bar });
    } else if (item.kind === "file") {
      const parts = rowParts(m, scale, item, inner);
      const to = o.title ? [`The file you choose goes to ${o.title}.`] : [];
      full({ id: `act:${item.id}`, kind: "file", item, lines: parts.lines, h: parts.h + (to.length ? SHEET_LOOK.takes.gap + SHEET_LOOK.takes.to * S * scale * LH : 0) });
    } else {
      const parts = rowParts(m, scale, item, laid === "full" ? inner : colW);
      (laid === "full" ? full : half)({ id: `act:${item.id}`, kind: "row", item, lines: parts.lines, ...parts.detail.length ? { detail: parts.detail } : {}, h: parts.h });
    }
  }
  flushRun();
  close();
  boxes.push(...boxes.filter((b) => b.kind === "now").flatMap((b) => nowBoxes(m, scale, b)));
  return { boxes, height: Math.max(0, y - gap) };
}
function layCard(m, scale, card, inner, two) {
  const C = SHEET_LOOK.card;
  const line = S * scale * LH;
  const head = C.title * S * scale * LH;
  const keyline = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
  const content = inner - 2 - 2 * C.pad;
  if (card.draw) {
    const face = two ? C.thing : Math.max(112, content * 0.3);
    const words = content - face - 14;
    const text2 = card.text ? wrapWords(m, card.text, font(scale), words - 12) : [];
    const about = head + 5 + keyline + (text2.length ? 5 + 3 + 2 + text2.length * line : 0) + (card.now.length ? 5 + 5 + 0.9 * S * scale * LH : 0);
    const h = two ? Math.max(face, about + 10) : Math.max(face, about) + 10;
    return { id: "card", kind: "card", card, h: 2 + 2 * C.pad + h, lines: text2 };
  }
  const text = card.text ? wrapWords(m, card.text, font(scale), content - 12) : [];
  const top = Math.max(C.face, head + C.gap[0] + keyline);
  const quote = text.length ? C.gap[0] + C.quote + 2 + text.length * line : 0;
  const now = card.now.length ? C.gap[0] + 5 + 0.9 * S * scale * LH : 0;
  return { id: "card", kind: "card", card, h: 2 + 2 * C.pad + top + quote + now, lines: text };
}
var SAY_PAD = [8, 12];
var SAY_EDGE = 2;
function laySheet(view, sectionId, o) {
  useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const m = o.measure;
  const width = o.width ?? SHEET_LOOK.sheet.wide;
  const section = view.sections.find((x) => x.id === sectionId) ?? view.sections[0] ?? null;
  const inner = width - 2 - 2 * SHEET_LOOK.rows.pad;
  const T = SHEET_LOOK.tabs.tab;
  const icon = SHEET_LOOK.text.icon * S * scale;
  const tabH = T.pad[0] + Math.max(icon, S * scale * LH) + T.pad[2] + T.under;
  const tabs = [];
  let tx = 1 + SHEET_LOOK.tabs.pad[1];
  for (const t of view.sections) {
    const w = T.pad[1] + (t.icon ? icon + T.gap : 0) + m(t.label, font(scale)) + T.pad[1];
    tabs.push({ id: `tab:${t.id}`, kind: "tab", x: tx, y: 1 + SHEET_LOOK.tabs.pad[0], w, h: tabH, lines: [t.label] });
    tx += w + SHEET_LOOK.tabs.gap;
  }
  const stripEnd = tx - SHEET_LOOK.tabs.gap + SHEET_LOOK.tabs.pad[1];
  const over = stripEnd > width - 2;
  const chosen = tabs.find((t) => t.id === `tab:${section?.id}`);
  let tabsScroll = 0;
  if (over) {
    const most = stripEnd - (width - 2);
    tabsScroll = o.tabsScroll ?? 0;
    if ((o.bring ?? true) && chosen) {
      const clear = SHEET_LOOK.tabs.clear;
      const left = chosen.x - 1 - clear;
      const right = chosen.x - 1 + chosen.w + clear - (width - 2);
      if (tabsScroll > left) tabsScroll = Math.max(0, left);
      else if (tabsScroll < right) tabsScroll = right;
    }
    tabsScroll = Math.max(0, Math.min(most, tabsScroll));
  }
  const more = { left: over && tabsScroll > 0.5, right: over && tabsScroll < stripEnd - (width - 2) - 0.5 };
  const stripBottom = 1 + SHEET_LOOK.tabs.pad[0] + tabH;
  const noteW = width - 2 - SHEET_LOOK.note.inset;
  const noteText = noteW - 2 - SHEET_LOOK.note.pad[1] - SHEET_LOOK.note.pad[3];
  const noteLines = (s) => s.note ? wrapWords(m, s.note, font(scale, SHEET_LOOK.note.text), noteText) : [];
  const noteH = (lines) => lines.length ? SHEET_LOOK.note.pad[0] + lines.length * SHEET_LOOK.note.text * S * scale * LH : 0;
  const saidLines = (s) => s.said ? wrapWords(m, `${s.said.from} ${s.said.note}`, font(scale, SHEET_LOOK.note.text), noteText) : [];
  const needs = (s) => {
    const r = layRows(o, s, scale, inner);
    return { r, h: 1 + 2 * SHEET_LOOK.rows.pad + r.height + noteH(noteLines(s)) + noteH(saidLines(s)) };
  };
  const saysH = S * scale * LH + SHEET_LOOK.says.pad;
  const saysW = width - 2 - 2 * SHEET_LOOK.rows.pad;
  const sayRoom = saysW - 2 * SAY_PAD[1] - SAY_EDGE;
  const saysLines = o.says ? wrapWords(m, o.says, font(scale), sayRoom).slice(0, SAYS_MOST_LINES) : [];
  const moreW = m(" ", font(scale)) + 0.85 * S * scale + m("More", font(scale, 1, 600));
  const moreLine = !!o.saysMore && saysLines.length > 0 && saysLines.length < SAYS_MOST_LINES && m(saysLines[saysLines.length - 1], font(scale)) + moreW > sayRoom;
  const saysNow = Math.max(saysH, 2 * SAY_PAD[0] + (saysLines.length + (moreLine ? 1 : 0)) * S * scale * LH);
  const footH = Math.max(SHEET_LOOK.foot.close.height, 2 + 2 * SHEET_LOOK.foot.pin.pad[0] + Math.max(SHEET_LOOK.foot.pin.icon, SHEET_LOOK.foot.pin.text * S * scale * LH)) + SHEET_LOOK.foot.pad[2];
  const around = stripBottom + SHEET_LOOK.says.before + saysH + SHEET_LOOK.says.after + footH + 1;
  const tallest = Math.max(0, ...view.sections.map((s) => needs(s).h));
  const height = Math.min(o.most ?? SHEET_LOOK.sheet.tall.desk, Math.ceil(around + tallest));
  const written = o.writing && section ? layRows(o, section, scale, inner) : null;
  const field = written?.boxes.find((b) => b.id === o.writing.id);
  if (o.writing && written && field && section) {
    const content = 1 + 2 * SHEET_LOOK.rows.pad + field.y + field.h;
    const { height: keysH } = layKeys(width, 0, o.writing);
    const rowsH2 = Math.min(content, Math.max(field.h + 2 * SHEET_LOOK.rows.pad, (o.most ?? SHEET_LOOK.sheet.tall.narrow) - stripBottom - keysH - 2));
    const top = stripBottom + rowsH2;
    const slid = content - rowsH2;
    const rows2 = written.boxes.slice(0, written.boxes.indexOf(field) + 1).map((b) => ({ ...b, x: b.x + 1 + SHEET_LOOK.rows.pad, y: b.y + stripBottom + 1 + SHEET_LOOK.rows.pad }));
    const at2 = rows2.at(-1);
    const none = (id) => ({ id, kind: id, x: 0, y: top, w: 0, h: 0 });
    return {
      width,
      height: Math.ceil(top + keysH + 1),
      section,
      tabs,
      tabsScroll,
      more,
      rowsAt: { y: stripBottom, h: rowsH2 },
      rowsContent: content,
      rows: rows2,
      note: null,
      said: null,
      says: none("says"),
      pin: null,
      close: none("close"),
      writing: writingPlaces(m, scale, layKeys(width, top, o.writing).keys, { x: at2.x, y: at2.y - slid, w: at2.w, h: at2.h }, at2.x + 1 + SHEET_LOOK.field.pad[1], at2.y - slid + 1 + SHEET_LOOK.field.pad[0], at2.w - 2 - 2 * SHEET_LOOK.field.pad[1], o.writing)
    };
  }
  const here = section ? needs(section) : { r: { boxes: [], height: 0 }, h: 0 };
  const nLines = section ? noteLines(section) : [];
  const sLines = section ? saidLines(section) : [];
  const footTop = height - 1 - footH;
  const saysTop = footTop - SHEET_LOOK.says.after - saysNow;
  const room = saysTop - SHEET_LOOK.says.before - stripBottom - noteH(nLines) - noteH(sLines);
  const rowsH = Math.max(0, Math.min(1 + 2 * SHEET_LOOK.rows.pad + here.r.height, room));
  const rowsAt = { y: stripBottom, h: rowsH };
  const rows = here.r.boxes.map((b) => ({ ...b, x: b.x + 1 + SHEET_LOOK.rows.pad, y: b.y + stripBottom + 1 + SHEET_LOOK.rows.pad }));
  let y = stripBottom + rowsH;
  const noteX = 1 + SHEET_LOOK.note.inset;
  const note = nLines.length ? { id: "note", kind: "note", x: noteX, y, w: noteW, h: noteH(nLines), lines: nLines } : null;
  if (note) y += note.h;
  const said = sLines.length ? { id: "said", kind: "said", x: noteX, y, w: noteW, h: noteH(sLines), lines: sLines } : null;
  const F = SHEET_LOOK.foot;
  const pinWords = section?.pinned ? "On your bar. Take it off" : view.pinsFull ? "Your bar is full" : "Keep this tab on your bar";
  const pinH = 2 + 2 * F.pin.pad[0] + Math.max(F.pin.icon, F.pin.text * S * scale * LH);
  const pinW = 2 + 2 * F.pin.pad[1] + F.pin.icon + F.pin.gap + m(pinWords, font(scale, F.pin.text));
  const closeW = 2 + 2 * F.close.padX + m("Close", font(scale));
  const footRow = footH - F.pad[2];
  const pin = section && (o.bar ?? view.presence === "full") ? { id: "pin", kind: "pin", x: 1 + F.pad[1], y: footTop + (footRow - pinH) / 2, w: pinW, h: pinH, lines: [pinWords] } : null;
  const close = { id: "close", kind: "close", x: width - 1 - F.pad[1] - closeW, y: footTop + (footRow - F.close.height) / 2, w: closeW, h: F.close.height, lines: ["Close"] };
  return {
    width,
    height,
    section,
    tabs,
    tabsScroll,
    more,
    rowsAt,
    rowsContent: 1 + 2 * SHEET_LOOK.rows.pad + here.r.height,
    rows,
    note,
    said,
    says: { id: o.saysMore && saysLines.length ? "says-more" : "says", kind: "says", x: 1 + SHEET_LOOK.rows.pad, y: saysTop, w: saysW, h: saysNow, ...saysLines.length ? { lines: saysLines } : {} },
    pin,
    close
  };
}
function headsetBar(view) {
  if (!view.hotbar.some((h) => h.lead)) return view;
  const hotbar = [...view.hotbar.filter((h) => h.lead), ...view.hotbar.filter((h) => !h.lead)].map((h) => ({ ...h, key: "" }));
  return { ...view, hotbar, pins: view.pins.map((p) => ({ ...p, key: "" })) };
}
function layBar(view, o) {
  useSkin(view, "bar");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const B = SHEET_LOOK.bar;
  const K = SHEET_LOOK.key;
  const keys = [];
  let x = B.pad[1];
  const name = font(scale, K.name);
  const wide = (words) => Math.max(K.width, K.arch[0], K.sill[0], ...words.split(/\s+/).map((w) => o.measure(w, name)));
  const all = [...view.hotbar.map((h) => ({ id: `act:${h.id}`, words: h.short || h.label, item: h })), ...view.pins.map((p) => ({ id: `tab:${p.id}`, words: p.label, item: void 0 }))];
  let theirs = null;
  all.forEach((k, i) => {
    if (i === view.hotbar.length && view.hotbar.length && view.pins.length) {
      theirs = x + 2;
      x += 1 + 4 + B.gap;
    }
    const w = wide(k.words);
    const l = wrapWords(o.measure, k.words, name, w);
    keys.push({ id: k.id, kind: "key", x, y: B.pad[0], w, h: K.arch[1] + K.gap + Math.max(0, K.sill[1] + K.sillAt) + K.gap + l.length * K.name * S * scale * K.line, lines: l, ...k.item ? { item: k.item } : {} });
    x += w + B.gap;
  });
  const width = x - B.gap + B.pad[1];
  const height = B.pad[0] + Math.max(0, ...keys.map((k) => k.h)) + B.pad[2];
  return { width: Math.max(width, 2 * B.pad[1]), height, keys, theirs };
}
function tabsBand(L) {
  return wholeTabsBand(L.tabs, L.tabsScroll, L.width, L.more, 1 + SHEET_LOOK.tabs.more.width);
}
function openTabStands(L) {
  const t = L.tabs.find((x) => x.id === `tab:${L.section?.id}`);
  return t ? { id: t.id, x: t.x, w: t.w, wide: L.width, at: L.tabsScroll, end: !L.more.right, seen: wholeTabShown(t, L.tabsScroll, tabsBand(L)) } : null;
}
function boxAt(L, id, rowsScroll) {
  const tab = L.tabs.find((t) => t.id === id);
  if (tab) {
    const x = tab.x - L.tabsScroll;
    if (x < 1 - 0.5 || x + tab.w > L.width - 1 + 0.5 || !wholeTabShown(tab, L.tabsScroll, tabsBand(L))) return null;
    return { ...tab, x };
  }
  if (id === "tabs-left" || id === "tabs-right") {
    const side = id === "tabs-left" ? "left" : "right";
    if (!L.more[side]) return null;
    const M = SHEET_LOOK.tabs.more;
    const t0 = L.tabs[0];
    return { id, kind: "more", x: side === "left" ? 1 : L.width - 1 - M.width, y: t0?.y ?? 13, w: M.width, h: t0?.h ?? 39 };
  }
  if (L.pin?.id === id) return L.pin;
  if (L.close.id === id) return L.close;
  if (id === "says-more" && L.says.id === id) return L.says;
  const row = L.rows.find((b) => b.id === id && b.kind !== "line");
  if (!row || !L.rowsAt) return null;
  const scroll = Math.max(0, Math.min(rowsScroll, L.rowsContent - L.rowsAt.h));
  const y = row.y - scroll;
  if (y + row.h < L.rowsAt.y + 1 || y > L.rowsAt.y + L.rowsAt.h) return null;
  return { ...row, y };
}
var inPart = (o, b, dx = 0, dy = 0) => !o.part || b.x + dx - 8 < o.part.x + o.part.w && b.x + dx + b.w + 8 > o.part.x && b.y + dy - 8 < o.part.y + o.part.h && b.y + dy + b.h + 8 > o.part.y;
function iconAt(g, name, x, y, size, color) {
  if (!name || !ICONS[name]) return;
  g.save();
  g.translate(x, y);
  g.scale(size / 24, size / 24);
  g.lineWidth = SHEET_LOOK.text.iconLine * skinNow.iconWeight;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = color;
  g.stroke(new Path2D(ICONS[name]));
  g.restore();
}
var corners = (r) => (typeof r === "number" ? [r, r, r, r] : [...r]).map((n) => n * skinNow.roundness);
function lightAimed(g, box, ink, b, r, fill = SHEET_LOOK.aimed.fill) {
  const A = SHEET_LOOK.aimed;
  box(b.x, b.y, b.w, b.h, r);
  g.fillStyle = ink(fill);
  g.fill();
  const inset = (A.line - 1) / 2;
  box(b.x + inset, b.y + inset, b.w - 2 * inset, b.h - 2 * inset, r);
  g.lineWidth = A.line;
  g.strokeStyle = ink(A.edge);
  g.stroke();
  g.lineWidth = 1;
}
var groundOf = (o) => o.writing ? 1 : o.glass ?? 0.95;
function layClock(view, says, measure) {
  useSkin(view, "console");
  const C = SHEET_LOOK.clock;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const across = 1 + C.pad[1];
  const day = measure(says.day, font(scale, C.day));
  const time = measure(says.time, font(scale, C.time, C.weight));
  return {
    width: Math.ceil(2 * across + day + C.between + time),
    height: Math.ceil(2 + 2 * C.pad[0] + C.time * S * scale * C.line),
    day: { words: says.day, font: C.day, x: across },
    time: { words: says.time, font: C.time, x: across + day + C.between }
  };
}
function drawClock(g, view, L, o) {
  const C0 = useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const C = SHEET_LOOK.clock;
  g.setTransform(o.scale, 0, 0, o.scale, o.at?.[0] ?? 0, o.at?.[1] ?? 0);
  g.clearRect(0, 0, L.width, L.height);
  g.beginPath();
  g.roundRect(0.5, 0.5, L.width - 1, L.height - 1, corners(C.corners));
  g.fillStyle = `rgba(${rgb(C0.glass)}, ${groundOf(o)})`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = `rgba(${rgb(C0.accent)}, ${SHEET_LOOK.glass.edge})`;
  g.stroke();
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  const base = L.height / 2 + C.time * S * scale * 0.36;
  g.font = font(scale, C.day);
  g.fillStyle = `rgba(${rgb(C0.ink)}, ${C.dayInk})`;
  g.fillText(L.day.words, L.day.x, base);
  g.font = font(scale, C.time, C.weight);
  g.fillStyle = `rgba(${rgb(C0.ink)}, 1)`;
  g.fillText(L.time.words, L.time.x, base);
}
function drawSheet(g, view, L, o) {
  const C0 = useSkin(view, "console");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const Wn = rgb(C0.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const glass = (a) => `rgba(${Gl}, ${a})`;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners(r));
  };
  g.setTransform(k, 0, 0, k, -(o.part?.x ?? 0) * k, -(o.part?.y ?? 0) * k);
  g.clearRect(0, 0, L.width, L.height);
  g.textAlign = "left";
  box(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners);
  g.fillStyle = glass(groundOf(o));
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  const top = g.createLinearGradient(0, 0, L.width, 0);
  top.addColorStop(0, acc(0));
  top.addColorStop(0.5, acc(1));
  top.addColorStop(1, acc(0));
  g.save();
  g.shadowColor = acc(1);
  g.shadowBlur = SHEET_LOOK.sheet.top.glow * k;
  g.fillStyle = top;
  g.fillRect(SHEET_LOOK.sheet.corners[0], 0, L.width - 2 * SHEET_LOOK.sheet.corners[0], SHEET_LOOK.sheet.top.line);
  g.restore();
  const textAt = (words, x, y, f, color, middle = true) => {
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = middle ? "middle" : "top";
    g.fillText(words, x, y);
  };
  const icon = SHEET_LOOK.text.icon * S * scale;
  const stripBottom = L.tabs[0] ? L.tabs[0].y + L.tabs[0].h : 1 + SHEET_LOOK.tabs.pad[0];
  g.save();
  g.beginPath();
  g.rect(1, 1, L.width - 2, stripBottom - 1);
  g.clip();
  const band = tabsBand(L);
  g.save();
  g.beginPath();
  g.rect(band.from, 1, Math.max(0, band.to - band.from), stripBottom - 1);
  g.clip();
  for (const t of L.tabs) {
    if (o.hollow === t.id || !inPart(o, t, -L.tabsScroll)) continue;
    const x = t.x - L.tabsScroll;
    const on = t.id === `tab:${L.section?.id}`;
    const hot = o.hot === t.id;
    const T = SHEET_LOOK.tabs.tab;
    if (on) {
      box(x, t.y, t.w, t.h, [T.corners, T.corners, 0, 0]);
      g.fillStyle = acc(T.on);
      g.fill();
    }
    if (hot) lightAimed(g, box, ink, { ...t, x }, [T.corners, T.corners, 0, 0]);
    if (on) {
      g.fillStyle = acc(1);
      g.fillRect(x, t.y + t.h - T.under, t.w, T.under);
    }
    const color = on ? acc(1) : hot ? ink(1) : ink(T.ink);
    const sec = view.sections.find((s) => `tab:${s.id}` === t.id);
    const mid = t.y + T.pad[0] + (t.h - T.pad[0] - T.pad[2] - T.under) / 2;
    let left = x + T.pad[1];
    if (sec?.icon) {
      iconAt(g, sec.icon, left, mid - icon / 2, icon, color);
      left += icon + T.gap;
    }
    textAt(t.lines?.[0] ?? "", left, mid, font(scale), color);
  }
  g.restore();
  for (const side of ["left", "right"]) {
    if (!L.more[side]) continue;
    const M = SHEET_LOOK.tabs.more;
    const x = side === "left" ? 1 : L.width - 1 - M.width;
    const fade = g.createLinearGradient(x, 0, x + M.width, 0);
    const solid = glass(1);
    const clear = glass(0);
    if (side === "left") {
      fade.addColorStop(0, solid);
      fade.addColorStop(M.fade / 100, solid);
      fade.addColorStop(1, clear);
    } else {
      fade.addColorStop(0, clear);
      fade.addColorStop(1 - M.fade / 100, solid);
      fade.addColorStop(1, solid);
    }
    g.fillStyle = fade;
    g.fillRect(x, 1 + 2, M.width, stripBottom - 3);
    if (o.hollow === `tabs-${side}`) continue;
    const key = o.hot === `tabs-${side}` ? boxAt(L, `tabs-${side}`, 0) : null;
    if (key) lightAimed(g, box, ink, key, SHEET_LOOK.tabs.tab.corners);
    g.textAlign = side === "left" ? "left" : "right";
    textAt(side === "left" ? "\u2039" : "\u203A", side === "left" ? x + M.inset : x + M.width - M.inset, (1 + 2 + stripBottom) / 2, font(scale, SHEET_LOOK.text.icon), o.hot === `tabs-${side}` ? ink(1) : acc(1));
    g.textAlign = "left";
  }
  g.restore();
  if (L.rowsAt) {
    g.fillStyle = acc(SHEET_LOOK.rows.line);
    g.fillRect(1, L.rowsAt.y, L.width - 2, 1);
    const scroll = Math.max(0, Math.min(o.rowsScroll ?? 0, L.rowsContent - L.rowsAt.h));
    g.save();
    g.beginPath();
    g.rect(1, L.rowsAt.y + 1, L.width - 2, L.rowsAt.h - 1);
    g.clip();
    g.translate(0, -scroll);
    for (const b of L.rows) if (inPart(o, b, 0, -scroll)) drawBox(g, view, b, o, { acc, ink, glass, warn: (a) => `rgba(${Wn}, ${a})`, box, textAt, scale });
    g.restore();
    const more = scrollMore(scroll, L.rowsAt.h, L.rowsContent);
    const F = Math.min(SHEET_LOOK.rows.fade, (L.rowsAt.h - 1) / 2);
    for (const edge of ["above", "below"]) {
      if (!more[edge]) continue;
      const y0 = edge === "above" ? L.rowsAt.y + 1 : L.rowsAt.y + L.rowsAt.h - F;
      const fade = g.createLinearGradient(0, y0, 0, y0 + F);
      fade.addColorStop(0, glass(edge === "above" ? 1 : 0));
      fade.addColorStop(1, glass(edge === "above" ? 0 : 1));
      g.fillStyle = fade;
      g.fillRect(1, y0, L.width - 2, F);
    }
    if (L.rowsContent > L.rowsAt.h + 0.5) {
      const room = L.rowsAt.h - 2;
      const bh = Math.max(24, room * room / L.rowsContent);
      const by = L.rowsAt.y + 1 + scroll / (L.rowsContent - L.rowsAt.h) * (room - bh);
      box(L.width - 7, by, 4, bh, 2);
      g.fillStyle = acc(0.5);
      g.fill();
    }
  }
  if (L.writing && o.writing) {
    drawKeys(g, L.writing, o, { acc, ink, glass, warn: (a) => `rgba(${Wn}, ${a})`, box, textAt, scale }, L.width);
    return;
  }
  for (const n of [L.note, L.said]) {
    if (!n?.lines) continue;
    const said = n.kind === "said";
    g.fillStyle = said ? ink(0.3) : acc(SHEET_LOOK.note.edge);
    g.fillRect(n.x, n.y, 2, n.h);
    n.lines.forEach((line, i) => textAt(line, n.x + 2 + SHEET_LOOK.note.pad[3], n.y + SHEET_LOOK.note.pad[0] + i * SHEET_LOOK.note.text * S * scale * LH, font(scale, SHEET_LOOK.note.text), ink(SHEET_LOOK.note.ink), false));
  }
  const P = SHEET_LOOK.foot.pin;
  if (L.pin && o.hollow !== "pin") {
    const on = !!L.section?.pinned;
    const hot = o.hot === "pin";
    box(L.pin.x, L.pin.y, L.pin.w, L.pin.h, P.corners);
    if (on) {
      g.fillStyle = acc(0.12);
      g.fill();
    }
    g.lineWidth = 1;
    g.strokeStyle = on ? acc(0.8) : ink(P.edge);
    g.stroke();
    if (hot) lightAimed(g, box, ink, L.pin, P.corners);
    const color = on ? acc(1) : ink(hot ? 1 : P.ink);
    iconAt(g, "pin", L.pin.x + 1 + P.pad[1], L.pin.y + (L.pin.h - P.icon) / 2, P.icon, color);
    textAt(L.pin.lines?.[0] ?? "", L.pin.x + 1 + P.pad[1] + P.icon + P.gap, L.pin.y + L.pin.h / 2, font(scale, P.text), color);
  }
  if (o.hollow === "close") return;
  const C = SHEET_LOOK.foot.close;
  box(L.close.x, L.close.y, L.close.w, L.close.h, C.corners);
  g.strokeStyle = ink(C.edge);
  g.stroke();
  if (o.hot === "close") lightAimed(g, box, ink, L.close, C.corners);
  textAt("Close", L.close.x + 1 + C.padX, L.close.y + L.close.h / 2, font(scale), ink(1));
}
function drawWriting(g, label, o, p, x, y, w) {
  const W2 = SHEET_LOOK.writing;
  const { ink, acc, glass, textAt, scale } = p;
  const m = (t, f2) => (g.font = f2, g.measureText(t).width);
  const spare = w - writingWords(o).reduce((n, [, t]) => n + 2 + 2 * W2.button.padX + m(t, font(scale, W2.button.text)) + SHEET_LOOK.rows.gap, 0);
  const short = (words, f2) => {
    while (words.length > 1 && m(words, f2) > spare) words = `${words.replace(/…$/, "").slice(0, -1).trimEnd()}\u2026`;
    return words;
  };
  if (o.says) {
    const small = font(scale, W2.says);
    const said = wrapWords(m, o.says, small, spare);
    if (m(o.says, font(scale)) <= spare) textAt(o.says, x, y + W2.head / 2 - 1, font(scale), ink(1));
    else [said[0] ?? "", short(said.slice(1).join(" "), small)].forEach((line, i) => textAt(line, x, y + W2.head * (0.22 + 0.5 * i), small, ink(1)));
  } else textAt(short(label, font(scale)), x, y + W2.head / 2 - 1, font(scale), ink(SHEET_LOOK.row.detailInk));
  const { lines, h } = writingBox(m, scale, w, o);
  const top = y + W2.head + W2.gap;
  p.box(x, top, w, h, SHEET_LOOK.field.boxCorners);
  g.fillStyle = glass(SHEET_LOOK.field.boxGlass);
  g.fill();
  g.strokeStyle = acc(SHEET_LOOK.row.onEdge);
  g.stroke();
  const f = font(scale, W2.text);
  const each = W2.text * S * scale * LH;
  const { caret, at: at2, from } = writingLines(lines, o);
  lines.slice(from, from + W2.most).forEach((l, i) => textAt(l.text, x + 1 + W2.pad[1], top + 1 + W2.pad[0] + (i + 0.5) * each, f, ink(1)));
  g.fillStyle = acc(1);
  g.fillRect(x + 1 + W2.pad[1] + m(o.words.slice(lines[at2].from, caret), f) + 0.5, top + 1 + W2.pad[0] + (at2 - from) * each + 1.5, 2, each - 3);
}
var KEY_SIGNS = {
  "kb:back": "M9 6h11v12H9l-6-6zM12 9.5l5 5M17 9.5l-5 5",
  "kb:shift": "M12 4l8 8h-4.5v7h-7v-7H4z",
  "kb:left": "M20 12H4M10 6l-6 6 6 6",
  "kb:right": "M4 12h16M14 6l6 6-6 6",
  "kb:enter": "M20 6v7H5M10 8l-5 5 5 5",
  "kb:close": "M5 9l7 7 7-7"
};
function drawKeys(g, L, draw, p, width) {
  const o = draw.writing;
  const { ink, acc, box, textAt, scale } = p;
  const K = SHEET_LOOK.keys;
  const R = SHEET_LOOK.row;
  g.lineWidth = 1;
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  g.fillRect(1, L.keys[0].y - K.pad[0], width - 2, 1);
  g.textAlign = "center";
  for (const b of [...L.buttons, ...L.keys]) {
    if (!inPart(draw, b)) continue;
    const small = L.buttons.includes(b);
    const main = b.id === "kb:done";
    const on = b.id === "kb:mic" && !!o.listening || b.id === "kb:shift" && !!o.shift;
    const round = small ? SHEET_LOOK.writing.button.corners : K.corners;
    box(b.x, b.y, b.w, b.h, round);
    g.fillStyle = main ? acc(R.primaryFill) : on ? acc(R.hoverFill) : ink(small ? 0 : 0.06);
    g.fill();
    g.strokeStyle = main ? acc(R.primaryEdge) : on ? acc(R.onEdge) : ink(small ? SHEET_LOOK.foot.close.edge : R.edge);
    g.stroke();
    if (o.aimed?.includes(b.id)) lightAimed(g, box, ink, b, round);
    const mid = b.y + b.h / 2;
    const words = b.id === "kb:mic" && o.listening ? "Listening" : b.lines?.[0] ?? "";
    const color = on ? acc(1) : ink(b.id === "kb:mic" && o.deaf ? 0.4 : 1);
    const f = font(scale, small ? SHEET_LOOK.writing.button.text : [...words].length === 1 ? K.letter : K.word, main ? R.primaryWeight : 500);
    if (KEY_SIGNS[b.id]) {
      const size = SHEET_LOOK.text.icon * S * scale;
      g.save();
      g.translate(b.x + (b.w - size) / 2, mid - size / 2);
      g.scale(size / 24, size / 24);
      g.lineWidth = SHEET_LOOK.text.iconLine * skinNow.iconWeight;
      g.lineCap = g.lineJoin = "round";
      g.strokeStyle = color;
      g.stroke(new Path2D(KEY_SIGNS[b.id]));
      g.restore();
    } else if (b.id === "kb:mic") {
      const size = SHEET_LOOK.text.icon * S * scale;
      g.font = f;
      const wide = size + 6 + g.measureText(words).width;
      iconAt(g, "mic", b.x + (b.w - wide) / 2, mid - size / 2, size, color);
      g.textAlign = "left";
      textAt(words, b.x + (b.w - wide) / 2 + size + 6, mid, f, color);
      g.textAlign = "center";
    } else textAt(words, b.x + b.w / 2, mid, f, color);
    const second = !o.byHand && o.layer !== "number" && { "kb:,": "!", "kb:.": "?" }[b.id];
    if (second) textAt(second, b.x + b.w - 9, b.y + 11, font(scale, K.second), ink(0.6));
  }
  g.textAlign = "left";
}
var hexOf = (n) => Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0");
var signEdge = (is, p) => (n) => is === "done" ? `${SHEET_LOOK.now.done}${hexOf(n)}` : is === "unknown" ? `${SHEET_LOOK.now.unknown}${hexOf(n)}` : is === "failed" ? p.warn(n) : p.acc(n);
function drawSign(g, is, own, x, y, size, p) {
  if (is === "held" || is === "no") return iconAt(g, own, x, y, size, p.ink(1));
  const waits = is === "asking" || is === "working";
  const [cx, cy, r] = [x + size / 2, y + size / 2, size / 2 - 1.5];
  g.save();
  g.lineWidth = 2;
  g.lineCap = "round";
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.strokeStyle = waits ? p.ink(0.25) : p.edge(1);
  g.fillStyle = p.edge(1);
  if (is === "done") g.fill();
  g.stroke();
  if (waits) {
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, Math.PI / 4);
    g.strokeStyle = p.edge(1);
    g.stroke();
  }
  g.restore();
  if (is === "done") iconAt(g, "check", cx - size * 0.32, cy - size * 0.32, size * 0.64, p.glass(1));
  if (is !== "failed" && is !== "unknown") return;
  g.save();
  g.textAlign = "center";
  p.textAt(is === "failed" ? "!" : "?", cx, cy + 0.5, font(p.scale, 1, 800), p.edge(1));
  g.restore();
}
function drawBox(g, view, b, o, p) {
  const { acc, ink, glass, box, textAt, scale } = p;
  const R = SHEET_LOOK.row;
  const icon = SHEET_LOOK.text.icon * S * scale;
  const hot = o.hot === b.id;
  const slot = (h, r) => {
    box(b.x, b.y, b.w, h, r);
    g.fillStyle = glass(0.6);
    g.fill();
    g.setLineDash([4, 4]);
    g.strokeStyle = acc(0.35);
    g.lineWidth = 1;
    g.stroke();
    g.setLineDash([]);
  };
  const row = (item, h) => {
    const primary = item.tone === "primary";
    if (item.waits) g.globalAlpha = SHEET_LOOK.now.off;
    box(b.x, b.y, b.w, h, R.corners);
    g.fillStyle = primary ? acc(R.primaryFill) : ink(R.fill);
    g.fill();
    g.lineWidth = 1;
    g.strokeStyle = primary ? acc(R.primaryEdge) : item.on ? acc(R.onEdge) : ink(R.edge);
    g.stroke();
    if (hot && !item.waits) lightAimed(g, box, ink, { ...b, h }, R.corners);
    const color = item.tone === "warn" ? p.warn(1) : ink(1);
    const parts = { lines: b.lines ?? [item.label], detail: b.detail ?? [] };
    const detailLH = R.detail * S * scale * LH;
    const detailAt = parts.detail.length ? R.detailAt : 0;
    const textH = parts.lines.length * S * scale * LH + detailAt + parts.detail.length * detailLH;
    const mid = b.y + h / 2;
    let left = b.x + 1 + R.pad[1];
    if (item.icon) {
      iconAt(g, item.icon, left, mid - icon / 2, icon, color);
      left += icon + R.gap;
    }
    let right = b.x + b.w - 1 - R.pad[1];
    if (item.key) {
      const f = font(scale, 0.82, 400, true);
      g.font = f;
      const kw = Math.max(1.6 * 0.82 * S * scale, g.measureText(item.key).width + 10);
      right -= kw;
      box(right, mid - 10, kw, 20, 5);
      g.strokeStyle = ink(0.3);
      g.stroke();
      g.textAlign = "center";
      textAt(item.key, right + kw / 2, mid + 0.5, f, ink(0.8));
      g.textAlign = "left";
      right -= R.gap;
    }
    if (item.on !== null) {
      const f = font(scale, R.state);
      g.font = f;
      const word = item.on ? "On" : "Off";
      const ww = g.measureText(word).width;
      textAt(word, right - ww, mid + 0.5, f, item.on ? acc(1) : ink(R.stateInk));
    }
    parts.lines.forEach((line, i) => textAt(line, left, mid - textH / 2 + (i + 0.5) * S * scale * LH, primary ? font(scale, 1, R.primaryWeight) : font(scale), color));
    const under = mid - textH / 2 + parts.lines.length * S * scale * LH + detailAt;
    parts.detail.forEach((line, i) => textAt(line, left, under + (i + 0.5) * detailLH, font(scale, R.detail), ink(R.detailInk)));
    g.globalAlpha = 1;
  };
  switch (b.kind) {
    case "now": {
      const now = b.item.now;
      const N = SHEET_LOOK.now;
      const edge = signEdge(now.is, p);
      box(b.x, b.y, b.w, b.h, R.corners);
      g.fillStyle = ink(R.fill);
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = now.is === "working" || now.is === "no" ? ink(R.edge) : edge(R.hoverEdge);
      g.stroke();
      const lines = b.lines ?? [];
      const detail = b.detail ?? [];
      const wordsH = Math.max(icon, lines.length * S * scale * LH + detail.length * R.detail * S * scale * LH);
      const g2 = (t, f) => (g.font = f, g.measureText(t).width);
      const { under } = nowParts(g2, scale, b.item, now, b.w);
      const top = under ? b.y + 1 + N.pad : b.y + (b.h - wordsH) / 2;
      const left = b.x + 1 + R.pad[1];
      drawSign(g, now.is, b.item.icon, left, top + (wordsH - icon) / 2, icon, { ink, edge, glass, textAt, scale });
      const at2 = left + icon + R.gap;
      let y = top + (wordsH - (lines.length * S * scale * LH + detail.length * R.detail * S * scale * LH)) / 2;
      for (const line of lines) {
        textAt(line, at2, y + S * scale * LH / 2, font(scale, 1, now.small ? N.weight : 400), ink(1));
        y += S * scale * LH;
      }
      for (const line of detail) {
        textAt(line, at2, y + R.detail * S * scale * LH / 2, font(scale, R.detail), ink(R.detailInk));
        y += R.detail * S * scale * LH;
      }
      return;
    }
    case "nowkey": {
      const now = b.item.now;
      const button = now.buttons[Number(b.id.slice(b.id.lastIndexOf(":") + 1))];
      if (!button) return;
      if (o.hollow === b.id) return slot(b.h, SHEET_LOOK.now.button.corners);
      const main = button.main && now.is !== "asking";
      g.save();
      if (!now.ready) g.globalAlpha *= SHEET_LOOK.now.off;
      box(b.x, b.y, b.w, b.h, SHEET_LOOK.now.button.corners);
      g.fillStyle = main ? acc(R.primaryFill) : ink(R.fill);
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = main ? acc(R.primaryEdge) : ink(SHEET_LOOK.foot.close.edge);
      g.stroke();
      if (hot && now.ready) lightAimed(g, box, ink, b, SHEET_LOOK.now.button.corners);
      textAt(button.label, b.x + 1 + SHEET_LOOK.now.button.padX, b.y + b.h / 2, font(scale, 1, main ? R.primaryWeight : 400), ink(1));
      g.restore();
      return;
    }
    case "row":
      if (o.hollow === b.id) return slot(b.h, R.corners);
      return row(b.item, b.h);
    case "file": {
      const rowH = b.h - SHEET_LOOK.takes.gap - SHEET_LOOK.takes.to * S * scale * LH;
      if (o.hollow === b.id) slot(rowH, R.corners);
      else row(b.item, rowH);
      textAt(`The file you choose goes to ${view.title}.`, b.x + R.pad[1], b.y + rowH + SHEET_LOOK.takes.gap, font(scale, SHEET_LOOK.takes.to), ink(SHEET_LOOK.takes.toInk), false);
      return;
    }
    case "line": {
      const item = b.item;
      const on = item.on === true;
      const L = SHEET_LOOK.line;
      const left = b.x + L.pad[1] + (item.icon ? icon + L.gap : 0);
      if (item.icon) iconAt(g, item.icon, b.x + L.pad[1], b.y + L.pad[0] + L.iconAt, icon, on ? acc(1) : ink(L.iconDim * L.dim));
      (b.lines ?? []).forEach((line, i) => textAt(line, left, b.y + L.pad[0] + i * S * scale * LH, font(scale), on ? ink(1) : ink(L.dim), false));
      if (item.progress === void 0) return;
      const wide = b.w - 2 * L.pad[1];
      const y = b.y + b.h - L.pad[0] - SHEET_LOOK.far.bar;
      box(b.x + L.pad[1], y, wide, SHEET_LOOK.far.bar, SHEET_LOOK.far.bar / 2);
      g.fillStyle = ink(SHEET_LOOK.far.track);
      g.fill();
      const lit = litProgress(item.progress, view.theme.motion);
      if (lit.to <= lit.from) return;
      if (lit.dashed) {
        const [dash, apart] = SHEET_LOOK.far.dash;
        g.fillStyle = acc(lit.strength);
        for (let x = 0; x < wide; x += dash + apart) g.fillRect(b.x + L.pad[1] + x, y, Math.min(dash, wide - x), SHEET_LOOK.far.bar);
        return;
      }
      box(b.x + L.pad[1] + wide * lit.from, y, Math.max(SHEET_LOOK.far.bar, wide * (lit.to - lit.from)), SHEET_LOOK.far.bar, SHEET_LOOK.far.bar / 2);
      g.fillStyle = acc(lit.strength);
      g.fill();
      return;
    }
    case "field": {
      const F = SHEET_LOOK.field;
      if (o.writing?.id === b.id) return drawWriting(g, b.item.label, o.writing, { acc, ink, glass, warn: p.warn, box, textAt, scale }, b.x + 1 + F.pad[1], b.y + 1 + F.pad[0], b.w - 2 - 2 * F.pad[1]);
      box(b.x, b.y, b.w, b.h, R.corners);
      g.fillStyle = ink(R.fill);
      g.fill();
      g.strokeStyle = ink(R.edge);
      g.stroke();
      const f = font(scale);
      g.font = f;
      const bw = 2 + 2 * F.buttonPad[1] + g.measureText(b.item.label).width;
      const inside = b.y + 1 + F.pad[0];
      box(b.x + 1 + F.pad[1], inside, b.w - 2 - 2 * F.pad[1] - bw - F.gap[1], F.box, F.boxCorners);
      g.fillStyle = glass(F.boxGlass);
      g.fill();
      g.strokeStyle = ink(F.boxEdge);
      g.stroke();
      textAt("Press to type", b.x + 1 + F.pad[1] + 1 + F.boxPad[1], inside + F.box / 2, f, ink(0.4));
      const bx = b.x + b.w - 1 - F.pad[1] - bw;
      box(bx, inside, bw, F.box, F.boxCorners);
      g.fillStyle = acc(R.hoverFill);
      g.fill();
      g.strokeStyle = acc(R.hoverEdge);
      g.stroke();
      if (hot) lightAimed(g, box, ink, { x: bx, y: inside, w: bw, h: F.box }, F.boxCorners);
      textAt(b.item.label, bx + 1 + F.buttonPad[1], inside + F.box / 2, f, ink(1));
      if (b.lines?.[0]) textAt(b.lines[0], b.x + 1 + F.pad[1], inside + F.box + F.gap[0], font(scale, F.to), ink(F.toInk), false);
      return;
    }
    case "slider": {
      const D = SHEET_LOOK.slide;
      const item = b.item;
      box(b.x, b.y, b.w, b.h, R.corners);
      g.fillStyle = ink(R.fill);
      g.fill();
      g.strokeStyle = item.on ? acc(D.onEdge) : ink(R.edge);
      g.stroke();
      if (hot) lightAimed(g, box, ink, b, R.corners);
      const top = b.y + 1 + D.pad[0];
      const rowH = Math.max(icon, S * scale * LH);
      iconAt(g, item.icon, b.x + 1 + D.pad[1], top + (rowH - icon) / 2, icon, item.on ? acc(1) : ink(1));
      textAt(item.label, b.x + 1 + D.pad[1] + icon + D.gap[1], top + rowH / 2, font(scale), ink(1));
      const at2 = item.slider ? Math.max(0, Math.min(1, item.slider.value() / Math.max(1, item.slider.max()))) : 0;
      const words = item.slider?.text?.() ?? "";
      const tf = font(scale, D.time, 400, true);
      g.font = tf;
      const tw = g.measureText(words).width;
      const left = b.x + 1 + D.pad[1];
      const wide = b.w - 2 - 2 * D.pad[1] - tw - D.gap[1];
      const ty = top + rowH + D.gap[0] + D.bar / 2;
      box(left, ty - 2, wide, 4, 2);
      g.fillStyle = ink(0.2);
      g.fill();
      box(left, ty - 2, Math.max(4, wide * at2), 4, 2);
      g.fillStyle = acc(1);
      g.fill();
      g.beginPath();
      g.arc(left + wide * at2, ty, hot ? 9 : 7, 0, Math.PI * 2);
      g.fill();
      textAt(words, left + wide + D.gap[1], ty, tf, ink(D.timeInk));
      return;
    }
    case "swatch": {
      const W2 = SHEET_LOOK.swatch;
      const item = b.item;
      if (o.hollow === b.id) return;
      const color = item.color || "#888888";
      const ax = b.x + (W2.width - W2.arch[0]) / 2;
      const ay = b.y - (hot ? 2 : 0);
      const fill = g.createLinearGradient(0, ay, 0, ay + W2.arch[1]);
      fill.addColorStop(0, color);
      fill.addColorStop(1, `${color}4d`);
      box(ax, ay, W2.arch[0], W2.arch[1], [W2.corners[0], W2.corners[0], W2.corners[1], W2.corners[1]]);
      g.fillStyle = fill;
      g.fill();
      g.strokeStyle = color;
      g.lineWidth = 1;
      if (item.on) {
        g.save();
        g.shadowColor = color;
        g.shadowBlur = 16 * o.scale;
        g.stroke();
        g.restore();
      } else g.stroke();
      if (hot) lightAimed(g, box, ink, { x: ax, y: ay, w: W2.arch[0], h: W2.arch[1] }, [W2.corners[0], W2.corners[0], W2.corners[1], W2.corners[1]], 0);
      g.fillStyle = item.on ? color : ink(W2.sillInk);
      g.fillRect(b.x + (W2.width - W2.sill[0]) / 2, b.y + W2.arch[1] + W2.gap + W2.sillAt, W2.sill[0], W2.sill[1]);
      g.textAlign = "center";
      textAt(item.label, b.x + W2.width / 2, b.y + W2.arch[1] + W2.gap + Math.max(0, W2.sill[1] + W2.sillAt) + W2.gap, font(scale, W2.text), item.on ? ink(1) : ink(W2.ink), false);
      g.textAlign = "left";
      return;
    }
    case "tile": {
      const T = SHEET_LOOK.tile;
      const item = b.item;
      if (o.hollow === b.id) return slot(b.h, [T.corners[0], T.corners[0], T.corners[1], T.corners[1]]);
      box(b.x, b.y, b.w, b.h, [T.corners[0], T.corners[0], T.corners[1], T.corners[1]]);
      if (item.faint) g.fillStyle = ink(R.fill);
      else {
        const glow = g.createRadialGradient(b.x + b.w / 2, b.y + b.h, 0, b.x + b.w / 2, b.y + b.h, b.w * 1.2);
        glow.addColorStop(0, acc(T.glow));
        glow.addColorStop(0.7, ink(R.fill));
        g.fillStyle = glow;
      }
      g.fill();
      g.setLineDash(item.faint ? [5, 4] : []);
      g.lineWidth = item.on ? 2 : 1;
      g.strokeStyle = item.on ? acc(1) : ink(R.edge);
      g.stroke();
      g.setLineDash([]);
      g.lineWidth = 1;
      if (hot) lightAimed(g, box, ink, b, [T.corners[0], T.corners[0], T.corners[1], T.corners[1]]);
      const pic = b.w - 2 - 2 * T.pad[1];
      const px = b.x + 1 + T.pad[1];
      const py = b.y + 1 + T.pad[0];
      const shown = o.picture?.(item.id) ?? item.picture?.() ?? null;
      if (shown) {
        g.save();
        if (item.faint) {
          g.globalAlpha = 0.5;
          g.filter = "grayscale(1)";
        }
        g.drawImage(shown, px, py, pic, pic);
        g.restore();
      } else {
        g.textAlign = "center";
        textAt([...item.short][0]?.toUpperCase() ?? "", px + pic / 2, py + pic / 2, font(scale, T.letter, 700), ink(0.35));
        g.textAlign = "left";
      }
      const natural = 2 + T.pad[0] + T.pad[2] + pic + T.gap + (b.lines?.length ?? 0) * T.text * S * scale * T.line;
      const extra = Math.max(0, b.h - natural);
      g.textAlign = "center";
      (b.lines ?? []).forEach((line, i) => textAt(line, b.x + b.w / 2, py + pic + extra + T.gap + i * T.text * S * scale * T.line, font(scale, T.text), item.faint ? ink(0.55) : ink(T.ink), false));
      g.textAlign = "left";
      if (item.mark) {
        const M = T.mark;
        const mx = b.x + b.w - 1 - M.inset - M.size;
        const my = b.y + 1 + M.inset;
        box(mx, my, M.size, M.size, M.corners);
        g.fillStyle = glass(M.glass);
        g.fill();
        g.strokeStyle = acc(M.edge);
        g.stroke();
        iconAt(g, item.mark, mx + (M.size - M.icon) / 2, my + (M.size - M.icon) / 2, M.icon, acc(1));
      }
      return;
    }
    case "from":
      textAt(b.lines?.[0] ?? "", b.x + SHEET_LOOK.from.padX, b.y + SHEET_LOOK.from.top, font(scale, SHEET_LOOK.from.text, 650), ink(SHEET_LOOK.from.ink), false);
      return;
    case "card":
      return drawCard(g, view, b, o, p);
    case "swatches":
    case "tiles":
      return;
    default:
      return;
  }
}
function drawCard(g, view, b, o, p) {
  const { acc, ink, glass, box, textAt, scale } = p;
  const C = SHEET_LOOK.card;
  const card = b.card;
  if (!card) return;
  box(b.x, b.y, b.w, b.h, [C.corners[0], C.corners[0], C.corners[1], C.corners[1]]);
  g.fillStyle = acc(C.fill);
  g.fill();
  g.strokeStyle = acc(C.edge);
  g.stroke();
  const left = b.x + 1 + C.pad;
  const top = b.y + 1 + C.pad;
  let words = left + C.face + C.gap[1];
  if (card.draw) {
    const face = b.h - 2 - 2 * C.pad;
    const size = Math.min(face, C.thing);
    box(left, top, size, size, 14);
    const glow = g.createRadialGradient(left + size / 2, top + size * 0.92, 0, left + size / 2, top + size * 0.92, size * 0.7);
    glow.addColorStop(0, acc(0.3));
    glow.addColorStop(1, ink(0.05));
    g.fillStyle = glow;
    g.fill();
    const shown = o.picture?.("card") ?? card.draw();
    if (shown) g.drawImage(shown, left + 8, top + 8, size - 16, size - 16);
    words = left + size + 14;
  } else if (card.sign) {
    const edge = signEdge(card.sign, p);
    g.beginPath();
    g.arc(left + C.face / 2, top + C.face / 2, C.face / 2, 0, Math.PI * 2);
    g.fillStyle = edge(0.16);
    g.fill();
    const size = C.face * 0.62;
    const [sx, sy] = [left + (C.face - size) / 2, top + (C.face - size) / 2];
    if (card.sign === "ask") iconAt(g, "key", sx, sy, size, edge(1));
    else drawSign(g, card.sign, null, sx, sy, size, { ink, edge, glass, textAt, scale: scale * 1.4 });
  } else {
    g.beginPath();
    g.arc(left + C.face / 2, top + C.face / 2, C.face / 2, 0, Math.PI * 2);
    g.fillStyle = card.color || ink(0.2);
    g.fill();
    const face = o.picture?.("card") ?? card.face ?? null;
    if (face) {
      g.save();
      g.clip();
      g.drawImage(face, left, top, C.face, C.face);
      g.restore();
    } else {
      g.textAlign = "center";
      textAt([...card.title][0]?.toUpperCase() ?? "", left + C.face / 2, top + C.face / 2, font(scale, 1.5, 700), glass(1));
      g.textAlign = "left";
    }
  }
  const head = C.title * S * scale * LH;
  const keylineH = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
  const over = card.draw ? 0 : Math.max(0, C.face - (head + C.gap[0] + keylineH)) / 2;
  const tf = font(scale, C.title, 650);
  g.font = tf;
  const tw = g.measureText(card.title).width;
  const nameMid = top + (head + over) / 2;
  textAt(card.title, words, nameMid, tf, ink(1));
  if (card.tag) {
    const f = font(scale, C.tag);
    g.font = f;
    const w = g.measureText(card.tag).width + 16;
    const h = C.tag * S * scale * LH + 2;
    box(words + tw + 8, nameMid - h / 2, w, h, h / 2);
    g.strokeStyle = card.proven ? acc(0.8) : ink(0.3);
    g.stroke();
    textAt(card.tag, words + tw + 16, nameMid, f, card.proven ? acc(1) : ink(0.75));
  }
  const subMid = card.draw ? top + head + 5 + keylineH / 2 : top + head + over + C.gap[0] + (keylineH + over) / 2;
  textAt(card.sub, words, subMid, font(scale, C.keyline, card.copy ? 400 : 500, !!card.copy), ink(0.7));
  const lines = b.lines ?? [];
  if (lines.length) {
    const keyline = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
    const qy = card.draw ? top + head + 5 + keyline + 5 + 3 : top + Math.max(C.face, head + C.gap[0] + keyline) + C.gap[0] + C.quote;
    const qx = card.draw ? words : left;
    g.fillStyle = acc(0.6);
    g.fillRect(qx, qy, 2, lines.length * S * scale * LH + 2);
    lines.forEach((line, i) => textAt(line, qx + 12, qy + 1 + i * S * scale * LH, font(scale), ink(0.95), false));
  }
}
function drawBar(g, view, L, o) {
  const C0 = useSkin(view, "bar");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const Wn = rgb(C0.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners(r));
  };
  const B = SHEET_LOOK.bar;
  const K = SHEET_LOOK.key;
  g.setTransform(k, 0, 0, k, -(o.part?.x ?? 0) * k, -(o.part?.y ?? 0) * k);
  g.clearRect(0, 0, L.width, L.height);
  box(0, 0, L.width, L.height, [B.corners[0], B.corners[0], B.corners[1], B.corners[1]]);
  g.fillStyle = `rgba(${Gl}, ${groundOf(o)})`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  if (L.theirs !== null) {
    g.fillStyle = ink(B.theirs);
    g.fillRect(L.theirs, B.pad[0] + 2, 1, L.height - B.pad[0] - B.pad[2] - 10);
  }
  const icon = SHEET_LOOK.text.icon * S * scale;
  for (const key of L.keys) {
    if (o.hollow === key.id || !inPart(o, key)) continue;
    const pin = key.id.startsWith("tab:");
    const item = key.item;
    g.globalAlpha = item?.faint ? FAINT_KEY : 1;
    const on = pin ? o.open === key.id.slice(4) : item?.on === true;
    const hot = o.hot === key.id;
    const primary = item?.tone === "primary";
    const warn = item?.tone === "warn";
    const ax = key.x + (key.w - K.arch[0]) / 2;
    const ay = key.y - (hot ? 2 : 0);
    box(ax, ay, K.arch[0], K.arch[1], [K.corners[0], K.corners[0], K.corners[1], K.corners[1]]);
    g.fillStyle = primary ? acc(1) : on ? acc(K.onFill) : warn ? `rgba(${Wn}, 0.08)` : acc(K.fill);
    g.fill();
    g.setLineDash(pin ? [4, 3] : []);
    g.strokeStyle = primary || on ? acc(1) : warn ? `rgba(${Wn}, 0.7)` : acc(K.edge);
    g.stroke();
    g.setLineDash([]);
    if (hot) lightAimed(g, box, ink, { x: ax, y: ay, w: K.arch[0], h: K.arch[1] }, [K.corners[0], K.corners[0], K.corners[1], K.corners[1]]);
    const name = pin ? view.pins.find((p) => `tab:${p.id}` === key.id)?.icon ?? "menu" : item?.icon ?? null;
    iconAt(g, name, ax + (K.arch[0] - icon) / 2, ay + (K.arch[1] - icon) / 2, icon, primary ? `rgba(${Gl}, 1)` : on ? acc(1) : warn ? `rgba(${Wn}, 1)` : ink(1));
    g.fillStyle = on ? acc(1) : ink(hot ? 1 : K.sillInk);
    g.fillRect(key.x + (key.w - K.sill[0]) / 2, key.y + K.arch[1] + K.gap + K.sillAt, K.sill[0], K.sill[1]);
    g.textAlign = "center";
    g.textBaseline = "top";
    g.font = font(scale, K.name);
    g.fillStyle = ink(K.ink);
    (key.lines ?? []).forEach((line, i) => g.fillText(line, key.x + key.w / 2, key.y + K.arch[1] + K.gap + Math.max(0, K.sill[1] + K.sillAt) + K.gap + i * K.name * S * scale * K.line));
    g.textAlign = "left";
    const num = item?.key ?? view.pins.find((p) => `tab:${p.id}` === key.id)?.key ?? "";
    if (num) {
      const f = font(scale, 0.82, 400, true);
      g.font = f;
      const nw = Math.max(1.6 * 0.82 * S * scale, g.measureText(num).width + 10);
      box(key.x + key.w + 2 - nw, key.y - 6, nw, 18, [5, 5, 5, 5]);
      g.fillStyle = `rgba(${Gl}, 1)`;
      g.fill();
      g.strokeStyle = ink(0.3);
      g.stroke();
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = ink(0.85);
      g.fillText(num, key.x + key.w + 2 - nw / 2, key.y + 3 + 0.5);
      g.textAlign = "left";
    }
  }
  g.globalAlpha = 1;
}
function createMenuDrawing(controls, opts = {}) {
  const sheet = document.createElement("canvas");
  const bar = document.createElement("canvas");
  const gs = sheet.getContext("2d");
  const gb = bar.getContext("2d");
  const measureG = document.createElement("canvas").getContext("2d");
  const hold = createListHold();
  let waitsFor = "[]";
  let contentWas = 0;
  let nowPressed = false;
  const measure = (text, f) => {
    measureG.font = f;
    return measureG.measureText(text).width;
  };
  const k = opts.scale ?? 2;
  let sheetDrawn = "";
  let barDrawn = "";
  let sheetLayout = null;
  let shownTab = "";
  let barLayout = null;
  let says = "";
  let saysUntil = 0;
  let saysRest = "";
  let saysOpened = false;
  controls.onSay((text, rest) => {
    says = String(text ?? "");
    saysRest = String(rest ?? "").trim();
    saysOpened = false;
    saysUntil = performance.now() + sayStays(sayWhole(says, saysRest));
  });
  controls.onUnsay?.((text) => {
    if (text === says) saysUntil = 0;
  });
  controls.onSignal((name) => {
    if (name !== "said:more" || !saysRest || saysOpened || !saidNow()) return;
    saysOpened = true;
    saysUntil = performance.now() + sayStays(sayWhole(says, saysRest));
  });
  const saidNow = () => says && performance.now() < saysUntil ? saysOpened ? sayWhole(says, saysRest) : says : "";
  const saysMore = () => !!saysRest && !saysOpened && !!saidNow();
  const d = {
    sheet,
    bar,
    section: "",
    aimed: null,
    hollow: null,
    writing: null,
    barAimed: null,
    barHollow: null,
    rowsScroll: 0,
    tabsScroll: 0,
    get sheetLayout() {
      return sheetLayout;
    },
    get barLayout() {
      return barLayout;
    },
    paint() {
      if (opts.shown && !opts.shown()) return false;
      const view = headsetBar(controls.view());
      if (!view.sections.some((s) => s.id === d.section)) d.section = view.sections[0]?.id ?? "";
      const slid = (s) => ({ ...s, items: s.items.map((i) => i.slider ? { ...i, at: [i.slider.value(), i.slider.max(), i.slider.text?.() ?? ""] } : i.progress === null ? { ...i, at: litProgress(null, view.theme.motion).from } : i) });
      const now = saidNow();
      const section = view.sections.find((s) => s.id === d.section);
      const w = d.writing;
      const local = !w && opts.workspace && section && !section.world ? opts.localPanel?.(section.id) : void 0;
      const desk = local ?? (!w && opts.workspace && section?.world && view.theme.scale <= 1 ? section.workspace?.() : void 0);
      const [hot, hollow] = opts.aimedApart && !(desk && section) ? [null, null] : [d.aimed, d.hollow];
      const [barHot, barHollow] = opts.aimedApart ? [null, null] : [d.barAimed, d.barHollow];
      const look = { aimed: hot, hollow, rows: d.rowsScroll, tabs: d.tabsScroll, section: d.section };
      const sig = JSON.stringify([desk?.key, view.title, view.theme, view.looks, view.pins, view.pinsFull, (desk && section ? [section] : view.sections).map(slid), look, desk ? null : now, w && [w.id, w.does, w.layer, w.pad, w.shift, w.byHand, w.lines, w.listening, w.deaf, w.paste, w.system, !!w.says, writingTall(measure, view, (opts.width ?? SHEET_LOOK.sheet.wide) - 2 - 2 * SHEET_LOOK.rows.pad - 2 - 2 * SHEET_LOOK.field.pad[1], w)]]);
      let drew = false;
      if (sig !== sheetDrawn) {
        sheetDrawn = sig;
        if (desk && section) {
          const { width, height } = desk;
          const ratio = Math.min(k, 1536 / width, 1536 / height);
          const w2 = Math.round(width * ratio), h = Math.round(height * ratio);
          if (sheet.width !== w2) sheet.width = w2;
          if (sheet.height !== h) sheet.height = h;
          gs.save();
          gs.setTransform(w2 / width, 0, 0, h / height, 0, 0);
          gs.clearRect(0, 0, width, height);
          useSkin(view, "console");
          const out = desk.draw(gs, section, d.aimed, d.rowsScroll, (box2, text) => sliderTrack(box2, text, measure, view.theme.scale || 1));
          gs.restore();
          const items = new Map(section.items.map((i) => ["act:" + i.id, i]));
          const box = (b) => {
            const item = items.get(b.id);
            return { ...b, item, kind: item?.kind ?? "tab", lines: b.label ? [b.label] : [] };
          };
          const fixed = out.fixed.map(box);
          const blank = { id: "", kind: "line", x: 0, y: 0, w: 0, h: 0 };
          sheetLayout = {
            workspace: true,
            ...local && { local },
            workspacePanels: out.panels,
            width,
            height,
            section,
            tabs: fixed,
            tabsScroll: 0,
            more: { left: false, right: false },
            rowsAt: out.viewport,
            rowsContent: out.content,
            rows: out.rows.map(box),
            note: null,
            said: null,
            says: blank,
            pin: null,
            close: fixed.find((b) => b.id === "close") ?? blank
          };
          d.rowsScroll = Math.max(0, Math.min(d.rowsScroll, out.content - out.viewport.h));
          shownTab = d.section;
        } else {
          const lay = (bring) => laySheet(view, d.section, { measure, width: opts.width ?? SHEET_LOOK.sheet.wide, most: opts.most ?? SHEET_LOOK.sheet.tall.desk, title: view.title, tabsScroll: d.tabsScroll, bring, ...w ? { writing: w } : {}, ...now ? { says: now, ...saysMore() ? { saysMore: true } : {} } : {} });
          const stood = shownTab === d.section && sheetLayout && !sheetLayout.workspace ? openTabStands(sheetLayout) : null;
          sheetLayout = lay(d.section !== shownTab);
          const stands = openTabStands(sheetLayout);
          if (stands && tabMovedAway(stood, stands)) sheetLayout = lay(true);
          const waits = JSON.stringify((section?.items ?? []).flatMap((i) => i.now ? [i.id, i.now.is] : []));
          if (waits !== waitsFor && d.section === shownTab && !nowPressed && Math.abs(sheetLayout.rowsContent - contentWas) > 1) hold.moved();
          if (waits !== waitsFor) nowPressed = false;
          waitsFor = waits;
          contentWas = sheetLayout.rowsContent;
          shownTab = d.section;
          d.tabsScroll = sheetLayout.tabsScroll;
          if (sheetLayout.writing) d.rowsScroll = sheetLayout.rowsContent - sheetLayout.rowsAt.h;
          sheet.width = Math.round(sheetLayout.width * k);
          sheet.height = Math.round(sheetLayout.height * k);
          drawSheet(gs, view, sheetLayout, { scale: k, glass: opts.glass ?? 0.95, hot, hollow, rowsScroll: d.rowsScroll, ...w ? { writing: w } : {} });
        }
        opts.painted?.("sheet");
        drew = true;
      }
      const barSig = JSON.stringify([view.theme, view.looks, view.hotbar, view.pins, d.section, barHot, barHollow]);
      if (barSig !== barDrawn) {
        barDrawn = barSig;
        barLayout = layBar(view, { measure });
        bar.width = Math.max(1, Math.round(barLayout.width * k));
        bar.height = Math.max(1, Math.round(barLayout.height * k));
        drawBar(gb, view, barLayout, { scale: k, glass: opts.glass ?? 0.95, hot: barHot, hollow: barHollow, open: d.section });
        opts.painted?.("bar");
        drew = true;
      }
      return drew;
    },
    again() {
      sheetDrawn = "";
      barDrawn = "";
    },
    openOn(section) {
      d.section = section;
      d.rowsScroll = d.tabsScroll = 0;
      shownTab = "";
    },
    sheetAt(x, y) {
      const L = sheetLayout;
      if (!L) return null;
      const within = (b, dx = 0, dy = 0) => x >= b.x - dx && x < b.x - dx + b.w && y >= b.y - dy && y < b.y - dy + b.h;
      for (const side of ["left", "right"]) {
        const M = SHEET_LOOK.tabs.more;
        if (L.more[side] && y < (L.tabs[0]?.y ?? 0) + (L.tabs[0]?.h ?? 0) && (side === "left" ? x < 1 + M.width : x >= L.width - 1 - M.width)) return `tabs-${side}`;
      }
      const band = tabsBand(L);
      for (const t of L.tabs) if (within(t, L.tabsScroll) && (L.local || wholeTabShown(t, L.tabsScroll, band))) return t.id;
      if (L.rowsAt && y >= L.rowsAt.y + 1 && y < L.rowsAt.y + L.rowsAt.h) {
        const scroll = Math.max(0, Math.min(d.rowsScroll, L.rowsContent - L.rowsAt.h));
        for (const b of L.rows) if (takesPress(b) && within(b, 0, scroll)) return b.id;
        return null;
      }
      for (const b of [L.pin, L.close]) if (b && within(b)) return b.id;
      if (L.says.id === "says-more" && within(L.says)) return L.says.id;
      return null;
    },
    get held() {
      return hold.held;
    },
    pressedNow() {
      nowPressed = true;
    },
    barAt(x, y) {
      for (const key of barLayout?.keys ?? []) if (x >= key.x && x < key.x + key.w && y >= key.y - 6 && y < key.y + key.h) return key.id;
      return null;
    }
  };
  return d;
}
function layAsk(view, o) {
  useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const pad = 1 + SHEET_LOOK.rows.pad;
  const x = pad + SHEET_LOOK.field.pad[1];
  const w = o.width - 2 * x;
  const { says: _said, ...quiet } = o.writing;
  const beside = writingButtons(o.measure, scale, x, 0, w, quiet).reduce((n, b) => Math.min(n, b.x), x + w) - x - SHEET_LOOK.rows.gap;
  const label = o.measure(o.title, font(scale)) <= beside ? o.title : "";
  const title = label ? [] : wrapWords(o.measure, o.title, font(scale, 1, 600), w).slice(0, 3);
  const y = pad + 4 + (title.length ? title.length * S * scale * LH + 4 : 0);
  const h = SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap + writingBox(o.measure, scale, w, o.writing).h;
  const top = y + h + SHEET_LOOK.rows.pad;
  const { keys, height } = layKeys(o.width, top, o.writing);
  return { width: o.width, height: Math.ceil(top + height + 1), title, label, writing: writingPlaces(o.measure, scale, keys, { x, y, w, h }, x, y, w, o.writing) };
}
function drawAsk(g, view, L, o) {
  const C0 = useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const [A, I, Gl, Wn] = [C0.accent, C0.ink, C0.glass, C0.warn].map(rgb);
  const p = {
    acc: (a) => `rgba(${A}, ${a})`,
    ink: (a) => `rgba(${I}, ${a})`,
    glass: (a) => `rgba(${Gl}, ${a})`,
    warn: (a) => `rgba(${Wn}, ${a})`,
    scale,
    box(x, y, w, h, r) {
      g.beginPath();
      g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners(r));
    },
    textAt(words, x, y, f, color, middle = true) {
      g.font = f;
      g.fillStyle = color;
      g.textBaseline = middle ? "middle" : "top";
      g.fillText(words, x, y);
    }
  };
  g.setTransform(o.scale, 0, 0, o.scale, -(o.part?.x ?? 0) * o.scale, -(o.part?.y ?? 0) * o.scale);
  g.clearRect(0, 0, L.width, L.height);
  g.textAlign = "left";
  p.box(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners);
  g.fillStyle = p.glass(groundOf(o));
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = p.acc(SHEET_LOOK.glass.edge);
  g.stroke();
  const { field } = L.writing;
  L.title.forEach((line, i) => p.textAt(line, field.x, field.y - 4 - (L.title.length - i - 0.5) * S * scale * LH, font(scale, 1, 600), p.ink(1)));
  drawWriting(g, L.label, o.writing, p, field.x, field.y, field.w);
  drawKeys(g, L.writing, o, p, L.width);
}
var keyRound = (view) => (useSkin(view, "console"), SHEET_LOOK.keys.corners * skinNow.roundness);
var CHAT_LOOK = { width: 340, header: { pad: [9, 8, 8, 14], tab: 30, gap: 8 }, list: { pad: [10, 14], gap: 7 }, form: { pad: 8, gap: 6, box: 16 * 1.35 + 16 + 2 }, corners: [14, 6, 6, 14], edge: 2 };
var ago = (at2) => {
  if (!Number.isFinite(at2) || at2 <= 0) return "";
  const s = Math.max(0, Date.now() / 1e3 - at2);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};
function wrapRuns(m, text, f, first, width, urls) {
  const words = [[]];
  for (const p of chatParts(text)) {
    const link = p.link !== void 0 ? urls.push(p.link) - 1 : void 0;
    p.text.split(/( +)/).forEach((bit, i) => {
      if (i % 2) words.push([]);
      else if (bit) words.at(-1).push(link !== void 0 ? { text: bit, link } : { text: bit });
    });
  }
  const rows = [];
  let row = [];
  const said = (runs) => runs.map((r) => r.text).join("");
  const room = () => rows.length ? width : first;
  for (const word of words.filter((w) => w.length)) {
    const tried = row.length ? [...row, { text: " " }, ...word] : word;
    if (m(said(tried), f) <= room() + 0.01) row = tried;
    else {
      if (row.length) rows.push(row);
      row = [];
      if (m(said(word), f) <= room() + 0.01) row = [...word];
      else
        for (const run of word)
          for (const ch of [...run.text]) {
            const last = row.at(-1);
            const next = last && last.link === run.link ? [...row.slice(0, -1), { ...last, text: last.text + ch }] : [...row, { ...run, text: ch }];
            if (row.length && m(said(next), f) > room() + 0.01) {
              rows.push(row);
              row = [{ ...run, text: ch }];
            } else row = next;
          }
    }
  }
  if (row.length || !rows.length) rows.push(row);
  return rows;
}
function chatSides(view) {
  return ["room", "letters", "feed"].filter((s) => s === "room" ? view.chat.ready : s === "feed" ? view.feed.ready : view.letters.ready);
}
function layChat(view, side, o) {
  useSkin(view, "panels");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const m = o.measure;
  const C = CHAT_LOOK;
  const width = o.width ?? C.width;
  const H = C.header;
  const headH = H.pad[0] + H.tab + H.pad[2] + 1;
  const sides = chatSides(view);
  const tabs = [];
  const bold = font(scale, 1, 650);
  const names = { room: view.chat.unread && side !== "room" ? `Room chat: ${view.chat.unread} new` : "Room chat", letters: view.letters.title, feed: "My public feed" };
  let tx = 1 + H.pad[3];
  const close = { id: "chat-close", kind: "close", x: width - 2 - H.pad[1] - 30, y: H.pad[0], w: 30, h: 30 };
  const fitted = (words, f, room) => {
    if (m(words, f) <= room) return words;
    const chars = [...words];
    let lo = 0, hi = chars.length;
    while (lo < hi) {
      const n = Math.ceil((lo + hi) / 2);
      if (m(chars.slice(0, n).join("") + "\u2026", f) <= room) lo = n;
      else hi = n - 1;
    }
    return chars.slice(0, lo).join("").trimEnd() + "\u2026";
  };
  const title = fitted(
    side === "feed" ? view.feed.title : side === "letters" ? view.letters.title : view.chat.title,
    bold,
    close.x - tx - 4
  );
  if (sides.length > 1) {
    const widths = sides.map((s) => 20 + m(names[s], bold));
    let room = close.x - tx - 4 * sides.length;
    const shortest = widths.map((_, i) => i).sort((a, b) => widths[a] - widths[b]);
    shortest.forEach((i, n) => {
      widths[i] = Math.min(widths[i], room / (sides.length - n));
      room -= widths[i];
    });
    sides.forEach((s, i) => {
      const w = widths[i];
      tabs.push({ id: `chat-tab:${s}`, kind: "tab", x: tx, y: H.pad[0], w, h: H.tab, lines: [fitted(names[s], bold, w - 20)] });
      tx += w + 4;
    });
  }
  const inner = width - 2 - 2 * C.list.pad[1];
  const small = font(scale, 0.9);
  const lead = side !== "room" ? wrapWords(m, side === "feed" ? view.feed.lead : view.letters.lead, small, width - 2 - 28).filter(Boolean) : [];
  const saidText = side === "feed" ? view.feed.said : side === "letters" ? view.letters.said : "";
  const said = saidText ? wrapWords(m, saidText, small, width - 2 - 24) : [];
  const leadH = lead.length ? 8 + lead.length * 0.9 * S * scale * LH : 0;
  const saidH = said.length ? said.length * 0.9 * S * scale * LH + 8 : 0;
  const typed = o.writing ? writingBox(m, scale, width - 2 - 2 * C.form.pad, o.writing) : null;
  const keysH = o.writing ? layKeys(width, 0, o.writing).height : 0;
  const formH = 2 * C.form.pad + (typed ? SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap + typed.h : C.form.box) + 1;
  const feed = side === "feed";
  const suggestion = side === "letters" ? view.letters.suggestion : "";
  const sendWords = feed ? "Send out a post" : suggestion ? "Send it" : "Send";
  const sendW = 26 + m(sendWords, font(scale, 1, feed ? 650 : 500)) + 2;
  const formY = feed && !typed ? headH + leadH : o.height - 1 - formH - keysH;
  const writeW = width - 2 - 2 * C.form.pad - C.form.gap - sendW;
  const placeholder = feed ? "Write a post" : suggestion ? suggestion.replace(/\s+/g, " ") : side === "letters" ? `Write to ${view.letters.with}, privately` : "Write to the room";
  const writeLabel = fitted(placeholder, font(scale, 16 / (S * scale) * scale), writeW - 22);
  const write = {
    id: "chat-write",
    kind: "field",
    x: 1 + C.form.pad,
    y: formY + 1 + C.form.pad,
    w: writeW,
    h: C.form.box,
    lines: [suggestion ? writeLabel : placeholder]
  };
  const send = { id: suggestion ? "chat-suggestion" : "chat-write", kind: "row", x: write.x + write.w + C.form.gap, y: write.y, w: sendW, h: C.form.box, lines: [sendWords] };
  const listTop = feed ? formY + formH + saidH : headH + leadH;
  const listBottom = feed ? o.height - 1 : formY - saidH;
  const LHpx = S * scale * LH;
  const raw = side === "room" ? view.chat.lines.map((l) => ({ who: l.note ? "" : l.who, text: l.text, small: "", mine: l.mine, note: l.note, color: l.color, faint: false })) : side === "feed" ? [...view.feed.posts].map((p) => ({ who: "", text: p.text, small: p.state === "sending" ? "Sending\u2026" : p.state === "failed" ? "Not sent" : p.state === "removing" ? "Taking it back\u2026" : ago(p.at), mine: true, note: false, color: "", faint: p.state !== "out" })) : view.letters.lines.map((l) => ({ who: l.mine ? "" : l.who, text: l.text, small: l.state === "sending" ? "Sending\u2026" : l.state === "failed" ? "Not sent" : ago(l.at), mine: l.mine, note: false, color: "", faint: l.state === "sending" }));
  const urls = [];
  const laid = raw.map((r) => {
    const f = r.note ? font(scale, 0.93) : font(scale);
    const nameW = r.who ? m(r.who, bold) + 0.45 * S * scale : 0;
    if (side === "room" && !r.note && chatParts(r.text).some((p) => p.link)) {
      const parts = wrapRuns(m, r.text, f, inner - nameW, inner, urls);
      const text2 = parts.map((row) => row.map((run) => run.text).join(""));
      const h2 = text2.length * LHpx + (r.small ? 3 + 0.86 * S * scale * LH : 0);
      return { ...r, text: text2, parts, h: h2 };
    }
    const words = wrapWords(m, `${"\u2007".repeat(0)}${r.text}`, f, inner - nameW);
    const rest = words.length > 1 ? wrapWords(m, words.slice(1).join(" "), f, inner) : [];
    const text = words.length ? [words[0], ...rest] : [""];
    const h = text.length * (r.note ? 0.93 : 1) * LHpx + (r.small ? 3 + 0.86 * S * scale * LH : 0) + (feed ? 20 : 0);
    return { ...r, text, h };
  });
  const lines = [];
  const gap = feed ? 0 : C.list.gap;
  if (feed) {
    let y = listTop + 1;
    for (const l of [...laid].reverse()) {
      if (y + l.h > listBottom) break;
      lines.push({ ...l, y: y + 10 });
      y += l.h + gap;
    }
  } else {
    let y = listBottom - C.list.pad[0];
    for (const l of [...laid].reverse()) {
      if (y - l.h < listTop + C.list.pad[0]) break;
      y -= l.h;
      lines.unshift({ ...l, y });
      y -= gap;
    }
  }
  const links = [];
  if (view.chat.follows)
    for (const l of lines) {
      if (!l.parts) continue;
      const f = font(scale);
      l.parts.forEach((row, i) => {
        let x = 1 + C.list.pad[1] + (i === 0 && l.who ? m(l.who, bold) + 0.45 * S * scale : 0);
        for (const run of row) {
          const w = m(run.text, f);
          if (run.link !== void 0) links.push({ box: { id: `chat-link:${links.length}`, kind: "row", x, y: l.y + i * LHpx, w, h: LHpx }, url: urls[run.link] });
          x += w;
        }
      });
    }
  const emptyWords = side === "room" ? "Nobody has written anything yet. What is written here goes to the people in this room, and is kept nowhere." : side === "feed" ? view.feed.loading ? "Finding your posts." : "You haven't sent out a post yet." : "Nothing written yet.";
  const empty = raw.length ? [] : wrapWords(m, emptyWords, font(scale), width - 2 - 28);
  const across = width - 2 - 2 * C.form.pad;
  const writing = o.writing ? writingPlaces(m, scale, layKeys(width, o.height - 1 - keysH, o.writing).keys, { x: write.x, y: write.y, w: across, h: SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap + typed.h }, write.x, write.y, across, o.writing) : void 0;
  return { ...writing ? { writing } : {}, width, height: o.height, side, tabs, title, close, write, writeLabel, send, suggested: !!suggestion, lead, said, lines, links, empty };
}
function drawChat(g, view, L, o) {
  const C0 = useSkin(view, "panels");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const C = CHAT_LOOK;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners(r));
  };
  const text = (words, x, y, f, color) => {
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = "top";
    g.fillText(words, x, y);
  };
  const LHpx = S * scale * LH;
  g.setTransform(k, 0, 0, k, -(o.part?.x ?? 0) * k, -(o.part?.y ?? 0) * k);
  g.clearRect(0, 0, L.width, L.height);
  box(0, 0, L.width, L.height, o.writing ? SHEET_LOOK.sheet.corners : C.corners);
  g.fillStyle = `rgba(${Gl}, ${groundOf(o)})`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  g.fillStyle = acc(o.writing ? 0 : 1);
  g.fillRect(L.width - C.edge, C.corners[1], C.edge, L.height - C.corners[1] - C.corners[2]);
  const H = C.header;
  const headH = H.pad[0] + H.tab + H.pad[2];
  const bold = font(scale, 1, 650);
  if (L.tabs.length) {
    for (const t of L.tabs) {
      const on = t.id === `chat-tab:${L.side}`;
      if (o.hot === t.id) lightAimed(g, box, ink, t, [8, 8, 0, 0]);
      if (on) {
        g.fillStyle = acc(1);
        g.fillRect(t.x, t.y + t.h - 2, t.w, 2);
      }
      g.textBaseline = "middle";
      g.font = bold;
      g.fillStyle = on ? ink(1) : ink(0.75);
      g.fillText(t.lines?.[0] ?? "", t.x + 10, t.y + t.h / 2);
    }
  } else {
    g.textBaseline = "middle";
    g.font = bold;
    g.fillStyle = ink(1);
    g.fillText(L.title, 1 + H.pad[3], H.pad[0] + H.tab / 2);
  }
  if (o.hot === L.close.id) lightAimed(g, box, ink, L.close, 8);
  iconAt(g, "close", L.close.x + (30 - 1.2 * S * scale) / 2, L.close.y + (30 - 1.2 * S * scale) / 2, 1.2 * S * scale, o.hot === L.close.id ? ink(1) : ink(0.7));
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  g.fillRect(1, headH, L.width - 2, 1);
  const small = font(scale, 0.9);
  L.lead.forEach((line, i) => text(line, 1 + 14, headH + 1 + 8 + i * 0.9 * LHpx, small, ink(0.7)));
  if (L.writing && o.writing) {
    const middle = (words, x, y, f, color, mid = true) => {
      g.font = f;
      g.fillStyle = color;
      g.textBaseline = mid ? "middle" : "top";
      g.fillText(words, x, y);
    };
    const glass = (a) => `rgba(${Gl}, ${a})`;
    const p = { acc, ink, glass, warn: acc, box, textAt: middle, scale };
    drawWriting(g, L.write.lines?.[0] ?? "", o.writing, p, L.write.x, L.write.y, L.width - 2 - 2 * C.form.pad);
    drawKeys(g, L.writing, o, p, L.width);
  } else {
    box(L.write.x, L.write.y, L.write.w, L.write.h, 9);
    g.fillStyle = ink(0.07);
    g.fill();
    g.strokeStyle = ink(0.22);
    g.stroke();
    if (o.hot === L.write.id) lightAimed(g, box, ink, L.write, 9);
    g.textBaseline = "middle";
    g.font = font(scale, 16 / (S * scale) * scale);
    g.fillStyle = ink(0.5);
    g.fillText(L.writeLabel, L.write.x + 11, L.write.y + L.write.h / 2, L.write.w - 22);
    box(L.send.x, L.send.y, L.send.w, L.send.h, 9);
    g.fillStyle = acc(0.18);
    g.fill();
    g.strokeStyle = acc(0.7);
    g.stroke();
    if (o.hot === L.send.id) lightAimed(g, box, ink, L.send, 9);
    g.font = font(scale, 1, L.side === "feed" ? 650 : 500);
    g.fillStyle = ink(1);
    g.fillText(L.send.lines?.[0] ?? "", L.send.x + 13, L.send.y + L.send.h / 2);
  }
  const formTop = L.write.y - 1 - C.form.pad;
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  if (L.side === "feed") g.fillRect(1, L.write.y + L.write.h + C.form.pad, L.width - 2, 1);
  else g.fillRect(1, formTop, L.width - 2, 1);
  const saidTop = L.side === "feed" ? L.write.y + L.write.h + C.form.pad + 1 : formTop - L.said.length * 0.9 * LHpx - 8;
  L.said.forEach((line, i) => text(line, 1 + 12, saidTop + i * 0.9 * LHpx, small, ink(0.7)));
  const x0 = 1 + C.list.pad[1];
  for (const l of L.lines) {
    g.globalAlpha = l.faint ? 0.65 : 1;
    let y = l.y;
    l.text.forEach((line, i) => {
      let x = x0;
      if (i === 0 && l.who) {
        g.font = bold;
        g.fillStyle = l.mine ? ink(0.62) : l.color || acc(1);
        g.textBaseline = "top";
        g.fillText(l.who, x, y);
        x += g.measureText(l.who).width + 0.45 * S * scale;
      }
      const runs = l.parts?.[i];
      if (runs) {
        g.font = font(scale);
        for (const run of runs) {
          const w = g.measureText(run.text).width;
          if (run.link !== void 0) {
            const hot = L.links.some((k2) => k2.box.id === o.hot && Math.abs(k2.box.x - x) < 0.5 && Math.abs(k2.box.y - y) < 0.5);
            if (hot) {
              box(x - 2, y - 1, w + 4, LHpx, 4);
              g.fillStyle = acc(0.18);
              g.fill();
            }
            text(run.text, x, y, font(scale), acc(1));
            g.fillStyle = acc(0.8);
            g.fillRect(x, y + S * scale * 1.12, w, 1);
          } else text(run.text, x, y, font(scale), ink(1));
          x += w;
        }
      } else text(line, x, y, l.note ? font(scale, 0.93) : font(scale), l.note ? ink(0.6) : ink(1));
      y += (l.note ? 0.93 : 1) * LHpx;
    });
    if (l.small) text(l.small, x0, y + 3, font(scale, 0.86), ink(0.55));
    g.globalAlpha = 1;
    if (L.side === "feed") {
      g.fillStyle = ink(0.12);
      g.fillRect(x0, l.y + (l.text.length * LHpx + (l.small ? 3 + 0.86 * LHpx : 0)) + 10, L.width - 2 - 2 * C.list.pad[1], 1);
    }
  }
  if (L.empty.length) {
    const top = L.side === "feed" ? L.write.y + L.write.h + C.form.pad + 14 : headH + 1 + 14 + L.lead.length * 0.9 * LHpx;
    L.empty.forEach((line, i) => text(line, 1 + 14, top + i * LHpx, font(scale), ink(0.7)));
  }
}
function sliderTrack(b, words, measure, scale) {
  const D = SHEET_LOOK.slide;
  const tw = measure(words, font(scale, D.time, 400, true));
  return { left: b.x + 1 + D.pad[1], wide: b.w - 2 - 2 * D.pad[1] - tw - D.gap[1] };
}
var meansOf = (b) => {
  const words = b.kind === "nowkey" ? b.lines?.[0] : b.item?.label;
  return words ? { means: pressMeans(words) } : {};
};
function sheetPresses(L, rowsScroll) {
  const out = [];
  const plain = (id) => ["close", "pin", "tabs-left", "tabs-right"].includes(id) || id.startsWith("tab:");
  const careful = (b) => b.careful ?? (b.item ? carefulRow(b.item) : !!L.workspace && !plain(b.id));
  const add = (b) => {
    if (b && b.w > 0 && b.h > 0) out.push({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h, ...careful(b) ? { careful: true } : {}, ...b.off ? { off: true } : {}, ...meansOf(b) });
  };
  for (const t of L.tabs) add(L.local ? { ...t, x: t.x - L.tabsScroll } : boxAt(L, t.id, rowsScroll));
  for (const id of ["tabs-left", "tabs-right"]) add(boxAt(L, id, rowsScroll));
  if (L.rowsAt) {
    const [top, foot] = [L.rowsAt.y + 1, L.rowsAt.y + L.rowsAt.h];
    const scroll = Math.max(0, Math.min(rowsScroll, L.rowsContent - L.rowsAt.h));
    for (const b of L.rows) {
      if (!takesPress(b)) continue;
      const y = Math.max(top, b.y - scroll);
      const h = Math.min(foot, b.y - scroll + b.h) - y;
      if (h > 0) add({ ...b, y, h });
    }
  }
  add(L.pin);
  add(L.close);
  if (L.says.id === "says-more") add(L.says);
  return out;
}
var barPresses = (B) => B.keys.map((k) => ({ id: k.id, x: k.x, y: k.y - 6, w: k.w, h: k.h + 6, ...carefulRow(k.item) ? { careful: true } : {}, ...meansOf(k) }));
var chatPresses = (L) => {
  const links = L.links.map((k) => k.box);
  return [...L.tabs, L.close, L.write, L.send, ...links].map((b) => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h, ...b.id === "chat-suggestion" || links.includes(b) ? { careful: true } : {} }));
};
function chatAt(L, x, y) {
  for (const b of [...L.tabs, L.close, L.write, L.send, ...L.links.map((k) => k.box)]) if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b.id;
  return null;
}

// packages/sdk/src/sheet-place.ts
import * as THREE7 from "three";
function canvasTexture(had, canvas) {
  if (had && had.image === canvas && had.userData.w === canvas.width && had.userData.h === canvas.height) {
    had.needsUpdate = true;
    return had;
  }
  had?.dispose();
  const texture = new THREE7.CanvasTexture(canvas);
  texture.colorSpace = THREE7.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.userData = { w: canvas.width, h: canvas.height };
  return texture;
}
function paintOn(mesh, canvas) {
  const material = mesh.material;
  const had = material.map;
  material.map = canvasTexture(had, canvas);
  if (!had) material.needsUpdate = true;
}
function sheetPlaces(mesh) {
  const at2 = [new THREE7.Vector4(), new THREE7.Vector4()];
  const maps = [{ value: null }, { value: null }];
  mesh.material.onBeforeCompile = (shader) => {
    at2.forEach((value, i) => {
      shader.uniforms[`nswpPlaceAt${i}`] = { value };
      shader.uniforms[`nswpPlace${i}`] = maps[i];
    });
    const each = (i) => `
  if (all(greaterThan(vMapUv, nswpPlaceAt${i}.xy)) && all(lessThan(vMapUv, nswpPlaceAt${i}.zw))) {
    vec2 nswpSize = nswpPlaceAt${i}.zw - nswpPlaceAt${i}.xy;
    diffuseColor = vec4(diffuse, opacity) * textureGrad(nswpPlace${i}, (vMapUv - nswpPlaceAt${i}.xy) / nswpSize, nswpDx / nswpSize, nswpDy / nswpSize);
  }`;
    shader.fragmentShader = `uniform vec4 nswpPlaceAt0, nswpPlaceAt1;
uniform sampler2D nswpPlace0, nswpPlace1;
${shader.fragmentShader}`.replace("#include <map_fragment>", `#include <map_fragment>
#ifdef USE_MAP
  vec2 nswpDx = dFdx(vMapUv), nswpDy = dFdy(vMapUv);${each(0)}${each(1)}
#endif`);
  };
  mesh.material.customProgramCacheKey = () => "nswp-sheet-places";
  const place = (i) => ({
    show(canvas, p, of) {
      maps[i].value = canvasTexture(maps[i].value, canvas);
      at2[i].set(p.x / of.width, 1 - (p.y + p.h) / of.height, (p.x + p.w) / of.width, 1 - p.y / of.height);
    },
    clear: () => void at2[i].set(0, 0, 0, 0)
  });
  return [place(0), place(1)];
}

// packages/sdk/src/key-sheet.ts
var pageLook = null;
function setKeyLookOfPage(look) {
  pageLook = look;
}
var KEY_SHEET = {
  /** The flat menu's pixels across, and metres to each: 0.65 m wide. */
  width: 480,
  perPx: 135e-5
};
var KEY_SHEET_SCALE = 2;
function fieldPart(field) {
  const x = Math.floor(field.x * KEY_SHEET_SCALE) / KEY_SHEET_SCALE;
  const y = Math.floor(field.y * KEY_SHEET_SCALE) / KEY_SHEET_SCALE;
  return { x, y, w: Math.ceil(field.w * KEY_SHEET_SCALE) / KEY_SHEET_SCALE, h: Math.ceil(field.h * KEY_SHEET_SCALE) / KEY_SHEET_SCALE };
}
function createKeySheet(o) {
  const plain = { title: "", sections: [], theme: { ...DEFAULT_THEME, accent: o.accent, ink: o.ink } };
  const material = new THREE8.MeshBasicMaterial({ transparent: true, toneMapped: false, depthTest: false, depthWrite: false });
  const mesh = new THREE8.Mesh(new THREE8.PlaneGeometry(1, 1), material);
  mesh.name = "keyboard-sheet";
  mesh.renderOrder = 32;
  mesh.visible = false;
  const [words] = sheetPlaces(mesh);
  const canvas = document.createElement("canvas");
  const small = document.createElement("canvas");
  const pen = document.createElement("canvas").getContext("2d");
  const measure = (text, f) => (pen.font = f, pen.measureText(text).width);
  let L = null;
  let last = null;
  let drawn = "";
  let view = plain;
  const sheet = {
    mesh,
    title: "",
    write(w) {
      last = w;
      mesh.visible = !!w;
      if (!w) return void (drawn = "");
      view = pageLook?.() ?? plain;
      L = layAsk(view, { measure, width: KEY_SHEET.width, title: sheet.title, writing: w });
      const { words: _w, caret: _c, ...rest } = w;
      const sig = JSON.stringify([rest, !!w.says, sheet.title, view.theme, view.looks, L.height]);
      if (sig !== drawn) {
        drawn = sig;
        canvas.width = L.width * KEY_SHEET_SCALE;
        canvas.height = L.height * KEY_SHEET_SCALE;
        drawAsk(canvas.getContext("2d"), view, L, { scale: KEY_SHEET_SCALE, writing: w });
        paintOn(mesh, canvas);
        words.clear();
        const keysTall = L.height - L.writing.keys[0].y;
        mesh.scale.set(L.width * KEY_SHEET.perPx, L.height * KEY_SHEET.perPx, 1);
        mesh.position.set(0, (L.height / 2 - keysTall) * KEY_SHEET.perPx, 0);
        return;
      }
      const part = fieldPart(L.writing.field);
      small.width = part.w * KEY_SHEET_SCALE;
      small.height = part.h * KEY_SHEET_SCALE;
      drawAsk(small.getContext("2d"), view, L, { scale: KEY_SHEET_SCALE, writing: w, part });
      words.show(small, part, L);
    },
    get keys() {
      const at2 = L;
      const w = last;
      if (!at2 || !w) return null;
      return { ...at2.writing, surface: mesh, width: at2.width, height: at2.height, round: keyRound(view), caretAt: (x, y) => caretAt(view, "console", measure, at2.writing.words, w, x, y) };
    },
    dispose() {
      mesh.geometry.dispose();
      material.map?.dispose();
      material.dispose();
    }
  };
  return sheet;
}

// packages/sdk/src/keyboard.ts
var PASTE_SAID = {
  empty: "Nothing to paste: the clipboard is empty.",
  /** The browser refused, and the headset has its own keyboard: handed over to it. */
  toSystem: "This browser keeps its clipboard from the page. Paste with the headset's keyboard, open now.",
  /** The browser refused, and there is no keyboard of the headset's own: `copiedRefused`'s words, for "the words". */
  refused: (inFrame) => copiedRefused("Copy the words", inFrame)
};
var ENDING_SAID = "Working out what you said\u2026 Press again to go on without it.";
var W = 1024;
var SHOW = 300;
var KEYS = 520;
var LIVE_STRIP = 92;
var WIDTH = 0.8;
var WORDS = "words";
var HOLD = { quick: 0.4, waits: 0.45, every: 0.09, wordsAfter: 1.7, wordEvery: 0.24, shown: 0.12 };
var REPEATS = /* @__PURE__ */ new Set(["back", "up", "down", "left", "right", "pgup", "pgdn"]);
var AT_THE_END = /* @__PURE__ */ new Set(["mic", "paste", "system", "clear"]);
var BOARD_KEY = { round: 16, edge: 5 };
function createKeyboard(o) {
  const accent = `#${new THREE9.Color(o.accent ?? 16758364).getHexString()}`;
  const ink = o.textColor ?? "#eef5fb";
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = SHOW + KEYS;
  const g = canvas.getContext("2d");
  const texture = new THREE9.CanvasTexture(canvas);
  texture.colorSpace = THREE9.SRGBColorSpace;
  texture.anisotropy = 8;
  const board = new THREE9.Mesh(new THREE9.PlaneGeometry(WIDTH, WIDTH * canvas.height / W), new THREE9.MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true }));
  board.name = "keyboard";
  const group = new THREE9.Group();
  group.name = "keyboard";
  group.add(board);
  const marks = createKeyMarks();
  group.add(marks.mesh);
  const own = createKeySheet({ accent, ink });
  group.add(own.mesh);
  const front2 = createInFront();
  group.visible = false;
  o.scene.add(group);
  const unread = kitBoard(group);
  let entry = new TextEntry();
  let title = "";
  let keys = [];
  let keptKeys = null;
  let seat = null;
  let laid = null;
  let onWords = { x: 0, y: 0 };
  let unsettled = "";
  let ending = false;
  let leaving = false;
  let unworn = null;
  const over = /* @__PURE__ */ new Map();
  const held = /* @__PURE__ */ new Map();
  const lately = /* @__PURE__ */ new Map();
  let clock = 0;
  let done = null;
  let stale = true;
  let field = null;
  let live = null;
  const voice = o.voice ?? createVoice({ session: o.session });
  let notice = "";
  const say = (message) => {
    notice = message;
    stale = true;
  };
  const canPaste = () => typeof navigator !== "undefined" && typeof navigator.clipboard?.readText === "function";
  const systemOffered = () => !!o.session?.()?.isSystemKeyboardSupported;
  const deaf = () => voice.state === "idle" && !voice.source;
  const lay = () => {
    if (live) keys = placeLiveKeys(live.keys.layer, { mic: true });
    stale = true;
  };
  const surfaceNow = () => laid ? { surface: laid.surface, width: laid.width, height: laid.height, area: keyArea(laid), round: laid.round, edge: SHEET_LOOK.aimed.line } : { surface: board, width: W, height: canvas.height, area: { x: 0, y: SHOW, w: W, h: KEYS }, ...BOARD_KEY };
  const keyArea = (L) => {
    const y = L.keys[0].y - SHEET_LOOK.keys.pad[0];
    return { x: 0, y, w: L.width, h: L.height - y };
  };
  const boxOf2 = (k, { area } = surfaceNow()) => ({ x: area.x + k.x * area.w, y: area.y + k.y * area.h, w: k.width * area.w, h: k.height * area.h });
  const spaced = (text) => {
    const [before, after] = [entry.value.slice(0, entry.caret), entry.value.slice(entry.caret)];
    return `${before && !/\s$/.test(before) ? " " : ""}${text}${after && !/^\s/.test(after) ? " " : ""}`;
  };
  const tellSheet = () => {
    if (!seat) return;
    const more = unsettled ? spaced(unsettled) : "";
    const caret = entry.caret + more.length;
    const byHand = entry.shift !== "off" && !entry.auto;
    seat.sheet.write(
      {
        id: seat.id,
        words: entry.value.slice(0, entry.caret) + more + entry.value.slice(entry.caret),
        caret,
        does: seat.does,
        layer: entry.layer,
        ...entry.pad ? { pad: entry.pad } : {},
        shift: entry.shift !== "off",
        byHand,
        paste: canPaste(),
        system: systemOffered(),
        lines: entry.multiline,
        listening: voice.state === "listening",
        ...deaf() ? { deaf: true } : {},
        ...notice ? { says: notice } : {}
      },
      // The headset gone, the menu goes too: the words still on their way are waited for (`putAway`).
      () => void (leaving || finish(null))
    );
  };
  const write = () => {
    tellSheet();
    if (!seat) return;
    const L = seat.sheet.keys;
    if (!L) {
      if (seat.sheet !== own) sitOnOwn();
      return;
    }
    if (laid && laid.keys === L.keys && laid.buttons === L.buttons) return void (laid = L);
    laid = L;
    const area = keyArea(L);
    keys = [...L.keys, ...L.buttons].map((b) => {
      const id = b.id.slice(3);
      return { id, label: b.lines?.[0] ?? id, kind: kindOfKey(id), w: 1, x: (b.x - area.x) / area.w, y: (b.y - area.y) / area.h, width: b.w / area.w, height: b.h / area.h };
    });
  };
  const sitOnOwn = () => {
    own.title = title;
    seat = { sheet: own, id: "", does: seat?.does ?? "Done" };
    laid = null;
    group.visible = true;
    front2.begin(false);
    front2.update(0, o.camera, group);
    write();
  };
  const paint = () => {
    stale = false;
    if (!live) return write();
    g.clearRect(0, 0, W, canvas.height);
    const top = SHOW - LIVE_STRIP;
    g.fillStyle = "rgba(10, 16, 24, 0.94)";
    g.beginPath();
    g.roundRect(0, top, W, SHOW - 16 - top, 26);
    g.fill();
    g.textBaseline = "top";
    g.fillStyle = accent;
    g.font = "bold 30px system-ui, sans-serif";
    g.fillText(notice || (live.keys.ctrl ? `${title}. Ctrl is on for the next key.` : title), 36, top + 22, W - 72);
    for (const k of keys) {
      const [x, y, w, h] = [k.x * W, SHOW + k.y * KEYS, k.width * W, k.height * KEYS];
      const shift = live.keys.shift;
      const on = k.kind === "shift" && shift !== "off" || k.kind === "ctrl" && live.keys.ctrl || k.kind === "mic" && voice.state !== "idle";
      g.fillStyle = on ? accent : k.kind === "char" || k.kind === "space" ? "#162231" : k.kind === "done" ? "#24384c" : "#0e1722";
      g.beginPath();
      g.roundRect(x, y, w, h, 16);
      g.fill();
      if (k.kind === "shift" && shift === "lock") {
        g.fillStyle = "#04070b";
        g.fillRect(x + w / 2 - 22, y + h - 16, 44, 5);
      }
      g.fillStyle = on ? "#04070b" : ink;
      g.globalAlpha = k.kind === "mic" && deaf() ? 0.4 : 1;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = k.kind === "char" ? "44px system-ui, sans-serif" : "bold 28px system-ui, sans-serif";
      g.fillText(live.keys.label(k), x + w / 2, y + h / 2 + 2, w - 12);
      g.globalAlpha = 1;
      g.textAlign = "left";
    }
    texture.needsUpdate = true;
  };
  const whileWorn = () => {
    takenOff();
    const session = o.session?.();
    if (!session?.addEventListener) return;
    const gone = () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("paste", onPaste, true);
      group.visible = false;
      leaving = true;
      putAway();
      setTimeout(() => leaving && voice.state === "listening" && strike("mic"));
    };
    session.addEventListener("end", gone);
    unworn = () => session.removeEventListener("end", gone);
  };
  const takenOff = () => {
    unworn?.();
    unworn = null;
    leaving = false;
  };
  const putAway = () => {
    if (!leaving || ["listening", "working"].includes(voice.state)) return;
    if (done) tellSheet();
    finish(null);
    closeLive();
  };
  const finish = (value) => {
    if (!done) return;
    voice.cancel();
    notice = unsettled = "";
    ending = false;
    takenOff();
    const resolve = done;
    const was = seat;
    done = null;
    seat = laid = null;
    keys = [];
    held.clear();
    marks.show([]);
    group.visible = false;
    was?.sheet.write(null);
    over.clear();
    lately.clear();
    field?.remove();
    field = null;
    removeEventListener("keydown", onKey, true);
    removeEventListener("paste", onPaste, true);
    resolve(value);
  };
  const end = () => {
    if (ending || !["listening", "working"].includes(voice.state)) return finish(entry.value);
    ending = true;
    if (voice.state === "listening") speak();
    if (ending) say(ENDING_SAID);
  };
  const speak = () => {
    const into = entry;
    voice.toggle({
      onText(text) {
        unsettled = "";
        if (into === entry) into.type(spaced(text));
        stale = true;
      },
      onWords(text) {
        unsettled = into === entry ? text : "";
        stale = true;
      },
      say
    });
  };
  const onKey = (e) => {
    if (e.target === field) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    let handled = true;
    if (e.key === "Escape") finish(null);
    else if (e.key === "Backspace") entry.erase();
    else if (e.key === "Enter") {
      if (entry.multiline && !e.shiftKey) entry.type("\n");
      else end();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") entry.step(e.key === "ArrowLeft" ? -1 : 1);
    else if (e.key === "Home" || e.key === "End") entry.moveTo(e.key === "Home" ? 0 : entry.value.length);
    else if (e.key.length === 1 || [...e.key].length === 1) entry.type(e.key);
    else handled = e.key.length > 1 && !/^F\d+$/.test(e.key);
    if (handled) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
    stale = true;
  };
  const onPaste = (e) => {
    if (e.target === field) return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    entry.type(text);
    stale = true;
  };
  const pasteInto = async (into) => {
    let text;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      text = null;
    }
    if (into !== entry || !done) return;
    if (text) {
      into.type(text);
      notice = "";
      lay();
      return;
    }
    if (text === "") return say(PASTE_SAID.empty);
    if (systemOffered()) {
      say(PASTE_SAID.toSystem);
      useSystem();
    } else say(PASTE_SAID.refused());
  };
  const useSystem = () => {
    if (field) return;
    field = document.createElement("textarea");
    Object.assign(field.style, { position: "fixed", left: "0", bottom: "0", width: "1px", height: "1px", opacity: "0" });
    field.maxLength = entry.maxLength;
    field.value = entry.value;
    field.addEventListener("input", () => {
      entry.set(field.value);
      stale = true;
    });
    document.body.append(field);
    field.focus();
  };
  const unheard = voice.subscribe(() => {
    if (!done && !live) return;
    lay();
    if (voice.state === "idle") unsettled = "";
    if (leaving) return queueMicrotask(putAway);
    if (!ending) return;
    if (voice.state === "kept") ending = false;
    else if (voice.state === "idle") queueMicrotask(() => ending && finish(entry.value));
  });
  const at2 = new THREE9.Vector3();
  const facing = new THREE9.Vector3();
  const local = new THREE9.Vector3();
  const putUnder = () => {
    o.camera.getWorldPosition(at2);
    o.camera.getWorldDirection(facing);
    facing.y = 0;
    if (facing.lengthSq() < 1e-6) facing.set(0, 0, -1);
    facing.normalize();
    group.position.set(at2.x + facing.x * 0.62, Math.max(0.42, at2.y - 0.58), at2.z + facing.z * 0.62);
    group.rotation.set(-42 * (Math.PI / 180), Math.atan2(-facing.x, -facing.z), 0, "YXZ");
    group.visible = true;
  };
  const closeLive = () => {
    if (!live) return;
    const was = live;
    live = null;
    takenOff();
    over.clear();
    lately.clear();
    voice.cancel();
    notice = "";
    if (!done) group.visible = false;
    was.o.onClose?.();
  };
  const keyOf = (hit) => {
    const id = hit?.startsWith("kb:") ? hit.slice(3) : "";
    if (live) return id || null;
    return id === "cancel" ? "close" : id === "enter" && !entry.multiline ? "done" : id || null;
  };
  const strike = (id) => {
    if (live) {
      const what2 = live.keys.press(id, keys);
      if (what2 && "close" in what2) return closeLive();
      const to = live.o;
      if (what2 && "mic" in what2) voice.toggle({ onText: (text) => to.onKey(`${text} `), say });
      lay();
      if (what2 && "send" in what2) live.o.onKey(what2.send);
      return;
    }
    if (!done) return;
    if (id === WORDS) {
      if (laid) entry.moveTo(laid.caretAt(onWords.x, onWords.y));
      return lay();
    }
    const what = entry.press(id, keys);
    if (what === "mic") speak();
    if (what === "done") return end();
    if (what === "cancel") return finish(null);
    if (what === "system") useSystem();
    if (what === "paste") void pasteInto(entry);
    lay();
  };
  const api = {
    group,
    get open() {
      return !!done || !!live;
    },
    get inMenu() {
      return !!done && !!seat && seat.sheet !== own;
    },
    get isLive() {
      return !!live;
    },
    live(l) {
      if (done) finish(null);
      closeLive();
      live = { keys: new LiveKeys(), o: l };
      title = l.title;
      lay();
      board.visible = true;
      putUnder();
      whileWorn();
      voice.warm?.();
    },
    closeLive,
    ask(a) {
      if (done) finish(null);
      closeLive();
      entry = new TextEntry({ ...a.value !== void 0 ? { value: a.value } : {}, ...a.multiline !== void 0 ? { multiline: a.multiline } : {}, ...a.maxLength !== void 0 ? { maxLength: a.maxLength } : {}, ...a.fits ? { fits: a.fits } : {} });
      title = a.title;
      board.visible = false;
      const text = new Promise((resolve) => done = resolve);
      seat = { sheet: a.on ?? own, id: a.id ?? "", does: a.does || "Done" };
      if (a.on) write();
      else sitOnOwn();
      whileWorn();
      voice.warm?.();
      addEventListener("keydown", onKey, true);
      addEventListener("paste", onPaste, true);
      return text;
    },
    cancel() {
      finish(null);
      closeLive();
    },
    pick(raycaster) {
      if (!done && !live) return null;
      const on = surfaceNow();
      const hit = raycaster.intersectObject(on.surface, false)[0];
      if (!hit?.uv) return null;
      const x = hit.uv.x * on.width;
      const y = (1 - hit.uv.y) * on.height;
      const { area } = on;
      const inside = (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
      const onKeys = inside(area);
      if (laid) {
        if (!onKeys && !inside(laid.field) && seat.sheet !== own) return null;
      } else if (y < SHOW - LIVE_STRIP) return null;
      noteHit(raycaster, hit);
      if (onKeys) return `kb:${keyMeant(keys.filter((k) => k.y >= 0), (x - area.x) / area.w, (y - area.y) / area.h)?.id ?? ""}`;
      const small = laid && keys.find((k) => k.y < 0 && inside(boxOf2(k, on)));
      if (small) return `kb:${small.id}`;
      if (!laid || !inside(laid.words)) return "kb:";
      onWords = { x, y };
      return `kb:${WORDS}`;
    },
    boards() {
      if (!done && !live) return [];
      if (keptKeys?.keys !== keys) {
        const on = surfaceNow();
        const boxes = keys.map((k) => ({ id: `kb:${k.id}`, ...boxOf2(k, on), ...endsWriting(k) || k.kind === "clear" ? { careful: true } : {} }));
        if (laid) boxes.push({ id: `kb:${WORDS}`, x: laid.words.x, y: laid.words.y, w: laid.words.w, h: laid.words.h });
        const areas = live ? [{ x: 0, y: SHOW - LIVE_STRIP, w: W, h: KEYS + LIVE_STRIP }] : seat?.sheet !== own && laid ? [on.area, laid.field] : null;
        keptKeys = { keys, boards: [{ surface: on.surface, width: on.width, height: on.height, boxes, ...areas ? { areas } : {}, menu: true }] };
      }
      return keptKeys.boards;
    },
    aim(hit, hand = -1) {
      const id = keyOf(hit);
      if (id) over.set(hand, id);
      else over.delete(hand);
    },
    down(hit, hand) {
      const id = keyOf(hit);
      if (id === WORDS && done) {
        held.set(hand, { id: "", since: clock, next: Infinity, late: false });
        strike(id);
        return true;
      }
      const k = id && (done || live) ? keys.find((x) => x.id === id) : void 0;
      const late = !!k && (endsWriting(k) || AT_THE_END.has(k.kind));
      held.set(hand, { id: k?.id ?? "", since: clock, next: k && REPEATS.has(k.kind) ? clock + HOLD.waits : Infinity, late });
      if (!k) return false;
      over.set(hand, k.id);
      if (!late) strike(k.id);
      return true;
    },
    up(hit, hand) {
      const was = held.get(hand);
      if (!was) return false;
      held.delete(hand);
      if (was.id) lately.set(was.id, Math.max(clock, was.since + HOLD.shown));
      if (was.late && (keyOf(hit) === was.id || clock - was.since <= HOLD.quick)) strike(was.id);
      return true;
    },
    drop(hand) {
      held.delete(hand);
      over.delete(hand);
    },
    press(hit) {
      const id = keyOf(hit);
      if (id) strike(id);
    },
    pointOf(hit) {
      if (!done && !live) return null;
      if (stale) paint();
      const id = keyOf(hit);
      const k = keys.find((x) => x.id === id);
      const on = surfaceNow();
      const box = k ? boxOf2(k, on) : id === WORDS && laid ? laid.words : null;
      if (!box) return null;
      const size = on.surface.geometry.parameters;
      local.set(((box.x + box.w / 2) / on.width - 0.5) * size.width, (0.5 - (box.y + box.h / 2) / on.height) * size.height, 0);
      on.surface.updateWorldMatrix(true, false);
      return on.surface.localToWorld(local.clone());
    },
    voice,
    info: () => ({ voice: voice.state, notice, open: !!done || !!live, live: !!live, title, value: live ? "" : entry.value, layer: live ? live.keys.layer : entry.layer, shift: live ? live.keys.shift : entry.shift, ctrl: !!live?.keys.ctrl, keys: keys.map((k) => k.id) }),
    update(t) {
      const sincePut = Math.max(0, Math.min(0.1, t - clock));
      clock = t;
      if (!done && !live || leaving) return;
      if (seat?.sheet === own) front2.update(sincePut, o.camera, group);
      else if (seat && !seat.sheet.keys) sitOnOwn();
      for (const [hand, h] of held) {
        if (clock < h.next || over.get(hand) !== h.id) continue;
        const words = !live && clock - h.since > HOLD.wordsAfter;
        h.next = clock + (words ? HOLD.wordEvery : HOLD.every);
        if (words) {
          entry.eraseWord();
          stale = true;
        } else strike(h.id);
      }
      if (stale) paint();
      for (const [id, until] of lately) if (clock >= until) lately.delete(id);
      const on = surfaceNow();
      const lit = /* @__PURE__ */ new Map();
      const mark = (id, pressed) => {
        const k = keys.find((x) => x.id === id);
        if (!k) return;
        const b = boxOf2(k, on);
        lit.set(id, { x: b.x - on.width / 2, y: on.height / 2 - b.y, w: b.w, h: b.h, pressed: pressed || !!lit.get(id)?.pressed });
      };
      for (const id of over.values()) mark(id, false);
      for (const h of held.values()) mark(h.id, true);
      for (const id of lately.keys()) mark(id, true);
      const { mesh } = marks;
      const { surface } = on;
      if (mesh.parent !== surface.parent) surface.parent?.add(mesh);
      mesh.quaternion.copy(surface.quaternion);
      mesh.scale.setScalar(surface.geometry.parameters.width * surface.scale.x / on.width);
      mesh.position.set(0, 0, 15e-4).applyQuaternion(surface.quaternion).add(surface.position);
      mesh.renderOrder = surface.renderOrder + 0.5;
      mesh.material.depthTest = surface.material.depthTest;
      marks.show([...lit.values()], on);
    },
    dispose() {
      finish(null);
      closeLive();
      unheard();
      unread();
      o.scene.remove(group);
      marks.mesh.removeFromParent();
      marks.dispose();
      own.dispose();
      board.geometry.dispose();
      board.material.dispose();
      texture.dispose();
    }
  };
  return api;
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
      void signer.askAllow().then((asked2) => {
        if (asked2 === "drawn") return;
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
  const S2 = COMMENT_ROW_SAYS;
  return [
    { id: "comment", section: "travel", icon: "note", label: S2.row, short: "Comment", careful: false, act: o.start },
    {
      id: "comments-waiting",
      section: "travel",
      icon: "pin",
      label: () => {
        const { all, went } = o.count();
        return all - went || !all ? S2.waiting(all - went) : S2.onItsWay(all);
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
  const load = late.load ?? askAgain(() => import("./shared_56WUNPGW.js"), import.meta.url);
  const S2 = COMMENT_ROW_SAYS;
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
      if (performance.now() - was.at > COMMENT_PRESS_MS) controls.say(S2.ready);
      else tool[was.row]();
    },
    (e) => {
      clearTimeout(slow);
      coming = null;
      if (pressed && !gone) controls.say(S2.failed);
      pressed = null;
      throw e;
    }
  );
  const press = (row) => () => {
    if (tool) return tool[row]();
    pressed = { at: performance.now(), row };
    clearTimeout(slow);
    slow = setTimeout(() => controls.say(S2.coming), COMMENT_SLOW_MS);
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
  createInFront,
  carefulRow,
  kindLaid,
  caretAt,
  headsetBar,
  boxAt,
  layClock,
  drawClock,
  drawSheet,
  drawBar,
  createMenuDrawing,
  keyRound,
  chatSides,
  layChat,
  drawChat,
  sliderTrack,
  sheetPresses,
  barPresses,
  chatPresses,
  chatAt,
  paintOn,
  sheetPlaces,
  setKeyLookOfPage,
  KEY_SHEET,
  fieldPart,
  PRESS_POINTER,
  noteHit,
  lastHit,
  pointsTo,
  createPressPointer,
  SAID_LINE,
  SAID_MORE,
  createSaidLine,
  kitBoard,
  kitBoardsNow,
  kitFront,
  onKitFront,
  MENU_AIM,
  boardPoint,
  offEdge,
  besideButton,
  holdHands,
  createMenuAim,
  whenSessionGranted,
  offerHeadset,
  HYPERSPACE,
  hyperspaceClock,
  hyperspaceField,
  wrapWhole,
  CROSSING_SIGN,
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
  reloadAfresh,
  runningBuild,
  watchFresh,
  onceQuiet,
  RUN,
  runsFor,
  floorIsClear,
  createRoomMic,
  setSpeakRoomOfPage,
  toPcm16,
  recordVoice,
  computerVoice,
  browserVoice,
  createVoice,
  PASTE_SAID,
  createKeyboard,
  askWorldSigner,
  COMMENT_BOOK,
  COMMENT_ROW_SAYS,
  commentPlace,
  commentShelf,
  commentRows,
  addCommentRows
};
