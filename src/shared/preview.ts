/**
 * Previews: the view through a door (NSWP spec §5.8).
 *
 * Two rules shape this file.
 *
 * - Shown. A door shows its picture as the visitor comes to it, for every world that is shown at all (the owner,
 *   2026-12-04, "Take your picks", NSWP docs/plans/narrowed-for-privacy.md): from BitPortal's own copy where it keeps
 *   one, and from where the world's announcement says it is (its own site, or storage it names) where it doesn't.
 *   Fetching it tells that host the visitor's address, as any picture on the web does. A world that carries a content
 *   warning keeps its picture behind a press. (Before, a world nobody had chosen, and a picture BitPortal didn't copy,
 *   waited until asked or until the door was opened.)
 * - Proof. Whatever arrives is checked against the hash in the world's signed announcement before it is drawn,
 *   wherever it came from.
 */
import { checkPreviewBytes, PREVIEW_LIMITS, previewOnWorldOrigin, publicAddressProblem, type Preview, type World } from "@nswp/core";
import mirrorJson from "../starter/previews.json";

export interface Mirrored {
  file: string;
  mime: string;
  bytes: number;
}
/** Previews BitPortal serves from its own site, by SHA-256. */
export const MIRROR: Readonly<Record<string, Mirrored>> = mirrorJson;

export type PreviewDecision =
  | { show: "none" }
  /** Hold a placeholder until the visitor asks: a world with a content warning. */
  | { show: "ask"; reason: "content-warning"; preview: Preview }
  | { show: "now"; preview: Preview; url: string; from: "mirror" | "storage" | "origin" };

export interface PreviewContext {
  /** The visitor asked to see this world's preview. */
  asked: boolean;
  mirror?: Readonly<Record<string, Mirrored>>;
}

type Previewed = Pick<World, "url" | "previews" | "modes" | "contentWarning">;

/** A 360° picture for places you can stand in; a screenshot for ordinary pages. */
export function pickPreview(world: Pick<World, "previews" | "modes">): Preview | undefined {
  const spatial = world.modes.some((m) => m !== "2d");
  const order = spatial || world.modes.length === 0 ? ["pano", "flat"] : ["flat", "pano"];
  for (const type of order) {
    const hit = world.previews.find((p) => p.type === type);
    if (hit) return hit;
  }
  return undefined;
}

export function decidePreview(world: Previewed, ctx: PreviewContext): PreviewDecision {
  const preview = pickPreview(world);
  if (!preview) return { show: "none" };
  if (!ctx.asked && world.contentWarning !== undefined) return { show: "ask", reason: "content-warning", preview };
  const mirrored = (ctx.mirror ?? MIRROR)[preview.sha256];
  if (mirrored) return { show: "now", preview, url: `/previews/${mirrored.file}`, from: "mirror" };
  return { show: "now", preview, url: preview.url, from: previewOnWorldOrigin(world, preview) ? "origin" : "storage" };
}

/**
 * The pictures a Cyberspace hall's door is handed, for the kit to fetch itself (its `HallDoor.picture` and `soft`), and
 * whether they show as the visitor comes to it. BitPortal's own copy is handed as a whole address on this page's site:
 * the kit fetches only what its `mayFetchUnasked` allows, which refuses a relative one (kit 0.128.0; every mirrored
 * picture went missing from the halls, the owner's "360 images are not loading in anymore", 2026-12-04). Anything else
 * only at a public name (the kit's `publicAddressProblem`); otherwise none, and the door is water over its own colour.
 * One with a content warning is handed but waits for "See where it leads".
 *
 * `soft` is the world's own small, soft picture (`pano-soft`, NSWP protocol/04-previews.md), checked against its own
 * hash, by the same rules. It is only ever the one the world announces: a client never makes its own soft copy to show
 * as a world's.
 */
export function hallPicture(world: Previewed, origin: string, ctx: Omit<PreviewContext, "asked"> = {}): { picture?: { url: string; sha256: string }; soft?: { url: string; sha256: string }; pictureNow: boolean } {
  const preview = pickPreview(world);
  if (preview?.type !== "pano") return { pictureNow: false };
  const mirror = ctx.mirror ?? MIRROR;
  const softPreview = world.previews.find((p) => p.type === "pano-soft");
  const softMirrored = softPreview ? mirror[softPreview.sha256] : undefined;
  const softUrl = softMirrored ? new URL(`/previews/${softMirrored.file}`, origin).href : softPreview && publicAddressProblem(softPreview.url) === null ? softPreview.url : undefined;
  const soft = softPreview && softUrl ? { soft: { url: softUrl, sha256: softPreview.sha256 } } : {};
  const decision = decidePreview(world, { asked: false, ...ctx });
  if (decision.show === "now" && decision.from === "mirror") return { picture: { url: new URL(decision.url, origin).href, sha256: preview.sha256 }, ...soft, pictureNow: true };
  const url = decision.show === "now" ? decision.url : preview.url;
  if (publicAddressProblem(url) !== null) return { ...soft, pictureNow: decision.show === "now" && !!softUrl };
  return { picture: { url, sha256: preview.sha256 }, ...soft, pictureNow: decision.show === "now" };
}

/** What kind of image the bytes are. The first bytes decide, never the address. */
export function sniffImage(bytes: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (bytes.length >= 12 && ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && bytes[0] === 0x89 && ascii(1, 4) === "PNG" && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) return "image/png";
  return null;
}

/** Read a response, giving up as soon as it passes `limit` bytes. */
async function readCapped(res: Response, limit: number): Promise<Uint8Array | null> {
  const declared = Number(res.headers.get("content-length") ?? "0");
  if (declared > limit) return null;
  if (!res.body) {
    const all = new Uint8Array(await res.arrayBuffer());
    return all.length > limit ? null : all;
  }
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > limit) {
      void reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}

const ready = new Map<string, string>();
const pending = new Map<string, Promise<string | null>>();

/** The waits before a picture of BitPortal's own that was cut off is asked for again. */
export const PREVIEW_AGAIN_MS: readonly number[] = [4000, 20_000];

/** A preview that has already been fetched and checked this visit, as an object URL. */
export function loadedPreview(sha256: string): string | undefined {
  return ready.get(sha256);
}

/**
 * Fetch a preview, check it, and return an object URL for it, or null when it
 * can't be shown. A file is fetched at most once per visit, and one refused is never asked for again.
 *
 * BitPortal's own copy, whose loading was cut off (a connection lost for a moment, the browser's Stop), is asked for
 * again after `PREVIEW_AGAIN_MS`: a door kept its placeholder for the whole visit. Nobody else's server is asked twice.
 */
export function loadPreview(decision: Extract<PreviewDecision, { show: "now" }>): Promise<string | null> {
  const { preview, url } = decision;
  const have = ready.get(preview.sha256);
  if (have) return Promise.resolve(have);
  let job = pending.get(preview.sha256);
  if (!job) {
    const once = async (): Promise<string | null | "cut off"> => {
      try {
        // From a stranger's announcement, fetched unasked: only a public name (the kit's publicAddressProblem), and never followed
        // on through a redirect, from any source (a picture kept behind one shows its placeholder).
        if (decision.from !== "mirror" && publicAddressProblem(url) !== null) return null;
        const res = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" });
        if (!res.ok) return null;
        const bytes = await readCapped(res, PREVIEW_LIMITS[preview.type].bytes);
        if (!bytes || !checkPreviewBytes(preview, bytes).ok) return null;
        const mime = sniffImage(bytes);
        if (!mime) return null;
        const objectUrl = URL.createObjectURL(new Blob([bytes as Uint8Array<ArrayBuffer>], { type: mime }));
        ready.set(preview.sha256, objectUrl);
        return objectUrl;
      } catch {
        return "cut off";
      }
    };
    job = (async () => {
      let got = await once();
      for (const wait of decision.from === "mirror" ? PREVIEW_AGAIN_MS : []) {
        if (got !== "cut off") break;
        await new Promise((done) => setTimeout(done, wait));
        got = await once();
      }
      return got === "cut off" ? null : got;
    })();
    pending.set(preview.sha256, job);
  }
  return job;
}
