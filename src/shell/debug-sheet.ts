/**
 * The debug log, to read, copy or clear (src/shared/debug/log.ts): what this page saw of the places it opened, and the
 * last door's own steps (`/go/`, which is gone by the time anyone asks). It holds listed words and times only: never
 * which world, who, or an address. It stays on this device: nothing here sends it, and copying it is their own press.
 */
import { bitportalDoor } from "../shared/debug/bitportal.js";
import { describe, readKept } from "../shared/debug/log.js";

export const DEBUG_WORDS = "What this page did in the last few minutes, for finding a fault. It doesn't say which worlds or who. It stays on this device unless you copy it.";

/** Everything there is to read: this page's log, then the last door's. */
export function debugText(log: { text(): string }, store: Pick<Storage, "getItem"> | null): string {
  const door = store ? readKept(bitportalDoor, store) : undefined;
  const text = door ? `${log.text()}\n\nThe last door\n${describe(door.report, bitportalDoor, "before it closed")}` : log.text();
  // Neither page draws a world, so neither counts smooth seconds: "0 of 0" would read as a fault.
  return text.replaceAll(" · 0 of 0 seconds smooth", "");
}

/** Whether it is up: the mouse is this page's then, never the room's. */
export const debugSheetUp = (): boolean => !!document.querySelector("dialog.debug-log");

export function openDebugSheet(log: { text(): string; clear(): void }, closed: () => void): void {
  if (debugSheetUp()) return;
  let store: Storage | null = null;
  try {
    store = localStorage;
  } catch {
    /* only this page's own, then */
  }
  const sheet = document.createElement("dialog");
  sheet.className = "sheet debug-log";
  sheet.setAttribute("aria-labelledby", "debug-log-title");
  const title = document.createElement("h2");
  title.id = "debug-log-title";
  title.textContent = "Debug log";
  const words = document.createElement("p");
  words.textContent = DEBUG_WORDS;
  const text = document.createElement("pre");
  text.tabIndex = 0;
  text.textContent = debugText(log, store);
  const note = document.createElement("p");
  note.className = "small";
  note.setAttribute("role", "status");
  const button = (label: string, act: () => void, primary = false): HTMLButtonElement => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = primary ? "button primary" : "button";
    b.textContent = label;
    b.addEventListener("click", act);
    return b;
  };
  const actions = document.createElement("div");
  actions.className = "actions";
  const copy = button("Copy", () => {
    const failed = (): void => void (note.textContent = "This browser didn't let it be copied. Select the text instead.");
    if (!navigator.clipboard) return failed();
    void navigator.clipboard.writeText(text.textContent ?? "").then(() => (note.textContent = "Copied."), failed);
  }, true);
  actions.append(
    copy,
    button("Clear", () => {
      log.clear();
      try {
        store?.removeItem(`bitpulse.debug.${bitportalDoor.app}`);
      } catch {
        /* nothing was kept */
      }
      text.textContent = debugText(log, store);
      note.textContent = "Cleared.";
    }),
    button("Close", () => sheet.close()),
  );
  sheet.addEventListener("close", () => {
    sheet.remove();
    closed();
  });
  sheet.append(title, words, text, note, actions);
  document.body.append(sheet);
  sheet.showModal();
  copy.focus();
}
