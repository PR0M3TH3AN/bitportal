import { pageBuild, watchBuild, type Watch } from "./newer.js";

/** Named, since a world says of itself that it was updated ("World update available", the kit's `freshAction`). */
export const NEWER_SAID = "A newer version of BitPortal is ready";
/** Whether our own place in the frame is from another build than this page: it was renewed by itself, and this page wasn't. */
export function ownPlaceRenewed(frame: HTMLIFrameElement): boolean {
  const theirs = frame.contentDocument ? pageBuild(frame.contentDocument) : "";
  return !!theirs && theirs !== pageBuild();
}
/** The rest of the line, behind its More: nothing here loads itself again. */
export const NEWER_MORE = "Load the page again when it suits you. Until then nothing changes here.";

/**
 * Say once that a newer version is ready, to somebody in a world: one line at a quiet moment, and never a reload
 * (`watchBuild`, src/shared/newer.ts, does the noticing).
 *
 * `quiet` is whether a line would be read now: not in a headset, under the open menu, or while a place is opening. Found
 * at another moment, it waits for the next one. Returns the look, for tests.
 */
export function sayNewer(o: { say(text: string, more: string): void; quiet(): boolean } & Omit<Watch, "found">): () => Promise<void> {
  const { say, quiet, ...watch } = o;
  const build = watchBuild({ ...watch, found: () => {} });
  let said = false;
  const now = (): boolean => !said && !document.hidden && quiet();
  const look = async (): Promise<void> => {
    if (!now() || !(await build.look()) || !now()) return;
    said = true;
    say(NEWER_SAID, NEWER_MORE);
  };
  document.addEventListener("visibilitychange", () => void look());
  addEventListener("pageshow", (e: Event) => { if ((e as PageTransitionEvent).persisted) void look(); });
  setInterval(() => void look(), 60_000);
  return look;
}
