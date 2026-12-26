/**
 * "Keep a fault log", in Help: one switch for the world's log and BitPortal's, kept on this device under the kit's own
 * name (its `createWorldLog`), "0" when it is off. The room is this site's, so it and this page read the same one. Other
 * worlds are told of it by the page that keeps the screen.
 */
import { forgetKept, type DebugLog, type Events } from "nswp-sdk/debug-log";
import { bitportalDoor } from "./bitportal.js";

export const LOG_SWITCH = "nswp:debug-log";

/** Whether this device keeps logs here: on unless the switch says otherwise, as the kit has it. */
export function logsKept(store: () => Pick<Storage, "getItem">): boolean {
  try {
    return store().getItem(LOG_SWITCH) !== "0";
  } catch {
    return true;
  }
}

/** Keep what the visitor set it to, as the kit keeps it: on is nothing kept. */
export function setSwitch(on: boolean, store: () => Pick<Storage, "setItem" | "removeItem">): void {
  try {
    if (on) store().removeItem(LOG_SWITCH);
    else store().setItem(LOG_SWITCH, "0");
  } catch {
    /* for this page only */
  }
}

/** Set `log` by the switch as it is now. Off, it notes nothing more, and what it held, the last door's with it, is gone. */
export function followSwitch<E extends Events>(log: Pick<DebugLog<E>, "on" | "clear">, store: () => Pick<Storage, "getItem" | "removeItem">): void {
  log.on = logsKept(store);
  if (log.on) return;
  log.clear();
  try {
    forgetKept(bitportalDoor, store());
  } catch {
    /* nothing was kept */
  }
}
