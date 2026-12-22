/**
 * This page's own fault log, as the kit's menu takes it (`portBelow`'s `log`): one log in Help with the world's, whose
 * rows the kit draws. Three reports at most: this page, the page before it in this tab, and the last door (`/go/`, which
 * is gone by the time anyone asks). They hold listed words, numbers and which browser: never which world, who, or an
 * address. Nothing here sends them. In a headset the world draws the menu, so there, and only on a site of ours, they
 * are handed to it (`shared`), without the lines that say when somebody used BitLogin.
 */
import { forgetKept, readKept, type DebugLog, type Report, type Schema } from "nswp-sdk/debug-log";
import type { ClientLog, ClientLogPart } from "nswp-sdk/menu";
import { bitportal, bitportalDoor } from "../shared/debug/bitportal.js";
import { setSwitch } from "../shared/debug/switch.js";

const { panel: _onlyHere, ...sharedEvents } = bitportal.events;
/** The words a world's page is handed: this page's, without BitLogin's panel, in the list as in the lines. */
export const bitportalShared = { ...bitportal, events: sharedEvents } satisfies Schema;
const withoutPanel = (report: Report): Report => ({ ...report, events: report.events.filter(([, , name]) => Object.hasOwn(sharedEvents, name)) });

type Kept = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type PageLog = Pick<DebugLog<(typeof bitportal)["events"]>, "on" | "clear" | "packed" | "previous">;

/** `store`: where this site keeps the switch and the last door's log. `ours`: whether a place is a site of this site's own. */
export function faultLog(log: PageLog, store: () => Kept, ours: (origin: string) => boolean): ClientLog {
  const clear = (): void => {
    log.clear();
    try {
      forgetKept(bitportalDoor, store());
    } catch {
      /* no storage here, so nothing was kept */
    }
  };
  return {
    name: "BitPortal",
    on: () => log.on,
    setOn: (on) => {
      setSwitch(on, store);
      // As the visitor said, also where the browser wouldn't keep it.
      log.on = on;
      if (!on) clear();
    },
    clear,
    parts: (shared) => {
      const before = log.previous();
      const page = (which: "now" | "before", report: Report): ClientLogPart => (shared ? { which, words: bitportalShared, report: withoutPanel(report) } : { which, words: bitportal, report });
      let door: Report | undefined;
      try {
        door = readKept(bitportalDoor, store())?.report;
      } catch {
        /* only this page's own, then */
      }
      return [page("now", log.packed()), ...(before ? [page("before", before)] : []), ...(door ? [{ which: "door" as const, words: bitportalDoor, report: door }] : [])];
    },
    ours,
  };
}

