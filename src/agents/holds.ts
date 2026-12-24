// BitBrowser keeps this page behind its closed menu, and asks before it closes it for want of memory: would anything be
// lost? One question, one answer through the port that came with it. Its app can't look into a web page, so it asks as
// it does for page actions, and no web page is answered.
import { fromBrowser } from "./page-actions.js";

export const HOLDS = "agents-holds/1";

/**
 * Answers straight from the event: timers in a hidden page can wait a minute. "" is said only where nothing would be
 * lost; no answer leaves the page open, so a fault here never closes it. Words not kept yet are kept from this moment.
 */
export function answerHolds(event: MessageEvent, holds: () => string, save: () => void): void {
  if (!fromBrowser(event, HOLDS)) return;
  const port = event.ports[0]!;
  try {
    const what = holds();
    port.postMessage(what);
    if (what === "words") save();
  } finally { port.close(); }
}
