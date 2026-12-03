/**
 * The hashtags a visitor likes and doesn't: what they would see more of, and
 * less of. Worlds say what they are about with hashtags (NSWP-01); this is
 * the visitor's side of that.
 *
 * Kept in this browser. It tells nobody what they like, and it never brings
 * in a world this copy wouldn't show anyway: it orders what is already here.
 */
export interface Tastes {
  like: string[];
  dislike: string[];
}

export const TASTE_LIMIT = 30;
const KEY = "bitportal:hashtags";

/** A hashtag as it is kept: lowercase, no `#`, letters, digits, `-` and `_`. "" for anything else. */
export function cleanTag(tag: unknown): string {
  if (typeof tag !== "string") return "";
  const t = tag.trim().replace(/^#+/, "").toLowerCase();
  return /^[\p{L}\p{N}_-]{1,40}$/u.test(t) ? t : "";
}

export function parseTastes(raw: unknown): Tastes {
  const o = (raw && typeof raw === "object" ? raw : {}) as Partial<Tastes>;
  const tidy = (list: unknown) => [...new Set((Array.isArray(list) ? list : []).map(cleanTag).filter(Boolean))].slice(0, TASTE_LIMIT);
  const like = tidy(o.like);
  // A tag can't be both. If it is somehow kept as both, liking wins: it is the one that was asked for by name.
  return { like, dislike: tidy(o.dislike).filter((t) => !like.includes(t)) };
}

export function loadTastes(storage: Pick<Storage, "getItem"> = localStorage): Tastes {
  try {
    return parseTastes(JSON.parse(storage.getItem(KEY) ?? "{}"));
  } catch {
    return { like: [], dislike: [] };
  }
}

export function storeTastes(tastes: Tastes, storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(KEY, JSON.stringify(parseTastes(tastes)));
  } catch {
    /* it lasts for the visit */
  }
}

export type Taste = "like" | "dislike" | "none";

export function tasteOf(tastes: Tastes, tag: string): Taste {
  const t = cleanTag(tag);
  return tastes.like.includes(t) ? "like" : tastes.dislike.includes(t) ? "dislike" : "none";
}

/** Like a hashtag, dislike it, or go back to having no view of it. */
export function setTaste(tastes: Tastes, tag: string, taste: Taste): Tastes {
  const t = cleanTag(tag);
  if (!t) return tastes;
  const like = tastes.like.filter((x) => x !== t);
  const dislike = tastes.dislike.filter((x) => x !== t);
  if (taste === "like") like.push(t);
  if (taste === "dislike") dislike.push(t);
  return parseTastes({ like: like.slice(-TASTE_LIMIT), dislike: dislike.slice(-TASTE_LIMIT) });
}


/**
 * The visitor's tastes as BitFeed's preference profile (`bitfeed.preference`, BitFeed 0.4.0): each hashtag they like
 * +1, each they dislike -1, and, where they like none and `savedTopics` is given, each hashtag of a place they saved
 * +0.5. It travels in a ranking's context, never in its recipe: a recipe can be shared, and what someone likes is
 * theirs. Scored on BitFeed's unit scale, a world with a liked hashtag scores 1, a disliked one 0, a saved place's
 * 0.75, and one with none of them 0.5. A world with both a liked and a disliked hashtag sums to 0.5, where `tasteFor`
 * said 0 before BitFeed 0.4.0 (a dislike outweighed a like): the one known difference from before (the orchestrator, 2026-12-03, "keep it and say so").
 */
export function preferenceProfile(tastes: { like: readonly string[]; dislike: readonly string[] }, savedTopics: readonly string[] = []): { weights: Record<string, number> } {
  const weights: Record<string, number> = {};
  if (tastes.like.length === 0) for (const t of savedTopics.map(cleanTag).filter(Boolean)) weights[t] = 0.5;
  for (const t of tastes.dislike) weights[t] = -1;
  for (const t of tastes.like) weights[t] = 1;
  return { weights };
}
