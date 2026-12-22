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
    stop,
    get waiting() {
      return waiting;
    },
  };
}

/** What the room says of it, in one line, and in You: that they are a guest just now, why, and what happens next. */
export function passWaitWords(wait: { why: PassWait; over: boolean }, host: string): string {
  const why = wait.why === "slow" ? `${host} is busy` : `${host} isn't answering`;
  return wait.over ? `You're here as a guest. ${why}. Load this page again later to be named.` : `You're here as a guest for a moment. ${why}, trying again.`;
}
