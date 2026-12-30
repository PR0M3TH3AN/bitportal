/**
 * Which rows of the menu a press just beside them may set off, in a headset. A hand sways, so the kit gives a press beside
 * a button to that button (src/shared/hand-pointer.ts), and never to one marked `careful`. Left to itself the kit goes by a
 * row's first word, and words miss: "Sign it", "Get it", "21 sats to Ada", "Unfollow Ada" begin with none it knows. So
 * here every row, the kit's own too, asks for a press on itself unless it is named below as only opening, showing or
 * changing something that the same press puts back, on this device. A new one asks for an exact press until somebody
 * decides (test/exact-press.test.ts fails until they do). By what a row is, never by its words.
 *
 * Only the menu's rows are here. The doors, boards, people and small buttons that stand in the room are never pressed
 * from beside (the kit reaches past the edge of its menus alone), nor is the page's own menu, which no headset draws.
 */
import type { Controls, UiAction } from "nswp-sdk/ui";

export const BESIDE: readonly string[] = [
  // Ours: they open a list or a tab.
  "figure", "doors", "list", "door-rate", "door-maker", "computer-how", "world-name", "airlock-straight",
  // Doors: a door's details, and back to the list.
  "door-detail:*", "door-back",
  // How it looks and moves, for them alone.
  "look-size", "look-motion", "look-own", "look-speed", "look-wrist", "fov", "fps", "turn", "turn-mode", "jump", "vr-performance",
  "how-casual", "how-intense", "desk-casual", "desk-intense", "move-fade", "move-hand", "move-mode", "move-narrow", "move-style", "item-thumbs", "item-swap-hands",
  // The lamp and the laser of what they hold: the same press puts it back.
  "item-lamp", "item-laser",
  // Trying a look on: nothing is kept until "Keep this look".
  "your-look-back", "your-look-done", "your-look-part-*", "your-look-part-hat", "your-look-finish-*", "your-look-top-*",
  // What they hear.
  "sound-all", "sound-delay", "sound-echo", "sound-hear", "sound-hum", "sound-nudge", "sound-piece", "sound-shared", "sound-words",
  "juke-back", "juke-bar", "juke-forward", "juke-next", "juke-play", "juke-previous", "juke-repeat", "juke-shuffle",
  "wavlake-after", "wavlake-all", "wavlake-back", "wavlake-next", "wavlake-playing", "wavlake-search", "wavlake-release-*",
  // Looking again, showing more, reading.
  "bag-again", "bag-check-again", "bag-look", "bag-more", "following-again", "following-more", "messages-look", "messages-requests", "sessions-again", "scores-look-*", "scores-others-*",
  "files-back", "files-refresh", "wallet-back", "wallet-refresh", "wallet-copy-invoice", "log-copy", "log-read", "refresh-later",
  "room-chat", "panel-hide", "panel-library", "panel-note",
  // The kit's comments on a place: its pen, and those that wait here. Nothing is sent by either.
  "comment", "comments-waiting",
];

const whole = new Set(BESIDE.filter((id) => !id.endsWith("*")));
const starts = BESIDE.filter((id) => id.endsWith("*")).map((id) => id.slice(0, -1));
/** Whether only a press on the row itself is one. */
export const exactRow = (id: string): boolean => !whole.has(id) && !starts.some((s) => id.startsWith(s) && id.length > s.length);

/** Every row added from here on, by us or by the kit, says which it is; what a row already says of itself holds. */
export function markExactRows<T extends Controls>(controls: T): T {
  const add = controls.add.bind(controls);
  // On the row itself, not a copy: some of the kit's say their tone afresh each time they are read.
  controls.add = (...rows: UiAction[]) => {
    for (const row of rows) row.careful ??= exactRow(row.id);
    add(...rows);
  };
  return controls;
}
