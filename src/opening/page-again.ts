/**
 * For a page with no sign of its own (the Airlock): run before its code, so a file of it that is gone is met here
 * (once-more.ts). Where it may not load again, the page is as it would have been without this.
 */
import { onceMore } from "./once-more.js";

addEventListener("error", (e) => {
  if (e.target instanceof HTMLScriptElement && e.target.type === "module") void onceMore();
}, true);
