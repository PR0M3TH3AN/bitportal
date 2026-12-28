/**
 * When a door was pressed in the room, for the page that checks it (`/go/`, src/go/airlock.ts): how long a visitor waits
 * from the press until they set off is one of the daily totals (`tellDoorTime`), and the press and the setting off are
 * on two pages. Kept in this tab only, as a time and nothing of the door, and gone once it is read.
 */
const PRESSED = "bitportal:door-pressed";
/** Past this it isn't the same press: a page left open, or gone back to. */
const SAME_PRESS_MS = 120_000;

export function keepPress(at: number, store: Storage = sessionStorage): void {
  try {
    store.setItem(PRESSED, String(Math.round(at)));
  } catch {
    /* not counted, then */
  }
}

/** When the press that led to this page was made, or null: they came by a link, or it can't be told. Read once. */
export function takePress(now = Date.now(), store: () => Storage = () => sessionStorage): number | null {
  try {
    const kept = store().getItem(PRESSED);
    store().removeItem(PRESSED);
    const at = kept === null ? NaN : Number(kept);
    return at <= now && now - at <= SAME_PRESS_MS ? at : null;
  } catch {
    return null;
  }
}
