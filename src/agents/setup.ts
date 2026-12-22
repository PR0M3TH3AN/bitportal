import type { Controls } from "nswp-sdk/ui";

/** Until a visitor has signed in and allowed it, this page is Agents to them, as its tab says. Computers is what it
 *  holds afterwards. */
export function headingOf(rows: string[]): string {
  if (["agents-sign-in", "agents-allow", "agents-allow-again"].some(id => rows.includes(id))) return "Agents";
  return rows.includes("agents-pair") ? "Add a computer" : "Computers";
}

/** Render only the account and computer actions. Pairing and permissions still run
 * through the same checks as the in-world Agents tab. No world HUD on this page. */
export function setup(controls: Controls) {
  const root = document.getElementById("setup")!;
  const note = document.getElementById("intro")!;
  const actions = document.getElementById("actions")!;
  const feedback = document.getElementById("feedback")!;
  const title = document.getElementById("heading")!;
  let last = "";
  let active = false;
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
    const old = actions.querySelector("input");
    const typed = old?.value ?? "";
    const focused = !!old && document.activeElement === old;
    const nodes = document.createDocumentFragment();
    for (const row of rows) {
      if (row.kind === "line") {
        const line = document.createElement("p");
        line.textContent = row.label;
        nodes.append(line);
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = row.label;
      button.dataset.action = row.id;
      if (row.tone === "primary" || row.id === "agents-sign-in") button.className = "primary";
      if (row.kind === "field") {
        const form = document.createElement("form");
        const input = document.createElement("input");
        input.autocomplete = "off";
        input.spellcheck = false;
        input.value = typed;
        input.placeholder = "npub… and relay addresses";
        input.setAttribute("aria-label", row.label);
        button.type = "submit";
        button.textContent = "Add computer";
        form.onsubmit = event => { event.preventDefault(); controls.run(row.id, input.value); };
        form.append(input, button);
        nodes.append(form);
      } else {
        button.onclick = () => { feedback.textContent = ""; controls.run(row.id); };
        nodes.append(button);
      }
    }
    actions.replaceChildren(nodes);
    if (focused) actions.querySelector("input")?.focus();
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
