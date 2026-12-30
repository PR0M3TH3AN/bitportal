import type { Controls } from "nswp-sdk/ui";
import { WAY_IN } from "../shared/agents-controls.js";
import type { HostView } from "../shared/agents.js";

/** On a first visit without a list, keep the computer's explanation in view.
 * Once opened, the workspace stays available through a silence. */
export function threadAccess(views: HostView[], owner: string, open: boolean) {
  if (views.some(v => v.state?.sessions.length || v.state?.browse || (v.state && (v.resources || v.silent)))) return "threads";
  if (!owner || !views.some(v => v.host.owner === owner && (v.silent || v.trouble))) return "setup";
  return open ? "threads" : "requests";
}

/** Until a visitor has signed in and allowed it, this page is Agents to them, as its tab says. Computers is what it
 *  holds afterwards. */
export function headingOf(rows: string[]): string {
  if (["agents-sign-in", "agents-allow", "agents-allow-again"].some(id => rows.includes(id))) return "BitAgents";
  return rows.includes("agents-pair") ? "Add a computer" : "Computers";
}

/** Render only the account and computer actions. Pairing and permissions still run
 * through the same checks as the in-world Agents tab. No world HUD on this page. */
export function setup(controls: Controls) {
  const root = document.getElementById("setup")!;
  const note = document.getElementById("intro")!;
  /** What one gets, with made-up chats, for somebody who has never seen it. */
  const example = document.getElementById("example")!;
  const actions = document.getElementById("actions")!;
  const feedback = document.getElementById("feedback")!;
  const title = document.getElementById("heading")!;
  let last = "";
  let active = false;
  type Row = ReturnType<Controls["view"]>["sections"][number]["items"][number];
  /** A row's element, for as long as the row is there. */
  const make = (row: Row): HTMLElement => {
    if (row.kind === "line") return document.createElement("p");
    const button = document.createElement("button");
    if (row.kind !== "field") {
      button.type = "button";
      button.onclick = () => { feedback.textContent = ""; controls.run(row.id); };
      return button;
    }
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = "npub… and relay addresses";
    button.type = "submit";
    button.textContent = "Add computer";
    button.dataset.action = row.id;
    form.onsubmit = event => { event.preventDefault(); controls.run(row.id, input.value); };
    form.append(input, button);
    return form;
  };
  /** What a row says now. Written only where it changed. */
  const fill = (node: HTMLElement, row: Row) => {
    if (row.kind === "field") { node.querySelector("input")!.setAttribute("aria-label", row.label); return; }
    // The few words under its name, where it has them.
    const detail = row.detail ?? "";
    if (node.textContent !== row.label + detail) {
      node.textContent = row.label;
      if (detail) node.append(Object.assign(document.createElement("small"), { textContent: detail }));
    }
    if (row.kind === "line") return;
    node.dataset.action = row.id;
    if (typeof row.on === "boolean") node.setAttribute("aria-pressed", String(row.on));
    node.className = row.tone === "primary" || row.id === "agents-sign-in" ? "primary" : "";
  };
  const draw = () => {
    if (!active) return;
    const section = controls.view().sections.find(s => s.id === "agents");
    if (!section) return;
    const rows = section.items.filter(row =>
      !/^agents-(show-|s-|continue-|ask-|earlier-|wake-)/.test(row.id));
    const key = JSON.stringify([section.note, rows]);
    if (key === last) return;
    last = key;
    title.textContent = headingOf(rows.map(row => row.id));
    note.textContent = section.note;
    example.hidden = section.note !== WAY_IN;
    // Each row keeps its element while it stays: a field rebuilt under someone loses their place in it, and what a
    // phone's keyboard is composing; and a press that began on a button that is gone does nothing.
    const kept = new Map([...actions.children].map(node => [(node as HTMLElement).dataset.row!, node as HTMLElement]));
    const wanted = rows.map(row => [row.kind + " " + row.id, row] as const);
    for (const [name, node] of kept) if (!wanted.some(([w]) => w === name)) node.remove();
    let next = actions.firstElementChild;
    for (const [name, row] of wanted) {
      const node = kept.get(name) ?? make(row);
      node.dataset.row = name;
      fill(node, row);
      if (node === next) next = next.nextElementSibling;
      else actions.insertBefore(node, next);
    }
  };
  controls.onSay((text, more) => {
    if (active) feedback.textContent = [text, more].filter(Boolean).join(" ");
  });
  // The shared control model refreshes its rows in a batch.
  let pending = false;
  controls.subscribe(() => {
    if (!active || pending) return;
    pending = true;
    queueMicrotask(() => { pending = false; draw(); });
  });
  return (visible: boolean, reset: boolean) => {
    active = visible;
    root.hidden = !visible;
    if (!visible || reset) {
      actions.replaceChildren();
      note.textContent = feedback.textContent = last = "";
    }
    draw();
  };
}
