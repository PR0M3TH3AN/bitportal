/**
 * Doors straight through, in a browser that takes doors itself (NSWP docs/backlog/doors-straight-through.md; the owner,
 * 2026-12-09: "treating every world like its all a part of the same place. Not different domains").
 *
 * BitBrowser talks to no relays, so a door known only by its Nostr address comes to this page to be found. It used to
 * be met here by a second Airlock, after BitBrowser's own. Now, where the browser offers `navigate`
 * (`nswp.can("navigate")`) and the visitor came from a headset, this page finds the world and, if the door is clean
 * (`doorIsClean`), hands where it leads to the browser, which applies the visitor's own "Ask at each door" there.
 * There is no flag in this page's address for it: anyone can write a link here, so the choice stays in the browser.
 *
 * The browser takes `navigate` with no press only while the page holds a headset session, so the session it grants
 * the page is taken first. If none comes, or anything is off about the door, the page goes on to its own chamber.
 */
import type { AirlockRequest, AirlockUrlOptions, PortalDestination } from "@nswp/core";
import type { DoorAssessment } from "../shared/airlock-core.js";
import type { Issue } from "@nswp/core";

type Navigate = (dest: PortalDestination, carried?: AirlockUrlOptions) => void | Promise<boolean>;

/** The browser's own way through a door, where it offers one by name. */
export function shellNavigate(w: Window = window): Navigate | null {
  try {
    const n = (w as Window & { nswp?: { navigate?: Navigate; can?: (name: string) => boolean } }).nswp;
    return typeof n?.navigate === "function" && n.can?.("navigate") === true ? n.navigate.bind(n) : null;
  } catch {
    return null;
  }
}

/** What happened: handed to the browser and gone; the browser said no and they stay; or it is the chamber's to ask. */
export type Through = "gone" | "stayed" | "chamber";

export async function throughShell(o: {
  req: AirlockRequest;
  assessing: Promise<DoorAssessment | { fatal: Issue }>;
  navigate: Navigate;
  clean(a: DoorAssessment | { fatal: Issue }): a is DoorAssessment;
  /** The granted session, taken: null where none comes. */
  take(): Promise<XRSession | null>;
  /** What goes with them, as the card would send it with nothing changed on it. */
  carry(a: DoorAssessment): AirlockUrlOptions;
  /** Kept as a crossing is: the publisher pinned, where they last went. */
  went(a: DoorAssessment): void;
  /** They stopped it while it was being found. */
  held(): boolean;
}): Promise<Through> {
  const a = await o.assessing;
  if (o.held() || !o.clean(a)) return "chamber";
  const session = await o.take();
  if (!session || o.held()) return "chamber";
  o.went(a);
  const answer = o.navigate({ url: a.url, ...(o.req.entryPoint ? { entryPoint: o.req.entryPoint } : {}) }, { immersive: true, ...o.carry(a) });
  // A browser that settles false didn't open the door: the visitor chose to stay, or it refused. One that goes never settles.
  if (answer && typeof (answer as Promise<boolean>).then === "function") return (await (answer as Promise<boolean>).catch(() => false)) === false ? "stayed" : "gone";
  return "gone";
}
