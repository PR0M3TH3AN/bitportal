/**
 * A file of this page didn't come. Most often a new version of the site went live while the page was loading: the host
 * keeps one version's files at a time, so the old page asks for names that are gone, and "Check your connection" would
 * send them looking in the wrong place. Loaded again, the page is the new one and has its files. So it does that by
 * itself, once in a tab and never a second time, and its own address keeps where they were going.
 *
 * Never where the site doesn't answer: the browser's own error page would take this one's place. And never in a headset's
 * browser or in BitBrowser: loading again ends a headset's session, and that is only ever done at a press.
 */
import { inBitBrowser } from "../shared/shell-way.js";

export const ONCE_KEY = "bitportal:loaded-once-more";
/** How long the site has to answer. */
const ANSWER_MS = 4000;

export interface OnceMore {
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
  headset: boolean;
  /** Whether the site answers for this page's own address. */
  answers(): Promise<boolean>;
  reload(): void;
}

const tab = (): Storage | null => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
/** Whether a reload here could end a headset's session: said by the browser's name, or by the address they came with. */
export const maybeInHeadset = (agent: string, hash: string): boolean => /OculusBrowser|PicoBrowser|Wolvic/i.test(agent) || /(^#?|&)xr=1(&|$)/.test(hash);

const real = (): OnceMore => ({
  storage: tab(),
  headset: inBitBrowser() || inBitBrowser(window.top ?? window) || maybeInHeadset(navigator.userAgent, location.hash),
  answers: async () => navigator.onLine !== false && (await fetch(location.pathname, { cache: "no-store", signal: AbortSignal.timeout(ANSWER_MS) })).ok,
  reload: () => location.reload(),
});

/** Load the page again if it may. True: it is on its way, and nothing else is to be said or done here. */
export async function onceMore(o: OnceMore = real()): Promise<boolean> {
  try {
    if (o.headset || !o.storage || o.storage.getItem(ONCE_KEY)) return false;
    // Written before it is asked, and read back: a tab that can't keep it would go round and round.
    o.storage.setItem(ONCE_KEY, "1");
    if (!o.storage.getItem(ONCE_KEY)) return false;
    if (await o.answers().catch(() => false)) {
      o.reload();
      return true;
    }
    o.storage.removeItem(ONCE_KEY);
  } catch {
    /* it is said, then */
  }
  return false;
}
