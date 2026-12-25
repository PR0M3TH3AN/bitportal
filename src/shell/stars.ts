// The stars between two worlds, over the frame while the next place opens in it: the kit's own drawing (nswp-sdk/stars),
// the pattern its doors have in VR, by the clock of the day. A file of its own (scripts/build.mjs), run as a worker so
// that a place starting on this page's thread doesn't hold them up; a browser that can't draw in a worker loads the same
// file into the page. When they are up and what they wait for is over-frame.ts's.
import { createStars, flatView, starsClock } from "nswp-sdk/stars";

/** How long the far end takes to open, from its middle outwards. */
export const OPENS_MS = 600;
export type ToStars = { canvas: OffscreenCanvas; width: number; height: number; layers: 2 | 3; still: boolean } | { width: number; height: number } | { open: true } | { end: true };
/** "drew": the first picture is there. "opened": nothing of them is left. "none": this browser can't draw them. */
export type FromStars = "drew" | "opened" | "none";
export interface Drawing {
  size(width: number, height: number): void;
  open(): void;
  end(): void;
}

export function drawStars(canvas: HTMLCanvasElement | OffscreenCanvas, o: { width: number; height: number; layers: 2 | 3; still: boolean }, say: (word: FromStars) => void): Drawing {
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false }) as WebGL2RenderingContext | null;
  } catch {
    /* none, then */
  }
  const stars = createStars(gl, { layers: o.layers });
  const clock = starsClock();
  let last = 0, opening = 0, said = false, over = false, frame = 0;
  const finish = (word?: FromStars): void => {
    if (over) return;
    over = true;
    cancelAnimationFrame(frame);
    stars?.dispose();
    // Given back at once: a phone has only so many of these, and the place under it may want one.
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    if (word) say(word);
  };
  const size = (width: number, height: number): void => {
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);
  };
  const draw = (now: number): void => {
    if (over) return;
    const seconds = last ? (now - last) / 1000 : 0;
    last = now;
    const open = opening ? Math.min(1, (now - opening) / OPENS_MS) : 0;
    const got = stars!.draw([flatView(canvas.width, canvas.height)], { time: clock(seconds, !o.still), open });
    if (got === "lost") return finish("none");
    if (!said) say("drew");
    said = true;
    if (open >= 1) return finish("opened");
    // Standing still, one picture is enough, once it is the stars' and not only their ground.
    if (o.still && got === "stars" && !opening) return;
    frame = requestAnimationFrame(draw);
  };
  size(o.width, o.height);
  if (stars) frame = requestAnimationFrame(draw);
  else finish("none");
  return {
    size(width, height) {
      if (over) return;
      size(width, height);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    },
    open() {
      // They asked for less motion: gone at once.
      if (o.still) return finish("opened");
      opening ||= performance.now();
    },
    end: () => finish(),
  };
}

// As a worker: one drawing at a time, on the canvas it is handed.
if (typeof document === "undefined" && typeof postMessage === "function") {
  let now: Drawing | null = null;
  addEventListener("message", ({ data }: MessageEvent<ToStars>) => {
    if ("canvas" in data) {
      now?.end();
      now = drawStars(data.canvas, data, (word) => (postMessage as (word: FromStars) => void)(word));
    } else if ("open" in data) now?.open();
    else if ("end" in data) now?.end();
    else now?.size(data.width, data.height);
  });
}
