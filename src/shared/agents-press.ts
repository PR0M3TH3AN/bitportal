/**
 * Which of BitAgents' buttons a press just beside them may set off, in a headset. A hand sways, so the kit gives a press
 * beside a button to that button (its menu-aim.ts), and never to one marked careful. Here most are careful: "Allow" runs
 * a command on somebody's computer, "Send" starts a turn, "Stop" ends one. So a button counts as careful unless it is
 * listed here as only opening, showing or finding something, and a new one is careful until somebody decides
 * (test/agents-press.test.ts fails until they do). By what a button is, never by its words: words change, and a thread's
 * own title can begin with any of them.
 */

/** On BitAgents' own page, which the headset draws (src/walk/agents-surface.ts). */
export const BESIDE = [
  "[data-thread]", "[data-shortcut]", "[data-kind]", ".entry > .options", ".message-more", "button.more", ".show-rest > button", "summary",
  "#toggle", "#new-thread", "#start-here", "#computers", "#hardware", "#board-open", "#backlog-open", "#continue-in", "#return-source", "#who-answers", "#goes-more", ".new-thread-change",
  "#refresh-groups", "#refresh-chat", "#refresh-usage", "#compute-refresh", "#backlog-refresh", "#recheck", "#earlier", "#new-messages",
  // A field opens the keyboard and a list opens its choices; what is chosen there is careful again.
  "select", "textarea", "input:not([type=checkbox],[type=radio],[type=file],[type=submit])",
];
const beside = BESIDE.join(",");
export const carefulButton = (el: Element): boolean => !el.matches(beside);

/** Rows of the menu's own tab, by what follows the tab's id (agents-controls.ts, agents-xr-launch.ts). */
const BESIDE_ROW = new RegExp("^(?:" + [
  "s-.*", "threads", "computers", "refresh", "reload", "return-thread", "again", "machine-.*", "show-.*", "rest-.*", "provider-.*", "category-.*",
  "status", "search", "clear", "more", "top", "commands", "models", "answers-more", "history(?:-.*)?", "earlier-.*", "hardware", "new", "continue-in", "legacy", "ways",
  "launch-(?:computer|project|model)(?:-.*)?", "launch-(?:change|back|previous|next|filter|refresh|sync|edit|prompt|review|open)",
].join("|") + ")$");
export const carefulRowId = (row: string): boolean => !BESIDE_ROW.test(row);
