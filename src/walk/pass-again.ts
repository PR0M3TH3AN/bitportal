/**
 * Asking again for the pass that names a signed-in visitor in their own room, where the sign-in address didn't give one
 * just then: it was asked too often in a short while ("slow"), or it didn't answer ("silent"). Until 2026-12-22 the
 * room asked once: they were a guest there, with nothing said, until the page was loaded again.
 *
 * It keeps the time and what is waited for, and nothing else: who asks, and what is said, is the room's (main.ts). A
 * plain no is never asked again, nor is anyone who goes about as a guest.
 */

/** What came of asking: a pass; busy; no answer; or no. */
export type PassAnswer = "ok" | "slow" | "silent" | "no";
export type PassWait = "slow" | "silent";

/**
 * The waits, in minutes: the kit's own (`PASS_WAITS_MIN`, which its built files don't hand out), so that a room here
 * and one in a world ask at the same times. Together they outlast the hour a signer counts over.
 */
export const PASS_WAITS = [1, 2, 5, 15, 40] as const;

export interface PassAgain {
  /** What came of asking for `key`'s pass. True where a wait for that key has just ended with a pass. */
  heard(key: string, answer: PassAnswer): boolean;
  /** Still no answer for `key`, and still being waited for: said early, with no asking again of its own. */
  late(key: string): void;
  /** The next asking is put off: it isn't counted, and whatever is `heard` next begins it again. */
  hold(): void;
  /** Nobody is waited for now. */
  stop(): void;
  /** Why a pass is waited for, or null. `over`: it was asked for the last time. */
  readonly waiting: { key: string; why: PassWait; over: boolean } | null;
}

export function createPassAgain(o: {
  /** Ask again, for whoever is waited for. Its outcome comes back through `heard`. */
  again(why: PassWait): void;
  /** A wait began. Called once for each, however often it is asked. */
  began(): void;
  after?: (fn: () => void, ms: number) => unknown;
  cancel?: (timer: unknown) => void;
}): PassAgain {
  const after = o.after ?? ((fn, ms) => setTimeout(fn, ms));
  const cancel = o.cancel ?? ((t) => clearTimeout(t as ReturnType<typeof setTimeout>));
  let waiting: { key: string; why: PassWait; over: boolean } | null = null;
  let timer: unknown = null;
  let tries = 0;
  const stop = (): void => {
    if (timer !== null) cancel(timer);
    timer = null;
    waiting = null;
    tries = 0;
  };
  const wait = (key: string, why: PassWait): void => {
    if (waiting && waiting.key !== key) stop();
    const begins = !waiting;
    waiting = { key, why, over: false };
    if (begins) o.began();
  };
  return {
    heard(key, answer) {
      if (answer === "ok" || answer === "no") {
        const was = waiting?.key === key;
        stop();
        return was && answer === "ok";
      }
      wait(key, answer);
      // Told again while the next asking is already on its way: that one stands.
      if (timer !== null) return false;
      const minutes = PASS_WAITS[tries];
      if (minutes === undefined) {
        waiting = { key, why: answer, over: true };
        return false;
      }
      tries++;
      timer = after(() => {
        timer = null;
        if (waiting) o.again(waiting.why);
      }, minutes * 60_000);
      return false;
    },
    late(key) {
      if (waiting?.key !== key) wait(key, "silent");
    },
    hold() {
      if (timer === null) return;
      cancel(timer);
      timer = null;
      tries--;
    },
    stop,
    get waiting() {
      return waiting;
    },
  };
}

/**
 * A pass that comes after the room was joined. The room takes the pass there is as it is joined, at the first picture;
 * on a slow line their profile and the signature came a moment later, and they stood there as a guest for the whole
 * visit, with a good pass in hand and nothing said (found by trials/tip-says-why.mjs, 2026-12-22). So the room is
 * joined again, where they stand: once for each pass, whatever comes of it, and only while it sees a guest.
 */
export function seenByName(o: { pass(): object | undefined; seenAsGuest(): boolean; again(): Promise<boolean> }): () => Promise<boolean> {
  let tried: object | undefined;
  return async () => {
    const pass = o.pass();
    if (!pass || pass === tried || !o.seenAsGuest()) return false;
    tried = pass;
    return o.again();
  };
}

/** How often it is looked again whether the sign-in address's frame is free, while somebody is using it. */
export const FREE_MS = 5000;

/**
 * Ask once more, and where there is still no answer, ask a new frame. The frame there is goes only straight after it
 * was asked and didn't answer, and never while a person has something open with it (a tip, a code on their phone): then
 * it is waited for, and asked again itself before anything is replaced, since by then it may well answer.
 */
export async function askPastSilence(o: {
  /** Ask, with whatever frame there is; its outcome is heard before this resolves. */
  once(): Promise<void>;
  /** Whether that got no answer. */
  silent(): boolean;
  free(): boolean;
  /** Put a new frame in its place. False where it isn't free after all. */
  afresh(): boolean;
  /** Put off the next asking while it isn't free. */
  hold(): void;
  sleep?: (ms: number) => Promise<void>;
}): Promise<void> {
  const sleep = o.sleep ?? ((ms) => new Promise<void>((r) => setTimeout(r, ms)));
  for (;;) {
    await o.once();
    if (!o.silent()) return;
    if (o.free() && o.afresh()) return o.once();
    o.hold();
    while (!o.free()) await sleep(FREE_MS);
  }
}

/** What the room says of it, in one line, and in You: that they are a guest just now, why, and what happens next. */
export function passWaitWords(wait: { why: PassWait; over: boolean }, host: string): string {
  const why = wait.why === "slow" ? `${host} is busy` : `${host} isn't answering`;
  return wait.over ? `The room sees you as a guest. ${why}. Load this page again later to be named.` : `The room sees you as a guest for a moment. ${why}, trying again.`;
}
