// Who answers next: one button at the message box with the AI's name, a sheet to choose from, and what to know before
// Send, right above the box. It only shows what agents-switch.ts holds; choosing starts nothing.
import { moreLabel, nameOf, switchLabels as L, type Kind } from "../shared/agents-switch-words.js";

export interface Answering {
  /** The thread in front: another one closes the sheet. */
  key: string;
  now: Kind;
  /** The other AI, where this computer can let it go on; "" hides all of this. */
  other: Kind | "";
  chosen: Kind | "";
  moving: boolean;
  /** The model that answers now, by name; "" where it isn't known. */
  model: string;
  /** Those to choose from for the AI that answers now, and which one they picked for the next message. */
  models: readonly string[];
  picked: string;
  words: readonly string[];
  /** What stands behind "More" beside them. */
  more: readonly string[];
  /** Another press there, for where the two of them are in each other's way. */
  also?: { label: string; act(): void } | undefined;
  /** The one press that takes it back, or that lets the other one go on; "" for none. */
  undo: string;
  disabled: boolean;
  choose(kind: Kind, model: string): void;
  elsewhere(): void;
}
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const press = (text: string, cls: string, act: () => void): HTMLButtonElement => {
  const b = el("button", text, cls);
  b.type = "button";
  b.onclick = act;
  return b;
};

export function whoAnswers(root: Document | ShadowRoot, panel: HTMLElement) {
  let at: Answering | undefined, drawn = "", said = "";
  const open = root.getElementById("who-answers") as HTMLButtonElement, note = root.getElementById("goes-next")!;
  const words = note.firstElementChild!, undo = root.getElementById("goes-undo")!;
  const more = root.getElementById("goes-more")!, rest = root.getElementById("goes-rest")!, also = root.getElementById("goes-other")!;
  const opens = (on: boolean) => { rest.hidden = !on; more.textContent = moreLabel(on); more.setAttribute("aria-expanded", String(on)); };
  more.onclick = () => opens(!!rest.hidden);
  open.onclick = () => { if (at && !open.disabled) { fill(); sheet.showModal(); title.focus(); } };
  also.onclick = () => at?.also?.act();
  undo.onclick = () => { if (at) at.choose(at.chosen ? at.now : at.other || at.now, ""); };

  const sheet = el("dialog", "", "who-sheet");
  sheet.setAttribute("aria-labelledby", "who-title");
  const title = el("h2", L.title), rows = el("div", "", "who-rows");
  title.id = "who-title";
  title.tabIndex = -1;
  sheet.append(title, rows, press(L.close, "who-close", () => sheet.close()));
  // Beside the sheet closes it, as everywhere.
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  panel.append(sheet);

  function row(name: string, detail: string, on: boolean, act: () => void): HTMLButtonElement {
    const b = press("", "who-row", () => { sheet.close(); act(); });
    b.setAttribute("aria-pressed", String(on));
    b.append(el("b", name));
    if (detail) b.append(el("small", detail));
    return b;
  }
  function fill(): void {
    const a = at;
    if (!a) return;
    const list: HTMLElement[] = [row(nameOf(a.now), L.same, !a.chosen && !a.picked, () => a.choose(a.now, "")),
      ...a.models.map((m) => row(`${nameOf(a.now)} · ${m}`, "", !a.chosen && a.picked === m, () => a.choose(a.now, m)))];
    if (a.other) list.push(row(nameOf(a.other), `${L.usual}. ${L.nothingYet}`, a.chosen === a.other, () => a.choose(a.other as Kind, "")));
    list.push(row(L.elsewhere, "", false, a.elsewhere));
    rows.replaceChildren(...list);
  }

  return {
    draw(a: Answering): void {
      if (sheet.open && at && (at.key !== a.key || a.disabled || !a.other)) sheet.close();
      const same = at?.key === a.key;
      at = a;
      open.hidden = !a.other && !a.moving;
      open.disabled = a.disabled;
      const next = a.chosen || a.now, label = a.chosen || !a.model ? nameOf(next) : `${nameOf(next)} · ${a.model}`;
      const now = JSON.stringify([label, !!a.chosen]);
      if (drawn !== now) {
        drawn = now;
        open.replaceChildren(el("span", label), el("i", "▾"));
        open.lastElementChild!.setAttribute("aria-hidden", "true");
        open.setAttribute("aria-label", `${label}. ${L.title}`);
        open.classList.toggle("other", !!a.chosen);
      }
      note.hidden = !a.words.length;
      note.classList.toggle("busy", a.moving);
      const text = JSON.stringify(a.words);
      // Said once by a screen reader, and not again with every change of the thread.
      if (said !== text || !same) words.replaceChildren(...a.words.map((w) => el("p", w)));
      said = text;
      // Of another thread, or with other words in it: shut again.
      if (rest.textContent !== a.more.join("") || !same || !more.textContent) opens(false), rest.replaceChildren(...a.more.map((w) => el("p", w)));
      more.hidden = !a.more.length;
      also.hidden = !a.also;
      if (a.also && also.textContent !== a.also.label) also.textContent = a.also.label;
      undo.hidden = !a.undo;
      if (undo.textContent !== a.undo) undo.textContent = a.undo;
    },
    hide(): void {
      at = undefined;
      open.hidden = note.hidden = true;
      if (sheet.open) sheet.close();
    },
  };
}
