/**
 * Origin verification, done only when the visitor shows interest in a world
 * (NSWP spec §5.7, §7.3). Results are remembered for a day so a door can show
 * its verified mark without contacting the site again.
 */
import { fetchManifest, verifyOrigin, type Verification, type World } from "@nswp/core";
import { publicAddress } from "./public-address.js";

export type VerificationState = "verified" | "listed" | "no-manifest" | "unreachable";

export interface VerificationResult {
  state: VerificationState;
  checkedAt: number;
  /** The site asks not to be listed by third parties (manifest `listing: deny`). */
  listingDenied: boolean;
  failed: string[];
}

const TTL_MS = 24 * 60 * 60 * 1000;
const KEY = "bitportal:verified:";

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function cachedVerification(id: string, createdAt: number): VerificationResult | null {
  try {
    const raw = storage()?.getItem(KEY + id);
    if (!raw) return null;
    const v = JSON.parse(raw) as VerificationResult & { for: number };
    // A cached result only stands for the exact announcement it checked.
    if (v.for !== createdAt || Date.now() - v.checkedAt > TTL_MS) return null;
    return v;
  } catch {
    return null;
  }
}

export async function verifyWorld(id: string, world: World, fetchImpl?: typeof fetch): Promise<VerificationResult> {
  const m = await fetchManifest(world.url, fetchImpl);
  let state: VerificationState;
  let failed: string[] = [];
  if (!m.manifest) state = m.issues.some((i) => i.code === "manifest_not_found") ? "no-manifest" : "unreachable";
  else {
    const v: Verification = verifyOrigin(world, m.manifest, m.url);
    state = v.verified ? "verified" : "listed";
    failed = v.checks.filter((c) => !c.ok).map((c) => c.message);
  }
  const result: VerificationResult = { state, checkedAt: Date.now(), listingDenied: m.manifest?.listing === "deny", failed };
  try {
    if (state !== "unreachable") storage()?.setItem(KEY + id, JSON.stringify({ ...result, for: world.createdAt }));
  } catch {
    /* storage unavailable: the check simply runs again next time */
  }
  return result;
}

/**
 * How a stranger's site is asked (the owner's design B, 2026-12-02): its manifest only, with no credentials and no
 * referrer, so it learns nothing of the visitor beyond the ordinary fetch, and not which page sent them.
 */
export const quietFetch: typeof fetch = (url, init) => fetch(url, { ...init, credentials: "omit", referrerPolicy: "no-referrer" });

/**
 * The most strangers' sites newly asked at once: a page of Cyberspace's hall, or one batch of the lobby's checks. A
 * page's worth of doors, for speed: one step asks no more sites than it can show.
 */
export const STRANGER_CHECKS_PAGE = 12;
/**
 * The most strangers' sites newly asked in one visit to a page (the owner, 2026-12-04, "Take your picks": a few hundred,
 * up from 48). Each is one small request for a site's manifest. Today the pool's limits on worlds no list names (three
 * a key, sixty in all: UNLISTED_LIMITS, against spam) mean at most sixty are ever there to ask, so every one is checked;
 * this holds a page left open from becoming a stream of requests if those limits are ever raised.
 */
export const STRANGER_CHECKS_VISIT = 300;

/** Whether a stranger's world may be shown: its site vouches, and doesn't ask not to be listed. Null where it hasn't been asked in the last day. */
export function vouchedNow(id: string, createdAt: number): boolean | null {
  const kept = cachedVerification(id, createdAt);
  return kept ? kept.state === "verified" && !kept.listingDenied : null;
}

/** Ask a stranger's site whether it vouches, quietly. Says whether it may be shown; false where it didn't answer. */
export async function askVouch(id: string, world: World): Promise<boolean> {
  // A stranger's site is asked unasked only at a public name (public-address.ts): otherwise it isn't asked at all, and
  // counts as not vouching.
  if (!publicAddress(world.url)) return false;
  const v = await verifyWorld(id, world, quietFetch).catch(() => null);
  return !!v && v.state === "verified" && !v.listingDenied;
}

/**
 * Pass after pass, until a pass asks nobody: each `pass` says how many sites it newly asked. It stops at the first that
 * asks none (every remaining stranger failing the public-address bound, or the pass declining to start), so it can
 * never spin; and after `most` passes whatever happens.
 */
export async function untilNoneAsked(pass: () => Promise<number>, most = Math.ceil(STRANGER_CHECKS_VISIT / STRANGER_CHECKS_PAGE) + 1): Promise<number> {
  let asked = 0;
  for (let n = 0; n < most; n++) {
    const now = await pass();
    if (now <= 0) break;
    asked += now;
  }
  return asked;
}
