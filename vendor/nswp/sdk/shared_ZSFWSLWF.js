import {
  clientFreesMouse,
  onClientFreesMouse
} from "./shared_PHZUXQL2.js";
import {
  headsetBrowser
} from "./shared_AU6HJ4RZ.js";
import {
  setShowsPictures,
  showsPictures
} from "./shared_WKX4CVEF.js";
import {
  crouchOnCtrl,
  heldMeaning,
  plainPress,
  setShowsChat,
  showsChat,
  useOnE,
  usesThings,
  walkOnAlt
} from "./shared_YB3HQIRI.js";
import {
  arrivedSettings,
  clientPanelOpen,
  currentForm,
  onClientSignIn,
  reportSettings,
  startingForm
} from "./shared_SVWJED46.js";

// packages/sdk/src/desk.ts
import { FOV_RANGE, LOOK_RANGE } from "@nswp/core";
var DESK_PREFS_KEY = "nswp:desk";
var LOOK_STEPS = [
  { value: 0.5, word: "slow" },
  { value: 0.75, word: "gentle" },
  { value: 1, word: "normal" },
  { value: 1.5, word: "quick" },
  { value: 2, word: "fast" },
  { value: 3, word: "fastest" }
];
var FOV_STEPS = [null, 60, 70, 80, 90, 100, 110];
var clampLook = (v) => typeof v === "number" && Number.isFinite(v) ? Math.round(Math.min(LOOK_RANGE[1], Math.max(LOOK_RANGE[0], v)) * 100) / 100 : 1;
var clampFov = (v) => typeof v === "number" && Number.isFinite(v) ? Math.round(Math.min(FOV_RANGE[1], Math.max(FOV_RANGE[0], v))) : null;
var prefs = null;
var watchers = /* @__PURE__ */ new Set();
var keep = (p) => {
  try {
    localStorage.setItem(DESK_PREFS_KEY, JSON.stringify(p));
  } catch {
  }
};
function load() {
  if (prefs) return prefs;
  let kept = {};
  try {
    kept = JSON.parse(localStorage.getItem(DESK_PREFS_KEY) ?? "{}") ?? {};
  } catch {
  }
  const came = arrivedSettings();
  prefs = { look: clampLook(came.look ?? kept.look), fov: came.fov !== void 0 ? clampFov(came.fov) : clampFov(kept.fov) };
  if (came.look !== void 0 || came.fov !== void 0) keep(prefs);
  reportSettings(
    "desk",
    () => ({ look: load().look, ...load().fov === null ? {} : { fov: load().fov } }),
    // Their client's menu changed one (settings.ts, `changeSettings`).
    (now) => {
      if (now.look !== void 0) setLookScale(now.look);
      if (now.fov !== void 0) setVisitorFov(now.fov);
    }
  );
  return prefs;
}
var change = (next) => {
  prefs = next;
  keep(next);
  for (const w of watchers) w();
};
var lookScale = () => load().look;
var aimScaleNow = 1;
var aimScale = () => aimScaleNow;
var setAimScale = (k) => void (aimScaleNow = Number.isFinite(k) ? Math.min(1, Math.max(0.3, k)) : 1);
var setLookScale = (v) => change({ ...load(), look: clampLook(v) });
var visitorFov = () => currentForm() === "desk" ? load().fov : null;
var setVisitorFov = (v) => change({ ...load(), fov: v === null ? null : clampFov(v) });
function onDeskChange(cb) {
  watchers.add(cb);
  return () => void watchers.delete(cb);
}
var after = (steps, at) => steps[(at + 1) % steps.length];
function addDeskControls(controls, o) {
  const lookAt = () => {
    const now = lookScale();
    let best = 0;
    LOOK_STEPS.forEach((s, i) => {
      if (Math.abs(s.value - now) < Math.abs(LOOK_STEPS[best].value - now)) best = i;
    });
    return best;
  };
  controls.add(
    {
      id: "look-speed",
      section: "moving",
      icon: "turn",
      hidden: o.presenting,
      label: () => `Look speed: ${LOOK_STEPS[lookAt()].word}`,
      short: "Look speed",
      act: () => {
        setLookScale(after(LOOK_STEPS, lookAt()).value);
        controls.say(`Look speed: ${LOOK_STEPS[lookAt()].word}. It is the same in every world.`);
      }
    },
    {
      id: "fov",
      section: "view",
      icon: "size",
      // A touch screen's view is fitted to its window by the world, and a headset has its own.
      hidden: () => o.presenting() || currentForm() !== "desk",
      label: () => load().fov === null ? "Field of view: this world's own" : `Field of view: ${load().fov}\xB0`,
      short: "View width",
      act: () => {
        const at = FOV_STEPS.indexOf(load().fov);
        setVisitorFov(after(FOV_STEPS, at === -1 ? 0 : at));
        controls.say(load().fov === null ? "Field of view: each world's own." : `Field of view: ${load().fov}\xB0, in every world.`);
      }
    }
  );
  onDeskChange(() => controls.setTarget(""));
}
function watchFov(camera, o = {}) {
  const first = camera.fov;
  const apply = () => {
    if (o.presenting?.()) return;
    const fov = visitorFov() ?? o.own?.() ?? first;
    if (camera.fov === fov) return;
    camera.fov = fov;
    camera.updateProjectionMatrix();
  };
  onDeskChange(apply);
  apply();
  return apply;
}

// packages/sdk/src/brisk.ts
var BRISK = {
  walk: 3.6,
  /** Shift held. */
  sprint: 6.5,
  /** Alt held. */
  slow: 2.4,
  crouched: 1.2,
  /** Swimming, whatever else is held. */
  swim: 2.4,
  /** How quickly the pace changes on the ground, and in the air, in metres a second each second: a tenth of a second or so. */
  grip: 50,
  airGrip: 20,
  /** In water: whoever comes in at a sprint is down to a swimmer's pace in half a second. */
  waterGrip: 8,
  /** The eye over the feet while crouched, and how long going down and getting up take. */
  crouchEye: 0.75,
  crouchDown: 0.4,
  crouchUp: 0.2,
  /** How high a jump goes, and how hard it is pulled back. */
  jump: 0.75,
  gravity: 15.2,
  /** How far crouching in the air pulls the feet up, and how long that takes. */
  tuck: 0.65,
  tuckTime: 0.2,
  /** The most a fall speeds up to. */
  fall: 40,
  /** Ground this far below the feet is fallen to; nearer, it is walked down to. */
  ledge: 0.5,
  /** How many times closer the closer look is, and how long it takes to come and go. */
  zoom: 3.5,
  zoomIn: 0.4,
  zoomOut: 0.2,
  /** The longest step made without asking whether one may stand there. */
  part: 0.1,
  /** A page with Ctrl shortcuts of its own: Ctrl alone crouches after this long, so a quick shortcut never dips the view. */
  ctrlWait: 0.35
};
var smooth = (x) => x * x * (3 - 2 * x);
var clean = (dt) => Number.isFinite(dt) ? Math.max(0, dt) : 0;
var FLAT = { floor: () => 0, fits: () => true, land() {
} };
function createBriskBody(o) {
  const ground = () => o.ground?.() ?? FLAT;
  let at = 0;
  let speed = 0;
  let airborne = false;
  let low = 0;
  let tuck = 0;
  let down = false;
  let arrived = true;
  let least = 0;
  const feet = () => at + BRISK.tuck * smooth(tuck);
  const legs = () => o.eye - (o.eye - BRISK.crouchEye) * smooth(low);
  const tall = () => Math.max(legs(), least);
  const toward = (v, to, by) => v < to ? Math.min(to, v + by) : Math.max(to, v - by);
  const land = (height) => {
    at = speed = tuck = 0;
    airborne = false;
    ground().land(height);
  };
  const inAir = (h, crouch) => {
    const g = ground();
    const was = feet();
    const eyeWas = was + tall();
    const tuckWas = tuck;
    down = crouch || (tuck > 0 || low > 0) && !g.fits(Math.max(at, g.floor(was)), o.eye);
    if (crouch || !down) tuck = toward(tuck, crouch ? 1 : 0, h / BRISK.tuckTime);
    low = toward(low, down ? 1 : 0, h / BRISK.tuckTime);
    const next = Math.max(-BRISK.fall, speed - BRISK.gravity * h);
    const before = at;
    at += (speed + next) / 2 * h;
    speed = next;
    if (feet() + tall() > eyeWas && !g.fits(feet(), tall())) {
      at = before;
      tuck = Math.min(tuck, tuckWas);
      speed = Math.min(0, speed);
    }
    const now = feet();
    if (now >= was) return;
    const floor = g.floor(was);
    if (floor >= now) {
      land(Math.max(now, Math.min(floor, was)));
      return o.onLand?.();
    }
    if (!g.holds?.(now) || g.holds(was)) return;
    let over = was;
    let under = now;
    for (let i = 0; i < 8; i++) {
      const mid = (over + under) / 2;
      if (g.holds(mid)) under = mid;
      else over = mid;
    }
    land(over);
    o.onLand?.();
  };
  const wade = (dt) => {
    if (!low) return void (least = 0);
    let most = airborne ? 0 : Math.min(o.eye, ground().lowest?.() ?? 0);
    if (most > legs() && !ground().fits(0, most)) most = 0;
    if (most > tall()) least = Math.min(most, tall() + 4 * dt);
    else least = Math.max(most, least - 4 * dt);
  };
  return {
    jump() {
      if (airborne) return false;
      airborne = true;
      at = tuck = 0;
      speed = Math.sqrt(2 * BRISK.gravity * BRISK.jump);
      o.onJump?.();
      return true;
    },
    step(dt, crouch, afloat = false) {
      if (afloat && airborne) land(feet());
      if (afloat) crouch = false;
      if (!afloat && !airborne && ground().floor(0) < -BRISK.ledge) {
        airborne = true;
        at = speed = tuck = 0;
      }
      if (arrived && !airborne && low === 0 && !ground().fits(0, o.eye) && ground().fits(0, BRISK.crouchEye)) low = 1;
      arrived = false;
      for (let left = clean(dt); left > 1e-9; ) {
        const h = Math.min(left, 1 / 60);
        left -= h;
        if (airborne) inAir(h, crouch);
        else {
          down = crouch || low > 0 && !ground().fits(0, o.eye);
          low = toward(low, down ? 1 : 0, h / (down ? BRISK.crouchDown : BRISK.crouchUp));
        }
      }
      if (!afloat || !low) wade(clean(dt));
    },
    plant() {
      const height = feet();
      const was = airborne;
      land(height);
      if (!was) low = least = 0;
      down = false;
      arrived = true;
    },
    get feet() {
      return feet();
    },
    get tall() {
      return tall();
    },
    get raised() {
      return feet() + tall() - o.eye;
    },
    get down() {
      return down && least < o.eye;
    },
    get airborne() {
      return airborne;
    },
    get speed() {
      return airborne ? speed : 0;
    }
  };
}
var briskPace = (held, down, airborne = false) => down && !airborne ? BRISK.crouched : held.sprint ? BRISK.sprint : held.slow ? BRISK.slow : BRISK.walk;
function createBriskWalk() {
  let vx = 0;
  let vz = 0;
  return {
    step(dt, x, z, airborne, afloat = false) {
      const t = clean(dt);
      const off = Math.hypot(x - vx, z - vz);
      const needs = off / (afloat ? BRISK.waterGrip : airborne ? BRISK.airGrip : BRISK.grip);
      const part = needs > t ? t / needs : 1;
      const easing = Math.min(needs, t);
      const [wx, wz] = [vx, vz];
      vx += (x - vx) * part;
      vz += (z - vz) * part;
      return [(wx + vx) / 2 * easing + x * (t - easing), (wz + vz) / 2 * easing + z * (t - easing)];
    },
    stop() {
      vx = vz = 0;
    }
  };
}
function briskWant(held, yaw, pace) {
  const f = (held.forward ? 1 : 0) - (held.back ? 1 : 0);
  const s = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  if (!f && !s) return [0, 0];
  const k = pace / Math.hypot(f, s);
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  return [(s * cos - f * sin) * k, (-s * sin - f * cos) * k];
}
function moveInParts(o, dx, dz) {
  const far = Math.hypot(dx, dz);
  if (!(far > 0) || !Number.isFinite(far)) return true;
  const parts = Math.ceil(far / BRISK.part - 1e-9);
  const px = dx / parts;
  const pz = dz / parts;
  let [x, z] = o.where();
  let sx = 0;
  let sz = 0;
  for (let i = 0; i < parts; i++) {
    let mx = 0;
    let mz = 0;
    if (o.canStand(x + px, z + pz)) [mx, mz] = [px, pz];
    else if (px && o.canStand(x + px, z)) mx = px;
    else if (pz && o.canStand(x, z + pz)) mz = pz;
    else break;
    x += mx;
    z += mz;
    sx += mx;
    sz += mz;
  }
  if (!sx && !sz) return false;
  o.move(sx, sz);
  return true;
}
var closerFov = (fov, times) => Math.atan(Math.tan(fov * Math.PI / 360) / times) * 360 / Math.PI;
function createBriskZoom() {
  const held = /* @__PURE__ */ new Set();
  let along = 0;
  const times = () => Math.pow(BRISK.zoom, smooth(along));
  return {
    hold(by, on) {
      if (on) held.add(by);
      else held.delete(by);
    },
    release: () => held.clear(),
    step(dt, allowed) {
      if (!allowed) {
        held.clear();
        along = 0;
      } else if (held.size) along = Math.min(1, along + clean(dt) / BRISK.zoomIn);
      else along = Math.max(0, along - clean(dt) / BRISK.zoomOut);
      return times();
    },
    get times() {
      return times();
    },
    get held() {
      return held.size > 0;
    }
  };
}
var briskPress = (e) => plainPress({ ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: false });
var ALT_KEYS = /* @__PURE__ */ new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyF", "KeyC", "KeyZ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
var WALKING = /* @__PURE__ */ new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
var WITH_CROUCH = /* @__PURE__ */ new Set(["ControlLeft", "ControlRight", "ShiftLeft", "ShiftRight", "AltLeft", "Space", "KeyE", "KeyF", "KeyC"]);
var CTRL_W_WORDS = "C also crouches. Ctrl+W would close this tab.";
var CTRL_W_KEY = "nswp:ctrl-w-told";
function tellOfCtrlW(say) {
  try {
    if (document.fullscreenElement || globalThis.matchMedia?.("(display-mode: fullscreen)").matches || /Mac/.test(globalThis.navigator?.platform ?? "")) return;
    if (localStorage.getItem(CTRL_W_KEY)) return;
    localStorage.setItem(CTRL_W_KEY, "1");
  } catch {
    return;
  }
  say(CTRL_W_WORDS);
}
function createBrisk(o) {
  const body = createBriskBody({ eye: o.eye, ground: () => o.ground?.(), ...o.onJump ? { onJump: o.onJump } : {}, ...o.onLand ? { onLand: o.onLand } : {} });
  const pace = createBriskWalk();
  const zoom = createBriskZoom();
  let on = false;
  let means = null;
  let slow = false;
  let walking = false;
  let ctrlFor = 0;
  let shortcut = false;
  let ctrlWalking = false;
  let ctrlCrouched = false;
  let stoop = 0;
  let afloat = false;
  let fresh = false;
  let dives = false;
  let base = o.camera.fov;
  let set = o.camera.fov;
  const typing = (e) => {
    const at = e.composedPath?.()[0] ?? e.target;
    return !!at && (at.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName ?? ""));
  };
  const show = (times) => {
    if (o.camera.fov !== set) base = o.camera.fov;
    const fov = times === 1 ? base : closerFov(base, times);
    set = fov;
    if (o.camera.fov === fov) return;
    o.camera.fov = fov;
    o.camera.updateProjectionMatrix();
  };
  const walkSlowly = (now) => {
    slow = now;
    walkOnAlt(pace, now);
  };
  const letGo = () => {
    zoom.release();
    walkSlowly(false);
    ctrlFor = 0;
    shortcut = false;
  };
  const crouching = (dt) => {
    if (!crouchOnCtrl()) {
      ctrlCrouched = false;
      ctrlFor = 0;
      shortcut = false;
      return heldMeaning(o.controls, "crouch");
    }
    ctrlFor += dt;
    if (o.shortcuts?.() ? shortcut || waiting() : !heldMeaning(o.controls, "crouch")) return false;
    if (!ctrlCrouched) o.onCtrlCrouch?.();
    ctrlCrouched = true;
    return true;
  };
  const waiting = () => !!o.shortcuts?.() && crouchOnCtrl() && !body.airborne && !body.down && ctrlFor < BRISK.ctrlWait;
  const onKey = (e) => {
    if (!on || typing(e)) return;
    if (e.code === "AltLeft") {
      walkSlowly(true);
      return e.preventDefault();
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey && ALT_KEYS.has(e.code)) e.preventDefault();
    if ((e.code === "ControlLeft" || e.code === "ControlRight") && !e.repeat) ctrlWalking = walking;
    if ((e.ctrlKey || e.metaKey) && !WALKING.has(e.code) && !WITH_CROUCH.has(e.code)) shortcut = true;
    if (e.code === "KeyZ" && !e.repeat && !e.ctrlKey && !e.metaKey && !o.covered()) zoom.hold("key", true);
  };
  const onKeyUp = (e) => {
    if (e.code === "AltLeft") {
      walkSlowly(false);
      if (on && !typing(e)) e.preventDefault();
    }
    if (e.code === "KeyZ") zoom.hold("key", false);
    if (e.code === "ControlLeft" || e.code === "ControlRight") {
      ctrlFor = 0;
      shortcut = false;
    }
  };
  const onDown = (e) => {
    if (on && e.button === 2 && !o.covered() && !o.sight().button) zoom.hold("right", true);
  };
  const onUp = (e) => {
    if (e.button === 2) zoom.hold("right", false);
    if (e.button === 0) zoom.hold("left", false);
  };
  const onMove = (e) => {
    if (!zoom.held) return;
    if (!(e.buttons & 2)) zoom.hold("right", false);
    if (!(e.buttons & 1)) zoom.hold("left", false);
  };
  const onMenu = (e) => {
    if (on) e.preventDefault();
  };
  const onLock = () => {
    if (!document.pointerLockElement) zoom.release();
  };
  addEventListener("keydown", onKey, true);
  addEventListener("keyup", onKeyUp, true);
  addEventListener("blur", letGo);
  addEventListener("mouseup", onUp, true);
  addEventListener("mousemove", onMove, true);
  o.dom.addEventListener("mousedown", onDown);
  o.dom.addEventListener("contextmenu", onMenu);
  document.addEventListener("pointerlockchange", onLock);
  document.addEventListener("visibilitychange", letGo);
  const setOn = (now) => {
    if (now === on) return;
    on = now;
    useOnE(pace, on);
    pace.stop();
    letGo();
    stoop = 0;
    afloat = dives = fresh = false;
    if (on) {
      means = o.controls.means([{ meaning: "crouch" }]);
      return;
    }
    means?.done();
    means = null;
    show(zoom.step(0, false));
    const low = body.airborne ? 0 : o.eye - body.tall;
    body.plant();
    if (low > 0 && !roomToStand()) stoop = low;
  };
  const roomToStand = () => !!o.above?.() || (o.ground?.()?.fits(0, o.eye) ?? true);
  return {
    get on() {
      return on;
    },
    update(dt) {
      setOn(o.asked());
      if (!on) {
        if (stoop && roomToStand()) stoop = o.above?.() ? 0 : Math.max(0, stoop - (o.eye - BRISK.crouchEye) * clean(dt) / BRISK.crouchUp);
        return null;
      }
      const covered = o.covered();
      if (covered) {
        pace.stop();
        zoom.release();
        walkSlowly(false);
      }
      const low = !covered && crouching(dt);
      afloat = !!o.swims?.();
      if (!afloat || !low) fresh = afloat;
      dives = afloat && low && fresh;
      body.step(dt, low && !afloat, afloat);
      if (zoom.held || zoom.times !== 1) show(zoom.step(dt, !o.sight().up));
      return body.raised;
    },
    walk(dt, held, yaw) {
      walking = !!(held.forward || held.back || held.left || held.right);
      const now = { ...waiting() && !ctrlWalking ? {} : held, slow };
      const [x, z] = briskWant(now, yaw, afloat ? BRISK.swim : briskPace(now, body.down, body.airborne));
      const [dx, dz] = pace.step(dt, x, z, body.airborne, afloat);
      if (!moveInParts(o, dx, dz) && walking) o.onBlocked?.();
    },
    halt() {
      walking = false;
      pace.stop();
    },
    jump: () => on && !afloat && body.jump(),
    plant: () => body.plant(),
    left() {
      if (on && !o.covered() && !o.sight().button) zoom.hold("left", true);
    },
    endZoom: () => show(zoom.step(0, false)),
    get look() {
      return 1 / zoom.times;
    },
    get zoom() {
      return zoom.times;
    },
    get slow() {
      return slow;
    },
    get afloat() {
      return on && afloat;
    },
    get dives() {
      return on && dives;
    },
    body,
    get stoop() {
      return stoop;
    },
    dispose() {
      setOn(false);
      removeEventListener("keydown", onKey, true);
      removeEventListener("keyup", onKeyUp, true);
      removeEventListener("blur", letGo);
      removeEventListener("mouseup", onUp, true);
      removeEventListener("mousemove", onMove, true);
      o.dom.removeEventListener("mousedown", onDown);
      o.dom.removeEventListener("contextmenu", onMenu);
      document.removeEventListener("pointerlockchange", onLock);
      document.removeEventListener("visibilitychange", letGo);
    }
  };
}

// packages/sdk/src/replies-up.ts
var talksWithReplies = /* @__PURE__ */ new Map();
function tellReplies(talk, byClick) {
  if (byClick) talksWithReplies.set(talk, byClick);
  else talksWithReplies.delete(talk);
}
var repliesShown = () => talksWithReplies.size > 0;
var repliesUp = () => {
  for (const byClick of talksWithReplies.values()) if (byClick()) return true;
  return false;
};

// packages/sdk/src/crouch.ts
var CROUCH_DROP = 0.45;
var CROUCH_PACE = 0.5;
var CROUCH_EASE_S = 0.15;
var smooth2 = (x) => x * x * (3 - 2 * x);
function createCrouch(controls) {
  let down = false;
  let along = 0;
  return {
    update(dt, notInHeadset) {
      down = notInHeadset && heldMeaning(controls, "crouch");
      const step = Math.max(0, Number.isFinite(dt) ? dt : 0) / CROUCH_EASE_S;
      along = down ? Math.min(1, along + step) : Math.max(0, along - step);
      return CROUCH_DROP * smooth2(along);
    },
    get down() {
      return down;
    },
    get drop() {
      return CROUCH_DROP * smooth2(along);
    }
  };
}

// packages/sdk/src/stroll.ts
import { hypot } from "@nswp/core";
var WALK_SPEED = 2.4;
var RUN = 1.75;
var KEY_TURN = 1.9;
var TOP_SPEED = WALK_SPEED * RUN;
var DOUBLE_TAP = 400;
var TAP_REACH = 6;
var PATH_MOST = 12;
var FACE_RATE = 2.8;
var DRAG_LOOK = 5e-3;
var TILT_LIMIT = 60 * Math.PI / 180;
var LEVEL_RATE = 1.6;
function dragTurn(yaw, pitch, dx, dy, speed = DRAG_LOOK) {
  const clean2 = (v) => Number.isFinite(v) ? v : 0;
  const most = Math.max(TILT_LIMIT, Math.abs(clean2(pitch)));
  return { yaw: yaw + clean2(dx) * speed, pitch: Math.min(most, Math.max(-most, clean2(pitch) + clean2(dy) * speed)) };
}
function levelled(pitch, dt, rate = LEVEL_RATE) {
  const step = Math.max(0, dt) * rate;
  return Math.abs(pitch) <= step ? 0 : pitch - Math.sign(pitch) * step;
}
var flatTilt = (r) => Number.isFinite(r.x) && !r.y && !r.z ? r.x : 0;
var tiltKept = /* @__PURE__ */ new WeakSet();
function createDragLook(o) {
  let pitch = 0;
  let active = true;
  return {
    drag(dx, dy) {
      if (!active) return;
      const next = dragTurn(o.rig.rotation.y, pitch, dx, dy, DRAG_LOOK * (o.scale?.() ?? 1));
      o.rig.rotation.y = next.yaw;
      pitch = next.pitch;
      o.camera.rotation.x = pitch;
    },
    update(dt, s) {
      if (!s.active) {
        if (active && !tiltKept.delete(o.camera) && pitch !== 0) o.camera.rotation.x = 0;
        active = false;
        pitch = 0;
        return;
      }
      if (!active) pitch = flatTilt(o.camera.rotation);
      active = true;
      if (s.walking && pitch !== 0) {
        pitch = levelled(pitch, dt);
        o.camera.rotation.x = pitch;
      }
    },
    level() {
      pitch = 0;
      o.camera.rotation.x = 0;
    },
    get pitch() {
      return pitch;
    }
  };
}
function reachOf(fromX, fromZ, toX, toZ, reach = TAP_REACH) {
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  const far = hypot(dx, dz);
  if (!Number.isFinite(far) || far <= reach || far === 0) return [toX, toZ];
  return [fromX + dx / far * reach, fromZ + dz / far * reach];
}
function dotsBetween(fromX, fromZ, toX, toZ, opts = {}) {
  const gap = opts.gap ?? 0.4;
  const clear = opts.clear ?? 0.45;
  const short = opts.short ?? 0.3;
  const most = opts.most ?? 40;
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  const far = hypot(dx, dz);
  const out = [];
  if (!Number.isFinite(far) || far <= clear + short || !(gap > 0)) return out;
  for (let d = far - short; d >= clear && out.length < most; d -= gap) out.push([fromX + dx / far * d, fromZ + dz / far * d]);
  return out;
}
function createStepPace(o = {}) {
  const speed = o.speed && o.speed > 0 ? o.speed : TOP_SPEED;
  const now = o.now ?? (() => performance.now());
  let readyAt = -Infinity;
  return {
    take(metres) {
      const t = now();
      if (t < readyAt) return false;
      const far = Number.isFinite(metres) ? Math.max(0, metres) : 0;
      readyAt = t + far / speed * 1e3;
      return true;
    },
    get ready() {
      return now() >= readyAt;
    },
    get wait() {
      return Math.max(0, (readyAt - now()) / 1e3);
    }
  };
}
var EDGE_CLEAR = 1.5;
var EDGE_GAP = 0.15;
var EDGE_TURNS = [10, 20, 30, 40, 50, 60, 70, 80, 88].map((d) => d * Math.PI / 180);
var LOOK_MS = 4;
var STEP_LOOK_MS = 2;
var STEP_KEPT = 0.5;
var EDGE_REST = 0.15;
function lookUntil(look, end) {
  do {
    const got = look.next();
    if (got.done) return { value: got.value };
  } while (performance.now() < end);
  return null;
}
function* edgeClear(x, z, turn, far, may, step = 0) {
  const sx = Math.sin(turn);
  const sz = Math.cos(turn);
  if (step > 0 && step < far) {
    if (!may(x + sx * step, z + sz * step)) return false;
    yield;
  }
  for (let d = EDGE_GAP; d < far; d += EDGE_GAP) {
    if (!may(x + sx * d, z + sz * d)) return false;
    yield;
  }
  return may(x + sx * far, z + sz * far);
}
function* edgeTurn(x, z, straight, far, step, was, may) {
  const first = was !== null && Math.sin(was - straight) < 0 ? -1 : 1;
  for (const clear of [EDGE_CLEAR, 0.5]) for (const turn of EDGE_TURNS) {
    const gain = far * Math.cos(turn);
    if (gain < 0.02) break;
    for (const side of [first, -first]) {
      const ahead = Math.min(clear, Math.max(gain, 0.5));
      yield;
      if (!(yield* edgeClear(x, z, straight + side * turn, ahead, may, Math.min(step, gain)))) continue;
      let free = turn;
      let shut = Math.max(0, turn - EDGE_TURNS[0]);
      for (let i = 0; i < 4; i++) {
        const mid = (free + shut) / 2;
        yield;
        if (yield* edgeClear(x, z, straight + side * mid, ahead, may, Math.min(step, gain))) free = mid;
        else shut = mid;
      }
      return straight + side * free;
    }
  }
  if (was !== null && Math.cos(was - straight) > 0.03 && (yield* edgeClear(x, z, was, step, may))) return was;
  return null;
}
function* slideLook(x, z, straight, far, step, was, may) {
  if (was !== null && (yield* edgeClear(x, z, straight, Math.min(EDGE_CLEAR, far), may, step))) return straight;
  yield;
  return yield* edgeTurn(x, z, straight, far, step, was, may);
}
var STEP_LOOKS = 22;
function* stepWay(at, toX, toZ, may) {
  let left = hypot(toX - at[0], toZ - at[1]);
  let was = null;
  let kept = 0;
  if (!Number.isFinite(left)) return;
  while (left > 1e-3) {
    const [x, z] = at;
    const far = hypot(toX - x, toZ - z);
    if (far < 0.02) return;
    const straight = Math.atan2(toX - x, toZ - z);
    let step = Math.min(0.1, left, far);
    let turn = straight;
    const by = was === null || kept <= 0 ? 0 : Math.min(step, far * Math.cos(was - straight));
    if (by >= 5e-3 && may(x + Math.sin(was) * by, z + Math.cos(was) * by)) {
      turn = was;
      step = by;
      kept -= by;
    } else if (was !== null || !may(x + Math.sin(straight) * step, z + Math.cos(straight) * step)) {
      const slid = yield* slideLook(x, z, straight, far, step, was, may);
      if (slid === null) return;
      turn = slid;
      was = turn === straight ? null : turn;
      kept = STEP_KEPT;
      step = Math.min(step, far * Math.cos(turn - straight));
      if (step < 5e-3 || !may(x + Math.sin(turn) * step, z + Math.cos(turn) * step)) return;
    }
    at[0] = x + Math.sin(turn) * step;
    at[1] = z + Math.cos(turn) * step;
    left -= step;
  }
}
function stepAlong(fromX, fromZ, toX, toZ, may) {
  const at = [fromX, fromZ];
  const way = stepWay(at, toX, toZ, may);
  let looks = 0;
  let done = false;
  return () => {
    done ||= lookUntil(way, performance.now() + STEP_LOOK_MS) !== null || ++looks >= STEP_LOOKS;
    return done ? [at[0], at[1]] : null;
  };
}
var ROUND_MOST = 8;
var ROUND_ASKS = 6e3;
function* roundLook(x, z, toX, toZ, may) {
  let asks = 0;
  const ask = (ax, az) => ++asks <= ROUND_ASKS && may(ax, az);
  const from = hypot(toX - x, toZ - z);
  if (!Number.isFinite(from)) return null;
  const most = Math.min(ROUND_MOST, from * 2 + 3);
  const step = 0.25;
  let best = null;
  for (const side of [1, -1]) {
    let ax = x;
    let az = z;
    let turn = Math.atan2(toX - x, toZ - z);
    const way = [[x, z]];
    while (way.length * step <= most && (!best || way.length < best.length)) {
      let next = null;
      for (let i = way.length === 1 ? 0 : -6; i <= 10; i++) {
        const t = turn + side * i * (Math.PI / 12);
        yield;
        if (yield* edgeClear(ax, az, t, step, ask)) {
          next = t;
          break;
        }
      }
      if (next === null) break;
      turn = next;
      ax += Math.sin(turn) * step;
      az += Math.cos(turn) * step;
      way.push([ax, az]);
      const far = hypot(toX - ax, toZ - az);
      const on = Math.atan2(toX - ax, toZ - az);
      if (far < from - 0.1 && ((yield* edgeClear(ax, az, on, Math.min(EDGE_CLEAR, far), ask)) || (yield* edgeTurn(ax, az, on, far, 0.1, null, ask)) !== null)) {
        best = way;
        break;
      }
    }
  }
  if (!best) return null;
  const out = [];
  for (let i = 0; i < best.length - 1; ) {
    let j = best.length - 1;
    const [ax, az] = best[i];
    for (; j > i + 1; j--) {
      const [bx, bz] = best[j];
      yield;
      if (yield* edgeClear(ax, az, Math.atan2(bx - ax, bz - az), hypot(bx - ax, bz - az), ask)) break;
    }
    out.push(best[j]);
    i = j;
  }
  return asks > ROUND_ASKS ? null : out;
}
var NEARER_WITHIN = 0.5;
var NEARER_BY = 0.05;
var ROUND_LOOKS = 3;
function createStroll(o) {
  const speed = o.speed ?? WALK_SPEED;
  const reach = o.reach ?? TAP_REACH;
  const now = o.now ?? (() => performance.now());
  let path = [];
  let running = false;
  let asked = -Infinity;
  let heading = null;
  let edge = null;
  let round = 0;
  let looks = 0;
  let nearest = Infinity;
  let since = 0;
  let along = null;
  let rest = 0;
  let about = null;
  const afresh = () => {
    edge = along = null;
    nearest = Infinity;
    since = rest = 0;
  };
  const anew = () => {
    round = looks = 0;
    about = null;
    afresh();
  };
  const aim = (fx, fz, tx, tz) => {
    const dx = tx - fx;
    const dz = tz - fz;
    if (hypot(dx, dz) > 0.3) heading = Math.atan2(-dx, -dz);
  };
  const halt = () => {
    path = [];
    running = false;
    heading = null;
    anew();
  };
  return {
    to(x, z, run) {
      const t = now();
      const again = t - asked <= DOUBLE_TAP;
      asked = t;
      const wasRunning = path.length > 0 && running;
      if (!Number.isFinite(x) || !Number.isFinite(z)) return halt();
      path = [[x, z]];
      anew();
      running = run === true || again || wasRunning;
      aim(...o.where(), x, z);
    },
    tap(x, z) {
      const t = now();
      const again = t - asked <= DOUBLE_TAP;
      asked = t;
      if (!Number.isFinite(x) || !Number.isFinite(z)) return;
      const [hx, hz] = o.where();
      if (again || path.length === 0) {
        const wasRunning = path.length > 0 && running;
        path = [reachOf(hx, hz, x, z, reach)];
        anew();
        running = again || wasRunning;
        aim(hx, hz, path[0][0], path[0][1]);
        return;
      }
      const end = path[path.length - 1];
      const next = reachOf(end[0], end[1], x, z, reach);
      if (path.length < PATH_MOST && hypot(next[0] - end[0], next[1] - end[1]) > 0.3) path.push(next);
    },
    reach(x, z) {
      const from = path.length ? path[path.length - 1] : o.where();
      return reachOf(from[0], from[1], x, z, reach);
    },
    stop: halt,
    update(dt) {
      const next = path[0];
      if (!next) return;
      const [x, z] = o.where();
      const dx = next[0] - x;
      const dz = next[1] - z;
      const far = hypot(dx, dz);
      aim(x, z, next[0], next[1]);
      const crouched = o.crouched?.() ?? false;
      if (crouched) running = false;
      const step = Math.min(far, (o.pace?.(running) ?? speed * (crouched ? CROUCH_PACE : running ? RUN : 1)) * Math.min(Math.max(dt, 0), 0.1));
      const arrived = () => {
        path.shift();
        if (path.length === 0) return halt();
        if (round > 0) {
          round--;
          afresh();
        } else anew();
      };
      if (far < 0.02 || step <= 0) {
        if (far < 0.02) arrived();
        return;
      }
      const until = performance.now() + LOOK_MS;
      const lookAbout = () => {
        const got = lookUntil(about, until);
        if (!got) return;
        about = null;
        if (got.value) {
          path.unshift(...got.value);
          round = got.value.length;
          return;
        }
        halt();
        o.onBlocked?.();
      };
      if (about) return lookAbout();
      const straight = Math.atan2(dx, dz);
      const go = (turn, by) => {
        if (!(by > 0)) return false;
        for (let d = o.part ?? by; d < by; d += o.part) if (!o.canStand(x + Math.sin(turn) * d, z + Math.cos(turn) * d)) return false;
        if (!o.canStand(x + Math.sin(turn) * by, z + Math.cos(turn) * by)) return false;
        o.move(Math.sin(turn) * by, Math.cos(turn) * by);
        return true;
      };
      const goStraight = () => {
        if (!go(straight, step)) return false;
        edge = null;
        if (far - step < 0.02) arrived();
        return true;
      };
      const goAlong = () => edge !== null && go(edge, Math.min(step, far * Math.cos(edge - straight)));
      if (edge === null && goStraight()) return;
      if (far < nearest - NEARER_BY) {
        nearest = far;
        since = 0;
      } else if (!along) since += Math.min(dt, 0.1);
      if (since < NEARER_WITHIN) {
        rest -= dt;
        const by = edge === null ? 0 : Math.min(step, far * Math.cos(edge - straight));
        const free = by > 0 && o.canStand(x + Math.sin(edge) * by, z + Math.cos(edge) * by);
        if (along && !free && hypot(along.x - x, along.z - z) > 0.05) along = null;
        if (!along && (!free || rest <= 0)) along = { x, z, look: slideLook(x, z, straight, far, step, edge, o.canStand), long: false };
        if (along) {
          const got = lookUntil(along.look, until);
          if (!got) along.long = true;
          else {
            rest = along.long ? EDGE_REST : 0;
            const here = hypot(along.x - x, along.z - z) <= 0.05;
            along = null;
            if (got.value === straight && goStraight()) return;
            if (got.value !== null) edge = got.value === straight ? edge : got.value;
            else if (here) edge = null;
          }
        }
        if (goAlong() || along) return;
      }
      path.splice(0, round);
      round = 0;
      afresh();
      const [goalX, goalZ] = path[0];
      about = looks++ < ROUND_LOOKS ? roundLook(x, z, goalX, goalZ, o.canStand) : null;
      if (about) return lookAbout();
      halt();
      o.onBlocked?.();
    },
    face(yaw, dt) {
      if (heading === null || !(dt > 0)) return yaw;
      const turn = ((heading - yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      const most = FACE_RATE * Math.min(dt, 0.1);
      return yaw + Math.max(-most, Math.min(most, turn * Math.min(1, dt * 7)));
    },
    get going() {
      return path.length > 0;
    },
    get running() {
      return running;
    },
    get target() {
      return path.length ? path[path.length - 1] : null;
    },
    get path() {
      return path;
    },
    get heading() {
      return heading;
    }
  };
}

// packages/sdk/src/fps.ts
import { VISITOR_DEFAULTS } from "@nswp/core";

// packages/sdk/src/ask-once.ts
function mayAskDeskMoving() {
  return new URLSearchParams(globalThis.location?.search ?? "").get("ask") === "moving";
}
function mayAskHowTheyMove() {
  try {
    if (new URLSearchParams(globalThis.location?.search ?? "").get("ask") === "moving") return true;
    return !globalThis.navigator?.webdriver;
  } catch {
    return false;
  }
}

// packages/sdk/src/fps.ts
import { hypot as hypot2 } from "@nswp/core";
var LOOK_SPEED = 22e-4;
var PITCH_LIMIT = 85 * Math.PI / 180;
var SPRINT = RUN;
function lookAfter(yaw, pitch, dx, dy, speed = LOOK_SPEED) {
  const clean2 = (n) => Number.isFinite(n) ? n : 0;
  return { yaw: yaw - clean2(dx) * speed, pitch: Math.min(PITCH_LIMIT, Math.max(-PITCH_LIMIT, pitch - clean2(dy) * speed)) };
}
function strideOf(held, yaw, speed, dt, sprint = SPRINT) {
  const f = (held.forward ? 1 : 0) - (held.back ? 1 : 0);
  const s = (held.right ? 1 : 0) - (held.left ? 1 : 0);
  if (!f && !s) return [0, 0];
  const pace = speed * (held.sprint ? sprint : 1) * Math.max(0, dt) / hypot2(f, s);
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  return [(s * cos - f * sin) * pace, (-s * sin - f * cos) * pace];
}
function heldKey(code) {
  switch (code) {
    case "KeyW":
    case "ArrowUp":
      return "forward";
    case "KeyS":
    case "ArrowDown":
      return "back";
    case "KeyA":
    case "ArrowLeft":
      return "left";
    case "KeyD":
    case "ArrowRight":
      return "right";
    case "ShiftLeft":
    case "ShiftRight":
      return "sprint";
    default:
      return null;
  }
}
var DESK_KEY = "nswp:fps";
var DESK_WORDS = {
  intense: "Desk controls: intense",
  casual: "Desk controls: casual",
  nowIntense: "Intense: the mouse looks round. W, A, S, D walk, Shift runs, Space jumps, F uses what is in front of you, and Escape brings up this menu.",
  nowCasual: "Casual: click where you want to stand, twice to run there, and drag to look round. W, A, S, D walk, Shift runs and Space jumps."
};
var BRISK_WORDS = {
  nowIntense: "Intense: the mouse looks round. W, A, S, D walk, Shift sprints, Alt walks slowly. Space jumps, Ctrl or C crouches: do both to climb onto things. E or F uses what is in front of you. Hold the right mouse button or Z to look closer. Escape brings up this menu.",
  nowCasual: "Casual: click where you want to stand, twice to run there, and drag to look round. W, A, S, D walk, Shift sprints, Alt walks slowly. Space jumps, Ctrl or C crouches: do both to climb onto things. Hold the right mouse button or Z to look closer."
};
var hasMouse = () => startingForm() === "desk" && !headsetBrowser();
function startsIntense(arrived, key = DESK_KEY) {
  if (!hasMouse()) return false;
  const prefers = arrivedSettings().intense;
  if (typeof prefers === "boolean") return prefers;
  try {
    const saved = localStorage.getItem(key);
    return saved === "0" ? false : saved === "1" || arrived || VISITOR_DEFAULTS.deskIntense;
  } catch {
    return arrived || VISITOR_DEFAULTS.deskIntense;
  }
}
function keepIntense(on, key = DESK_KEY) {
  try {
    localStorage.setItem(key, on ? "1" : "0");
  } catch {
  }
}
function keptIntense(key = DESK_KEY) {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}
var mouseNote = (key) => `The mouse looks round now. Press ${key ? `${key.toUpperCase()} or ` : ""}Esc for the menu.`;
var MOUSE_NOTED_KEY = "nswp:mouse-noted";
var DESK_QUESTION = {
  casual: "Casual: click to walk, drag to look",
  intense: "Intense: the mouse looks, keys walk"
};
var mouseClick = false;
var takingMouse = () => mouseClick;
function boxHasKeys() {
  let at = document.activeElement;
  while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
  return !!at && isTypingBox(at);
}
var isTypingBox = (t) => t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT";
function createFps(o) {
  const key = o.keep ?? DESK_KEY;
  const mouse = hasMouse();
  let enabled = startsIntense(o.arrived === true, key);
  let answered = typeof arrivedSettings().intense === "boolean" || o.arrived === true || keptIntense(key);
  if (mouse) {
    if (typeof arrivedSettings().intense === "boolean" || o.arrived) keepIntense(enabled, key);
    reportSettings("moving", () => answered ? { intense: enabled } : {}, (now) => void (typeof now.intense === "boolean" && setEnabled(now.intense)));
  }
  let noted = false;
  try {
    noted = localStorage.getItem(MOUSE_NOTED_KEY) === "1";
  } catch {
  }
  const noteTold = () => {
    if (noted) return;
    noted = true;
    try {
      localStorage.setItem(MOUSE_NOTED_KEY, "1");
    } catch {
    }
  };
  if (mouse) reportSettings("mouse-noted", () => noted || arrivedSettings().mouseNoted ? { mouseNoted: true } : {}, (now) => void (now.mouseNoted && noteTold()));
  const tellMouse = () => {
    if (arrivedSettings().mouseNoted) noteTold();
    if (noted || gameMenu()) return;
    noteTold();
    const { keys, presence } = o.controls.view();
    o.controls.say(mouseNote(presence === "hidden" ? null : keys.menu));
  };
  const held = {};
  let pitch = 0;
  let weLetGo = false;
  let clicked = false;
  let pressedAsking = false;
  let closedAt = -1;
  let shown = false;
  const looking = () => document.pointerLockElement === o.dom;
  let lockedBefore = typeof document !== "undefined" && looking();
  const gameMenu = () => o.controls.worldTile?.toggle === true;
  const leftFree = () => !!o.freeCursor?.() || clientFreesMouse();
  const active = () => enabled && !o.presenting() && !leftFree();
  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = "position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;opacity:.75;box-shadow:0 0 0 1px rgba(0,0,0,.55);pointer-events:none;z-index:5;display:none";
  document.body.append(dot);
  const panelUp = () => clientPanelOpen();
  const look = () => {
    if (!active() || o.hud?.open || looking() || panelUp()) return;
    try {
      const asked = o.dom.requestPointerLock();
      asked?.catch?.(() => {
      });
    } catch {
    }
  };
  const letGo = () => {
    if (!looking()) return;
    weLetGo = true;
    document.exitPointerLock();
  };
  const free = (e) => !looking() && !o.hud?.open && !panelUp() && e.target === o.dom && e.buttons === 0;
  const onMove = (e) => {
    if (!active() || panelUp() || !(looking() || free(e) && !repliesUp())) return;
    const next = lookAfter(o.rig.rotation.y, pitch, e.movementX, e.movementY, LOOK_SPEED * lookScale() * aimScale() * (o.brisk?.()?.look ?? 1));
    o.rig.rotation.y = next.yaw;
    pitch = next.pitch;
    o.camera.rotation.x = pitch;
  };
  const onDown = (e) => {
    if (!active() || e.button !== 0 || panelUp()) return;
    if (looking()) return repliesUp() ? void 0 : o.onUse("click");
    if (!gameMenu() && !o.hud?.open) {
      mouseClick = !clicked;
      clicked = true;
      try {
        if (!repliesUp()) o.onUse("click");
      } finally {
        mouseClick = false;
      }
      if (boxHasKeys()) return;
      pressedAsking = true;
    }
    look();
  };
  const onLock = () => {
    const now = looking();
    if (now === lockedBefore) return;
    lockedBefore = now;
    const afterPress = pressedAsking;
    pressedAsking = false;
    clicked = false;
    if (now) {
      if (!active() || panelUp() || o.hud?.open || afterPress && boxHasKeys()) letGo();
      else tellMouse();
      return;
    }
    for (const k of Object.keys(held)) held[k] = false;
    if (active() && !gameMenu() && !weLetGo && o.hud && !o.hud.open) o.hud.setOpen(true);
    weLetGo = false;
  };
  const typing = (e) => {
    const t = e.target;
    return !!t && isTypingBox(t);
  };
  const onKey = (e) => {
    if (!active() || typing(e)) return;
    if (e.code === "Escape") {
      if (e.defaultPrevented || gameMenu()) {
        if (looking()) letGo();
        return;
      }
      if (looking()) {
        letGo();
        o.hud?.setOpen(true);
      } else if (o.hud && !o.hud.open && performance.now() - closedAt > 80) o.hud.setOpen(true);
      return;
    }
    if (o.hud?.open || panelUp()) return;
    if (!looking() && !e.repeat && !gameMenu()) look();
    const which = heldKey(e.code);
    if (which) {
      held[which] = true;
      if (e.code.startsWith("Arrow")) e.preventDefault();
      return;
    }
    const brisk = !!o.brisk?.();
    if (usesThings(e.code) && !e.repeat && (brisk ? briskPress(e) : plainPress(e))) o.onUse("key");
  };
  const onKeyUp = (e) => {
    const which = heldKey(e.code);
    if (which) held[which] = false;
  };
  const onBlur = () => {
    for (const k of Object.keys(held)) held[k] = false;
  };
  o.dom.addEventListener("mousedown", onDown);
  document.addEventListener("mousemove", onMove);
  document.addEventListener("pointerlockchange", onLock);
  addEventListener("keydown", onKey);
  addEventListener("keyup", onKeyUp);
  addEventListener("blur", onBlur);
  const onFocus = (e) => {
    const t = e.composedPath?.()[0] ?? e.target;
    if (!t || !isTypingBox(t)) return;
    if (!looking()) return;
    for (const k of Object.keys(held)) held[k] = false;
    letGo();
  };
  document.addEventListener("focusin", onFocus);
  const stopPanel = onClientSignIn((up) => {
    if (!up) return;
    for (const k of Object.keys(held)) held[k] = false;
    letGo();
  });
  const stopFreed = onClientFreesMouse((free2) => {
    if (!enabled || o.presenting()) return;
    if (!free2) {
      pitch = Math.min(PITCH_LIMIT, Math.max(-PITCH_LIMIT, flatTilt(o.camera.rotation)));
      tiltKept.add(o.camera);
      return;
    }
    tiltKept.delete(o.camera);
    letGo();
    clicked = false;
    onBlur();
  });
  const stopSignals = o.controls.onSignal((name) => {
    if (name === "menuOpen") {
      clicked = false;
      letGo();
    }
    if (name === "menuClose") {
      closedAt = performance.now();
      setTimeout(look, 0);
    }
  });
  const setEnabled = (on) => {
    const next = on && mouse;
    if (mouse) {
      answered = true;
      keepIntense(next, key);
    }
    if (next === enabled) return;
    enabled = next;
    if (!enabled) {
      letGo();
      pitch = 0;
      o.camera.rotation.x = 0;
      onBlur();
      dot.style.display = "none";
      o.dom.style.cursor = "";
    }
  };
  const wordsNow = (intense) => {
    const words = o.brisk?.() ? BRISK_WORDS : DESK_WORDS;
    return intense ? words.nowIntense : words.nowCasual;
  };
  o.controls.add({
    id: "fps",
    section: "moving",
    icon: "step",
    on: () => enabled,
    // No mouse, no mouse look. And not in a headset, where it has no meaning.
    hidden: () => !mouse || o.presenting(),
    label: () => enabled ? DESK_WORDS.intense : DESK_WORDS.casual,
    act: () => {
      setEnabled(!enabled);
      if (enabled) noteTold();
      o.controls.say(wordsNow(enabled));
    }
  });
  let asking = false;
  const answer = (intense) => {
    asking = false;
    setEnabled(intense);
    if (intense) noteTold();
    o.controls.say(wordsNow(intense));
  };
  o.controls.addSection({ id: "how-you-move-desk", label: "How you move", icon: "step", note: () => asking ? "You can change this whenever you like, in Moving." : "" });
  o.controls.add(
    { id: "desk-casual", section: "how-you-move-desk", icon: "step", hidden: () => !asking || o.presenting(), label: DESK_QUESTION.casual, act: () => answer(false) },
    { id: "desk-intense", section: "how-you-move-desk", icon: "look", hidden: () => !asking || o.presenting(), label: DESK_QUESTION.intense, act: () => answer(true) }
  );
  const stopAskingDesk = o.controls.onSignal((name) => {
    if (name === "menuClose" && asking) answer(false);
  });
  let askTimer = 0;
  if (mouse && !answered && mayAskDeskMoving()) {
    askTimer = window.setTimeout(() => {
      if (answered || o.presenting() || o.mayAsk?.() === false) return;
      asking = true;
      o.controls.signal("show:how-you-move-desk");
    }, 1200);
  }
  const at = o.camera.position.clone();
  return {
    get enabled() {
      return enabled && !leftFree();
    },
    setEnabled,
    get looking() {
      return looking();
    },
    update(dt) {
      if (!active()) {
        if (looking()) letGo();
        if (shown) {
          onBlur();
          shown = false;
          dot.style.display = "none";
          o.dom.style.cursor = "";
        }
        return false;
      }
      const aiming = !o.hud?.open && (looking() || !repliesUp());
      if (aiming !== shown) {
        shown = aiming;
      }
      dot.style.display = aiming && (o.middleDot?.() ?? true) ? "block" : "none";
      o.dom.style.cursor = aiming ? "none" : "";
      if (o.hud?.open) return true;
      const brisk = o.brisk?.();
      if (brisk) {
        brisk.walk(dt, held, o.rig.rotation.y);
        return true;
      }
      const crouched = o.crouched?.() ?? false;
      const [dx, dz] = strideOf(crouched ? { ...held, sprint: false } : held, o.rig.rotation.y, (o.speed ?? 2.4) * (crouched ? CROUCH_PACE : 1), dt);
      if (!dx && !dz) return true;
      o.camera.getWorldPosition(at);
      if (o.canStand(at.x + dx, at.z + dz)) {
        o.rig.position.x += dx;
        o.rig.position.z += dz;
      } else if (o.canStand(at.x + dx, at.z)) o.rig.position.x += dx;
      else if (o.canStand(at.x, at.z + dz)) o.rig.position.z += dz;
      else o.onBlocked?.();
      return true;
    },
    dispose() {
      clearTimeout(askTimer);
      stopAskingDesk();
      letGo();
      dot.remove();
      stopSignals();
      stopPanel();
      stopFreed();
      o.controls.remove("fps");
      o.dom.removeEventListener("mousedown", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("pointerlockchange", onLock);
      removeEventListener("keydown", onKey);
      removeEventListener("keyup", onKeyUp);
      removeEventListener("blur", onBlur);
      document.removeEventListener("focusin", onFocus);
    }
  };
}

// packages/sdk/src/models-switch.ts
var MODELS_KEY = "nswp:models";
var showing = null;
var modelWatchers = /* @__PURE__ */ new Set();
var keepModels = (on) => {
  try {
    if (on) globalThis.localStorage?.removeItem(MODELS_KEY);
    else globalThis.localStorage?.setItem(MODELS_KEY, "off");
  } catch {
  }
};
function showsModels() {
  if (showing !== null) return showing;
  const came = arrivedSettings().models;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(MODELS_KEY) ?? null;
  } catch {
  }
  showing = came ?? kept !== "off";
  if (came !== void 0) keepModels(showing);
  reportSettings("models", () => ({ models: showsModels() }), (now) => void (now.models !== void 0 && now.models !== showing && setShowsModels(now.models)));
  return showing;
}
function setShowsModels(on) {
  showsModels();
  showing = on;
  keepModels(on);
  for (const fn of modelWatchers) fn();
}
function onModelsChange(fn) {
  modelWatchers.add(fn);
  return () => void modelWatchers.delete(fn);
}

// packages/sdk/src/visitor-switches.ts
var VISITOR_SWITCHES = [
  "people-pictures",
  "people-models",
  "room-chat-show",
  "room-arrive-unseen",
  "fov",
  // In Sound, which both fill: the volumes, the hum's switch and the visitor's own music are the client's (sound.ts).
  // What is the world's there is the piece it is playing.
  "sound-all",
  "sound-effects",
  "sound-music",
  "sound-voices",
  "sound-hum",
  "sound-words",
  // "Sound comes late? Nudge" travels as the volumes do, so it is the client's too; its line goes with it. How long
  // sound takes to reach them is the client's to show as well: the same browser, the same speakers or headphones and
  // the same nudge, so one row says it. Said by the world too, it stood twice under a client (f97218dc, found
  // 2026-12-11); a world still keeps its own figure for its singers, and only stops describing the row.
  "sound-nudge",
  "sound-nudge-hint",
  "sound-delay",
  "juke-add",
  "juke-play",
  "juke-next",
  "juke-remove",
  "juke-place",
  "juke-previous",
  "juke-back",
  "juke-forward",
  "juke-shuffle",
  "juke-repeat",
  "juke-bar",
  // In Moving, which both fill: how they move at a desk, how fast they look round, and how they move in a headset
  // (fps.ts, desk.ts, input.ts) are the visitor's, each a setting that travels. What is the world's there is what
  // it does for them: a jump.
  "fps",
  "look-speed",
  "move-style",
  "move-mode",
  "turn-mode",
  "move-hand",
  "move-narrow",
  "move-fade"
];
var visitorsOwnRow = (id) => VISITOR_SWITCHES.includes(id) || id.startsWith("juke-") || id.startsWith("song-");
var picturesSwitch = (controls) => ({
  id: "people-pictures",
  section: "people",
  icon: "selfie",
  on: () => showsPictures(),
  label: () => showsPictures() ? "Profile pictures: on" : "Profile pictures: off",
  short: "Pictures",
  act: () => {
    setShowsPictures(!showsPictures());
    controls.say(showsPictures() ? "People's own pictures are shown over their names. Each is fetched from wherever its owner keeps it, which tells that place your address." : "No pictures are fetched or shown, here or in the next world.");
  }
});
var modelsSwitch = (controls) => ({
  id: "people-models",
  section: "people",
  icon: "people",
  on: () => showsModels(),
  label: () => showsModels() ? "Show people's own models: on" : "Show people's own models: off",
  short: "Models",
  act: () => {
    setShowsModels(!showsModels());
    controls.say(showsModels() ? "People who wear a model of their own are drawn as it here, and in the next world that draws them." : "Everyone is drawn as their simple look, here and in the next world.");
  }
});
var chatSwitch = (tell) => ({
  id: "room-chat-show",
  section: "room",
  icon: "chat",
  label: () => showsChat() ? "Written chat: on" : "Written chat: off",
  on: () => showsChat(),
  act: () => {
    setShowsChat(!showsChat());
    tell(showsChat() ? "What people write in a room is shown to you, and you can write. It goes only to the people in the room, and is kept nowhere." : "Nothing anyone writes is shown to you, here or in the next world, and nobody is told.");
  }
});
var UNSEEN_KEY = "nswp:unseen";
var unseen = null;
function arrivesUnseen() {
  if (unseen !== null) return unseen;
  const came = arrivedSettings().unseen;
  let kept = null;
  try {
    kept = localStorage.getItem(UNSEEN_KEY);
  } catch {
  }
  unseen = came ?? kept === "1";
  if (came !== void 0) keepUnseen(unseen);
  reportSettings("unseen", () => ({ unseen: arrivesUnseen() }), (now) => void (now.unseen !== void 0 && now.unseen !== unseen && setArrivesUnseen(now.unseen)));
  return unseen;
}
var keepUnseen = (on) => {
  try {
    if (on) localStorage.setItem(UNSEEN_KEY, "1");
    else localStorage.removeItem(UNSEEN_KEY);
  } catch {
  }
};
function setArrivesUnseen(on) {
  arrivesUnseen();
  unseen = on;
  keepUnseen(on);
}
var unseenSwitch = (tell) => ({
  id: "room-arrive-unseen",
  section: "room",
  icon: "you",
  label: () => arrivesUnseen() ? "Arrive unseen: on" : "Arrive unseen: off",
  on: () => arrivesUnseen(),
  act: () => {
    setArrivesUnseen(!arrivesUnseen());
    tell(arrivesUnseen() ? "Next time, you'll arrive out of the room: nobody sees you until you join." : "Next time, you'll arrive in the room: others there see you, your microphone off.");
  }
});
var desk = null;
var deskChoice = (keep2) => {
  if (desk) {
    if (keep2 !== void 0 && keep2 !== desk.key) {
      desk.key = keep2;
      desk.intense = startsIntense(false, keep2);
      desk.chosen = typeof arrivedSettings().intense === "boolean" || keptIntense(keep2);
    }
    return desk;
  }
  const key = keep2 ?? DESK_KEY;
  const now = desk = { intense: startsIntense(false, key), chosen: typeof arrivedSettings().intense === "boolean" || keptIntense(key), key };
  reportSettings(
    "moving",
    () => now.chosen ? { intense: now.intense } : {},
    (said) => {
      if (typeof said.intense !== "boolean") return;
      now.intense = said.intense;
      now.chosen = true;
      keepIntense(now.intense, now.key);
    }
  );
  return now;
};
function deskMovingSwitch(controls, o = {}) {
  const choice = deskChoice(o.keep);
  return {
    id: "fps",
    section: "moving",
    icon: "step",
    on: () => choice.intense,
    hidden: () => !hasMouse() || o.presenting?.() === true,
    label: () => choice.intense ? DESK_WORDS.intense : DESK_WORDS.casual,
    act: () => {
      choice.intense = !choice.intense;
      choice.chosen = true;
      keepIntense(choice.intense, choice.key);
      controls.say(choice.intense ? DESK_WORDS.nowIntense : DESK_WORDS.nowCasual);
    }
  };
}
function askDeskMoving(controls, o = {}) {
  const choice = deskChoice(o.keep);
  let asking = false;
  const answer = (intense) => {
    asking = false;
    choice.intense = intense;
    choice.chosen = true;
    keepIntense(intense, choice.key);
    controls.say(intense ? DESK_WORDS.nowIntense : DESK_WORDS.nowCasual);
    controls.setTheme({});
  };
  controls.addSection({ id: "how-you-move-desk", label: "How you move", icon: "step", note: () => asking ? "You can change this whenever you like, in Moving." : "" });
  controls.add(
    { id: "desk-casual", section: "how-you-move-desk", icon: "step", hidden: () => !asking || o.presenting?.() === true, label: DESK_QUESTION.casual, act: () => answer(false) },
    { id: "desk-intense", section: "how-you-move-desk", icon: "look", hidden: () => !asking || o.presenting?.() === true, label: DESK_QUESTION.intense, act: () => answer(true) }
  );
  const stopSignals = controls.onSignal((name) => {
    if (name === "menuClose" && asking) answer(false);
  });
  let timer = null;
  if (hasMouse() && !choice.chosen && mayAskDeskMoving()) {
    timer = setTimeout(() => {
      timer = null;
      if (choice.chosen || o.presenting?.() === true) return;
      asking = true;
      controls.signal("show:how-you-move-desk");
    }, o.after ?? 1200);
  }
  return () => {
    if (timer) clearTimeout(timer);
    stopSignals();
    controls.remove("desk-casual");
    controls.remove("desk-intense");
  };
}

export {
  LOOK_STEPS,
  FOV_STEPS,
  lookScale,
  setAimScale,
  setLookScale,
  visitorFov,
  setVisitorFov,
  onDeskChange,
  addDeskControls,
  watchFov,
  showsModels,
  onModelsChange,
  mayAskHowTheyMove,
  BRISK,
  createBriskBody,
  briskPace,
  createBriskWalk,
  briskWant,
  moveInParts,
  closerFov,
  createBriskZoom,
  briskPress,
  CTRL_W_WORDS,
  tellOfCtrlW,
  createBrisk,
  tellReplies,
  repliesShown,
  repliesUp,
  CROUCH_DROP,
  CROUCH_PACE,
  CROUCH_EASE_S,
  createCrouch,
  WALK_SPEED,
  RUN,
  KEY_TURN,
  TOP_SPEED,
  DOUBLE_TAP,
  TAP_REACH,
  PATH_MOST,
  FACE_RATE,
  DRAG_LOOK,
  TILT_LIMIT,
  LEVEL_RATE,
  dragTurn,
  levelled,
  createDragLook,
  reachOf,
  dotsBetween,
  createStepPace,
  stepAlong,
  createStroll,
  LOOK_SPEED,
  PITCH_LIMIT,
  SPRINT,
  lookAfter,
  strideOf,
  heldKey,
  hasMouse,
  takingMouse,
  createFps,
  VISITOR_SWITCHES,
  visitorsOwnRow,
  picturesSwitch,
  modelsSwitch,
  chatSwitch,
  arrivesUnseen,
  setArrivesUnseen,
  unseenSwitch,
  deskMovingSwitch,
  askDeskMoving
};
