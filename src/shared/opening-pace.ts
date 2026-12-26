/** Openings a minute: BitLogin refuses past 600 reads a minute, messages take up to 220, and each wrap here is two. */
export const OPENED_A_MINUTE = 150;

/** Resolves when one more may be opened, so that no more than so many are in any minute. */
export function openingPace(now: () => number = Date.now, most = OPENED_A_MINUTE): () => Promise<void> {
  let times: number[] = [];
  return async () => {
    for (;;) {
      const t = now();
      times = times.filter((x) => t - x < 60_000);
      if (times.length < most) return void times.push(t);
      await new Promise((done) => setTimeout(done, 60_000 - (t - times[0]!) + 50));
    }
  };
}

/** The page's one count: what comes from their computers and what they commented in a world are opened within it together. */
export const openings = openingPace();
