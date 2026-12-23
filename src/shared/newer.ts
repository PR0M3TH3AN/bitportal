// An open page doesn't hear of a new version, and may stay open for days (the owner, 2026-12-22: a page opened eight
// minutes before pictures came to the chat still showed buttons in the evening). Coming back to it, it looks.
//
// `watchBuild` notices and says so, and never loads anything: for a page with somebody in a world. `loadNewer` is for a
// page that may load itself again where nothing is lost.

/** Never oftener, however often they come back. */
export const LOOK_MS = 10 * 60_000;
/** The words beside the one press. */
export const NEWER = "A newer version is ready. Reload";

const MARK = /^[a-f0-9]{32}$/;
/** The build this page is from: the kit's `stampBuild` puts its mark on every page of the site. */
export function pageBuild(page: Pick<Document, "querySelector"> = document): string {
  const mark = page.querySelector<HTMLMetaElement>('meta[name="nswp-build"]')?.content ?? "";
  return MARK.test(mark) ? mark : "";
}
/** The build the site serves now, never from what the browser kept; "" when that can't be told. */
export async function servedBuild(request: typeof fetch = fetch): Promise<string> {
  try {
    const r = await request("/nswp-build.json", { cache: "no-store" });
    const mark = r.ok ? ((await r.json()) as { build?: unknown } | null)?.build : "";
    return typeof mark === "string" && MARK.test(mark) ? mark : "";
  } catch {
    return "";
  }
}

export interface Watch {
  /** There is a newer version. Said once. */
  found(): void;
  mine?: string;
  served?(): Promise<string>;
  now?(): number;
}
/** Call `look` as they come back to the page, and now and then while it is in view: it asks the site at most once in
 *  `LOOK_MS`, and resolves to whether there is a newer version. */
export function watchBuild({ found, mine = pageBuild(), served = servedBuild, now = Date.now }: Watch) {
  let looked = -Infinity, newer = false;
  return {
    async look(): Promise<boolean> {
      if (newer || !mine || now() - looked < LOOK_MS) return newer;
      looked = now();
      const v = await served().catch(() => "");
      if (!newer && v && v !== mine) {
        newer = true;
        found();
      }
      return newer;
    },
  };
}

/** Never under their hands: untouched for as long as this, or not touched since they came back. */
const STILL_MS = 5 * 60_000;
/** Never twice by itself within this: two servers may tell of two versions while one is going out. */
export const ONCE_MS = 10 * 60_000;

export interface LoadNewer extends Omit<Watch, "found"> {
  /** Whether loading the page again now would lose nothing of theirs, their sign-in with it (`keptSignIn`). */
  safe(): boolean;
  /** When the page last loaded itself again, 0 for never. */
  last: number;
  reload(): void;
  /** Say that there is one, for them to load. */
  offer(): void;
}
export function loadNewer({ safe, last, reload, offer, now = Date.now, ...watch }: LoadNewer) {
  let returned = -Infinity, touched = now(), gone = false;
  const build = watchBuild({ ...watch, now, found: () => {} });
  async function look(): Promise<void> {
    if (!await build.look() || gone) return;
    const still = touched < returned || now() - touched >= STILL_MS;
    if (still && now() - last >= ONCE_MS && safe()) {
      gone = true;
      reload();
    } else offer();
  }
  return {
    touch() { touched = now(); },
    /** The page is shown again. */
    back() { returned = now(); return look(); },
    /** Now and then, while it is in view. */
    stay: look,
  };
}
