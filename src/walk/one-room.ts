/**
 * Somebody who opens Cyberspace goes straight into Cyberspace's room, once. The kit's join on arrival asks for the site's
 * own room (no name); Cyberspace, as it opened, then asked for its own over it. The kit took the first as done, and for
 * the moment until they were in the second it counted nobody as joining, so the keys on the bar moved (2026-12-28).
 *
 * So, for any join asked of the presence: one with no name is for the room of the place they are in or on the way to
 * (`here`); one for a room already on its way is that same join; and whoever asked for one that was given up for another
 * waits for the other, so the kit keeps its keys where they are until somebody is in a room. Leaving gives up a join on
 * its way: the next one asked for is a new one. A name they gave up (`gaveUp`) is no name.
 */
export interface OneRoom {
  /** The room a join is on its way to: its name (null for the site's own), or undefined while none is. */
  going(): string | null | undefined;
}

type Join<O, R> = (name: string | null, options?: O) => Promise<R>;

export function oneRoom<O, R>(room: { join: Join<O, R>; leave?: () => void }, here: () => { name: string; options: O } | null, gaveUp: (name: string) => boolean = () => false): OneRoom {
  const join = room.join;
  let under: { name: string | null; done: Promise<R> } | null = null;
  room.join = (asked, given) => {
    const over = asked !== null && gaveUp(asked);
    const [name, options] = over ? [null, undefined] : [asked, given];
    const place = name === null ? here() : null;
    const to = place ? place.name : name;
    if (under && under.name === to) return under.done;
    const own = place ? join(to, place.options) : options === undefined ? join(to) : join(to, options);
    const mine: { name: string | null; done: Promise<R> } = { name: to, done: own };
    const next = (): Promise<R> | null => {
      if (under !== mine) return under?.done ?? null;
      under = null;
      return null;
    };
    mine.done = own.then(
      (got) => next() ?? got,
      (err: unknown) => next() ?? Promise.reject(err),
    );
    under = mine;
    return mine.done;
  };
  const leave = room.leave;
  if (leave)
    room.leave = () => {
      under = null;
      leave();
    };
  return { going: () => under?.name };
}
