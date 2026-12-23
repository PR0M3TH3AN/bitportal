import {
  markReloaded
} from "./shared-QJXX5VPY.js";
import {
  leavingOnPurpose,
  leftOnPurpose
} from "./shared-KZVZT63N.js";
import {
  canHoldKeys,
  holdKeys
} from "./shared-VC5A5HZJ.js";
import "./shared-QLSLERQ3.js";

// packages/sdk/src/keep-open.ts
var GAME_KEYS = [
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "KeyQ",
  "KeyE",
  "KeyR",
  "KeyF",
  "KeyC",
  "KeyG",
  "KeyT",
  "KeyN",
  "Tab",
  "Digit1",
  "Digit2",
  "Digit3",
  "Digit4",
  "Digit5",
  "Digit6",
  "Digit7",
  "Digit8",
  "Digit9"
];
var CANT_HOLD_KEYS = "This browser can't keep Ctrl+W from closing the tab.";
var typing = (e) => {
  const at = e.composedPath?.()[0] ?? e.target;
  return !!at && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.tagName === "SELECT" || at.isContentEditable === true);
};
var isGameKey = (code) => GAME_KEYS.includes(code);
var refusable = (e) => (e.ctrlKey || e.metaKey) && !e.altKey && isGameKey(e.code) && !typing(e);
function refuseShortcuts(o) {
  const refuse = (e) => {
    if (refusable(e) && o.keysInUse()) e.preventDefault();
  };
  if (typeof addEventListener === "function") addEventListener("keydown", refuse, true);
  return {
    stop() {
      if (typeof removeEventListener === "function") removeEventListener("keydown", refuse, true);
    }
  };
}
function keepOpen(o) {
  let giveBack = null;
  let stopped = false;
  let said = false;
  const ask = (e) => {
    if (stopped || !o.playing() || leftOnPurpose()) return;
    e.preventDefault();
    e.returnValue = "";
  };
  const refuse = (e) => {
    if (!stopped && refusable(e) && o.keysInUse()) e.preventDefault();
  };
  const sayOnce = (e) => {
    if (said || stopped || !o.say || canHoldKeys() || e.code !== "ControlLeft" && e.code !== "ControlRight") return;
    if (typeof document === "undefined" || !document.fullscreenElement || !o.atDesk() || !o.keysInUse()) return;
    said = true;
    o.say(CANT_HOLD_KEYS);
  };
  const check = () => {
    const want = !stopped && o.atDesk() && (typeof document === "undefined" || document.visibilityState !== "hidden");
    if (want && !giveBack) giveBack = holdKeys(GAME_KEYS);
    else if (!want && giveBack) {
      giveBack();
      giveBack = null;
    }
  };
  if (typeof addEventListener === "function") {
    addEventListener("beforeunload", ask);
    addEventListener("keydown", refuse, true);
    addEventListener("keydown", sayOnce, true);
  }
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", check);
  check();
  return {
    check,
    get holding() {
      return !!giveBack;
    },
    stop() {
      if (stopped) return;
      stopped = true;
      check();
      if (typeof removeEventListener === "function") {
        removeEventListener("beforeunload", ask);
        removeEventListener("keydown", refuse, true);
        removeEventListener("keydown", sayOnce, true);
      }
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", check);
    }
  };
}
export {
  CANT_HOLD_KEYS,
  GAME_KEYS,
  keepOpen,
  leavingOnPurpose,
  markReloaded,
  refuseShortcuts
};
