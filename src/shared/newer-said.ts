import { watchBuild, type Watch } from "./newer.js";

/** Said, and no button: the whole sentence, where the Agents page has a press with a word of its own (`NEWER`). */
export const NEWER_SAID = "A newer version is ready";
/** The rest of the line, behind its More: nothing here loads itself again. */
export const NEWER_MORE = "Load the page again when it suits you. Until then nothing changes here.";

/**
 * Say once that a newer version is ready, to somebody in a world, a room or Cyberspace: one line at a quiet moment, and
 * never a reload (BitAgents' `watchBuild`, src/shared/newer.ts, does the noticing). In the page that keeps the screen for
 * everything shown in it, and in the room only where it is a page of its own.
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
