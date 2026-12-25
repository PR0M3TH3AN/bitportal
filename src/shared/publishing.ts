/**
 * The pure parts of publishing a world (NSWP spec §20, Phase 2): turning a
 * form into an announcement, writing the manifest a creator must host, and
 * choosing where to publish.
 */
import { buildWorldEvent, CATEGORIES, checkDestination, getTags, SCHEMAS, WELL_KNOWN_PATH, type Category, type EventTemplate, type NostrEvent, type World, type WorldInput } from "@nswp/core";

export interface WorldForm {
  url: string;
  id: string;
  title: string;
  summary: string;
  modes: string[];
  locomotion: string;
  intensity: string;
  seated: string;
  perf: string;
  topics: string;
  /** Who the world is for: "kids", "general" or "adult". "" until its maker says. */
  audience: string;
  /** What kind of place it is: one of the core's `CATEGORIES`, or "" for not said. */
  category: string;
  status: string;
  rooms: boolean;
}

export interface FormIssue {
  field: keyof WorldForm;
  message: string;
}

/** A stable, readable world ID from a title: lowercase words joined by hyphens. */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function validateForm(f: WorldForm): FormIssue[] {
  const issues: FormIssue[] = [];
  const dest = checkDestination(f.url);
  if (!dest.ok) issues.push({ field: "url", message: dest.error.message });
  if (!f.title.trim()) issues.push({ field: "title", message: "Give the world a name." });
  if (f.title.length > 120) issues.push({ field: "title", message: "Keep the name under 120 characters." });
  if (!/^[a-z0-9][a-z0-9._-]{1,63}$/.test(f.id)) issues.push({ field: "id", message: "The ID needs 2 to 64 lowercase letters, digits, dots, hyphens or underscores." });
  if (f.summary.length > 200) issues.push({ field: "summary", message: "Keep the one-line description under 200 characters." });
  if (f.modes.length === 0) issues.push({ field: "modes", message: "Tick at least one way the world can be viewed." });
  // Asked of every maker, and never guessed: a site that keeps adult worlds out reads this.
  if (!["kids", "general", "adult"].includes(f.audience)) issues.push({ field: "audience", message: "Say who the world is for." });
  return issues;
}

export function formToInput(f: WorldForm, createdAt: number): WorldInput {
  const dest = checkDestination(f.url);
  if (!dest.ok) throw new Error(dest.error.message);
  const comfort: WorldInput["comfort"] = {};
  if (f.locomotion) comfort.locomotion = f.locomotion;
  if (f.intensity) comfort.intensity = f.intensity;
  if (f.seated) comfort.seated = f.seated;
  const topics = [...new Set(f.topics.split(/[,\s]+/).map((t) => t.replace(/^#/, "").toLowerCase()).filter(Boolean))].slice(0, 8);
  const input: WorldInput = {
    d: f.id,
    title: f.title.trim(),
    url: dest.value.url,
    modes: f.modes,
    capabilities: ["webxr", ...(f.rooms ? ["rooms"] : [])],
    comfort,
    topics,
    languages: [],
    createdAt,
  };
  if (f.summary.trim()) {
    input.summary = f.summary.trim();
    input.description = f.summary.trim();
  }
  if (f.audience === "kids" || f.audience === "general" || f.audience === "adult") input.audience = f.audience;
  if ((CATEGORIES as readonly string[]).includes(f.category)) input.category = f.category as Category;
  if (f.perf) input.perf = f.perf;
  if (f.status && f.status !== "live") input.status = f.status;
  return input;
}

export function formToEvent(f: WorldForm, createdAt: number): EventTemplate {
  return buildWorldEvent(formToInput(f, createdAt));
}

/** What the form writes, by tag: these are its own to change. Everything else in an announcement is kept as it was. */
const FORMS = new Set(["d", "title", "summary", "r", "mode", "perf", "t", "audience", "category", "status", "alt"]);
const FORMS_COMFORT = new Set(["locomotion", "intensity", "seated"]);

/**
 * A change to an announcement that is out already. The new one replaces the old whole, so whatever the form doesn't show
 * goes over: its pictures and logo, what it is entered by where it is paid, by invitation, where it may be found, which
 * things work there, and what a later kit or another tool wrote. Without this a paid world changed here came out free, and
 * one for doors only was found everywhere. `kept`: whether there was any.
 */
export function changedEvent(f: WorldForm, createdAt: number, was: Pick<NostrEvent, "tags" | "content" | "created_at"> | null): { event: EventTemplate; kept: boolean } {
  const event = formToEvent(f, createdAt);
  if (!was || was.tags.find((t) => t[0] === "d")?.[1] !== f.id) return { event, kept: false };
  const adult = f.audience === "adult";
  const rest = was.tags.filter((t) => {
    if (FORMS.has(t[0]!)) return false;
    if (t[0] === "capability") return t[1] !== "webxr" && t[1] !== "rooms";
    if (t[0] === "comfort") return !FORMS_COMFORT.has(t[1]!);
    // The word that goes with "Adults only" is the form's; a warning with a reason of its own stays.
    if (t[0] === "content-warning") return t[1] !== "adult";
    // One that has run out would take the new announcement with it.
    if (t[0] === "expiration") return Number(t[1]) > createdAt;
    return true;
  });
  const own = adult && rest.some((t) => t[0] === "content-warning") ? event.tags.filter((t) => t[0] !== "content-warning") : event.tags;
  // A long text of its own, beside the short one, isn't in the form either.
  const long = was.content.trim() && was.content !== was.tags.find((t) => t[0] === "summary")?.[1];
  return {
    // Never as old as the one it replaces: a relay would keep that.
    event: { ...event, created_at: Math.max(createdAt, was.created_at + 1), tags: [...own, ...rest.map((t) => [...t])], content: long ? was.content : event.content },
    kept: rest.length > 0 || !!long,
  };
}

/** Fill the form from an announcement the visitor published before. */
export function worldToForm(w: World): WorldForm {
  return {
    url: w.url,
    id: w.d,
    title: w.title,
    summary: w.summary ?? "",
    modes: w.modes,
    locomotion: w.comfort.locomotion ?? "",
    intensity: w.comfort.intensity ?? "",
    seated: w.comfort.seated ?? "",
    perf: w.perf ?? "",
    topics: w.topics.join(", "),
    audience: w.audience ?? "",
    category: w.category ?? "",
    status: w.status,
    rooms: w.capabilities.includes("rooms"),
  };
}

/**
 * A form typed by hand for a world that is out already: what its maker didn't answer is what the world says today, never
 * an empty answer in its place. `answered`: the fields they changed themselves, emptied ones too. The address and the ID
 * are always the form's own.
 */
export function filledFrom(f: WorldForm, was: World, answered: ReadonlySet<string>): { form: WorldForm; filled: boolean } {
  const out = worldToForm(was);
  const form = { ...f };
  const take = <K extends keyof WorldForm>(k: K) => {
    if (k !== "url" && k !== "id" && !answered.has(k)) form[k] = out[k];
  };
  for (const k of Object.keys(out) as (keyof WorldForm)[]) take(k);
  return { form, filled: JSON.stringify(form) !== JSON.stringify(f) };
}

type Plain = Record<string, unknown>;
const plain = (v: unknown): Plain => (v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Plain) : {});

/**
 * The manifest a creator hosts so their announcement shows as verified (spec §7). It takes the old file's place, so it
 * is that file with this publisher and world added, and every other word left as it was: who may enter, what is paid,
 * whose lists count, and what this version of the kit doesn't know. `existing` is the file itself, read as JSON, and
 * only one the kit accepts; null where there is none.
 */
export function manifestFor(pubkey: string, f: WorldForm, existing: Record<string, unknown> | null, relays: string[]): Record<string, unknown> {
  const dest = checkDestination(f.url);
  const was = plain(existing);
  const publishers = plain(was["publishers"]);
  const mine = plain(publishers[pubkey]);
  const listed = Array.isArray(mine["worlds"]) ? (mine["worlds"] as unknown[]) : [];
  const worlds = plain(was["worlds"]);
  const world = plain(worlds[f.id]);
  const can = (Array.isArray(world["capabilities"]) ? (world["capabilities"] as unknown[]) : []).filter((c) => c !== "webxr" && c !== "rooms");
  return {
    ...was,
    schema: SCHEMAS.manifest,
    listing: was["listing"] ?? "allow",
    publishers: { ...publishers, [pubkey]: { ...mine, worlds: listed.includes(f.id) ? listed : [...listed, f.id] } },
    worlds: {
      ...worlds,
      [f.id]: { ...world, entry: { ...plain(world["entry"]), url: dest.ok ? dest.value.url : f.url, modes: f.modes }, capabilities: ["webxr", ...(f.rooms ? ["rooms"] : []), ...can] },
    },
    relays: Array.isArray(was["relays"]) && was["relays"].length ? was["relays"] : relays.slice(0, 4),
  };
}

export function manifestLocation(url: string): string {
  const dest = checkDestination(url);
  return dest.ok ? `${dest.value.origin}${WELL_KNOWN_PATH}` : WELL_KNOWN_PATH;
}

/**
 * Where to publish: the visitor's own write relays from their NIP-65 list
 * (kind 10002), newest list wins. Falls back to BitPortal's relays.
 */
export function writeRelays(relayLists: NostrEvent[], pubkey: string, fallback: string[]): { relays: string[]; fromOwnList: boolean } {
  const latest = relayLists.filter((e) => e.kind === 10002 && e.pubkey === pubkey).sort((a, b) => b.created_at - a.created_at)[0];
  const own: string[] = [];
  for (const t of latest ? getTags(latest, "r") : []) {
    if (!t[1] || (t[2] && t[2] !== "write")) continue;
    try {
      const u = new URL(t[1]);
      const clean = u.href.replace(/\/$/, "");
      if (u.protocol === "wss:" && !own.includes(clean)) own.push(clean);
    } catch {
      /* skip malformed entries */
    }
  }
  return own.length ? { relays: own.slice(0, 6), fromOwnList: true } : { relays: fallback.slice(0, 6), fromOwnList: false };
}
