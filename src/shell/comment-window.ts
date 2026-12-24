/**
 * When "Send to an agent" opens over a world (choose-session.ts), and when it doesn't. A comment a world lays ready waits
 * in BitAgents either way; this only saves the way there.
 *
 * - Only at their own press in the world, by the browser's word, and never in a headset: there the world draws all
 *   there is, and it would read the sessions' names.
 * - For everybody who pressed, a guest too: whether it opened tells the world nothing of who they are.
 * - One at a time, and never over something of more weight: a sign-in, a notice, their computers, a place opening.
 * - Closed twice without sending, it doesn't open for that site again before this page is loaded anew: a world
 *   can't put it in front of them over and over. One they send in between starts the count again.
 * - "Sign in" there puts it away for the sign-in address's panel, and the same comment comes back in it when that has gone,
 *   whether they signed in or not. The world is told of none of it.
 */
import type { ChooseOptions, Chooser } from "./choose-session.js";

/** Closed unsent this often, a site's comments go to BitAgents without a word. */
export const CLOSED_MOST = 2;
/** How long the world's answer waits for the window's file. The kit gives up on an answer after 1.5 s. */
const FILE_MS = 300;

export interface CommentWindowOptions {
  /** What it needs of the menu, or null while the menu isn't there, or something else is in front of them. */
  ready(): Pick<ChooseOptions, "agents" | "look" | "large"> | null;
  /** Whether something has come up that it must not stand over or under: it closes, unless a comment is on its way. */
  displaced(): boolean;
  load(): Promise<{ chooseSession(id: string, o: ChooseOptions): Chooser | null; signedInSoon(): Promise<void> }>;
  /** BitPortal's own sign-in, shown at their press: whether they said yes, once it has gone. Null where it can't be shown. */
  signIn?(): (() => Promise<boolean>) | null;
  /** It opens (the menu's sheet goes, the mouse is free), or has closed (the keys go back). */
  changed(open: boolean): void;
}

export function commentWindow(o: CommentWindowOptions) {
  const closed = new Map<string, number>();
  /** From the moment it is decided until it is gone: a second comment meanwhile only waits in BitAgents. */
  let up: { chooser: Chooser | null; ours: boolean } | null = null, tick: ReturnType<typeof setInterval> | undefined;
  /** One that waits behind the sign-in, to come back after it. */
  let held: object | null = null;
  const may = (site: string): boolean => !up && !held && (closed.get(site) ?? 0) < CLOSED_MOST && !!o.ready();

  type File = Awaited<ReturnType<CommentWindowOptions["load"]>>;
  /** Their press on "Sign in". Called in the press itself: the panel comes up at nothing less. */
  async function behindSignIn(ask: () => Promise<boolean>, id: string, site: string, file: File, stays: () => boolean): Promise<void> {
    const mine = (held = {});
    close();
    const yes = await ask().catch(() => false);
    if (yes) await file.signedInSoon();
    // The window that was up is quite gone first, however soon the answer came.
    await new Promise((r) => setTimeout(r));
    // The sign-in may have taken them to a window of its own, over this one.
    while (held === mine && stays() && document.hidden) await new Promise((r) => setTimeout(r, 500));
    if (held !== mine) return;
    held = null;
    if (!stays() || !open(id, site, file, stays)) o.changed(false);
  }
  /** Whether it was opened, if only for a moment. */
  function open(id: string, site: string, file: File, stays: () => boolean): boolean {
    const with_ = may(site) ? o.ready() : null;
    if (!with_) return false;
    const here: NonNullable<typeof up> = (up = { chooser: null, ours: false });
    o.changed(true);
    const over = (sent: boolean): void => {
      if (up !== here) return;
      up = null;
      clearInterval(tick);
      if (sent) closed.delete(site);
      else if (!here.ours) closed.set(site, (closed.get(site) ?? 0) + 1);
      o.changed(false);
    };
    try {
      here.chooser = file.chooseSession(id, { ...with_, site, closed: over, signIn: () => {
        const ask = o.signIn?.();
        return ask ? () => void behindSignIn(ask, id, site, file, stays) : null;
      } });
    } catch {
      /* it waits in BitAgents */
    }
    // Not one of ours to show: nothing was opened, and nothing was closed by them.
    if (!here.chooser) return (here.ours = true), over(false), true;
    if (up !== here) return true;
    tick = setInterval(() => {
      if (o.displaced()) close();
      // Their computers are asked while they look, as the menu's own tab does.
      else if (!document.hidden) with_.agents.looking();
    }, 1000);
    return true;
  }
  /** Put away by this page, which is no "no" of theirs. One on its way is left to say how it went. */
  function close(): void {
    if (!up?.chooser || up.chooser.sending()) return;
    up.ours = true;
    up.chooser.close();
  }

  return {
    /** Whether it is in front of them, or about to be: behind the sign-in it asked for, too. */
    get up(): boolean {
      return !!up || !!held;
    },
    sending: (): boolean => !!up?.chooser?.sending(),
    /** For good: the place it was made in has gone. */
    close(): void {
      const was = held;
      held = null;
      close();
      if (was) o.changed(false);
    },
    /**
     * A comment has come. Called as the word arrives, while the browser still knows of the press. Returns what to do
     * once it is kept: `answer(choose)` tells the world, and the window opens if they are still there (`same`), and again after a
     * sign-in if they are still in that place (`stays`: loaded again, it is still that place).
     */
    comes(site: string, pressed: boolean): (id: string, same: () => boolean, answer: (choose: boolean) => void, stays?: () => boolean) => Promise<void> {
      const file = pressed && may(site) ? o.load().catch(() => null) : null;
      return async (id, same, answer, stays = same) => {
        const soon = file && (await Promise.race([file, new Promise<null>((late) => setTimeout(() => late(null), FILE_MS))]));
        if (!same()) return;
        answer(!!soon && may(site));
        // A slow file: the world has said that it waits in BitAgents, which is true, and the window comes all the same.
        const it = soon ?? (file && (await file));
        if (it && same()) open(id, site, it, stays);
      };
    },
  };
}
