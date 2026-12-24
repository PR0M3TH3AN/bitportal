/**
 * What the Airlock decides, with no page to draw it on (docs/plans/airlock-in-vr.md, step 1). The flat Airlock
 * (`src/go/airlock.ts`) asks this module and draws its answer; the room's crossing chamber, drawn in VR, will ask the
 * same module, so the two can't drift apart. The module covers:
 * - **the door, checked** (`assessDoor`): the world's announcement on the visitor's relays, the site's own manifest
 *   proving its publisher that moment, this copy's list, and what the operators' lists say (`operatorsSay`);
 * - **how much of the Airlock the crossing needs** (`crossingOf`, over `crossingFor` in crossing.ts);
 * - **how the visitor goes** (`goingAs`): by name, wearing their look, or plain;
 * - **what goes with them** (`carryOf`, `carriedSettings`, `withBlocked`, `formToCarry`);
 * - **what is kept once they go** (`keepCrossing`): their tick for the world, their "always stop", the publisher's pin;
 * - **the arrival address** (`targetOf`, `arrivalOf`), as `buildArrivalUrl` writes it.
 * Signing a pass, and anything shown or pressed, stay with whoever draws the Airlock.
 */
import {
  audienceOf,
  buildArrivalUrl,
  categoryWords,
  itemsWords,
  checkDestination,
  fetchManifest,
  hasSettings,
  itemAllowed,
  latestAddressable,
  parseWorldEvent,
  queryRelays,
  RELAY_PICK,
  verifyEvent,
  verifyOrigin,
  WORLD_KIND,
  type AirlockRequest,
  type Issue,
  type Manifest,
  type NostrEvent,
  type TravelSettings,
  type Verification,
  type World,
} from "@nswp/core";

import bundleJson from "../starter/starter-set.json";
import { buildCatalog, type Catalog, type StarterBundle } from "./catalog.js";
import { INSTANCE } from "./instance.js";
import { MAIN_PLACE_PATH, MAIN_PLACE_TITLE } from "./main-place.js";
import { loadSettings } from "./settings.js";
import { placeKind } from "./plate.js";
import { carriedOn } from "./travel.js";
import { keptSettings, settingsToCarry } from "./prefs.js";
import { accessFor, askAccess, denyRead, keepAccess, keptItemsRefused, listRelays, loadKeptAccess } from "./access-lists.js";
import { loadSaved } from "./saved.js";
import { blockedToCarry, loadBlockedEverywhere, roomBlocks } from "./blocked.js";
import { crossingFor, type Crossing, type CrossingFacts } from "./crossing.js";
import { startingMode, type GoMode } from "./look.js";

/** origin → the verified publisher's key, the last time the visitor went (spec §7.3). */
export const PINS = "bitportal:publisher-pins";
/** "origin|pubkey|d" → true: skip the Airlock next time for this world (spec §6.5, the fast path). */
export const APPROVED = "bitportal:approved";
/** "origin|pubkey|d" → true: always stop at the Airlock for this world. */
export const ASK_ALWAYS = "bitportal:airlock-ask";
/** The last world the Airlock sent the visitor to, as a host: where a block they report was most likely made. */
export const LAST_WORLD = "bitportal:last-world";

/** A kept value, or `fallback` where there is no storage or nothing readable. */
export function kept<T>(store: Storage | null, key: string, fallback: T): T {
  try {
    const v = store?.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
/** Keep a value; where storage is unavailable, features degrade and the page still works. */
export function keep(store: Storage | null, key: string, value: unknown): void {
  try {
    store?.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}
/** This page's localStorage, or null where it can't be had. */
export function localStore(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export interface DoorAssessment {
  /** The site publishes an NSWP manifest, so it will understand an arrival context. */
  nswpAware: boolean;
  /** Set when the description comes from the starter set's curator, not the site itself. */
  listedBy: string | null;
  url: string;
  origin: string;
  hostPrefix: string;
  domain: string;
  world: World | null;
  manifest: Manifest | null;
  verification: Verification | null;
  warnings: Issue[];
  blockers: Issue[];
  relayStatus: Record<string, string>;
  publisherChanged: boolean;
  /** The world is on this copy's own list. */
  onList: boolean;
  /** The visitor has gone through the Airlock to this site before, with this same publisher. */
  beenBefore: boolean;
  /** What the operators' lists say of it (`operatorsSay`). */
  operators: { say: "blocked" | "held" | "open"; reason?: string };
}

/** The starter set that ships with BitPortal, signed: its worlds are known even when no relay has them. */
export function starterCatalog(): Catalog | null {
  try {
    return buildCatalog(bundleJson as unknown as StarterBundle);
  } catch {
    return null; // a broken bundle just means no local knowledge
  }
}

/**
 * Where a world's announcement is looked for: the visitor's own relays first, six at most, then the door's own hints.
 * Two places are always left for those, however many relays the visitor has: a world may be announced nowhere else.
 */
export const doorRelays = (own: readonly string[], hints: readonly string[]): string[] => [...new Set([...own.slice(0, 6), ...hints])].slice(0, 8);

/** The world's announcement as a page already holds it: read only where it is signed, and is this very world's. */
function inHand(event: NostrEvent | undefined, naddr: { pubkey: string; identifier: string }): NostrEvent | null {
  if (!event || event.kind !== WORLD_KIND || event.pubkey !== naddr.pubkey || !verifyEvent(event)) return null;
  const parsed = parseWorldEvent(event);
  return parsed.ok && parsed.value.d === naddr.identifier ? event : null;
}

/** How long a door's relays are waited for where the page holds the world's announcement already: only a newer one is looked for. */
const NEWER_MS = 1500;
/** How long a check waits for sites altogether, and what a site heard of late is given at least. */
const SITES_MS = 8000;
const SITE_LEAST_MS = 1000;

/**
 * All of a request that a door's check reads: which world, and where. Not how the visitor goes (in the room, with their
 * microphone on, asked at each door), so a check begun before the press is the check the press would make (door-ahead.ts).
 */
export type DoorAsked = Pick<AirlockRequest, "to" | "naddr" | "url">;

/**
 * Check a door: where it leads, whether its site proves its publisher, and everything known of it here.
 *
 * The three questions go out together, so the door waits for the slowest of them and not for their sum: the world's
 * announcement on relays, the site's manifest, and the operators' lists. The manifest is asked for where the
 * announcement in hand says the world is (`known`, what the page drew the door from; or this copy's own list), and
 * otherwise at the link's address. Whatever a relay sends until all three are in still counts: a newer announcement
 * is the one the door is checked by, and one that names another site has that site asked instead.
 */
export async function assessDoor(req: DoorAsked, store: Storage | null = localStore(), o: { known?: NostrEvent; fetch?: typeof fetch } = {}): Promise<DoorAssessment | { fatal: Issue }> {
  if (req.to.startsWith("naddr1") && !req.naddr) return { fatal: { code: "naddr_invalid", path: "to", message: "The portal's world reference is malformed." } };
  const starter = starterCatalog();
  const naddr = req.naddr;
  const bundled = naddr && starter?.entries.find((e) => e.event.pubkey === naddr.pubkey && e.world.d === naddr.identifier)?.event;
  const known = naddr ? inHand(o.known, naddr) : null;

  // Asked now, for every door, whatever the rest says: a block made since the lists were kept takes hold here.
  const lists = askOperators();
  lists.catch(() => {}); // waited for below; a door that leads nowhere returns before that
  /** Each site's manifest, asked for once a check: eight seconds for them all, so a world that moved isn't waited for twice. */
  const manifests = new Map<string, ReturnType<typeof fetchManifest>>();
  const until = performance.now() + SITES_MS;
  const manifestOf = (url: string) => {
    const at = new URL(url).origin;
    const asked = manifests.get(at) ?? fetchManifest(url, o.fetch, Math.max(SITE_LEAST_MS, until - performance.now()));
    manifests.set(at, asked);
    return asked;
  };
  const held = latestAddressable([bundled, known].filter((e): e is NostrEvent => !!e))[0];
  const heldWorld = held ? parseWorldEvent(held) : null;
  const first = checkDestination((heldWorld?.ok ? heldWorld.value.url : req.url) ?? "");
  if (first.ok) void manifestOf(first.value.url);

  // 1. The world announcement, if the portal named one.
  const events: NostrEvent[] = [];
  let relayStatus: Record<string, string> = {};
  /** What the page holds counts too, unless every relay asked has answered and none has it: then it was taken back. */
  let holds = bundled ? [bundled] : [];
  if (naddr) {
    const relays = doorRelays(loadSettings().relays, naddr.relays ?? []);
    const filter = { kinds: [WORLD_KIND], authors: [naddr.pubkey], "#d": [naddr.identifier] };
    const onEvent = (e: NostrEvent) => void events.push(e);
    // The last two are asked at the same moment, but waited for only where nobody else knows the world: what they have
    // said by then counts, and they hold no door up. Of the first, one that never answers holds nothing up once
    // another has sent the world (`soonMs`).
    const last = relays.length > 6 ? queryRelays(relays.slice(6), filter, undefined, { onEvent }).catch(() => null) : null;
    const asked = relays.slice(0, 6);
    relayStatus = Object.fromEntries(asked.map((r) => [r, "waiting"]));
    const res = await queryRelays(asked, filter, held ? NEWER_MS : undefined, {
      onEvent,
      soonMs: RELAY_PICK.soonMs,
      onRest: (whole) => void Object.assign(relayStatus, whole.relays),
    });
    Object.assign(relayStatus, res.relays);
    events.push(...res.events);
    const allAnswered = () => Object.values(relayStatus).every((x) => x === "eose");
    if (last && !events.length && !bundled && (!known || allAnswered())) Object.assign(relayStatus, (await last)?.relays);
    if (known && (events.length || !allAnswered())) holds = [...holds, known];
  }
  const newest = () => latestAddressable([...events, ...holds])[0];

  for (;;) {
    const latest = newest();
    const door = await throughAnnouncement(req, latest, manifestOf);
    if ("fatal" in door) return door;
    const asked = await lists;
    // A newer announcement came while the others were waited for: the door is checked by that one.
    if (newest()?.id !== latest?.id) continue;
    return assessed({ ...door, starter, store, relayStatus, operators: await operatorsSay(door.world, door.dest.origin, starter, asked) });
  }
}

type Destination = Extract<ReturnType<typeof checkDestination>, { ok: true }>["value"];
interface DoorRead {
  world: World | null;
  warnings: Issue[];
  dest: Destination;
  m: Awaited<ReturnType<typeof fetchManifest>>;
}

/** Where the door leads by this announcement (or by the link alone), and that site's manifest. */
async function throughAnnouncement(req: DoorAsked, latest: NostrEvent | undefined, manifestOf: (url: string) => ReturnType<typeof fetchManifest>): Promise<DoorRead | { fatal: Issue }> {
  const warnings: Issue[] = [];
  let world: World | null = null;
  if (latest) {
    const parsed = parseWorldEvent(latest);
    if (parsed.ok) {
      world = parsed.value;
      warnings.push(...parsed.warnings);
    } else warnings.push({ code: "announcement_invalid", path: "", message: "The world's announcement is invalid, so it is treated as unlisted." });
  } else if (req.naddr) warnings.push({ code: "announcement_not_found", path: "", message: "This world's announcement wasn't found on your relays, so it can't be verified." });

  // 2. Decide the URL. The announcement wins; a differing portal URL is a warning.
  const url = world?.url ?? req.url;
  if (!url) return { fatal: { code: "destination_unresolved", path: "", message: "The world couldn't be found and the portal gave no URL." } };
  if (world && req.url && checkDestination(req.url).ok && new URL(req.url).href !== new URL(world.url).href) {
    warnings.push({ code: "portal_url_mismatch", path: "", message: "The portal's URL differs from the world's announcement. The announcement's URL is used." });
  }
  const dest = checkDestination(url);
  if (!dest.ok) return { fatal: dest.error };
  warnings.push(...dest.warnings);
  return { world, warnings, dest: dest.value, m: await manifestOf(dest.value.url) };
}

/** The door's answer, from everything that was asked. */
function assessed(o: DoorRead & { starter: Catalog | null; store: Storage | null; relayStatus: Record<string, string>; operators: DoorAssessment["operators"] }): DoorAssessment {
  const { world, dest, m, starter, store, relayStatus } = o;
  const warnings = [...o.warnings];
  // 3. The origin's manifest decides verification (spec §7.3).
  let verification: Verification | null = null;
  if (m.manifest && world) verification = verifyOrigin(world, m.manifest, m.url);
  // Only a world its curator listed for someone else's site, not one the same key announced as its own.
  const listedBy = (world && starter?.entries.find((e) => e.curatorListing && e.id === `${WORLD_KIND}:${world.pubkey}:${world.d}`)?.listedBy) ?? null;
  if (!m.manifest) {
    warnings.push(
      listedBy
        ? { code: "curator_listing", path: "", message: `This site hasn't announced itself. Its name and description here come from ${listedBy}, not from the site.` }
        : { code: "no_manifest", path: "", message: "This site has no readable NSWP manifest, so no publisher can be verified for it." },
    );
  }
  if (!world) warnings.push({ code: "unlisted", path: "", message: "This destination isn't a listed world. Check the address carefully." });

  // 4. Publisher pinning: warn if the verified publisher for this origin changed.
  const pins = kept<Record<string, string>>(store, PINS, {});
  let publisherChanged = false;
  if (verification?.verified && world?.pubkey) {
    const pinned = pins[dest.origin];
    if (pinned && pinned !== world.pubkey) {
      publisherChanged = true;
      warnings.push({
        code: "publisher_changed",
        path: "",
        message: "The verified publisher for this site has changed since your last visit. A lapsed domain bought by someone else looks exactly like this.",
      });
    }
  }

  return {
    nswpAware: !!m.manifest,
    listedBy,
    url: dest.url,
    origin: dest.origin,
    hostPrefix: dest.hostPrefix,
    domain: dest.registrableDomain ?? dest.hostname,
    world,
    manifest: m.manifest ?? null,
    verification,
    warnings,
    blockers: [],
    relayStatus,
    publisherChanged,
    onList: !!world && !!starter && starter.allowed.has(`${WORLD_KIND}:${world.pubkey}:${world.d}`),
    operators: o.operators,
    beenBefore: !!verification?.verified && !!world?.pubkey && pins[dest.origin] === world.pubkey,
  };
}

/** How long the door page waits for fresh lists where a kept copy of them reads already. */
const FRESH_LISTS_MS = 1500;

/**
 * The operators' lists as they stand now, asked of relays (the visitor's own and the kit's defaults): four seconds at
 * most, or a moment where a kept copy reads. A fresh copy is kept for next time.
 */
async function askOperators(): Promise<{ snap: ReturnType<typeof accessFor>; relays: string[] }> {
  const relays = listRelays(loadSettings().relays);
  // The door page is where a block must be freshest: the relays are asked every time, and waited for a moment even
  // where a kept copy reads (a block made since it was kept takes hold here). The kept copy alone only if no relay
  // answered in that time; and where nothing kept reads, as long as a relay may take.
  const keptLists = accessFor(loadKeptAccess());
  // How many relays answered the whole request is counted too (BitFeed's `relaysAnswered`): with two or more, a list
  // no relay had is its operator's unpublished one, and read.
  const got = await askAccess(queryRelays as never, relays, denyRead(keptLists) ? FRESH_LISTS_MS : 4000);
  // Kept beside what was kept: the newest copy of each wins.
  const fresh = keepAccess(got.events);
  return { snap: got.relaysAnswered > 0 ? accessFor(fresh) : keptLists, relays };
}

/**
 * What the operators' lists say of where this door leads, whatever door or link led here: the same rule the room and
 * the lobby keep (src/shared/access-lists.ts, `denyRead`).
 * - **blocked:** the world is on their worlds block, or its maker on their people block; or, reached by a bare address,
 *   the address is a blocked world's own. Never opened, with no way on.
 * - **held:** a stranger's world (not theirs, not on the starter set or an allow list, not one of the visitor's saved
 *   doors) while their block lists are unread: not opened yet, with a way to ask again.
 * The lists are asked for as the door's check begins (`askOperators`), beside everything else it asks.
 */
async function operatorsSay(world: World | null, origin: string, starter: Catalog | null, { snap, relays }: Awaited<ReturnType<typeof askOperators>>): Promise<DoorAssessment["operators"]> {
  const ops = new Set(INSTANCE.operators);
  const maker = world?.pubkey ?? "";
  const coordinate = world && maker ? `${WORLD_KIND}:${maker}:${world.d}` : "";
  if (coordinate && !ops.has(maker)) {
    if (snap.addresses.deny.includes(coordinate)) return { say: "blocked", reason: "operator_blocked_world" };
    if (snap.people.deny.includes(maker)) return { say: "blocked", reason: "operator_blocked_maker" };
  }
  // A bare address: blocked if it is a blocked world's own (asked of relays by those worlds' coordinates).
  if (!coordinate && snap.addresses.deny.length) {
    const named = snap.addresses.deny.slice(0, 100).map((c) => c.split(":")).filter((p) => p.length >= 3);
    const res = await queryRelays(relays, { kinds: [WORLD_KIND], authors: [...new Set(named.map((p) => p[1]!))], "#d": [...new Set(named.map((p) => p.slice(2).join(":")))], limit: 200 }, 4000).catch(() => null);
    for (const e of res?.events ?? []) {
      const parsed = parseWorldEvent(e);
      if (!parsed.ok || !snap.addresses.deny.includes(`${WORLD_KIND}:${e.pubkey}:${parsed.value.d}`)) continue;
      try {
        if (new URL(parsed.value.url).origin === origin) return { say: "blocked", reason: "operator_blocked_world" };
      } catch {
        /* not an address */
      }
    }
  }
  if (denyRead(snap)) return { say: "open" };
  const known =
    (!!coordinate && (ops.has(maker) || snap.addresses.allow.includes(coordinate) || snap.people.allow.includes(maker) || !!starter?.entries.some((e) => e.id === coordinate) || loadSaved().some((x) => x.id === coordinate))) ||
    (!coordinate && !!starter?.entries.some((e) => {
      try {
        return new URL(e.world.url).origin === origin;
      } catch {
        return false;
      }
    }));
  return known ? { say: "open" } : { say: "held", reason: "block_list_unread" };
}

/** Whether a door found open a moment ago still is, by the operators' lists as this device keeps them now: nobody is asked. */
export async function stillOpen(a: Pick<DoorAssessment, "origin" | "world">): Promise<boolean> {
  return !!a.world && (await operatorsSay(a.world, a.origin, starterCatalog(), { snap: accessFor(loadKeptAccess()), relays: [] })).say === "open";
}

/** The key the visitor's ticks for one world are kept under: its site, its publisher and its `d`. Null for an unlisted site. */
export function approvalKeyOf(a: Pick<DoorAssessment, "origin" | "world">): string | null {
  return a.world?.pubkey ? `${a.origin}|${a.world.pubkey}|${a.world.d}` : null;
}

/** The visitor's ticks for this world, as kept. */
export function ticksFor(a: Pick<DoorAssessment, "origin" | "world">, store: Storage | null = localStore()): { approved: boolean; askAlways: boolean } {
  const key = approvalKeyOf(a);
  if (!key) return { approved: false, askAlways: false };
  return { approved: kept<Record<string, boolean>>(store, APPROVED, {})[key] === true, askAlways: kept<Record<string, boolean>>(store, ASK_ALWAYS, {})[key] === true };
}

/** How much of the Airlock this crossing needs (crossing.ts), from the door as checked and the visitor's own state. */
export function crossingOf(
  a: DoorAssessment,
  o: { asking: number; fit: "ok" | "plain" | "warn" | "bad"; doors: CrossingFacts["doors"]; ask?: boolean; held: boolean; unmet: boolean; store?: Storage | null },
): Crossing {
  const ticks = ticksFor(a, o.store === undefined ? localStore() : o.store);
  return crossingFor({
    verified: !!a.verification?.verified,
    onList: a.onList,
    beenBefore: a.beenBefore,
    approved: ticks.approved,
    askAlways: ticks.askAlways,
    publisherChanged: a.publisherChanged,
    warnings: a.warnings.length,
    asking: o.asking,
    fit: o.fit,
    doors: o.doors,
    ...(o.ask ? { ask: true } : {}),
    held: o.held,
    unmet: o.unmet,
  });
}

/**
 * How the visitor goes. Where this host names a sign-in address (`signsThere`), they sign in at the world itself, so
 * nothing that says who they are is sent from here. Elsewhere, by name is for a site that has proved it is who it
 * says. `once` is what they pressed a moment ago where they signed in, for this door; it comes first.
 */
export function goingAs(o: {
  signedIn: boolean;
  verified: boolean;
  signsThere: boolean;
  hasLook: boolean;
  once: "name" | "guest" | null;
  asGuest: boolean;
  remembered: GoMode;
}): { mode: GoMode; canName: boolean; unmet: boolean } {
  const canName = o.signedIn && o.verified && !o.signsThere;
  const mode = startingMode({ canName: canName && o.once !== "guest", hasLook: o.hasLook, asGuest: o.once === "name" ? false : o.asGuest, last: o.remembered === "name" ? "look" : o.remembered });
  return { mode, canName, unmet: o.once === "name" && mode !== "name" };
}

/** The look that goes with them: none going plain; their own; or, by name with none of their own, their key's. */
export function lookFor(how: GoMode, mine: string | null, whoPubkey: string | null): string | undefined {
  if (how === "plain") return undefined;
  if (mine) return mine;
  return how === "name" && whoPubkey ? JSON.stringify({ s: whoPubkey }) : undefined;
}

/** The form that goes with the visitor: how they pressed the Airlock if they did, and otherwise what the link said. */
export function formToCarry(pressed: "touch" | "desk" | undefined, said: "touch" | "desk" | undefined): { form?: "touch" | "desk" } {
  const form = pressed ?? said;
  return form ? { form } : {};
}

/** The visitor's own block list, as it goes with them: nothing when it is empty. */
export function withBlocked(): { blocked?: string[] } {
  const keys = blockedToCarry(loadBlockedEverywhere(), roomBlocks());
  return keys.length ? { blocked: keys } : {};
}

/**
 * The visitor's settings as they go on: what this browser keeps for them, and over it whatever the place they are
 * leaving said they have now (prefs.ts). So a door opened from the front page, which says nothing, still takes
 * what they prefer along: a filled screen, how they move, how fast the view turns.
 */
export function carriedSettings(said: TravelSettings | undefined, store: Storage | null = localStore()): { settings?: TravelSettings } {
  let keptNow: TravelSettings = {};
  try {
    keptNow = keptSettings(store);
  } catch {
    /* storage unavailable: only what was said goes on */
  }
  const settings = settingsToCarry(keptNow, said);
  // A thing this copy refuses (its operators' item lists, src/shared/access.ts) isn't carried through its door, in
  // hand or worn: it is put away, and stays in the bag.
  const refused = { items_refused: keptItemsRefused() };
  if (settings.holding && !itemAllowed(refused, settings.holding.item)) settings.holding = "";
  if (settings.wearing && !itemAllowed(refused, settings.wearing.item)) settings.wearing = "";
  return hasSettings(settings) ? { settings } : {};
}

/**
 * Everything that goes with the visitor through a door to a world: the room they stay in and their microphone (as
 * they chose, and the microphone only on this site's own record of it), their blocks (only to a site that reads an
 * arrival), how they move, their form, and their settings.
 */
export function carryOf(
  req: AirlockRequest,
  a: Pick<DoorAssessment, "nswpAware">,
  o: { stay: boolean; mic: boolean; micRecorded: boolean; pressed: "touch" | "desk" | undefined; blocked?: { blocked?: string[] }; store?: Storage | null },
) {
  return {
    ...carriedOn(req, { stay: o.stay, mic: o.mic && o.micRecorded }),
    ...(a.nswpAware ? (o.blocked ?? withBlocked()) : {}),
    ...(req.moving ? { moving: req.moving } : {}),
    ...formToCarry(o.pressed, req.form),
    ...carriedSettings(req.settings, o.store === undefined ? localStore() : o.store),
  };
}

/** What is kept once the visitor goes: their ticks for this world, and the publisher they went to, pinned. */
export function keepCrossing(a: Pick<DoorAssessment, "origin" | "world" | "verification">, chose: { remember: boolean; askAlways: boolean }, store: Storage | null = localStore()): void {
  const key = approvalKeyOf(a);
  const verified = !!a.verification?.verified;
  if (verified && key) {
    // Ticked remembers this world; unticking an earlier approval forgets it.
    const next = { ...kept<Record<string, boolean>>(store, APPROVED, {}) };
    if (chose.remember) next[key] = true;
    else delete next[key];
    keep(store, APPROVED, next);
  }
  if (key) {
    const asks = { ...kept<Record<string, boolean>>(store, ASK_ALWAYS, {}) };
    if (chose.askAlways) asks[key] = true;
    else delete asks[key];
    keep(store, ASK_ALWAYS, asks);
  }
  pinPublisher(a, store);
}

/** The publisher they went to, pinned for this site: a later change of it is warned of (`publisher_changed`). */
export function pinPublisher(a: Pick<DoorAssessment, "origin" | "world" | "verification">, store: Storage | null = localStore()): void {
  if (a.verification?.verified && a.world?.pubkey) keep(store, PINS, { ...kept<Record<string, string>>(store, PINS, {}), [a.origin]: a.world.pubkey });
}

/**
 * A door with nothing to say against it (docs/backlog/doors-straight-through.md in NSWP, "One rule in every part"):
 * not a dead end, its site adopted the protocol and proves its publisher, the publisher is the one met before if any,
 * nothing warned of, and the visitor hasn't asked to be asked at this world. Such a door may go straight through.
 */
export function doorIsClean(a: DoorAssessment | { fatal: Issue }, o: { allowAdult: boolean; store?: Storage | null }): a is DoorAssessment {
  if ("fatal" in a || deadEndOf(a, o)) return false;
  if (!a.nswpAware || !a.verification?.verified || a.publisherChanged) return false;
  if (a.warnings.length || a.blockers.length) return false;
  return !ticksFor(a, o.store === undefined ? localStore() : o.store).askAlways;
}

/** Where the door goes: the world's address, with `?xr=emulate` where a reference world is asked to emulate a headset. */
export function targetOf(a: Pick<DoorAssessment, "url">, emulate = false): string {
  if (!emulate) return a.url;
  const u = new URL(a.url);
  u.searchParams.set("xr", "emulate");
  return u.href;
}

/** Whether a world is one of the reference worlds, which understand `?xr=emulate`. */
export const isReferenceWorld = (w: World | null): boolean => !!w && w.topics.includes("nswp") && w.topics.includes("reference");

/**
 * BitPortal's main place, said in every arrival the Airlock writes (protocol/03-arrival.md, "The main place"): the first
 * row of every Travel tab, "Go to Cyberspace". Its address is on the Airlock's own site, as the kit requires
 * (`readMainPlace`), so a world believes it; made from the same address the arrival gives as `airlock`.
 */
export const mainPlaceFor = (airlock: string): { title: string; url: string } => ({ title: MAIN_PLACE_TITLE, url: new URL(MAIN_PLACE_PATH, airlock).href });

/**
 * The arrival address for a world that reads one (spec §6.4): where to go, with the entry point asked for, the way
 * back (`airlock`, the Airlock's address as a world is given it) and the main place beside it, the sign-in address,
 * the visitor's look and pass, whether they come from a headset, and what goes with them (`carryOf`).
 */
export function arrivalOf(
  target: string,
  o: {
    entry?: string;
    airlock: string;
    signer?: string;
    look?: string;
    pass?: object;
    immersive: boolean;
    carry: ReturnType<typeof carryOf>;
  },
): string {
  return buildArrivalUrl(target, {
    ...(o.entry ? { entry: o.entry } : {}),
    airlock: o.airlock,
    main: mainPlaceFor(o.airlock),
    ...(o.signer ? { signer: o.signer } : {}),
    ...(o.look ? { look: o.look } : {}),
    ...(o.pass ?? {}),
    ...(o.immersive ? { immersive: true as const } : {}),
    ...o.carry,
  } as Parameters<typeof buildArrivalUrl>[1]);
}

/** How the door's site stands, in a few words: proved for its world, listed only, or not listed at all. */
export function statusWords(a: Pick<DoorAssessment, "verification" | "world" | "listedBy">): { text: string; tone: "ok" | "warn" } {
  if (a.verification?.verified) return { text: "Verified for this site", tone: "ok" };
  if (a.world) return { text: a.listedBy ? `Listed by ${a.listedBy}, not verified` : "Listed, not verified", tone: "warn" };
  return { text: "Unlisted destination", tone: "warn" };
}

/**
 * What goes with the visitor, in a line: who they go as, whether they stay in the room they were in (and with their
 * microphone), and that what they hold goes too. `stay` is null where there was no room to stay in. Where they sign
 * in at the world itself, "as a guest" would read as "you aren't signed in", so it says what is so.
 */
export function goingWords(o: { nswpAware: boolean; how: GoMode; whoName: string | null; stay: boolean | null; mic: boolean; signsThere: boolean; signInHost: string }): string {
  if (!o.nswpAware) return "This site hasn't adopted the protocol, so nothing about you goes with you.";
  const as = o.how === "name" && o.whoName ? `by name, as ${o.whoName}` : o.how === "look" ? "as a guest, wearing your look" : "as a guest, with no look and no name";
  const room = o.stay === null ? "" : o.stay ? `, staying in the room${o.mic ? " with your microphone on" : ""}` : ", leaving the room you were in";
  const things = " What you hold and keep on your bar goes with you.";
  if (!o.signsThere) return `Going ${as}${room}.${things}`;
  const there = o.how === "look" ? "wearing your look" : "with no look and no name";
  return `Going ${there}${room}. Signing in is done there, with ${o.signInHost}.${things}`;
}

/**
 * What there is to know about a world, beyond where it is: its maker's word for what kind of place it is, what it does
 * with what visitors carry, what kind of place it is to stand in, its comfort, what it runs on, its status, a content
 * warning and who it is for. `vr` is whether this device can enter VR. Each with how it reads: a warning, or plain.
 */
export function aboutWords(w: World | null, o: { vr: boolean }): { text: string; tone: "ok" | "plain" | "warn" | "bad" }[] {
  const out: { text: string; tone: "ok" | "plain" | "warn" | "bad" }[] = [];
  const say = (text: string, tone: "ok" | "plain" | "warn" | "bad" = "plain") => void out.push({ text, tone });
  if (w) {
    // Its maker's own word for what kind of place it is, first: it is what most people want to know.
    const category = categoryWords(w.category);
    if (category) say(category);
    // What it does with the things visitors carry (NSWP-17), in the core's words, with the world's own lists.
    const carried = itemsWords(w);
    if (carried) say(carried, w.items === "play" ? "warn" : "plain");
    const kind = placeKind(w);
    if (kind) say(kind);
    const immersiveOnly = w.modes.length > 0 && w.modes.every((m) => m === "immersive-vr" || m === "immersive-ar");
    if (immersiveOnly && !o.vr) say("Needs a VR headset", "warn");
  }
  if (w?.comfort.intensity) say(`Intensity: ${w.comfort.intensity}`, w.comfort.intensity === "high" ? "warn" : "plain");
  if (w?.comfort.locomotion) say(`Movement: ${w.comfort.locomotion}`);
  if (w?.comfort.seated) say(`Seated: ${w.comfort.seated}`);
  if (w?.perf) say(`Runs on: ${w.perf} and up`);
  if (w?.status && w.status !== "live") say(`Status: ${w.status}`, w.status === "retired" ? "bad" : "plain");
  if (w?.contentWarning !== undefined) say(`Content warning${w.contentWarning ? `: ${w.contentWarning}` : ""}`, "bad");
  if (w?.audience === "kids") say("For kids", "ok");
  else if (w?.audience === "general") say("Not made for kids");
  else if (w) say("Its maker doesn't say who it is for");
  return out;
}

/** What each way of going tells the world, said beside the choice (the flat Airlock's and the chamber card's). */
export const GO_AS_NOTES: Record<GoMode, string> = {
  name: "This site, and the people in any room you join there, will learn your public key, together with your IP address in a room. The pass that proves it lasts four hours and can't be taken back.",
  look: "Your look lets people here recognise you from other worlds. Nobody is told who you are.",
  plain: "Neither your look nor your name goes with you: you are a different figure every visit. What you hold, and what you keep on your bar, still go with you.",
};

/** Why a door goes nowhere, in BitPortal's words: said the same on `/go/` as a page and on the headset's card. */
export interface DeadEnd {
  title: string;
  lines: string[];
  reason: string;
}

/** The words for a door that is blocked by this copy's list, waiting for that list, or a world for adults. */
export const DEAD_END_WORDS = {
  blocked: { title: "This door is blocked", line: "Whoever runs this copy of BitPortal has blocked this world, so this site doesn't open its door." },
  held: {
    title: "Waiting for this copy's block list",
    line: "This world is from someone this copy doesn't list. Its door opens once the list of what this copy blocks has been read, and no relay has given it yet.",
  },
  adult: {
    title: "This copy of BitPortal doesn't open this door",
    says: "This world says it is for adults.",
    taken: "This world carries a content warning and doesn't say who it is for, so it is taken to be for adults.",
    why: "Whoever runs this copy has chosen not to send anyone to worlds for adults. That is their decision about this site, not a judgement of the world.",
  },
} as const;

/**
 * Whether a door goes nowhere from this copy, and why: one that can't be gone through, one this copy's list blocks,
 * one waiting for that list, or a world for adults on a copy that won't open one. Null for a door that opens.
 */
export function deadEndOf(a: DoorAssessment | { fatal: Issue }, o: { allowAdult: boolean }): DeadEnd | null {
  if ("fatal" in a) return { title: DEAD_END_WORDS.blocked.title, lines: [a.fatal.message], reason: a.fatal.code };
  if (a.operators.say === "blocked") return { title: DEAD_END_WORDS.blocked.title, lines: [DEAD_END_WORDS.blocked.line], reason: a.operators.reason ?? "operator_blocked" };
  if (a.operators.say === "held") return { title: DEAD_END_WORDS.held.title, lines: [DEAD_END_WORDS.held.line, "Go back, and try this door again in a little while."], reason: a.operators.reason ?? "block_list_unread" };
  if (a.world && !o.allowAdult && audienceOf(a.world) === "adult")
    return { title: DEAD_END_WORDS.adult.title, lines: [a.world.audience === "adult" ? DEAD_END_WORDS.adult.says : DEAD_END_WORDS.adult.taken, DEAD_END_WORDS.adult.why], reason: "adult_not_allowed" };
  return null;
}

/** What the card says of a site that hasn't adopted the protocol: it opens as a page, out of the headset. */
export const NOT_ADOPTED_WORDS = "This site hasn't adopted the protocol, so nothing about you goes with you. It opens as an ordinary web page, out of the headset.";

/**
 * The whole host the door lands on, as the Go button names it: `starter.bitblocks.network`, never only the registrable
 * domain, so the button never names a different place from the one they arrive in.
 */
export function hostOf(a: Pick<DoorAssessment, "url" | "hostPrefix" | "domain">): string {
  try {
    return new URL(a.url).host;
  } catch {
    return `${a.hostPrefix}${a.domain}`;
  }
}
