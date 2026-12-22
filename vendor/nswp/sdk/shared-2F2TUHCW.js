import {
  controlsOf
} from "./shared-6L5CYHIP.js";

// packages/sdk/src/ui/game-layout.ts
var gameRoles = ["health", "stamina", "other", "toolbar", "inventory", "map", "craft", "menu"];
var corners = ["top left", "top right", "bottom left", "bottom right"];
var pigments = { mint: "#8ce2bb", ice: "#88dafa", honey: "#ffca74", rose: "#ffa291" };
var gameActions = ["inventory", "map", "refill", "signal"];
function gamePiece(id) {
  const meter = id === "health" || id === "stamina" || id === "other";
  return {
    id,
    label: id === "other" ? "Oxygen" : id === "craft" ? "Refill air" : id[0].toUpperCase() + id.slice(1),
    slot: id === "other" ? "top right" : meter ? "top left" : "bottom left",
    style: id === "health" ? "rose" : id === "other" ? "ice" : "mint",
    size: "regular",
    show: id === "other" ? "diving" : "always",
    channel: 1,
    ...meter ? { value: id === "other" ? "oxygen" : id, low: 25, segments: false } : {},
    ...id === "menu" ? { rows: [{ label: "Open inventory", action: "inventory" }] } : {}
  };
}
function valid(ok) {
  if (!ok) throw Error("Unsupported game interface setting.");
}
function record(v, keys) {
  valid(
    typeof v === "object" && v !== null && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype && Object.keys(v).every((k) => keys.includes(k))
  );
}
function choice(v, items) {
  valid(items.includes(v));
  return v;
}
function label(v) {
  valid(
    typeof v === "string" && v.length <= 28 && v.trim() && !/[\x00-\x1f<>\x7f-\x9f\u202a-\u202e\u2066-\u2069]/u.test(v)
  );
  return v;
}
function range(v, min = 1, max = 16) {
  valid(typeof v === "number" && Number.isSafeInteger(v) && v >= min && v <= max && !Object.is(v, -0));
  return v;
}
function decodeGameLayout(data) {
  record(data, ["schema", "pieces"]);
  valid(data.schema === "game-layout/1" && Array.isArray(data.pieces) && data.pieces.length <= gameRoles.length);
  const ids = /* @__PURE__ */ new Set();
  const pieces = data.pieces.map((p) => {
    record(p, ["id", "slot", "style", "show", "size", "label", "channel", "value", "low", "segments", "rows"]);
    const id = choice(p.id, gameRoles);
    valid(!ids.has(id));
    ids.add(id);
    const piece = {
      id,
      label: label(p.label),
      slot: choice(p.slot, corners),
      style: choice(p.style, Object.keys(pigments)),
      size: choice(p.size, ["small", "regular", "large"]),
      show: choice(p.show, ["always", "diving", "signal"]),
      channel: range(p.channel)
    };
    if (id === "health" || id === "stamina" || id === "other") {
      piece.value = id === "other" ? choice(p.value, ["oxygen", "signal", "filters"]) : choice(p.value, [id]);
      piece.low = range(p.low, 0, 100);
      valid(typeof p.segments === "boolean");
      piece.segments = p.segments;
    } else valid(!("value" in p || "low" in p || "segments" in p));
    if (id === "menu") {
      valid(Array.isArray(p.rows) && p.rows.length <= 8);
      piece.rows = p.rows.map((r) => {
        record(r, ["label", "action", "channel"]);
        const action = choice(r.action, gameActions);
        valid(action === "signal" || !("channel" in r));
        return { action, label: label(r.label), ...action === "signal" ? { channel: range(r.channel) } : {} };
      });
    } else valid(!("rows" in p));
    return piece;
  });
  return { schema: data.schema, pieces };
}
function displayed(p, v) {
  return p.show === "always" || (p.show === "diving" ? v.diving : v.signal(p.channel));
}
function gauge(p, v) {
  if (!p.value || !displayed(p, v)) return;
  const r = v.read(p.value, p.channel);
  if (!r || !Number.isFinite(r.maximum) || !(r.maximum > 0) || !Number.isFinite(r.current) || r.current < 0 || r.current > r.maximum)
    return;
  const percent = Math.round(100 * r.current / r.maximum);
  return {
    percent,
    low: percent <= (p.low ?? 0),
    text: p.value === "filters" ? r.current + " / " + r.maximum : percent + "%"
  };
}

// packages/sdk/src/ui/sign-in-here.ts
var offers = /* @__PURE__ */ new WeakMap();
function offerSignIn(controls, offer) {
  offers.set(controlsOf(controls), offer);
}
function signInHere(controls, section) {
  const offer = () => offers.get(controlsOf(controls));
  return {
    id: `sign-in-${section}`,
    section,
    icon: "key",
    tone: "primary",
    label: () => offer()?.guest() ? "Secure this account" : offer()?.label() ?? "Sign in",
    short: () => offer()?.guest() ? "Secure" : "Sign in",
    hidden: () => !offer()?.wanted(),
    act: () => offer()?.guest() ? offer()?.secure() : offer()?.press()
  };
}
function signInFirst(controls, line) {
  const offer = offers.get(controlsOf(controls));
  if (offer?.guest()) {
    controls.say("Secure this account first.");
    offer.secure();
    return;
  }
  controls.say(line);
  if (offer?.wanted()) offer.press();
}
function guestHere(controls) {
  return !!offers.get(controlsOf(controls))?.guest();
}

// packages/sdk/src/offer-icons.ts
var OFFER_ICONS = {
  headset: "vr",
  people: "people",
  voice: "mic",
  items: "bag",
  saves: "save",
  records: "trophy",
  "by-invitation": "invite",
  paid: "coin"
};
var OFFER_LINE_ICONS = {
  ...OFFER_ICONS,
  tips: "tip",
  doors: "door",
  looks: "look",
  "by-name": "key",
  home: "home"
};

// packages/sdk/src/door-controls.ts
function vouchedWords(door) {
  if (door.vouched === "verified") return "Verified for this site";
  if (door.vouched === "listed") return door.listedBy ? `Listed by ${door.listedBy}, not verified` : "Listed, not verified";
  if (door.vouched === "unchecked") return "Not checked";
  if (door.vouched === "not-verified") return "Not verified for this site";
  return "";
}
function addDoorControls(controls, opts) {
  const section = opts.section ?? "travel";
  let shown = [];
  let chosenId = null;
  const find = () => chosenId ? opts.doors().find((d) => d.id === chosenId) ?? null : null;
  const card = (door) => ({
    title: door.title,
    tag: vouchedWords(door),
    proven: door.vouched === "verified",
    sub: door.url,
    copy: "",
    text: door.offers ? "" : "Its maker hasn't said anything about it themselves, so nothing is said here about what it offers.",
    picture: "",
    // No face: a door isn't a person. A renderer draws the first letter of its name in the colour of a door.
    color: "",
    now: []
  });
  const rows = () => {
    const door = find();
    if (chosenId && !door) chosenId = null;
    if (!door) {
      return opts.doors().map((d, i) => ({ id: `door-detail:${i}`, icon: "door", label: d.title, short: "Door", act: () => choose(d.id) }));
    }
    return [
      { id: "door-travel", icon: "door", label: "Travel here", tone: "primary", act: () => opts.travel(door) },
      ...opts.also?.(door) ?? [],
      { id: "door-back", icon: "list", label: "Back to every door", act: () => choose(null) },
      // What it offers: read, never pressed. The same words as the tiles beside the door.
      ...(door.offers ?? []).map(
        (o) => ({ id: `door-offer:${o.id}`, kind: "line", icon: OFFER_LINE_ICONS[o.id], label: o.words, on: () => o.on, act: () => {
        } })
      )
    ];
  };
  const refresh = () => {
    const next = rows().map((a) => ({ section, ...a }));
    const ids = next.map((a) => a.id);
    const keep = new Set(ids);
    for (const id of shown) if (!keep.has(id)) controls.remove(id);
    const kept = shown.filter((id) => keep.has(id));
    const inOrder = kept.every((id, i) => id === ids[i]);
    if (!inOrder) for (const id of kept) controls.remove(id);
    shown = ids;
    if (next.length) controls.add(...next);
  };
  const choose = (id) => {
    chosenId = id;
    refresh();
  };
  const given = {
    id: section,
    ...opts.label ? { label: opts.label } : {},
    card: () => {
      const door = find();
      return door ? card(door) : null;
    }
  };
  controls.addSection(given);
  refresh();
  return { refresh, choose, chosen: find };
}

export {
  gameRoles,
  corners,
  pigments,
  gameActions,
  gamePiece,
  decodeGameLayout,
  displayed,
  gauge,
  offerSignIn,
  signInHere,
  signInFirst,
  guestHere,
  OFFER_ICONS,
  vouchedWords,
  addDoorControls
};
