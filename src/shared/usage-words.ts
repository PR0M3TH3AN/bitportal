/** What is counted, in BitPulse's own words (never typed here), and what says that a visitor has been shown them. */
export interface UsageWords {
  text: string;
  /** BitPulse's own shorter words, for a small notice with the whole text one press away. Its older scripts have none. */
  short?: string;
  shown(): void;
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
