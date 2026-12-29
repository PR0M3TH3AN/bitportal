/**
 * Refresh, pressed in the room or in Cyberspace, renews the page around it too (the orchestrator, 2026-12-23).
 *
 * The page that keeps the screen (/shell/) stays while places come and go in its frame, and the kit's Refresh loads only
 * the frame again: the page around stayed as it was, for days perhaps. So at a press, the room asks it (`askAround`), and
 * it loads itself again, the room with it: one reload, never two. Never without a press, and never in a headset, whose
 * session a reload would end.
 *
 * And a reload of the whole tab, ours or the browser's own, is no arrival: the page around leaves the kit's mark for the
 * room it brings back (`markRoom`), which then puts them where they stood, in the room they were in.
 *
 * Nothing of the kit's is loaded with this: the page around needs it before its first frame.
 */

/** The kit's mark (`markReloaded`, nswp-sdk/keep-open), written here as the kit writes it: test/renew.test.ts holds the two together. */
const RELOADED_KEY = "nswp:reloaded";
/** They had the screen filled: their first press fills it again. */
const FILL_AGAIN = "bitportal:fill-again";

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const session = (): Store | null => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};

/** Whether this page came up because it was loaded again, by the browser's own reload or by `location.reload()`. */
export const loadedAgain = (): boolean => (performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload";
/** Whether this page came up by the browser's own Back or Forward. */
export const cameByHistory = (): boolean => (performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "back_forward";

/** Leave the mark for the place about to be loaded in the frame, where it is a room of this site's: `at`, its address here. */
export function markRoom(at: string, storage: Store | null = session(), now = Math.floor(Date.now() / 1000)): void {
  if (!at.startsWith("/walk/")) return;
  try {
    storage?.setItem(RELOADED_KEY, JSON.stringify({ at: now, path: at.replace(/[?#].*$/, "") }));
  } catch {
    /* they come in at the entrance */
  }
}

export function keepFill(on: boolean, storage: Store | null = session()): void {
  try {
    if (on) storage?.setItem(FILL_AGAIN, "1");
    else storage?.removeItem(FILL_AGAIN);
  } catch {
    /* they fill it by the menu's own button */
  }
}
/** Whether to fill the screen at their first press, asked once. */
export function fillAgain(storage: Store | null = session()): boolean {
  try {
    const on = storage?.getItem(FILL_AGAIN) === "1";
    storage?.removeItem(FILL_AGAIN);
    return on;
  } catch {
    return false;
  }
}

/** What the page around answers: it is going, it won't, or it meant to and is still there. */
export type Renewing = "going" | "no" | "stayed";
export const isRenewing = (d: unknown): Renewing | null => {
  const a = (d as { bitportal?: unknown; answer?: unknown } | null)?.bitportal === "renew" ? (d as { answer?: unknown }).answer : null;
  return a === "going" || a === "no" || a === "stayed" ? a : null;
};
/** A page around that doesn't know the question (an older one) says nothing: how long the room waits for a first word. */
export const ANSWER_MS = 2000;

/**
 * The room's side, for the kit's `prepare`: resolves true where the room is to load itself again alone, as before, and
 * "" where nothing is to be loaded again, and nothing said of it: they chose to stay. Once the page around has said that it is going, the room keeps still,
 * however slow that is: this stays unanswered, and goes with the page.
 */
export function askAround(o: {
  ask(): void;
  /** Hear the page around, until told to stop. */
  hear(fn: (answer: Renewing) => void): () => void;
  /** It is going: the browser isn't to ask about leaving this page. */
  going(): void;
  answerMs?: number;
}): Promise<true | ""> {
  return new Promise((resolve) => {
    let going = false;
    const done = (alone: true | ""): void => {
      clearTimeout(timer);
      stop();
      resolve(alone);
    };
    const timer = setTimeout(() => done(true), o.answerMs ?? ANSWER_MS);
    const stop = o.hear((answer) => {
      if (answer === "going") {
        going = true;
        clearTimeout(timer);
        o.going();
      } else if (answer === "stayed") done("");
      else if (!going) done(true);
    });
    o.ask();
  });
}
