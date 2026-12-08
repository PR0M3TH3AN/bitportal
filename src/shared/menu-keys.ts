/**
 * The visitor's own few keys, which the menu of the page that keeps the screen acts on (src/shell/menu.ts): the summons
 * (Backquote), the menu's key (M), Escape and the bar's digits. One list, so what the menu takes and what never fills
 * the screen (src/shell/main.ts, fillAtFirstPress; src/walk/main.ts, fillAtPressWhenAsked) can't drift apart.
 */
export function isMenuKey(e: Pick<KeyboardEvent, "code" | "key">): boolean {
  return e.code === "Backquote" || e.key === "Escape" || e.key.toLowerCase() === "m" || /^[0-9]$/.test(e.key);
}
