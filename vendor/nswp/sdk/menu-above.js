import {
  helpWords
} from "./shared-EGXGKKYY.js";
import {
  visitorsOwnRow
} from "./shared-WXYCALOT.js";
import {
  barWheel,
  overWorld
} from "./shared-36B4AUSG.js";
import {
  KIT_QUESTION_TABS,
  OFFER_ROW,
  addViewCover,
  isSummons,
  loadPicture,
  plainPress,
  viewCovers
} from "./shared-F5SPAEN2.js";
import "./shared-IDDLA4LG.js";
import "./shared-UH2BJWI5.js";
import "./shared-KZVZT63N.js";
import {
  changeSettings,
  currentSettings,
  framed,
  hearClientMenu,
  heardClientHas,
  heardClientLog,
  heardClientMic,
  sayToClient,
  setSaver,
  sinceHere,
  speakMenu,
  startingForm
} from "./shared-VC5A5HZJ.js";
import "./shared-QLSLERQ3.js";

// packages/sdk/src/menu-above.ts
import { LEAVE_MS, MENU_CARD_PICTURE, MENU_KEYS, MENU_TURNING_HZ, reportedSettings, MENU_LIMITS, MENU_MAKING_MS, MENU_SAVE_MS, menuSaveType, MENU_VERSION, MENU_VISITOR_TABS, MENU_WAIT_MS, readMenuWordDown } from "@nswp/core";

// packages/sdk/src/menu-keeper.ts
function keepMenu(controls, above, mount) {
  let own = null;
  let chatPane = null;
  let ownComing = null;
  let chatComing = false;
  let hidden = false;
  let gone = false;
  const chatIfNeeded = () => {
    if (gone || !above.has || own || chatPane || chatComing) return;
    if (!controls.chat.view().ready && !controls.feed.view().ready && !controls.letters.view().ready) return;
    chatComing = true;
    void Promise.resolve(mount("chat")).then(
      (pane) => {
        chatComing = false;
        if (gone || !above.has || own || chatPane) return pane.remove();
        chatPane = pane;
        if (hidden) pane.setHidden(true);
      },
      () => chatComing = false
    );
  };
  const settle = () => {
    if (gone) return Promise.resolve();
    if (above.has) {
      own?.remove();
      own = null;
      chatIfNeeded();
      return Promise.resolve();
    }
    chatPane?.remove();
    chatPane = null;
    if (own) return Promise.resolve();
    ownComing ??= Promise.resolve(mount()).then(
      (menu) => {
        ownComing = null;
        if (gone || above.has || own) menu.remove();
        else {
          own = menu;
          if (hidden) menu.setHidden(true);
        }
        return settle();
      },
      () => void (ownComing = null)
    );
    return ownComing;
  };
  let coverSoon = null;
  const coverNow = () => {
    const none = { top: 0, bottom: 0, left: 0, right: 0 };
    if (hidden) return none;
    const by = own ?? above.menu;
    try {
      return typeof by?.cover === "function" ? by.cover() : none;
    } catch {
      return none;
    }
  };
  const tellCover = () => {
    if (gone || coverSoon) return;
    coverSoon = setTimeout(() => {
      coverSoon = null;
      if (!gone) controls.setCover(coverNow());
    }, 60);
  };
  const onWindow = () => tellCover();
  if (typeof addEventListener === "function") addEventListener("resize", onWindow);
  const viewport = typeof visualViewport === "undefined" ? null : visualViewport;
  viewport?.addEventListener("resize", onWindow);
  const stopView = controls.subscribe(() => {
    chatIfNeeded();
    tellCover();
  });
  const stopSignals = controls.onSignal((name) => {
    if ((name === "chatOpen" || name === "feedOpen") && above.has && above.menu.open) above.menu.setOpen(false);
  });
  const stopChange = above.onChange(() => {
    void settle().then(tellCover);
    tellCover();
  });
  const ready = above.ready.then(() => settle()).then(() => tellCover());
  return {
    get open() {
      return own ? own.open : above.menu.open;
    },
    setOpen(open, at) {
      if (own) own.setOpen(open, at);
      else above.menu.setOpen(open, at);
    },
    setHidden(next) {
      hidden = next;
      own?.setHidden(next);
      chatPane?.setHidden(next);
      tellCover();
    },
    cover: coverNow,
    bounds() {
      if (hidden) return [];
      return own ? own.bounds() : [...above.menu.bounds(), ...chatPane ? chatPane.bounds() : []];
    },
    get own() {
      return own;
    },
    get chatPane() {
      return !!chatPane;
    },
    ready,
    remove() {
      gone = true;
      if (coverSoon) clearTimeout(coverSoon);
      if (typeof removeEventListener === "function") removeEventListener("resize", onWindow);
      viewport?.removeEventListener("resize", onWindow);
      stopView();
      stopSignals();
      stopChange();
      own?.remove();
      chatPane?.remove();
      own = null;
      chatPane = null;
    }
  };
}

// packages/sdk/src/ui/lent-tab.ts
var LENT = "lent:";
function createLentTab(controls, say) {
  let tab = null;
  let section = "";
  let rows = [];
  let letters = null;
  const up = (id, typed) => say({ tabPress: id, ...typed === void 0 ? {} : { typed } });
  const putAway = () => {
    for (const id of rows) controls.remove(id);
    rows = [];
    if (letters !== null) {
      letters = null;
      controls.letters.detach();
    }
  };
  return {
    take(next) {
      if (!next) {
        tab = null;
        putAway();
        return;
      }
      const sectionNow = `${LENT}${next.id}`;
      if (sectionNow !== section) putAway();
      section = sectionNow;
      tab = next;
      for (const id of rows) controls.remove(id);
      controls.addSection({ id: section, label: next.label, ...next.icon ? { icon: next.icon } : {}, note: () => tab && `${LENT}${tab.id}` === section ? tab.note ?? "" : "" });
      rows = next.rows.map((r) => `${LENT}${r.id}`);
      controls.add(
        ...next.rows.map(
          (r) => ({
            id: `${LENT}${r.id}`,
            section,
            label: r.label,
            ...r.short ? { short: r.short } : {},
            ...r.icon ? { icon: r.icon } : {},
            kind: r.kind,
            ...r.on === void 0 ? {} : { on: () => r.on === true },
            ...r.tone ? { tone: r.tone } : {},
            ...r.kind === "copy" ? { copy: r.copy ?? "" } : {},
            // A line is read, and a copy row is copied here: neither goes up. A field goes up with what was typed.
            act: (typed) => {
              if (r.kind === "button") up(r.id);
              else if (r.kind === "field" && typed !== void 0) up(r.id, typed);
            }
          })
        )
      );
      const l = next.letters;
      if (!l) {
        if (letters !== null) letters = null, controls.letters.detach();
        return;
      }
      if (letters === l.id) return void controls.letters.touch();
      letters = l.id;
      const now = () => tab?.letters;
      controls.letters.attach({
        with: () => now()?.with ?? "",
        lines: () => (now()?.lines ?? []).map((x) => ({ key: x.key, mine: x.mine, who: x.who, text: x.text, at: x.at, ...x.state ? { state: x.state } : {} })),
        ordered: true,
        limit: l.limit,
        title: (name) => now()?.title || name,
        lead: () => now()?.lead ?? "",
        said: () => now()?.said ?? "",
        suggestion: () => now()?.suggestion ?? "",
        // Sent up as words; the client sends it, and its next words show it on its way, or gone.
        send: async (text) => {
          const id = now()?.id;
          if (!id) return { ok: false, said: "That conversation has gone." };
          up(id, text);
          return { ok: true, said: "" };
        }
      });
      controls.signal("open:letters");
    }
  };
}

// packages/sdk/src/menu-above.ts
speakMenu(MENU_VERSION);
async function bitmapOf(from) {
  if (typeof createImageBitmap !== "function") return null;
  const source = typeof from === "string" ? await loadPicture(from) : from;
  if (!source) return null;
  const size = source;
  const w = size.videoWidth || size.naturalWidth || (typeof size.width === "number" ? size.width : 0);
  const h = size.videoHeight || size.naturalHeight || (typeof size.height === "number" ? size.height : 0);
  if (!w || !h) return null;
  const k = Math.min(1, MENU_LIMITS.picture / Math.max(w, h));
  try {
    return await createImageBitmap(source, { resizeWidth: Math.max(1, Math.round(w * k)), resizeHeight: Math.max(1, Math.round(h * k)), resizeQuality: "medium" });
  } catch {
    return null;
  }
}
var CLIENTS = [
  ...MENU_VISITOR_TABS.filter((t) => t !== "following" && t !== "messages"),
  // The kit's one-time questions on how a visitor moves. At a desk each is asked by whoever draws the console,
  // which above a world is the client; in a headset the world draws the console, and asks there.
  ...KIT_QUESTION_TABS,
  // The VR way's Wallet and Files (ui/vr-wallet.ts, `VR_WALLET_TAB`, `VR_FILES_TAB`): the visitor's own, as the
  // client's own Wallet and Files are, and never a world's to send up, from a world or from a page of the client's.
  // In a headset the world draws its own menu, and they are in it there.
  "bl-wallet",
  "bl-files"
];
var ASKS_FIRST = "bl-asks";
var VISITORS_ROWS = ["back", "main", "home", "go-home", "doors", "list", "agents"];
var COLOR = /^#[0-9a-f]{6}$/;
var EVERY_MS = 125;
var rowOf = (item, onBar) => ({
  id: item.id,
  label: item.label,
  ...item.short && item.short !== item.label ? { short: item.short } : {},
  ...item.icon ? { icon: item.icon } : {},
  kind: item.kind,
  ...item.on === null ? {} : { on: item.on },
  ...item.tone === "normal" ? {} : { tone: item.tone },
  ...COLOR.test(item.color) ? { color: item.color } : {},
  ...item.mark ? { mark: item.mark } : {},
  ...item.faint ? { faint: true } : {},
  ...onBar ? { bar: true } : {},
  ...item.kind === "copy" ? { copy: item.copy ?? "" } : {},
  ...item.kind === "file" ? { accept: [...item.accept ?? []] } : {}
});
var cardOf = (card) => ({
  title: card.title,
  ...card.tag ? { tag: card.tag } : {},
  ...card.proven ? { proven: true } : {},
  ...card.sub ? { sub: card.sub } : {},
  ...card.copy ? { copy: card.copy } : {},
  ...card.text ? { text: card.text.slice(0, MENU_LIMITS.note) } : {},
  ...COLOR.test(card.color) ? { color: card.color } : {},
  ...card.now.length ? { now: card.now } : {},
  ...card.acts?.length ? { acts: card.acts } : {},
  // A card the world's own menu draws again and again ("Your look"'s preview): its pictures follow alone, several a
  // second, while its tab is the one shown above (`MENU_TURNING_HZ`).
  ...card.draw ? { turning: true } : {}
});
function leftOutAbove(own) {
  return own ? CLIENTS.filter((id) => !MENU_VISITOR_TABS.includes(id)) : CLIENTS;
}
function describeWorld(view, state = {}, help = "", own = false) {
  const onBar = new Set(view.hotbar.map((i) => i.id));
  const leftOut = leftOutAbove(own);
  const kits = (id) => visitorsOwnRow(id) || own && id.startsWith("look-");
  const about = help.trim().length <= MENU_LIMITS.note ? help.trim() : "";
  return {
    title: view.title.slice(0, MENU_LIMITS.title),
    level: view.level,
    ...view.playing ? { playing: true } : {},
    corner: view.corner,
    // A world that has taken every key says so, and the client leaves the digits alone.
    keys: view.keys.hotbar || view.keys.menu !== null,
    // The hand what is held is drawn in, from the controls (`setHeldSide`), said only where it is the left.
    state: view.heldSide === "left" ? { ...state, heldSide: "left" } : state,
    target: view.target ? [view.target, ...view.detail].slice(0, 6) : [],
    loading: view.loading,
    sections: [...view.sections].sort((a, b) => Number(b.id === ASKS_FIRST) - Number(a.id === ASKS_FIRST)).filter((s) => !leftOut.includes(s.id) && !s.id.startsWith(LENT)).map((s) => ({
      id: s.id,
      label: s.label,
      ...s.icon ? { icon: s.icon } : {},
      ...s.id === "help" ? about ? { note: about } : {} : s.note ? { note: s.note } : {},
      ...s.card ? { card: cardOf(s.card) } : {},
      // Not the way home, and not a switch that changes one of the visitor's travelling settings: those are the
      // client's own rows, which it draws itself inside this tab.
      // Not the visitor's own rows, and not a bar that is moved along: no word of these carries one.
      rows: s.items.filter((i) => !(s.id === "travel" && !own && VISITORS_ROWS.includes(i.id)) && !kits(i.id) && i.kind !== "slider").map((i) => rowOf(i, onBar.has(i.id) && !i.id.startsWith(OFFER_ROW)))
    })).filter((s) => s.rows.length > 0 || s.card || s.id === "help" && about),
    // That there is a fault log here the client can work, and whether it is open (world-log.ts, `addLogControls`).
    ...(() => {
      const help2 = view.sections.find((s) => s.id === "help")?.items ?? [];
      return help2.some((i) => i.id === "log-on") ? { log: { open: help2.some((i) => i.id === "log-copy") } } : {};
    })(),
    // The world's own tile beside the client's arch (core `MenuTile`): its name and icon, and its tabs or its press.
    ...view.world ? { tile: { name: view.world.name, ...view.world.icon ? { icon: view.world.icon } : {}, ...view.world.press ? { press: true, ...view.world.toggle ? { toggle: true } : {} } : { tabs: view.world.tabs } } } : {},
    // What is in the visitor's hand does on a press ("Fire", "Reload"): the keys that lead the world's own bar. They
    // stand in the Bag, the visitor's own tab, which is never said upward: so they go up as rows of no tab, and lead
    // the client's bar as they lead the world's (core `MenuWorld.hand`). None on a touch screen, where the world
    // draws them under the thumb.
    ...(() => {
      const hand = view.hotbar.filter((i) => i.lead && i.kind === "button" && !i.id.startsWith(OFFER_ROW)).slice(0, MENU_LIMITS.hand);
      return hand.length ? { hand: hand.map((i) => rowOf(i, false)) } : {};
    })()
  };
}
var nameless = (file) => typeof file.name === "string" ? file.slice(0, file.size, file.type) : file;
var rowsOf = (world) => new Map(
  [...world.sections.flatMap((s) => s.rows), ...world.hand ?? []].map((r) => [r.id, { kind: r.kind, accept: r.accept ?? [] }])
);
function portAbove(controls, opts = {}) {
  const above = opts.above ?? { framed, sinceHere, say: sayToClient, hear: hearClientMenu };
  const keys = opts.keys ?? (typeof window === "undefined" ? null : window);
  const watchers = /* @__PURE__ */ new Set();
  let has = false;
  let known = false;
  let settle = () => {
  };
  const ready = new Promise((resolve) => settle = resolve);
  const know = () => {
    if (known) return;
    known = true;
    settle(has);
  };
  if (!above.framed()) {
    know();
    return { ready, has: false, onChange: () => () => {
    }, menu: { open: false, setOpen: (_open, _at) => {
    }, cover: () => ({ top: 0, bottom: 0, left: 0, right: 0 }), bounds: () => [] }, dispose: () => {
    } };
  }
  let named = /* @__PURE__ */ new Map();
  const makePicture = opts.picture ?? bitmapOf;
  const said = /* @__PURE__ */ new Map();
  const making = /* @__PURE__ */ new Map();
  const want = (key, from) => {
    if (!from || said.get(key) === from || making.get(key) === from) return;
    making.set(key, from);
    const done = () => void (making.get(key) === from && making.delete(key));
    void makePicture(from).then(
      (picture) => {
        done();
        if (!picture || !has || !open || making.has(key)) return;
        above.say({ picture, id: key });
        said.set(key, from);
      },
      done
    );
  };
  const picturesOf = (view) => {
    if (!open) return;
    const leftOut = leftOutAbove(opts.own === true);
    for (const s of view.sections) {
      if (leftOut.includes(s.id)) continue;
      if (s.card?.picture) want(`${MENU_CARD_PICTURE}${s.id}`, s.card.picture);
      for (const i of s.items) if (i.picture && named.has(i.id)) want(i.id, i.picture());
    }
  };
  const buttonsOnView = () => {
    const px = (n) => Math.min(MENU_LIMITS.covers, Math.max(0, Math.round(n)));
    const boxes = viewCovers(["buttons"]).map((b) => ({ x: px(b.x), y: px(b.y), width: px(b.w), height: px(b.h) })).filter((b) => b.width > 0 && b.height > 0).slice(0, MENU_LIMITS.buttons);
    return boxes.length ? { buttons: boxes } : {};
  };
  let toldNoSignOut = false;
  const stateNow = () => {
    const state = opts.state?.() ?? {};
    if (state.named && !state.guest && !opts.signOut && !toldNoSignOut) {
      toldNoSignOut = true;
      globalThis.console?.warn?.('nswp: this page says who the visitor is (`named`) and gives portAbove no `signOut`, so the menu above offers no "Sign out" here. Give it one that forgets them on this page.');
    }
    return { ...state, signOut: !!opts.signOut };
  };
  let last = "";
  let lastAt = -Infinity;
  let waiting = null;
  const describe = () => {
    waiting = null;
    if (!has) return;
    const view = controls.view();
    const world = { ...describeWorld(view, stateNow(), opts.help?.() ?? "", opts.own === true), ...buttonsOnView() };
    const text = JSON.stringify(world);
    if (text !== last) {
      last = text;
      lastAt = performance.now();
      named = rowsOf(world);
      above.say({ world });
      const cards = new Set(world.sections.filter((s) => s.card).map((s) => `${MENU_CARD_PICTURE}${s.id}`));
      for (const key of [...said.keys()]) if (!named.has(key) && !cards.has(key)) said.delete(key);
    }
    picturesOf(view);
    reportBack();
  };
  const changed = () => {
    if (!has || waiting) return;
    waiting = setTimeout(describe, Math.max(0, EVERY_MS - (performance.now() - lastAt)));
  };
  let presenting = false;
  let reported = "";
  let taking = false;
  const comfortNow = () => JSON.stringify(reportedSettings(currentSettings()));
  const reportBack = () => {
    if (taking) return;
    const now = opts.state?.().headset?.presenting === true;
    if (now !== presenting) {
      presenting = now;
      reported = comfortNow();
      return;
    }
    if (!has || !presenting) return;
    const comfort = comfortNow();
    if (comfort === reported) return;
    reported = comfort;
    above.say({ settings: JSON.parse(comfort) });
  };
  const takeSettings = (settings) => {
    taking = true;
    try {
      changeSettings(settings);
    } finally {
      taking = false;
    }
    reported = comfortNow();
  };
  const stopView = controls.subscribe(changed);
  const stopAsking = controls.onSignal((name) => {
    if (has && name.startsWith("show:")) above.say({ show: name.slice(5) });
  });
  const tick = setInterval(changed, 400);
  const stopSay = controls.onSay((text, more) => {
    if (has && text) above.say({ say: text.slice(0, MENU_LIMITS.say), ...more ? { more: more.slice(0, MENU_LIMITS.sayMore) } : {} });
  });
  const setHas = (next) => {
    if (next === has) return know();
    has = next;
    last = "";
    open = false;
    tabAbove = null;
    turnStop();
    covers = null;
    if (has) describe();
    else {
      lent.take(null);
      if (waiting) clearTimeout(waiting);
      waiting = null;
      named = /* @__PURE__ */ new Map();
      saving = null;
      hearPlaying(false);
    }
    know();
    for (const fn of [...watchers]) fn(has);
  };
  let saving = null;
  const awaited = () => !!saving && saving.left > 0 && performance.now() < saving.until;
  let playing = false;
  const hearPlaying = (on) => {
    if (on === playing) return;
    playing = on;
    opts.playing?.(on);
  };
  setSaver({
    handUp(file) {
      if (!has || !awaited() || !menuSaveType(file.type) || file.size < 1 || file.size > MENU_LIMITS.save) return false;
      saving.left--;
      above.say({ save: file, id: saving.id });
      return true;
    },
    waits: () => has && !awaited(),
    // What the press asked for is being made, and may take a while: said once for a press, at once, and the press
    // is then held open for longer, counted from the press itself. Nothing is said for a press that isn't waiting.
    making() {
      if (!has || !awaited() || saving.told || saving.left < MENU_LIMITS.saves) return false;
      saving.told = true;
      saving.until = saving.at + MENU_MAKING_MS;
      above.say({ making: saving.id });
      return true;
    }
  });
  let tabAbove = null;
  let turning = null;
  let turnMaking = false;
  const turnStop = () => {
    if (turning) clearInterval(turning);
    turning = null;
  };
  const turnOnce = () => {
    if (!has || !open || !tabAbove || turnMaking) return;
    if (leftOutAbove(opts.own === true).includes(tabAbove)) return;
    const card = controls.view().sections.find((s) => s.id === tabAbove)?.card;
    const now = card?.draw?.();
    if (!now) return;
    const tab = tabAbove;
    turnMaking = true;
    void makePicture(now).then(
      (picture) => {
        turnMaking = false;
        if (!picture || !has || !open || tabAbove !== tab) return;
        above.say({ picture, id: `${MENU_CARD_PICTURE}${tab}` });
        picture.close?.();
      },
      () => turnMaking = false
    );
  };
  const turnFor = () => {
    if (!has || !open || !tabAbove) return turnStop();
    if (!turning) turning = setInterval(turnOnce, Math.round(1e3 / MENU_TURNING_HZ));
    turnOnce();
  };
  let leaving = null;
  let open = false;
  const lent = createLentTab(controls, (word) => has && above.say(word));
  let covers = null;
  const viewSize = () => opts.view?.() ?? { w: typeof innerWidth === "number" ? innerWidth : 0, h: typeof innerHeight === "number" ? innerHeight : 0 };
  above.hear((data) => {
    const word = readMenuWordDown(data);
    if (!word) return;
    if (word.what === "has") {
      if (word.has) {
        takeSettings(word.settings);
        heardClientHas(word.room ?? null, void 0, { ...word.look !== void 0 ? { look: word.look } : {}, ...word.avatar !== void 0 ? { avatar: word.avatar } : {} });
      }
      return setHas(word.has);
    }
    if (!has) return;
    if (word.what === "settings") return void takeSettings(word.settings);
    if (word.what === "playing") return void hearPlaying(word.playing);
    if (word.what === "covers") return void (covers = word.covers);
    if (word.what === "mic") return void heardClientMic(word.mic);
    if (word.what === "log") return void heardClientLog(word.log);
    if (word.what === "clientTab") return void lent.take(word.tab);
    if (word.what === "tile") return void (controls.view().world?.press && controls.worldTile?.press?.());
    if (word.what === "press") {
      const row = named.get(word.press);
      if (!row) return;
      if (word.file) return void (row.kind === "file" && row.accept.includes(word.kind) && controls.run(word.press, void 0, word.name ? word.file : nameless(word.file)));
      if (row.kind === "save") {
        const at = performance.now();
        saving = { id: word.press, at, until: at + MENU_SAVE_MS, left: MENU_LIMITS.saves, told: false };
      }
      return void controls.run(word.press, word.field);
    }
    if (word.what === "open") {
      tabAbove = word.open ? word.tab ?? null : null;
      if (word.open === open) return void turnFor();
      open = word.open;
      said.clear();
      making.clear();
      controls.signal(open ? "menuOpen" : "menuClose");
      turnFor();
      if (open) changed();
      return;
    }
    if (word.what === "sign") return void opts.signOut?.();
    if (word.what === "go" && !leaving) {
      opts.home?.();
      leaving = setTimeout(() => leaving = null, LEAVE_MS);
    }
  });
  const tell = (key) => above.say({ key });
  const typing = (e) => {
    const at = e.composedPath?.()[0];
    return !!at && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.tagName === "SELECT" || at.isContentEditable === true);
  };
  const notch = barWheel();
  let browsingUntil = 0;
  const canBrowse = () => {
    if (!has || open || startingForm() !== "desk" || controls.hud === "own" || controls.presence !== "full") return false;
    return controls.view().keys.hotbar;
  };
  const wheel = (e) => {
    if (!has || open || !overWorld(e)) return;
    const dir = notch(e);
    if (!dir || !canBrowse()) return;
    e.preventDefault();
    browsingUntil = performance.now() + 2400;
    tell(dir > 0 ? "bar-next" : "bar-prev");
  };
  const cancelBrowse = () => {
    browsingUntil = 0;
  };
  const onKey = (e) => {
    if (!has || !plainPress(e) || typing(e)) return;
    const choose = e.key === "Enter" && !e.repeat && !e.shiftKey && !e.ctrlKey && performance.now() < browsingUntil;
    cancelBrowse();
    if (choose && canBrowse()) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return tell("bar-choose");
    }
    if (isSummons(e, plainPress)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat && !open && controls.worldTile?.deskArch) above.say({ show: "view" });
      else if (!e.repeat) tell("summon");
      return;
    }
    if (e.repeat) return;
    if (e.key === "Escape") return tell("escape");
    const view = controls.view();
    if (view.presence !== "hidden" && view.keys.menu && e.key.toLowerCase() === view.keys.menu) return tell("menu");
    if (view.keys.hotbar && view.presence === "full" && MENU_KEYS.includes(e.key) && /^[1-9]$/.test(e.key)) tell(e.key);
  };
  const stopOpening = controls.onSignal((name) => {
    if (name === "openMenu" && has) tell("menu");
  });
  const swallow = (e) => {
    if (has && isSummons(e, plainPress)) e.stopImmediatePropagation();
  };
  const listening = { capture: true };
  keys?.addEventListener("wheel", wheel, { passive: false });
  keys?.addEventListener("pointerdown", cancelBrowse, listening);
  keys?.addEventListener("blur", cancelBrowse);
  keys?.addEventListener("keydown", onKey, listening);
  keys?.addEventListener("keyup", swallow, listening);
  const since = above.sinceHere();
  const left = since === null ? MENU_WAIT_MS : MENU_WAIT_MS - since;
  const giveUp = left <= 0 ? (know(), null) : setTimeout(know, left);
  const made = {
    ready,
    get has() {
      return has;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    menu: {
      get open() {
        return has && open;
      },
      setOpen(next, at) {
        if (!has) return;
        if (next && at) return void above.say({ show: at });
        if (next !== open) tell("summon");
      },
      cover() {
        const { w, h } = viewSize();
        if (!has || !covers) return { top: 0, bottom: 0, left: 0, right: 0 };
        return { top: Math.min(covers.top, h), bottom: Math.min(covers.bottom, h), left: Math.min(covers.left, w), right: Math.min(covers.right, w) };
      },
      bounds() {
        if (!has || !covers) return [];
        const { w, h } = viewSize();
        const c = this.cover();
        const boxes = [
          { x: 0, y: 0, width: w, height: c.top },
          { x: 0, y: h - c.bottom, width: w, height: c.bottom },
          { x: 0, y: 0, width: c.left, height: h },
          { x: w - c.right, y: 0, width: c.right, height: h }
        ];
        if (covers.sheet) {
          const x = Math.min(covers.sheet.x, w);
          const y = Math.min(covers.sheet.y, h);
          boxes.push({ x, y, width: Math.min(covers.sheet.width, w - x), height: Math.min(covers.sheet.height, h - y) });
        }
        return boxes.filter((b) => b.width > 0 && b.height > 0);
      }
    },
    dispose() {
      if (giveUp) clearTimeout(giveUp);
      if (waiting) clearTimeout(waiting);
      clearInterval(tick);
      turnStop();
      if (leaving) clearTimeout(leaving);
      stopView();
      stopAsking();
      stopSay();
      above.hear(null);
      setSaver(null);
      hearPlaying(false);
      keys?.removeEventListener("wheel", wheel);
      keys?.removeEventListener("pointerdown", cancelBrowse, listening);
      keys?.removeEventListener("blur", cancelBrowse);
      keys?.removeEventListener("keydown", onKey, listening);
      keys?.removeEventListener("keyup", swallow, listening);
      stopOpening();
      lent.take(null);
      watchers.clear();
      know();
      stopCover();
    }
  };
  const stopCover = addViewCover(() => made.menu.bounds(), "bar");
  return made;
}
export {
  describeWorld,
  helpWords,
  keepMenu,
  leftOutAbove,
  portAbove
};
