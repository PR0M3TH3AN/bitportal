// BitPulse public surface counters. Standalone first-party script, no remote dependencies.
(() => {
  "use strict";
  if (window.BitPulseUsage) return;
  const hosts = {
    "https://portal.bitblocks.network": [
      "bitportal",
      "lobby",
      "world",
      "landing",
    ],
  };
  // Daily counts this address may send: name -> [app, times a page, words, words].
  const counts = {
    "https://portal.bitblocks.network": {
      place: [
        "bitportal",
        1,
        "room listed-world other",
        "came-up never-said not-shown whole-tab",
      ],
      "place-time": ["bitportal", 1, "@time", "@device"],
      crossing: [
        "bitportal",
        10,
        "browser headset page",
        "went stayed failed unreachable not-here not-found",
      ],
      arrive: ["bitportal", 1, "room cyberspace", "drawn no-graphics"],
      "arrive-time": ["bitportal", 1, "@time", "@device"],
      menu: ["bitportal", 1, "ready failed", "@device"],
      message: [
        "agents",
        10,
        "sent confirmed read answered failed silent",
        "claude codex",
      ],
      "companion-reply": [
        "companions",
        10,
        "model-a model-b other",
        "ok refused unreachable rate-limited timed-out empty stopped",
      ],
      "companion-first-words": [
        "companions",
        10,
        "model-a model-b other",
        "@time",
      ],
      "companion-fallback": [
        "companions",
        10,
        "chat decisions speech hearing sight",
        "no-key refused unreachable",
      ],
      "feed-first": ["bitfeed", 1, "kept relays", "@time"],
      "feed-result": ["bitfeed", 1, "full short empty error none-in-10s"],
      "feed-relays": ["bitfeed", 1, "all one-missing some-missing none"],
      "feed-rank": ["bitfeed", 1, "@work"],
    },
  };
  // Addresses that count signed-in pages or play.
  const inside = { "https://portal.bitblocks.network": true };
  const shared = {
    "@time": "under-500ms 500ms-1s 1-2s 2-4s 4-8s 8-15s 15-30s 30-60s over-60s",
    "@work": "under-16ms 16-50ms 50-200ms over-200ms",
    "@device": "quest-3s phone desktop unknown",
  };
  const key = "bitpulse.usage.v1";
  // The words below are version 2. No count is sent until they have been shown.
  const wordsKey = "bitpulse.usage.words";
  const words =
    "BitPulse counts views. It may also count what kind of page, feature and device was used, whether it worked, how it ended and how well it ran. " +
    (inside[location.origin]
      ? "That can include pages you're signed in to, and games. "
      : "") +
    "It never sends an account, a page address, or which product, person, place or file it was. " +
    "Cloudflare handles the connection, including your IP. Only daily totals are saved.";
  const inert = Object.freeze({
    enabled: () => false,
    stop() {},
    setEnabled() {},
    setSurface() {},
  });
  // One milestone per public surface for the entire document, including remounts.
  const sent = new Set();
  let running;
  const [owner, ...surfaces] = hosts[location.origin] || [];
  const worlds = owner === "bitportal" || owner === "forge";
  const blocked = () =>
    navigator.globalPrivacyControl === true ||
    [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack].some(
      (value) => value === "1" || value === "yes",
    );
  const allowed = (app) => window === window.top && !!owner && app === owner;
  let failed = false;
  function refusal() {
    return (
      worlds && document.cookie.split(/;\s*/).includes("__Secure-bpWorldsOff=1")
    );
  }
  function enabled() {
    try {
      if (failed || blocked() || refusal()) return false;
      const value = localStorage.getItem(key);
      return value === null || value === "seen" || value === "on";
    } catch {
      return false;
    }
  }
  const listeners = new Set();
  function notify() {
    for (const fn of listeners) fn();
  }
  function change(on) {
    if (typeof on !== "boolean" || (on && blocked())) return;
    try {
      localStorage.setItem(key, on ? "on" : "off");
      if (worlds)
        document.cookie =
          "__Secure-bpWorldsOff=1; Path=/; Domain=bitblocks.network; Secure; SameSite=Strict; Max-Age=" +
          (on ? "0" : "34560000");
    } catch {
      failed = true;
    }
    if (!on) {
      held.length = 0;
      for (const controller of counting) controller.abort();
    }
    notify();
  }
  function post(body, pending) {
    const controller = new AbortController();
    pending.add(controller);
    const expiry = setTimeout(() => controller.abort(), 5000);
    try {
      fetch("https://collect.relay.bitblocks.network/v1/totals", {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        // A press on a link counts too, although its page is leaving.
        keepalive: true,
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
        .catch(() => {})
        .finally(() => {
          clearTimeout(expiry);
          pending.delete(controller);
        });
    } catch {
      clearTimeout(expiry);
      pending.delete(controller);
    }
  }
  const names = (window === window.top && counts[location.origin]) || {};
  const held = [];
  const counting = new Set();
  const made = new Map();
  function noticed() {
    try {
      return localStorage.getItem(wordsKey) === "2";
    } catch {
      return false;
    }
  }
  // True while this person still has to be shown the words, by the app's own
  // notice. False for anyone who turned counting off.
  function needsNotice() {
    return Object.keys(names).length > 0 && enabled() && !noticed();
  }
  // Call once the notice is really in front of them.
  function noticeShown() {
    try {
      localStorage.setItem(wordsKey, "2");
    } catch {
      return;
    }
    for (const body of held.splice(0)) if (enabled()) post(body, counting);
  }
  // Count one outcome. A name or word that isn't on the list is dropped.
  function count(name, a, b) {
    try {
      if (!Object.hasOwn(names, name) || !enabled()) return;
      const [app, times, first, second] = names[name];
      const listed = (list, word) =>
        (Object.hasOwn(shared, list) ? shared[list] : list)
          .split(" ")
          .includes(word);
      if (!listed(first, a) || (second ? !listed(second, b) : b !== undefined))
        return;
      const slot = times ? name : [name, a, b].join();
      const used = made.get(slot) || 0;
      if (used >= (times || 1)) return;
      made.set(slot, used + 1);
      const body = { v: 2, app, count: name, a };
      if (second) body.b = b;
      if (noticed()) post(body, counting);
      else if (held.length < 40) held.push(body);
    } catch {
      // Counting must never get in an app's way.
    }
  }
  function step(ms, ends, list) {
    if (typeof ms !== "number" || !(ms >= 0) || !shared[list]) return;
    const at = ends.findIndex((end) => ms < end);
    return shared[list].split(" ").at(at);
  }
  const time = (ms) =>
    step(ms, [500, 1000, 2000, 4000, 8000, 15000, 30000, 60000], "@time");
  const work = (ms) => step(ms, [16, 50, 200], "@work");
  // A privacy page can edit preferences without starting a counter.
  function bind(input, { app } = {}) {
    if (!input || input.type !== "checkbox") return () => {};
    if (!allowed(app)) {
      input.checked = false;
      input.disabled = true;
      return () => {};
    }
    function update() {
      input.checked = enabled();
      input.disabled = failed || blocked();
    }
    function save() {
      change(input.checked);
    }
    input.addEventListener("change", save);
    listeners.add(update);
    window.addEventListener("storage", update);
    window.addEventListener("pageshow", update);
    window.addEventListener("focus", update);
    update();
    return () => {
      listeners.delete(update);
      input.removeEventListener("change", save);
      window.removeEventListener("storage", update);
      window.removeEventListener("pageshow", update);
      window.removeEventListener("focus", update);
    };
  }
  function install({ app, surface, eligible, mount } = {}) {
    if (
      !allowed(app) ||
      typeof eligible !== "function" ||
      !document.body ||
      (mount && !(mount instanceof HTMLElement))
    )
      return inert;
    if (running) return running;
    let stopped = false,
      elapsed = 0,
      last,
      timer;
    const pending = new Set();
    const read = () => !stopped && enabled();
    try {
      if (!blocked() && !refusal() && localStorage.getItem(key) === null)
        localStorage.setItem(key, "seen");
    } catch {
      failed = true;
    }
    let unmount;
    if (mount) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      label.append(
        input,
        worlds
          ? " Share anonymous usage totals across Portal and Forge"
          : " Share anonymous usage totals",
      );
      mount.append(label);
      const cleanup = bind(input, { app });
      unmount = () => {
        cleanup();
        label.remove();
      };
    }
    function reset() {
      last = undefined;
      elapsed = 0;
      for (const controller of pending) controller.abort();
      pending.clear();
    }
    function sync() {
      const on = read();
      if (!on) reset();
      return on;
    }
    function setEnabled(on) {
      if (!stopped) change(on);
    }
    function ready() {
      try {
        return (
          document.visibilityState === "visible" &&
          !document.prerendering &&
          surfaces.includes(surface) &&
          eligible() === true &&
          read()
        );
      } catch {
        return false;
      }
    }
    function count(metric) {
      const slot = surface + "/" + metric;
      if (sent.has(slot) || !ready()) return;
      sent.add(slot);
      post({ v: 1, app, surface, metric }, pending);
    }
    function tick() {
      if (!sync() || !ready()) {
        last = undefined;
        return;
      }
      const now = performance.now();
      if (last !== undefined)
        elapsed += Math.max(0, Math.min(1250, now - last));
      last = now;
      if (elapsed >= 10000) count("view");
      if (elapsed >= 30000) count("active30");
    }
    function pause() {
      last = undefined;
    }
    function setSurface(value) {
      if (!stopped && surface !== value) {
        reset();
        surface = value;
      }
    }
    function stop() {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
      reset();
      window.removeEventListener("storage", sync);
      document.removeEventListener("visibilitychange", pause);
      window.removeEventListener("pagehide", pause);
      listeners.delete(sync);
      unmount?.();
      running = undefined;
    }
    listeners.add(sync);
    window.addEventListener("storage", sync);
    document.addEventListener("visibilitychange", pause);
    window.addEventListener("pagehide", pause);
    running = Object.freeze({ stop, setEnabled, enabled: read, setSurface });
    tick();
    timer = setInterval(tick, 1000);
    return running;
  }
  window.BitPulseUsage = Object.freeze({
    install,
    bind,
    count,
    time,
    work,
    // An address with no counts keeps its own older words.
    words: Object.keys(names).length ? words : "",
    needsNotice,
    noticeShown,
  });
})();
