/**
 * Which kinds of shelf on the doors page are seen, and how far down one a door is picked: two daily totals (usage.ts,
 * countOutcome). Only a fixed word for the kind of shelf and a step for the size or the place ever leave here: never a
 * shelf's name, its hashtag, a world or a search.
 */
export type ShelfKind = "start" | "gentle" | "new" | "tag" | "other";

/** From a shelf's `id` (shelves.ts). A hashtag shelf's holds the hashtag: of that, only "tag" is said. */
export const shelfKind = (id: string): ShelfKind =>
  id === "start" || id === "gentle" || id === "new" ? id : id.startsWith("tag-") ? "tag" : "other";
/** A number of doors, or a door's place from 1, as one of four steps. */
export const shelfStep = (n: number): string => (n <= 3 ? "1-3" : n <= 10 ? "4-10" : n <= 30 ? "11-30" : "over-30");

type Count = (name: "shelf-shown" | "shelf-picked", step: string, kind: ShelfKind) => void;

export interface ShelfCounts {
  /** The shelves are about to be drawn anew. */
  clear(): void;
  /** A shelf was drawn, with this many doors, `first` among them. */
  drawn(id: string, doors: number, first: Element | null | undefined): void;
  /** Every shelf is drawn: those on screen are looked for, once `ready` has been said. */
  watch(): void;
  /** The page has stopped filling, and nothing stands before it. */
  ready(): void;
  /** A door was pressed, in this place on its shelf, from 1. */
  picked(id: string, place: number): void;
}

/**
 * A kind of shelf counts as seen when half of its first door is on screen: once for each kind on this page, with the size
 * it had then, however often the shelves are drawn again.
 */
export function shelfCounts(count: Count, Observer: typeof IntersectionObserver | undefined = globalThis.IntersectionObserver): ShelfCounts {
  const seen = new Set<ShelfKind>();
  let shelves = new Map<Element, { kind: ShelfKind; doors: number }>();
  let isReady = false;
  let eye: IntersectionObserver | null = null;
  const look = (entries: IntersectionObserverEntry[]): void => {
    for (const e of entries) {
      const shelf = e.isIntersecting ? shelves.get(e.target) : undefined;
      if (!shelf || seen.has(shelf.kind)) continue;
      seen.add(shelf.kind);
      count("shelf-shown", shelfStep(shelf.doors), shelf.kind);
    }
  };
  const watch = (): void => {
    eye?.disconnect();
    eye = null;
    if (!isReady || !Observer) return;
    eye = new Observer(look, { threshold: 0.5 });
    for (const [first, { kind }] of shelves) if (!seen.has(kind)) eye.observe(first);
  };
  return {
    clear() {
      eye?.disconnect();
      shelves = new Map();
    },
    drawn(id, doors, first) {
      if (first && doors > 0) shelves.set(first, { kind: shelfKind(id), doors });
    },
    watch,
    ready() {
      isReady = true;
      watch();
    },
    picked: (id, place) => count("shelf-picked", shelfStep(place), shelfKind(id)),
  };
}
