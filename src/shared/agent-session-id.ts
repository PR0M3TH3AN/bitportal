import { isSessionId } from "./agents-format.js";

/** Copy only the provider's ID, on a press. A blocked clipboard still leaves the full ID to copy manually. */
export async function copySessionId(id: string, current: () => boolean, show: (copied: boolean, id: string) => void) {
  if (!isSessionId(id) || !current()) return;
  let copied = false;
  try {
    await navigator.clipboard.writeText(id);
    copied = true;
  } catch { /* Some panels have no system clipboard. */ }
  if (current()) show(copied, id);
}
