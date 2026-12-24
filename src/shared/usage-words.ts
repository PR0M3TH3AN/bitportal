/** What is counted, in BitPulse's own words (never typed here), and what says that a visitor has been shown them. */
export interface UsageWords {
  text: string;
  /** BitPulse's own shorter words, for a small notice with the whole text one press away. Its older scripts have none. */
  short?: string;
  shown(): void;
}

/** The words with the switch that goes with them: `bind` makes a box that switch. */
export interface WordsWithSwitch extends UsageWords {
  bind(box: HTMLInputElement): unknown;
}

/** Under this name the page that keeps the screen has the words for the room in its frame. Only a page of ours can ask. */
export const WORDS_FOR_ROOM = "bitportalCountingWords";
export type ShellWindow = Window & { [WORDS_FOR_ROOM]?: () => WordsWithSwitch | null };

/** In the room, inside the page that keeps the screen: what this visitor still has to be told of counting, or null. */
export function wordsFromShell(): WordsWithSwitch | null {
  try {
    return window.parent === window ? null : ((window.parent as ShellWindow)[WORDS_FOR_ROOM]?.() ?? null);
  } catch {
    // Somebody else's page around the room: nothing is counted there.
    return null;
  }
}

/** The switch, for a sheet to put its name beside. */
export function switchFor(bind: (box: HTMLInputElement) => unknown): HTMLInputElement {
  const box = Object.assign(document.createElement("input"), { type: "checkbox" });
  bind(box);
  return box;
}

/** The switch's name, wherever it stands: one choice for every page of ours. */
export const SHARE = "Share usage totals across bitblocks.network";

/**
 * A row that says how the switch stands, drawn again whenever it changes. BitPulse's script sets the box by itself when
 * it was switched in another tab, and says nothing: a row still saying "on" would then switch on what they press to
 * switch off. To be called after `bindUsage`, whose listeners then have run first.
 */
export function followSwitch(box: HTMLInputElement, redraw: () => void): void {
  let was = `${box.checked} ${box.disabled}`;
  const look = (): void => {
    const is = `${box.checked} ${box.disabled}`;
    if (is !== was) (was = is), redraw();
  };
  box.addEventListener("change", look);
  for (const back of ["storage", "focus", "pageshow"]) addEventListener(back, look);
}
