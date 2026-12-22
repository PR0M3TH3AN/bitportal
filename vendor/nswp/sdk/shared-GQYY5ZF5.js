import {
  arrivedSettings,
  askClientForScreen,
  clientHoldsScreen,
  clientScreenFilled,
  clientScreenSettled,
  currentForm,
  framed,
  meetClient,
  onClientScreen,
  reportSettings
} from "./shared-GREYRXEQ.js";

// packages/sdk/src/ui/fullscreen.ts
var resumed = false;
var waiting = false;
var FULL_KEY = "nswp:full";
var prefers = false;
var keepFull = (on) => {
  prefers = on;
  try {
    if (on) localStorage.setItem(FULL_KEY, "1");
    else localStorage.removeItem(FULL_KEY);
  } catch {
  }
};
var prefersFullscreen = () => prefers;
var held = false;
var holdFullscreen = (on) => {
  held = on;
};
var mayFillHere = null;
function pageMayFill() {
  if (typeof document === "undefined") return false;
  if (framed() && (clientHoldsScreen() || !clientScreenSettled())) return false;
  if (mayFillHere === null) {
    try {
      mayFillHere = !!document.fullscreenEnabled;
    } catch {
      mayFillHere = false;
    }
  }
  return mayFillHere;
}
function resumeFullscreen(presenting = () => false, mode = "resume") {
  if (resumed || typeof document === "undefined") return;
  resumed = true;
  if (mode === "manual") {
    meetClient();
    return;
  }
  const came = arrivedSettings().full;
  let kept = false;
  try {
    kept = localStorage.getItem(FULL_KEY) === "1";
  } catch {
  }
  if (came === void 0) prefers = kept;
  else keepFull(came);
  reportSettings("screen", () => ({ full: prefers }));
  meetClient();
  const mayAsk = framed();
  waiting = prefers && (mayAsk || pageMayFill() && !document.fullscreenElement);
  if (!waiting) return;
  const presses = ["keydown", "pointerdown", "pointerup", "touchend"];
  const stop = () => {
    waiting = false;
    for (const type of presses) removeEventListener(type, onPress, true);
    document.removeEventListener("fullscreenchange", onChange);
    forget();
  };
  const onChange = () => {
    if (document.fullscreenElement || clientScreenFilled()) stop();
  };
  const forget = onClientScreen(onChange);
  const onPress = (e) => {
    if (e.code === "Escape" || held || presenting() || document.fullscreenElement) return;
    if (clientHoldsScreen()) return void (clientScreenFilled() ? stop() : askClientForScreen(true));
    if (!pageMayFill()) return;
    void document.documentElement.requestFullscreen().then(stop, () => {
    });
  };
  for (const type of presses) addEventListener(type, onPress, true);
  document.addEventListener("fullscreenchange", onChange);
  onChange();
}
var isFilled = () => clientHoldsScreen() ? clientScreenFilled() : !!document.fullscreenElement;
var canFill = () => clientHoldsScreen() || pageMayFill();
function fullscreenState() {
  return !canFill() ? "unavailable" : isFilled() ? "fullscreen" : "windowed";
}
var fullscreenWaiting = () => waiting && canFill() && !isFilled();
function fullscreenAction(controls, presenting) {
  resumeFullscreen(presenting);
  presentingNow = presenting;
  watchEscape();
  setTimeout(() => {
    if (waiting && !held && !presenting() && canFill() && !isFilled()) controls.say("Press any key, or click, to fill the screen again.");
  }, 600);
  onClientScreen(() => controls.setTarget(""));
  return {
    id: "fullscreen",
    section: "view",
    icon: "full",
    on: () => prefers,
    // Not every browser lets a page fill the screen (a phone's often won't), and a headset already does.
    hidden: () => !canFill() || presenting(),
    // It says what they prefer, in every world, and whether the screen is filled just now.
    label: () => !prefers ? "Fullscreen: off" : isFilled() ? "Fullscreen: on, in every world" : "Fullscreen: on, in every world. Press to fill the screen again",
    act: async () => {
      const fill = !isFilled();
      if (!fill) keepFull(false);
      if (clientHoldsScreen()) {
        if (fill) keepFull(true);
        askClientForScreen(fill);
        return void controls.setTarget("");
      }
      try {
        if (fill) {
          await document.documentElement.requestFullscreen();
          keepFull(true);
        } else await leaveFullscreen();
      } catch {
        controls.say("This browser wouldn't go fullscreen.");
      }
      controls.setTarget("");
    }
  };
}
var keyboard = () => typeof navigator === "undefined" ? void 0 : navigator.keyboard;
var holding = false;
var keysHeldNow = [];
var leaving = false;
var watching = false;
var leftByBrowser = /* @__PURE__ */ new Set();
function onBrowserLeftFullscreen(fn) {
  leftByBrowser.add(fn);
  return () => void leftByBrowser.delete(fn);
}
var keysWanted = /* @__PURE__ */ new Map();
var keysLockCall = 0;
var keysLocked = false;
var keysLockListening = false;
function relockKeys() {
  if (typeof document === "undefined") return;
  const filled = !!document.fullscreenElement;
  const keys = filled ? [.../* @__PURE__ */ new Set([...watching ? ["Escape"] : [], ...[...keysWanted.values()].flat()])] : [];
  const call = ++keysLockCall;
  holding = false;
  keysHeldNow = [];
  if (!keys.length) {
    if (keysLocked) {
      try {
        keyboard()?.unlock?.();
      } catch {
      }
    }
    keysLocked = false;
    return;
  }
  try {
    const p = keyboard()?.lock?.(keys);
    if (!p) return;
    keysLocked = true;
    void p.then(
      () => {
        if (call !== keysLockCall || !document.fullscreenElement) return;
        keysHeldNow = keys;
        holding = keys.includes("Escape");
      },
      () => {
        if (call === keysLockCall) keysLocked = false;
      }
    );
  } catch {
  }
}
var listenForKeysLock = () => {
  if (keysLockListening || typeof document === "undefined") return;
  keysLockListening = true;
  document.addEventListener("fullscreenchange", relockKeys);
};
function holdKeys(keys) {
  const id = /* @__PURE__ */ Symbol("held");
  keysWanted.set(id, [...keys]);
  listenForKeysLock();
  relockKeys();
  return () => {
    if (keysWanted.delete(id)) relockKeys();
  };
}
var canHoldKeys = () => typeof keyboard()?.lock === "function";
function watchEscape() {
  if (watching || typeof document === "undefined") return;
  watching = true;
  listenForKeysLock();
  let wasFilled = !!document.fullscreenElement;
  const onChange = () => {
    const filled = !!document.fullscreenElement;
    if (!filled) {
      if (wasFilled && !leaving) for (const fn of [...leftByBrowser]) fn();
      leaving = false;
    }
    wasFilled = filled;
  };
  document.addEventListener("fullscreenchange", onChange);
  relockKeys();
}
var escapeHeld = () => holding && typeof document !== "undefined" && !!document.fullscreenElement;
function escapeDoes(state) {
  if (state.menuOpen) return state.held ? "leave-fullscreen" : "close-menu";
  return state.held ? "open-menu" : "nothing";
}
async function leaveFullscreen() {
  if (typeof document === "undefined" || !document.fullscreenElement) return;
  leaving = true;
  try {
    await document.exitFullscreen();
  } catch {
    leaving = false;
  }
}
function fullPlace(o) {
  if (o.left >= o.from + o.gap && o.right <= o.to - o.gap) return "middle";
  return o.to - o.from >= o.tile + 2 * o.gap ? "beside" : "under";
}
var presentingNow = () => false;
var fullscreenButton = {
  shown() {
    if (typeof document === "undefined" || presentingNow()) return false;
    return canFill() && !isFilled() && currentForm() === "desk";
  },
  label: "Full screen",
  async press(controls) {
    if (clientHoldsScreen()) {
      keepFull(true);
      askClientForScreen(true);
      return;
    }
    try {
      await document.documentElement.requestFullscreen();
      keepFull(true);
    } catch {
      controls?.say("This browser wouldn't go fullscreen.");
    }
  }
};

export {
  prefersFullscreen,
  holdFullscreen,
  resumeFullscreen,
  fullscreenState,
  fullscreenWaiting,
  fullscreenAction,
  onBrowserLeftFullscreen,
  holdKeys,
  canHoldKeys,
  watchEscape,
  escapeHeld,
  escapeDoes,
  leaveFullscreen,
  fullPlace,
  fullscreenButton
};
