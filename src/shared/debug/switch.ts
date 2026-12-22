/**
 * "Keep a fault log", in Help: the kit's own switch (its `createWorldLog`), which it keeps on this device under this name,
 * "0" when it is off. The room is this site's, so what it is set to there is read here, and BitPortal's own logs follow it.
 * A stranger's world keeps its own on its own site, which nobody else can read.
 */
import { bitportalDoor } from "./bitportal.js";
import type { DebugLog, Events } from "./log.js";

export const LOG_SWITCH = "nswp:debug-log";

/** Whether this device keeps logs here: on unless the switch says otherwise, as the kit has it. */
export function logsKept(store: () => Pick<Storage, "getItem">): boolean {
  try {
    return store().getItem(LOG_SWITCH) !== "0";
  } catch {
    return true;
  }
}

/** Set `log` by the switch as it is now. Off, it notes nothing more, and what it held, the last door's with it, is gone. */
export function followSwitch<E extends Events>(log: Pick<DebugLog<E>, "on" | "clear">, store: () => Pick<Storage, "getItem" | "removeItem">): void {
  log.on = logsKept(store);
  if (log.on) return;
  log.clear();
  try {
    store().removeItem(`bitpulse.debug.${bitportalDoor.app}`);
  } catch {
    /* nothing was kept */
  }
}
