// The files chosen for each thread's next message, in the order they were chosen (nswp-agents D406: a message takes
// several). In memory only. Each is made ready by itself, one after the other: a headset has no room for ten large
// photos at once.
export interface Picked {
  /** As it was chosen. */
  readonly item: File;
  /** What goes, once it is ready, and one short line on what was done to it. */
  ready?: File;
  said?: string;
  /** Why it can't go. It stands in the way of Send until it is removed or another is chosen. */
  why?: string;
}
/** Said as the picker opens, which can't know it. Those that can't go make room. "" where there is nothing to say. */
export function howMany(most: number, there: readonly Picked[]): string {
  const kept = there.filter(p => !p.why).length, left = most - kept;
  return most < 2 || left < 1 ? "" : `Choose up to ${left} ${kept ? "more " : ""}${left > 1 ? "files" : "file"}.`;
}
/** Always beside the attach button: a browser's own list may cover the whole chat while they choose. */
export function roomFor(most: number, there: readonly Picked[]): string {
  const kept = there.filter(p => !p.why).length;
  return most < 2 ? "" : kept ? `${kept} of ${most} files` : `Up to ${most} files`;
}
export function pickedFiles(make: (file: File) => Promise<{ file: File; said: string }>, changed: (key: string) => void) {
  const all = new Map<string, Picked[]>();
  const notes = new Map<string, string>();
  const waits = new Map<Picked, Promise<void>>();
  let turn: Promise<void> = Promise.resolve();
  const list = (key: string | undefined): readonly Picked[] => key !== undefined && all.get(key) || [];
  const keep = (key: string, those: readonly Picked[]) => {
    if (those.length) all.set(key, [...those]);
    else { all.delete(key); notes.delete(key); }
  };
  return {
    list,
    has: (key: string | undefined) => list(key).length > 0,
    /** Whether anything is to go with the message: a refused one isn't. */
    some: (key: string | undefined) => list(key).some(p => !p.why),
    preparing: (key: string | undefined) => list(key).some(p => !p.why && !p.ready),
    blocked: (key: string | undefined) => list(key).some(p => p.why),
    /** Those that are ready. */
    files: (key: string | undefined) => list(key).flatMap(p => p.ready ?? []),
    /** One line beside them, such as how many had no room. */
    note: (key: string | undefined) => key !== undefined && notes.get(key) || "",
    say(key: string, words: string) { if (words) notes.set(key, words); else notes.delete(key); },
    add(key: string, item: File) {
      const p: Picked = { item };
      keep(key, [...list(key), p]);
      const there = () => list(key).includes(p);
      const done = turn.then(async () => {
        if (!there()) return; // removed, sent or signed out before its turn
        try {
          const made = await make(item);
          Object.assign(p, { ready:made.file, said:made.said });
        } catch (e) { p.why = e instanceof Error && e.message || "Couldn’t open that file."; }
        waits.delete(p);
        if (there()) changed(key);
      });
      turn = done;
      waits.set(p, done);
    },
    refuse(key: string, item: File, why: string) { keep(key, [...list(key), { item, why }]); },
    /** A new choice takes the place of what couldn't go. */
    forgive(key: string) { keep(key, list(key).filter(p => !p.why)); },
    remove(key: string, p: Picked) { waits.delete(p); keep(key, list(key).filter(x => x !== p)); },
    /** Until each of a thread's files is ready, or can't go. */
    async wait(key: string) { await Promise.all(list(key).map(p => waits.get(p))); },
    /** Whether exactly these are still the ones that would go. */
    same(key: string, files: readonly File[]) {
      const now = list(key).flatMap(p => p.ready ?? []);
      return now.length === files.length && now.every((f, i) => f === files[i]);
    },
    delete(key: string) { keep(key, []); },
    clear() { all.clear(); notes.clear(); waits.clear(); },
    keys: () => [...all.keys()],
    get size() { return all.size; },
    /** Whether any thread has a file that could still go. */
    any: () => [...all.values()].some(those => those.some(p => !p.why)),
    making: () => [...all.values()].some(those => those.some(p => !p.why && !p.ready)),
  };
}
