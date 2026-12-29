// packages/sdk/src/settings.ts
import { cleanMenuSettings, cleanSettings } from "@nswp/core";
var arrived = {};
var parts = /* @__PURE__ */ new Map();
var takers = /* @__PURE__ */ new Map();
function arriveWith(settings) {
  arrived = cleanSettings(settings);
}
function arrivedSettings() {
  return arrived;
}
function reportSettings(part, now, take) {
  parts.set(part, now);
  if (take) takers.set(part, take);
  else takers.delete(part);
  return () => {
    if (parts.get(part) !== now) return;
    parts.delete(part);
    takers.delete(part);
  };
}
function changeSettings(settings) {
  const changed = cleanMenuSettings(settings);
  arrived = { ...arrived, ...changed, ...changed.sound || arrived.sound ? { sound: { ...arrived.sound, ...changed.sound } } : {} };
  for (const take of [...takers.values()]) {
    try {
      take(changed);
    } catch {
    }
  }
  return changed;
}
function currentSettings() {
  let out = cleanSettings(arrived);
  for (const now of parts.values()) {
    let said = {};
    try {
      said = cleanSettings(now());
    } catch {
    }
    out = { ...out, ...said, ...said.sound || out.sound ? { sound: { ...out.sound, ...said.sound } } : {} };
  }
  return cleanSettings(out);
}

// packages/sdk/src/client-frame.ts
var framed = () => {
  try {
    return typeof window !== "undefined" && window.parent !== window;
  } catch {
    return false;
  }
};
var copiedRefused = (copy, inFrame = framed()) => inFrame ? `What you copied can't be read in a world shown inside another page. Open this world by its own address, ${copy.charAt(0).toLowerCase()}${copy.slice(1)}, and press again.` : `What you copied couldn't be read here. ${copy}, allow this site to read what you copy, and press again.`;
var mayShareScreen = (inFrame = framed()) => {
  if (!inFrame) return true;
  try {
    const policy = document;
    const says = policy.permissionsPolicy?.allowsFeature ?? policy.featurePolicy?.allowsFeature;
    return typeof says === "function" ? says.call(policy.permissionsPolicy ?? policy.featurePolicy, "display-capture") === true : null;
  } catch {
    return null;
  }
};
var parentOrigin = "";
var CLIENT_WORD_MS = 1500;
var firstHas = null;
var hasWatchers = /* @__PURE__ */ new Set();
var hasWaiters = /* @__PURE__ */ new Set();
function heardClientHas(room, origin = parentOrigin, seen = {}) {
  if (firstHas) return;
  const said = seen.look !== void 0;
  const look = { said, look: said ? seen.look ?? null : null, avatar: said && seen.look !== null ? seen.avatar ?? null : null };
  firstHas = { room: room?.joined === true && room.mic === true ? { joined: true, mic: true } : null, look, origin };
  for (const fn of [...hasWaiters]) fn();
  for (const fn of [...hasWatchers]) fn();
}
function onClientHas(fn) {
  if (firstHas) {
    fn(firstHas.look, firstHas.origin);
    return () => {
    };
  }
  const once = () => {
    hasWatchers.delete(once);
    if (firstHas) fn(firstHas.look, firstHas.origin);
  };
  hasWatchers.add(once);
  return () => void hasWatchers.delete(once);
}
function clientRoomWord(named, waitMs = CLIENT_WORD_MS) {
  const answer = () => firstHas?.room && firstHas.origin && firstHas.origin !== "null" && named(firstHas.origin) ? firstHas.room : null;
  if (firstHas || !framed()) return Promise.resolve(answer());
  return new Promise((ok) => {
    const done = () => {
      clearTimeout(late);
      hasWaiters.delete(done);
      ok(answer());
    };
    const late = setTimeout(done, waitMs);
    hasWaiters.add(done);
  });
}
var clientSpokeMenu = () => firstHas !== null;
function micLentHere() {
  try {
    const doc = globalThis.document;
    const policy = doc?.permissionsPolicy ?? doc?.featurePolicy;
    return policy ? policy.allowsFeature("microphone") === true : null;
  } catch {
    return null;
  }
}
var micAnswer = null;
function askClientForMic(waitMs = CLIENT_WORD_MS) {
  if (!framed()) return Promise.resolve(null);
  micAnswer?.("no");
  return new Promise((ok) => {
    const late = setTimeout(() => {
      micAnswer = null;
      ok(null);
    }, waitMs);
    micAnswer = (answer) => {
      clearTimeout(late);
      micAnswer = null;
      ok(answer);
    };
    sayToClient({ mic: "wanted" });
  });
}
function heardClientMic(answer) {
  micAnswer?.(answer);
}
var logAnswer = null;
var logClears = /* @__PURE__ */ new Set();
function askClientForLog(waitMs = CLIENT_WORD_MS) {
  if (!framed() || !clientSpokeMenu()) return Promise.resolve(null);
  logAnswer?.(null);
  return new Promise((ok) => {
    const done = (said) => {
      clearTimeout(late);
      logAnswer = null;
      ok(said);
    };
    const late = setTimeout(() => done(null), waitMs);
    logAnswer = done;
    sayToClient({ log: "wanted" });
  });
}
function heardClientLog(log) {
  if (log === "clear") for (const fn of [...logClears]) fn(parentOrigin);
  else logAnswer?.({ parts: log, origin: parentOrigin });
}
function onClientLogClear(fn) {
  logClears.add(fn);
  return () => void logClears.delete(fn);
}
var framedBy = () => {
  try {
    const above = framed() ? location.ancestorOrigins?.[0] : void 0;
    return above ? new URL(above).host : "";
  } catch {
    return "";
  }
};
var screenNotHere = (by = framedBy()) => {
  const named = `Sharing your screen isn't available in a world shown inside ${by}.`;
  return [by && named.length <= 120 ? named : "Sharing your screen isn't available in a world shown inside another page.", "Open this world by its own address."];
};
var holds = false;
var filled = false;
var screenSpoken = false;
var metAt = null;
var menuSpoken = 0;
var saidHereAt = null;
var menuHearer = null;
var menuUnheard = [];
var askHearer = null;
var answeredAsk = false;
var met = false;
var watchers = /* @__PURE__ */ new Set();
var mouseWord = false;
var mouseWatchers = /* @__PURE__ */ new Set();
var signInAt = null;
var panelOpen = false;
var panelFailed = false;
var panelWatchers = /* @__PURE__ */ new Set();
var menuPlace = null;
function setMenuPlace(fn) {
  menuPlace = fn;
}
var clientHoldsScreen = () => holds;
var SCREEN_WAIT_MS = 2e3;
var clientScreenSettled = () => screenSpoken || metAt !== null && screenClock() - metAt >= SCREEN_WAIT_MS;
var screenClock = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var clientScreenFilled = () => holds && filled;
function onClientScreen(fn) {
  watchers.add(fn);
  return () => void watchers.delete(fn);
}
var clientMouse = () => ({ free: mouseWord, origin: parentOrigin });
function onClientMouseWord(fn) {
  mouseWatchers.add(fn);
  return () => void mouseWatchers.delete(fn);
}
var say = (words) => {
  try {
    window.parent.postMessage({ nswp: words.nswp, ...words }, "*");
  } catch {
  }
};
function speakMenu(version) {
  if (saidHereAt === null) menuSpoken = version;
}
var sinceHere = () => saidHereAt === null ? null : performance.now() - saidHereAt;
function hearClientMenu(fn) {
  menuHearer = fn;
  if (!fn) return;
  const waiting2 = menuUnheard;
  menuUnheard = [];
  for (const word of waiting2) fn(word);
}
function hearClientAsk(fn) {
  askHearer = fn;
}
function sayToClient(word) {
  if (framed()) say({ ...word, nswp: "menu" });
}
function sayLeaving(going) {
  if (framed()) say({ nswp: "leaving", going });
}
function askClientForScreen(fill) {
  if (framed()) say({ nswp: "screen", fill });
}
var clientSignsInAt = () => signInAt;
var clientPanelOpen = () => panelOpen;
function onClientSignIn(fn) {
  panelWatchers.add(fn);
  return () => void panelWatchers.delete(fn);
}
function askClientForSignIn(mode = "ask") {
  if (!framed() || !signInAt) return false;
  let menu = null;
  try {
    menu = menuPlace?.() ?? null;
  } catch {
  }
  say({ nswp: "sign-in", mode, ...menu ? { menu } : {} });
  return true;
}
var secureOrigin = (address) => {
  if (typeof address !== "string" || address.length > 200) return null;
  try {
    const u = new URL(address);
    return u.protocol === "https:" && u.origin === address.replace(/\/$/, "") ? u.origin : null;
  } catch {
    return null;
  }
};
var sayHere = (again = false) => {
  let at = "/";
  try {
    at = `${location.pathname}${location.search}`.slice(0, 300);
  } catch {
  }
  say({ nswp: "here", at, ...menuSpoken ? { menu: menuSpoken } : {}, ...again ? { again: true } : {} });
};
function meetClient() {
  if (met || !framed()) return;
  met = true;
  metAt = screenClock();
  addEventListener("message", (e) => {
    if (e.source !== window.parent) return;
    parentOrigin = typeof e.origin === "string" ? e.origin : "";
    const said = e.data;
    if (!said || typeof said !== "object") return;
    if (said.nswp === "menu") {
      if (menuHearer) menuHearer(said);
      else if (menuSpoken && menuUnheard.length < 32) menuUnheard.push(said);
      return;
    }
    if (said.nswp === "sign-in" && typeof said.open === "boolean") {
      const failed = !said.open && said.failed === true;
      if (failed) {
        panelFailed = true;
        signInAt = null;
      }
      if (panelOpen === said.open && !failed) return;
      panelOpen = said.open;
      for (const fn of panelWatchers) fn(panelOpen, failed, !said.open && said.allowed === true);
      if (failed) for (const fn of watchers) fn();
      return;
    }
    if (said.nswp === "here" && said.ask === true) {
      if (saidHereAt === null || answeredAsk || typeof document !== "undefined" && document.readyState !== "complete") return;
      answeredAsk = true;
      sayHere(true);
      if (lookSaid) say(JSON.parse(lookSaid));
      askHearer?.();
      return;
    }
    if (said.nswp !== "screen" || typeof said.holds !== "boolean") return;
    const was = `${holds}${filled}${signInAt}`;
    screenSpoken = true;
    holds = said.holds;
    filled = said.filled === true;
    if (said.signIn !== void 0 && !panelFailed) signInAt = secureOrigin(said.signIn);
    if (was !== `${holds}${filled}${signInAt}`) for (const fn of watchers) fn();
    const free = said.mouse === "free";
    if (free === mouseWord) return;
    mouseWord = free;
    for (const fn of mouseWatchers) fn();
  });
  const hello = () => {
    saidHereAt = performance.now();
    sayHere();
    if (lookWaiting) {
      const waiting2 = lookWaiting;
      lookWaiting = null;
      sayWorldLook(waiting2);
    }
  };
  if (typeof queueMicrotask === "function") queueMicrotask(hello);
  else hello();
}
meetClient();
var saver = null;
function setSaver(next) {
  saver = next;
}
var making = () => saver?.making?.() ?? false;
var sent = () => new Promise((resolve) => setTimeout(resolve, 0));
var handUp = (file) => saver?.handUp(file) ?? false;
var savesWait = () => saver?.waits() ?? false;
var lookSaid = "";
var lookWaiting = null;
var SIX_HEX = /^#[0-9a-f]{6}$/;
function sayWorldLook(look, ui) {
  if (!framed()) return;
  const word = { nswp: "look" };
  for (const k of ["accent", "ink", "glass", "warn"]) {
    const v = typeof look[k] === "string" ? look[k].toLowerCase() : "";
    if (!SIX_HEX.test(v)) return;
    word[k] = v;
  }
  if (ui) word.ui = ui;
  const key = JSON.stringify(word);
  if (key === lookSaid) return;
  if (saidHereAt === null) {
    lookWaiting = word;
    return;
  }
  lookSaid = key;
  lookWaiting = null;
  say(word);
}

// packages/sdk/src/form.ts
var matches = (query) => {
  try {
    return typeof matchMedia === "function" && matchMedia(query).matches;
  } catch {
    return false;
  }
};
function deviceForms() {
  const touch = typeof navigator !== "undefined" && navigator.maxTouchPoints > 0 || matches("(any-pointer: coarse)");
  const mouse = matches("(any-pointer: fine)");
  return { touch, mouse, main: matches("(pointer: fine)") ? "desk" : "touch" };
}
function formFor(said, device) {
  if (said === "touch" && device.touch) return "touch";
  if (said === "desk" && device.mouse) return "desk";
  return device.main;
}
var arrived2;
var used;
var watching = false;
function arriveAs(form) {
  arrived2 = form;
  watch();
}
function startingForm() {
  return formFor(arrived2, deviceForms());
}
function currentForm() {
  watch();
  return used ?? startingForm();
}
function usedForm() {
  watch();
  return used;
}
function watch() {
  if (watching || typeof addEventListener !== "function") return;
  watching = true;
  addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "touch") used = "touch";
      else if (e.pointerType === "mouse") used = "desk";
    },
    { capture: true, passive: true }
  );
}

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
var watching2 = false;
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
  const filled2 = !!document.fullscreenElement;
  const keys = filled2 ? [.../* @__PURE__ */ new Set([...watching2 ? ["Escape"] : [], ...[...keysWanted.values()].flat()])] : [];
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
  if (watching2 || typeof document === "undefined") return;
  watching2 = true;
  listenForKeysLock();
  let wasFilled = !!document.fullscreenElement;
  const onChange = () => {
    const filled2 = !!document.fullscreenElement;
    if (!filled2) {
      if (wasFilled && !leaving) for (const fn of [...leftByBrowser]) fn();
      leaving = false;
    }
    wasFilled = filled2;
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

// packages/sdk/src/leaving.ts
var onPurposeUntil = 0;
var LAST_WORDS_MS = 1e3;
var lastWords = /* @__PURE__ */ new Set();
function beforeLeaving(send) {
  lastWords.add(send);
  return () => void lastWords.delete(send);
}
function sendLastWords() {
  if (!lastWords.size) return null;
  return new Promise((done) => {
    const timer = setTimeout(done, LAST_WORDS_MS);
    void Promise.allSettled([...lastWords].map(async (send) => send())).then(() => {
      clearTimeout(timer);
      done();
    });
  });
}
function leavingOnPurpose() {
  onPurposeUntil = Date.now() + 5e3;
}
var leftOnPurpose = () => Date.now() < onPurposeUntil;

export {
  arriveWith,
  arrivedSettings,
  reportSettings,
  changeSettings,
  currentSettings,
  framed,
  copiedRefused,
  mayShareScreen,
  CLIENT_WORD_MS,
  heardClientHas,
  onClientHas,
  clientRoomWord,
  clientSpokeMenu,
  micLentHere,
  askClientForMic,
  heardClientMic,
  askClientForLog,
  heardClientLog,
  onClientLogClear,
  screenNotHere,
  setMenuPlace,
  onClientScreen,
  clientMouse,
  onClientMouseWord,
  speakMenu,
  sinceHere,
  hearClientMenu,
  hearClientAsk,
  sayToClient,
  sayLeaving,
  clientSignsInAt,
  clientPanelOpen,
  onClientSignIn,
  askClientForSignIn,
  setSaver,
  making,
  sent,
  handUp,
  savesWait,
  sayWorldLook,
  deviceForms,
  formFor,
  arriveAs,
  startingForm,
  currentForm,
  usedForm,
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
  fullscreenButton,
  beforeLeaving,
  sendLastWords,
  leavingOnPurpose,
  leftOnPurpose
};
