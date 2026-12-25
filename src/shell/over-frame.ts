// The stars over the frame from the moment this page sends it somewhere until the place there is up (stars.ts draws
// them). What is under them can't be seen or pressed, and has no keys. They stand in for nothing: which place is opening,
// its address and Back are the cover's (main.ts), in front of them, and a place that never comes is given up on as before.
import type { Drawing, FromStars, ToStars } from "./stars.js";

/** One of our own places says it is here as its script starts, and that it has been drawn later: waited for at most this long. */
export const DRAWN_MS = 5000;
/** The stars gone, whatever became of their own word for it. */
const GONE_MS = 1000;
/** The most that is drawn: more isn't seen in streaks of light, and the card is wanted for the place that is starting. */
const MOST_PIXELS = 1_600_000;

export interface OverFrame {
  readonly up: boolean;
  /** Over the frame, at once. Said again while they are up, they stay, and wait for the next place. */
  cover(): void;
  /** The place is there: they open. `drawn` false: it will say when it is drawn (`drew`). */
  uncover(drawn: boolean): void;
  /** One of our own places has been drawn, or never will be. */
  drew(): void;
  /** Away at once: what stands over the frame now is something else. */
  end(): void;
  /** The cover's words fill the screen: the stars go up with them, over the menu, as the cover itself does. */
  behind(words: boolean): void;
  /** The drawing's file fetched and ready, while nothing is waiting for it. */
  ready(): void;
}

export function overFrame(o: { view: HTMLIFrameElement; phone: boolean; still(): boolean; presenting(): boolean; opened(): void }): OverFrame {
  const layer = document.createElement("div");
  layer.className = "shell-stars";
  layer.hidden = true;
  layer.setAttribute("aria-hidden", "true");
  o.view.after(layer);
  let up = false, away = false, waits = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let drawing: { tell(word: Exclude<ToStars, { canvas: OffscreenCanvas }>): void } | null = null;
  // Which drawing a word is about: one that has been put away may still have something to say.
  let turn = 0;
  let worker: Worker | null | undefined;

  const measure = (): { width: number; height: number } => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(MOST_PIXELS / Math.max(1, innerWidth * innerHeight)));
    return { width: Math.round(innerWidth * ratio), height: Math.round(innerHeight * ratio) };
  };
  const theWorker = (): Worker | null => {
    if (worker !== undefined) return worker;
    if (!("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return (worker = null);
    try {
      worker = new Worker("/shell/stars.js", { type: "module" });
      worker.onerror = () => {
        worker?.terminate();
        worker = null;
        // Up, and nothing drawn: drawn by the page, then.
        if (up && !away) draw();
      };
    } catch {
      worker = null;
    }
    return worker;
  };
  const gone = (): void => {
    turn++;
    drawing?.tell({ end: true });
    drawing = null;
    clearTimeout(timer);
    up = away = waits = false;
    layer.hidden = true;
    layer.className = "shell-stars";
    layer.replaceChildren();
    o.view.inert = false;
  };
  const heard = (mine: number, word: FromStars): void => {
    if (mine !== turn) return;
    // The layer's own colour stood in until now, and would stand behind what opens.
    if (word === "drew") layer.classList.add("drawn");
    else if (word === "opened" || away) gone();
    // "none" with nothing open yet: the plain colour stays, and goes when the place is there.
  };
  const draw = (): void => {
    const mine = ++turn;
    drawing?.tell({ end: true });
    drawing = null;
    layer.classList.remove("drawn");
    const canvas = document.createElement("canvas");
    layer.replaceChildren(canvas);
    const how = { ...measure(), layers: o.phone ? 2 : 3, still: o.still() } as const;
    const by = theWorker();
    if (by) {
      const off = canvas.transferControlToOffscreen();
      by.onmessage = ({ data }: MessageEvent<FromStars>) => heard(mine, data);
      by.postMessage({ canvas: off, ...how } satisfies ToStars, [off]);
      drawing = { tell: (word) => by.postMessage(word) };
      return;
    }
    void (import("/shell/stars.js" as string) as Promise<typeof import("./stars.js")>)
      .then(({ drawStars }) => {
        if (mine !== turn) return;
        const here: Drawing = drawStars(canvas, how, (word) => heard(mine, word));
        drawing = { tell: (word) => ("open" in word ? here.open() : "end" in word ? here.end() : here.size(word.width, word.height)) };
      })
      .catch(() => {});
  };
  const open = (): void => {
    if (!up || away) return;
    away = true;
    waits = false;
    clearTimeout(timer);
    layer.classList.add("away");
    layer.classList.remove("behind");
    o.view.inert = false;
    o.opened();
    if (!drawing || !layer.classList.contains("drawn")) return gone();
    drawing.tell({ open: true });
    timer = setTimeout(gone, GONE_MS);
  };
  addEventListener("resize", () => up && !away && drawing?.tell(measure()));
  // Come back to by the browser's own Back, whole, as it was left: nothing is on its way now.
  addEventListener("pageshow", (e: PageTransitionEvent) => e.persisted && gone());
  return {
    get up() {
      return up && !away;
    },
    cover() {
      // In a headset this page isn't seen, and the place there has stars of its own.
      if (o.presenting()) return gone();
      if (away) gone();
      waits = false;
      clearTimeout(timer);
      if (up) return;
      up = true;
      layer.hidden = false;
      o.view.inert = true;
      draw();
    },
    uncover(drawn) {
      if (!up || away) return;
      if (drawn) return open();
      waits = true;
      clearTimeout(timer);
      timer = setTimeout(open, DRAWN_MS);
    },
    drew() {
      if (waits) open();
    },
    end: gone,
    behind: (words) => void layer.classList.toggle("behind", words && up && !away),
    ready: () => void theWorker(),
  };
}
