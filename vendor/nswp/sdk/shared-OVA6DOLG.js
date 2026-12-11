import {
  controlsOf
} from "./shared-VZ46BYEP.js";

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
  offerSignIn,
  signInHere,
  signInFirst,
  guestHere,
  OFFER_ICONS,
  vouchedWords,
  addDoorControls
};
