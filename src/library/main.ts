/**
 * The Library (`/library/`; the owner named it, 2026-12-16; NSWP docs/backlog/world-library-and-store-page.md): every
 * world BitPortal can show, as covers shaped like its doors, and a page for each (`/library/#<naddr>`).
 *
 * It reads what the doors page reads (src/lobby/main.ts): the starter set, the lists the visitor follows and what relays
 * say, with the operators' block lists, the visitor's mutes and the worlds they put away applied. A stranger's world is
 * shown only once its own site vouches for it, as there. No server: everything is asked of relays, by world.
 *
 * Popular is the default sort (src/shared/popular.ts says what counts and how). Each world's details are one pure
 * record (src/shared/world-details.ts), meant to move into the kit for the in-world details panel too.
 */
import { audienceOf, buildAirlockUrl, decodeNaddr, encodeNaddr, parseRating, verifyEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
import { queryBacked as queryRelays } from "nswp-sdk/ui";
import bundleJson from "../starter/starter-set.json";
import { accessFor, askAccess, keepAccess, listRelays, loadKeptAccess, strangersThrough } from "../shared/access.js";
import { buildCatalog, type Catalog, type Entry, type StarterBundle } from "../shared/catalog.js";
import { POOL_MOST } from "../shared/cyberspace.js";
import { detectTier } from "../shared/device.js";
import { matchesQuery } from "../shared/find.js";
import { attachJumpList } from "../shared/jump.js";
import { followedAuthors, loadFollowed, refreshFollowed, storeFollowed } from "../shared/lists.js";
import { loadOperatorLists, storeOperatorLists } from "../shared/operator.js";
import { countSignals, friendsLine, LIBRARY_SORTS, LIST_KIND, REACTION_KIND, rankLibrary, ZAP_KIND, type LibrarySort, type Rings, type SignalEvent, type WorldSignals } from "../shared/popular.js";
import { decidePreview, loadedPreview, loadPreview } from "../shared/preview.js";
import { label, pictureOf, profileOf, PROFILES_EVENT, wantProfiles } from "../shared/profiles.js";
import { fetchRatings, followsIn, followsOf, keptFollows } from "../shared/ratings.js";
import { addSaved, isSaved, loadSaved, refreshSaved, rememberLeft, takeOff, savedEntries, savedUrls, storeSaved, leftOffWords } from "../shared/saved.js";
import { knownSignedIn, readSignedIn } from "../shared/session.js";
import { noteSignInPress } from "../shared/sign-in-press.js";
import { loadSettings } from "../shared/settings.js";
import { INSTANCE } from "../shared/instance.js";
import { cachedVerification, verifyWorld, vouchedNow } from "../shared/verify.js";
import { askViewer, mutedWorld, type Viewer } from "../shared/viewer.js";
import { descriptionHeading, FEATURES, hasFeature, RUNS_ON, RUNS_ON_WORDS, topKeywords, worldDetails, type Feature, type RunsOn, type WorldDetails } from "../shared/world-details.js";

const bundle = bundleJson as unknown as StarterBundle;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
type Child = Node | string | null | false | undefined;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  for (const c of children) if (c !== null && c !== false && c !== undefined) e.append(c);
  return e;
}

// ------------------------------------------------------------------ what is known

const settings = loadSettings();
let saved = loadSaved();
let followed = loadFollowed();
let relayEvents: unknown[] = [];
let accessEvents: unknown[] = loadKeptAccess();
const access = () => accessFor([...relayEvents, ...loadOperatorLists(), ...accessEvents]);
const makeCatalog = (): Catalog => buildCatalog(bundle, relayEvents, { followed, showStarter: settings.showStarter, taken: savedUrls(saved), operatorLists: loadOperatorLists(), operatorView: false });
let catalog = makeCatalog();
/** Strangers' worlds past the block lists; each shown once its own site vouches for it. */
let strangers: Entry[] = [];
let signedIn: { pubkey: string; name?: string } | null = knownSignedIn();
let viewer: Viewer | null = null;
let signals = new Map<string, WorldSignals>();
let relayNote = "";

const OPTOUT_KEY = "bitportal:optout";
function optedOut(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(OPTOUT_KEY) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
}

interface Shown {
  entry: Entry;
  d: WorldDetails;
}
const detailsCache = new Map<string, { eventId: string; d: WorldDetails }>();
function detailsOf(entry: Entry): WorldDetails {
  const had = detailsCache.get(entry.id);
  const verified = cachedVerification(entry.id, entry.world.createdAt)?.state === "verified";
  if (had && had.eventId === entry.event.id && had.d.verified === verified) return had.d;
  const d = worldDetails({ id: entry.id, world: entry.world, by: entry.event.pubkey }, { verified });
  detailsCache.set(entry.id, { eventId: entry.event.id, d });
  return d;
}

/** Every world the Library shows: what the doors page would, saved doors included, and vouched strangers. */
function worlds(): Shown[] {
  const hidden = optedOut();
  const mutes = viewer?.mutes ?? null;
  const out = new Map<string, Entry>();
  for (const e of [...savedEntries(saved, catalog), ...catalog.entries, ...strangers.filter((s) => vouchedNow(s.id, s.world.createdAt) === true)]) {
    if (out.has(e.id) || hidden.has(e.id)) continue;
    if (mutedWorld(mutes, { pubkey: e.event.pubkey, topics: e.world.topics })) continue;
    out.set(e.id, e);
  }
  return [...out.values()].map((entry) => ({ entry, d: detailsOf(entry) }));
}

// ------------------------------------------------------------------ the visitor's choices

const DEVICE_ICONS: Record<RunsOn, string> = {
  desktop: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  vr: '<path d="M3 8h18v8h-6l-3-3-3 3H3z"/>',
};
/** A device's icon, drawn in the text's own colour. */
function deviceIcon(r: RunsOn): HTMLElement {
  const box = el("span", { class: "icon", "aria-hidden": "true" });
  box.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${DEVICE_ICONS[r]}</svg>`;
  return box.firstElementChild as HTMLElement;
}
const ON_KEY = "bitportal:library:on";
const tier = detectTier(navigator.userAgent, (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData?.mobile);
/** What this device is, as best the browser says. Marked "this device". */
let here: RunsOn = tier === "standalone" ? "vr" : tier === "mobile" ? "mobile" : "desktop";
/** What the visitor picked, kept; until they pick, what this device is. */
const picked = (): RunsOn | null => {
  const v = localStorage.getItem(ON_KEY);
  return v === "desktop" || v === "mobile" || v === "vr" ? v : null;
};
let on: RunsOn = picked() ?? here;
let sort: LibrarySort = "popular";
let query = "";
const keywords = new Set<string>();
const features = new Set<Feature>();
let allKeywords = false;
/** Shown above "More": the most used keywords. */
const KEYWORDS_SHOWN = 9;

function filtered(all: readonly Shown[]): Shown[] {
  return all.filter(({ entry, d }) => d.runsOn.includes(on) && [...keywords].every((k) => d.keywords.includes(k)) && [...features].every((f) => hasFeature(d, f)) && (!query || matchesQuery(entry.world, query)));
}

// ------------------------------------------------------------------ covers

const pictureWatch = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((seen) => {
  for (const s of seen) if (s.isIntersecting) {
    pictureWatch?.unobserve(s.target);
    (s.target as HTMLElement & { paint?: () => void }).paint?.();
  }
}, { rootMargin: "300px" });

/** Paint a world's 360 (or picture) into `target` as `--preview`, when the rules allow it unasked. */
function paintPicture(target: HTMLElement, entry: Entry, asked = false, which?: number): boolean {
  const world = which === undefined ? entry.world : { ...entry.world, previews: [detailsOf(entry).previews[which]!] };
  const d = decidePreview(world, { asked });
  if (d.show !== "now") return false;
  // A 360 is shown as its horizon band; anything else fills the box as it is.
  target.classList.toggle("flat", d.preview.type !== "pano");
  const put = (url: string) => target.style.setProperty("--preview", `url("${url}")`);
  const have = loadedPreview(d.preview.sha256);
  if (have) put(have);
  else void loadPreview(d).then((url) => url && put(url));
  return true;
}

function cover(s: Shown, why: string): HTMLAnchorElement {
  const { entry, d } = s;
  const link = el("a", { class: "lw", href: `#${naddrOf(entry)}`, "aria-label": d.title });
  const art = el("div", { class: "cover", "aria-hidden": "true" });
  const paint = () => paintPicture(art, entry);
  if (pictureWatch) {
    (art as HTMLElement & { paint?: () => void }).paint = paint;
    pictureWatch.observe(art);
  } else paint();
  // Nothing over the picture: the title, one line of what it is, and where it runs, under it.
  const runs = el("span", { class: "runs", title: d.runsOn.map((r) => RUNS_ON_WORDS[r]).join(", ") }, ...d.runsOn.map(deviceIcon));
  link.append(art, el("h3", { "aria-hidden": "true" }, d.title));
  if (d.summary) link.append(el("div", { class: "sum", "aria-hidden": "true" }, d.summary));
  link.append(el("div", { class: "foot-row", "aria-hidden": "true" }, runs, why ? el("span", { class: "why" }, why) : null));
  // The title is the link's name; what else the cover says is its description.
  link.title = [d.summary, `Runs on ${d.runsOn.map((r) => RUNS_ON_WORDS[r]).join(", ") || "unknown"}`, why].filter(Boolean).join(" · ");
  link.addEventListener("click", () => (shelfScroll = scrollY));
  return link;
}

const naddrOf = (entry: Entry) => encodeNaddr({ kind: WORLD_KIND, pubkey: entry.event.pubkey, identifier: entry.world.d, relays: settings.relays.slice(0, 2) });

// ------------------------------------------------------------------ the shelf

function drawDevices(all: readonly Shown[]): void {
  const box = $("devices");
  const legend = box.querySelector("legend");
  box.replaceChildren(...(legend ? [legend] : []));
  for (const r of RUNS_ON) {
    const n = all.filter((s) => s.d.runsOn.includes(r)).length;
    const input = el("input", { type: "radio", name: "on", value: r });
    input.checked = r === on;
    input.addEventListener("change", () => {
      on = r;
      localStorage.setItem(ON_KEY, r);
      draw();
    });
    const meta = el("span", { class: "meta" }, `${n} ${n === 1 ? "world" : "worlds"}`, r === here ? el("span", { class: "here-mark" }, " · this device") : null);
    box.append(el("label", { class: "dev" }, input, deviceIcon(r), el("span", {}, el("span", { class: "name" }, RUNS_ON_WORDS[r]), meta)));
  }
}

function chip(text: string, pressed: boolean, cls: string, onPress: () => void): HTMLButtonElement {
  const b = el("button", { type: "button", class: `chip ${cls}`.trim(), "aria-pressed": String(pressed) }, text);
  b.addEventListener("click", onPress);
  return b;
}

function drawChips(forDevice: readonly Shown[]): void {
  const top = topKeywords(forDevice.map((s) => s.d));
  const shown = allKeywords ? top : [...new Set([...top.slice(0, KEYWORDS_SHOWN), ...keywords])];
  const kw = $("keywords");
  kw.replaceChildren(
    el("span", { class: "lab", "aria-hidden": "true" }, "Keywords"),
    ...shown.map((k) =>
      chip(`#${k}`, keywords.has(k), "", () => {
        if (keywords.has(k)) keywords.delete(k);
        else keywords.add(k);
        draw();
      }),
    ),
  );
  if (top.length > KEYWORDS_SHOWN) {
    const more = el("button", { type: "button", class: "chip more", "aria-expanded": String(allKeywords) }, allKeywords ? "Fewer" : `More (${top.length - KEYWORDS_SHOWN})`);
    more.addEventListener("click", () => {
      allKeywords = !allKeywords;
      draw();
      $("keywords").querySelector<HTMLButtonElement>(".more")?.focus();
    });
    kw.append(more);
  }
  $("features").replaceChildren(
    el("span", { class: "lab", "aria-hidden": "true" }, "Features"),
    ...FEATURES.map((f) =>
      chip(f.label, features.has(f.id), "feat", () => {
        if (features.has(f.id)) features.delete(f.id);
        else features.add(f.id);
        draw();
      }),
    ),
  );
}

let drawing = 0;
async function drawShelf(): Promise<void> {
  const token = ++drawing;
  const all = worlds();
  const forDevice = all.filter((s) => s.d.runsOn.includes(on));
  drawDevices(all);
  drawChips(forDevice);
  const list = filtered(all);
  const now = Math.floor(Date.now() / 1000);
  const ranked = await rankLibrary(
    list.map((s) => ({ id: s.entry.id, title: s.d.title, createdAt: s.d.createdAt, pubkey: s.d.by, topics: s.d.keywords })),
    sort,
    signals,
    now,
    access(),
    viewer,
  ).catch(() => list.map((s) => ({ id: s.entry.id, why: "" })));
  if (token !== drawing) return;
  const byId = new Map(list.map((s) => [s.entry.id, s]));
  const shown = ranked.flatMap((r) => (byId.has(r.id) ? [{ s: byId.get(r.id)!, why: r.why }] : []));
  $("grid").replaceChildren(...shown.map(({ s, why }) => cover(s, why)));
  $("empty").hidden = shown.length > 0 || forDevice.length === 0;
  const said = [`${shown.length} ${shown.length === 1 ? "world" : "worlds"} for ${RUNS_ON_WORDS[on]}`, ...[...keywords].map((k) => `#${k}`), ...FEATURES.filter((f) => features.has(f.id)).map((f) => f.label), ...(query ? [`"${query}"`] : [])];
  $("count").textContent = said.join(" · ");
  // People the visitor follows, above the grid: only signed in, and only where any of them played something here.
  const friends = signedIn ? shown.filter(({ s }) => (signals.get(s.entry.id)?.friends.length ?? 0) > 0).sort((a, b) => signals.get(b.s.entry.id)!.friends.length - signals.get(a.s.entry.id)!.friends.length) : [];
  $("friends").hidden = friends.length === 0;
  $("friends-row").replaceChildren(...friends.slice(0, 12).map(({ s }) => cover(s, friendsLine(signals.get(s.entry.id)))));
  $("foot-note").textContent = relayNote;
}

// ------------------------------------------------------------------ a world's page

let shelfScroll = 0;
let storeShown: string | null = null;

function storePage(entry: Entry): HTMLElement {
  const d = detailsOf(entry);
  const s = signals.get(entry.id);
  const naddr = naddrOf(entry);
  const root = el("div", {});
  const back = el("a", { class: "crumb", href: "#" }, "← Library");
  const wrap = el("div", { class: "store" });

  // Media first: the 360 you drag to look around; a strip only when there is more than one picture.
  const media = el("div", { class: "media" });
  const pics = d.previews;
  let showing = 0;
  const hero = el("div", { class: "hero360", role: "img", tabindex: "0" });
  const caption = el("p", { class: "caption", "aria-hidden": "true" }, "A 360° picture. Drag to look around.");
  const show = (i: number, asked = false) => {
    showing = i;
    const p = pics[i];
    const pano = p?.type === "pano";
    hero.classList.toggle("flat", !pano);
    hero.setAttribute("aria-label", pano ? `A 360° picture of ${d.title}. Use the arrow keys to look around.` : `A picture of ${d.title}.`);
    hero.replaceChildren();
    hero.style.removeProperty("--preview");
    if (!p) return;
    if (!asked && entry.world.contentWarning !== undefined) {
      hero.classList.add("held");
      const see = el("button", { class: "quiet", type: "button" }, "Show the picture");
      see.addEventListener("click", () => {
        hero.classList.remove("held");
        show(i, true);
      });
      hero.append(el("span", {}, `${d.title} carries a content warning, so its picture waits until you ask.`), see);
      return;
    }
    caption.hidden = !pano;
    paintPicture(hero, entry, asked, i);
  };
  let pan = 0;
  let last: number | null = null;
  const setPan = (next: number) => {
    pan = next;
    hero.style.setProperty("--pan", `${pan}px`);
  };
  hero.addEventListener("pointerdown", (e) => {
    if (pics[showing]?.type !== "pano") return;
    last = e.clientX;
    hero.setPointerCapture(e.pointerId);
  });
  hero.addEventListener("pointermove", (e) => {
    if (last === null) return;
    setPan(pan + e.clientX - last);
    last = e.clientX;
  });
  const end = () => (last = null);
  hero.addEventListener("pointerup", end);
  hero.addEventListener("pointercancel", end);
  hero.addEventListener("keydown", (e) => {
    if (pics[showing]?.type !== "pano" || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    setPan(pan + (e.key === "ArrowLeft" ? 40 : -40));
  });
  media.append(hero, caption);
  if (pics.length + d.media.length > 1) {
    const strip = el("div", { class: "strip", role: "group", "aria-label": "Pictures" });
    pics.forEach((p, i) => {
      const t = el("button", { type: "button", class: "thumb", "aria-pressed": String(i === 0), "aria-label": p.type === "pano" ? "The 360° picture" : `Picture ${i + 1}` });
      paintPicture(t, entry, false, i);
      t.addEventListener("click", () => {
        strip.querySelectorAll(".thumb").forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
        show(i);
      });
      strip.append(t);
    });
    media.append(strip);
  }
  show(0);

  // The side: what it is, Play, and the facts.
  const side = el("aside", { class: "side", "aria-label": "About this world" });
  const vouch = el("p", { class: d.verified ? "ok" : "unvouched" });
  if (d.verified) {
    vouch.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    vouch.append("Verified by its own site");
  } else vouch.textContent = "Checking its own site…";
  if (!d.verified)
    void verifyWorld(entry.id, entry.world).then((r) => {
      if (storeShown !== entry.id) return;
      if (r.state === "verified") return void drawStore();
      vouch.textContent = "Its own site doesn't vouch for this announcement";
    });
  const play = el("a", { class: "button primary play", href: buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url: d.url }) }, "Play");
  play.addEventListener("click", () => rememberLeft({ id: entry.id, from: "list" }));
  const keep = el("button", { class: "quiet", type: "button" }, isSaved(saved, entry.id) ? "Take off your doors" : "Save to your doors");
  keep.addEventListener("click", () => {
    saved = isSaved(saved, entry.id) ? takeOff(saved, entry.id, Date.now() / 1000) : addSaved(saved, entry, Math.floor(Date.now() / 1000));
    storeSaved(saved);
    keep.textContent = isSaved(saved, entry.id) ? "Take off your doors" : "Save to your doors";
  });
  const walk = el("a", { class: "quiet", href: `/walk/cyberspace/#q=${encodeURIComponent(d.title)}` }, "Walk to its door");
  const price = d.price.free ? "Free" : "Paid: its price is in its listing, which this page can't show yet";
  const runsOn: string | Node = d.runsOn.length ? el("span", { class: "runs-words" }, ...d.runsOn.map((r) => el("span", {}, deviceIcon(r), RUNS_ON_WORDS[r]))) : "Its maker doesn't say";
  const facts: [string, string | Node][] = [
    ["Runs on", runsOn],
    ["Input", d.input.join(", ") || "Its maker doesn't say"],
    ["Comfort", d.comfort.join(", ") || "Its maker doesn't say"],
    ["People", d.rooms ? "Shared rooms: meet others here" : "On your own"],
    ...(s?.ratedBy ? ([["Rating", `${s.rating.toFixed(1)} of 5, from ${s.ratedBy} ${s.ratedBy === 1 ? "person" : "people"}`]] as [string, string][]) : []),
    ...(s?.savedBy ? ([["Saved", `on ${s.savedBy} ${s.savedBy === 1 ? "person's list" : "people's lists"}`]] as [string, string][]) : []),
    ...(d.status ? ([["Status", d.status]] as [string, string][]) : []),
    ...(d.keywords.length ? ([["Keywords", d.keywords.map((k) => `#${k}`).join(" ")]] as [string, string][]) : []),
    ["For", { kids: "Kids", general: "Everyone", adult: "Adults only", unrated: "Its maker doesn't say" }[audienceOf(entry.world)]],
    ["Announced by", d.verified ? `Its own site vouches for it (${label(d.by)})` : label(d.by)],
  ];
  side.append(
    el("h1", {}, d.title),
    el("p", { class: "host" }, d.host),
    vouch,
    play,
    el("p", { class: "under" }, "Opens through the Airlock, which shows the address before you step through."),
    el("div", { class: "row2" }, keep, walk),
    el("p", { class: "price" }, price),
    el("dl", { class: "spec" }, ...facts.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))),
  );
  wantProfiles([d.by], () => settings.relays);

  const text = d.description || d.summary;
  const desc = el("section", { class: "desc" }, el("h2", {}, descriptionHeading(d)), ...(text ? text.split(/\n{2,}/).map((p) => el("p", {}, p)) : [el("p", {}, "It says nothing more about itself.")]));
  wrap.append(media, side, desc);
  root.append(back, wrap);
  return root;
}

function wantedId(): string | null {
  const h = location.hash.replace(/^#/, "");
  if (!h.startsWith("naddr1")) return null;
  try {
    const a = decodeNaddr(h);
    return a.kind === WORLD_KIND ? `37300:${a.pubkey}:${a.identifier}` : null;
  } catch {
    return null;
  }
}

function drawStore(): void {
  const id = wantedId();
  const view = $("store-view");
  const entry = id ? (worlds().find((s) => s.entry.id === id)?.entry ?? null) : null;
  storeShown = id;
  if (!entry) {
    view.replaceChildren(el("a", { class: "crumb", href: "#" }, "← Library"), el("p", { class: "lede" }, relaysAsked ? "This world isn't one BitPortal can show you." : "Looking for this world…"));
    return;
  }
  view.replaceChildren(storePage(entry));
  document.title = `${entry.world.title} · Library · BitPortal`;
}

function draw(): void {
  const id = wantedId();
  const wasStore = !$("store-view").hidden;
  $("shelf-view").hidden = id !== null;
  $("store-view").hidden = id === null;
  if (id) {
    drawStore();
    if (!wasStore) scrollTo(0, 0);
    return;
  }
  storeShown = null;
  document.title = "Library · BitPortal";
  void drawShelf().then(() => {
    if (wasStore) scrollTo(0, shelfScroll);
  });
}

// ------------------------------------------------------------------ relays

let relaysAsked = false;

async function refresh(): Promise<void> {
  const listed = [...catalog.allowed].map((id) => id.split(":")[1] ?? "").filter(Boolean);
  const authors = [...new Set([catalog.curator.pubkey, ...INSTANCE.operators, ...listed, ...followedAuthors(followed), ...catalog.entries.map((e) => e.event.pubkey), ...saved.map((s) => s.event.pubkey)])].slice(0, 400);
  const [known, loose, lists] = await Promise.all([
    queryRelays(settings.relays, { kinds: [WORLD_KIND, 30004], authors, limit: 400 }, 4000),
    queryRelays(settings.relays, { kinds: [WORLD_KIND], limit: POOL_MOST }, 4000),
    askAccess(queryRelays as never, listRelays(settings.relays), 4000).then((r) => r.events),
  ]);
  accessEvents = keepAccess(lists);
  const fresher = refreshSaved(saved, known.events);
  if (fresher !== saved) storeSaved((saved = fresher));
  const fresherLists = refreshFollowed(followed, known.events);
  if (fresherLists !== followed) storeFollowed((followed = fresherLists));
  const answered = Object.values(known.relays).filter((s) => s === "eose").length;
  relayNote = `${answered} of ${Object.keys(known.relays).length} relays answered`;
  relayEvents = [...known.events, ...loose.events];
  catalog = makeCatalog();
  storeOperatorLists(catalog.operatorLists);
  strangers = catalog.policy.allowListOnly ? [] : (await strangersThrough(catalog.unlisted.map((entry) => ({ id: entry.id, adult: audienceOf(entry.world) === "adult", entry })), access())).map((x) => x.entry);
  relaysAsked = true;
  draw();
}

// ------------------------------------------------------------------ popularity

const SIGNALS_KEY = "bitportal:library:signals:v3";
/** Counted signals are kept this long, then counted afresh as the page comes up (they're shown at once meanwhile). */
const SIGNALS_FRESH_MS = 30 * 60 * 1000;

function keptSignals(rootKey: string): { at: number; signals: Map<string, WorldSignals> } | null {
  try {
    const v = JSON.parse(localStorage.getItem(SIGNALS_KEY) ?? "null") as { v: number; root: string; at: number; signals: [string, WorldSignals][] } | null;
    if (!v || v.v !== 1 || v.root !== rootKey || !Array.isArray(v.signals)) return null;
    return { at: v.at, signals: new Map(v.signals) };
  } catch {
    return null;
  }
}

/** The people whose follows weigh the counting: the visitor, or this copy's own curator and operators. */
const rootKeys = (): string[] => (signedIn ? [signedIn.pubkey] : [...new Set([catalog.curator.pubkey, ...INSTANCE.operators])]);

async function countPopular(): Promise<void> {
  const roots = rootKeys();
  const rootKey = roots.join(",");
  const kept = keptSignals(rootKey);
  if (kept) {
    signals = kept.signals;
    draw();
    if (Date.now() - kept.at < SIGNALS_FRESH_MS) return;
  }
  const shown = worlds();
  const coords = shown.map((s) => s.entry.id).slice(0, 300);
  const ids = shown.map((s) => s.entry.event.id).slice(0, 300);
  if (!coords.length) return;
  const ask = (filter: Record<string, unknown>) => queryRelays(settings.relays, filter as never, 5000).then((r) => r.events as unknown as SignalEvent[]).catch(() => [] as SignalEvent[]);
  // Whom the roots follow (their own lists, checked), and whom those people follow.
  const follows = new Set<string>(roots);
  if (signedIn) for (const k of await followsOf(signedIn.pubkey, settings.relays).catch(() => keptFollows(signedIn!.pubkey))) follows.add(k);
  else for (const e of (await ask({ kinds: [3], authors: roots, limit: roots.length * 2 })).filter((e) => roots.includes(e.pubkey) && verifyEvent(e as NostrEvent))) for (const k of followsIn(e)) follows.add(k);
  const sample = [...follows].filter((k) => !roots.includes(k)).slice(0, 100);
  const near = new Set<string>();
  const [contacts, lists, reactionsA, reactionsE, zapsA, zapsE, ratingEvents] = await Promise.all([
    sample.length ? ask({ kinds: [3], authors: sample, limit: sample.length }) : Promise.resolve([] as SignalEvent[]),
    ask({ kinds: [LIST_KIND], "#a": coords, limit: 1000 }),
    ask({ kinds: [REACTION_KIND], "#a": coords, limit: 2000 }),
    ask({ kinds: [REACTION_KIND], "#e": ids, limit: 2000 }),
    ask({ kinds: [ZAP_KIND], "#a": coords, limit: 1000 }),
    ask({ kinds: [ZAP_KIND], "#e": ids, limit: 1000 }),
    fetchRatings(settings.relays, coords).catch(() => [] as NostrEvent[]),
  ]);
  for (const e of contacts) if (follows.has(e.pubkey) && verifyEvent(e as NostrEvent)) for (const k of followsIn(e)) if (!follows.has(k)) near.add(k);
  const rings: Rings = { follows, near, root: signedIn ? "you" : "site" };
  const trusted = (k: string) => follows.has(k) || near.has(k);
  const ratings = ratingEvents.flatMap((e) => {
    const r = parseRating(e);
    if (!r || (trusted(e.pubkey) && !verifyEvent(e))) return [];
    return [{ by: r.by, world: r.world, stars: r.stars, at: r.at }];
  });
  const byId = (xs: SignalEvent[]) => [...new Map(xs.map((e) => [e.id, e])).values()];
  signals = countSignals({
    worlds: shown.map((s) => ({ id: s.entry.id, eventId: s.entry.event.id, by: s.entry.event.pubkey, createdAt: s.d.createdAt })),
    lists,
    reactions: byId([...reactionsA, ...reactionsE]),
    zaps: byId([...zapsA, ...zapsE]),
    ratings,
    rings,
    now: Math.floor(Date.now() / 1000),
    // BitPortal's own starter list names every world it ships with: that is where they come from, not a save.
    ignoreLists: new Set(catalog.lists.filter((l) => l.starter).map((l) => l.id)),
    verify: (e) => verifyEvent(e as NostrEvent),
  });
  try {
    localStorage.setItem(SIGNALS_KEY, JSON.stringify({ v: 1, root: rootKey, at: Date.now(), signals: [...signals] }));
  } catch {
    /* kept for this visit only */
  }
  draw();
}

// ------------------------------------------------------------------ start

function start(): void {
  const sortBox = $<HTMLSelectElement>("sort");
  sortBox.replaceChildren(...LIBRARY_SORTS.map((s) => el("option", { value: s.id }, s.label)));
  sortBox.value = sort;
  sortBox.addEventListener("change", () => {
    sort = sortBox.value as LibrarySort;
    draw();
  });
  const search = $<HTMLInputElement>("search");
  let typing: ReturnType<typeof setTimeout> | undefined;
  search.addEventListener("input", () => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      query = search.value.trim();
      draw();
    }, 150);
  });
  addEventListener("hashchange", draw);
  attachJumpList($<HTMLButtonElement>("jump-button"), { relays: () => settings.relays, from: "list" });
  noteSignInPress($("account-link"));
  // More doors than are kept, from two browsers together: said once.
  const left = leftOffWords();
  if (left) $("count").after(el("p", { class: "count", role: "status" }, left));
  draw();
  void (async () => {
    try {
      if (navigator.xr && tier !== "mobile" && (await navigator.xr.isSessionSupported("immersive-vr")) && tier === "standalone") here = "vr";
    } catch {
      /* stays as the browser said */
    }
    if (!picked()) on = here;
    await refresh().catch(() => {
      relaysAsked = true;
      relayNote = "No relay answered: these are the worlds that ship with BitPortal.";
      draw();
    });
    await countPopular().catch(() => undefined);
  })();
  void readSignedIn().then((who) => {
    const was = signedIn?.pubkey ?? null;
    signedIn = who;
    void askViewer(queryRelays as never, { pubkey: who?.pubkey ?? null, relays: settings.relays, follows: who ? keptFollows(who.pubkey) : null }).then((v) => {
      viewer = v;
      if (v.mutes) draw();
    });
    if ((who?.pubkey ?? null) !== was && relaysAsked) void countPopular().catch(() => undefined);
    if (!who) return;
    const link = $("account-link");
    const sayWho = () => {
      link.replaceChildren(profileOf(who.pubkey)?.name || who.name || label(who.pubkey));
      void pictureOf(who.pubkey).then((picture) => picture && link.prepend(picture));
    };
    sayWho();
    addEventListener(PROFILES_EVENT, sayWho);
    wantProfiles([who.pubkey], () => settings.relays);
    link.title = "Your identity";
  });
  addEventListener(PROFILES_EVENT, () => {
    if (storeShown) drawStore();
  });
}

start();
