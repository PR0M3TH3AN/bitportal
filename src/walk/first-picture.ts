/**
 * Nobody is put in a room before they can see it. The kit joins the room as its controls are made, seconds before the
 * first picture on a slow device: others saw someone arrive who was still looking at black, and "You are in the room"
 * was said over it (the newcomer walk, 2026-12-21). So a join asked for before then waits for the picture.
 *
 * It waits for the second frame drawn with the place in it: by then the first has been on the screen. And never for
 * long: a page that isn't drawing (a tab behind another, a stalled one) joins after `withinMs`, as it used to at once.
 */
export const PICTURE_WITHIN_MS = 6000;

export interface FirstPicture {
  /** Said after each frame is drawn: whether the place was in it, and not the crossing or a hidden canvas. */
  drew(shown: boolean): void;
  /** Once the wait has ended, either way. */
  readonly seen: Promise<void>;
  /** How it went, for trials: when the picture came and when the wait ended, by the page's own clock; and by which. */
  readonly info: { picture: number | null; opened: number | null; by: "picture" | "time" | null };
}

export function joinOnceSeen<A extends unknown[], R>(room: { join(...args: A): Promise<R> }, withinMs = PICTURE_WITHIN_MS, now: () => number = () => performance.now()): FirstPicture {
  const join = room.join;
  const info: { picture: number | null; opened: number | null; by: "picture" | "time" | null } = { picture: null, opened: null, by: null };
  let open = (): void => {};
  const seen = new Promise<void>((done) => (open = done));
  let timer: ReturnType<typeof setTimeout> | null = null;
  const end = (by: "picture" | "time"): void => {
    if (info.by) return;
    info.by = by;
    info.opened = now();
    if (timer) clearTimeout(timer);
    // From here on a join is the kit's own again, with nothing between it and the press that asked for it.
    room.join = join;
    open();
  };
  // Several may be asked for while waiting (Cyberspace's own address asks for its room over the first): they go on in the
  // order they came, and the kit keeps the last, as it does for any join asked for over another.
  room.join = async (...args: A): Promise<R> => {
    timer ??= setTimeout(() => end("time"), withinMs);
    await seen;
    return join(...args);
  };
  return {
    info,
    seen,
    drew(shown) {
      if (!shown) return;
      if (info.picture === null) info.picture = now();
      else end("picture");
    },
  };
}
