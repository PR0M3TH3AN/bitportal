import { MAX_SNAPSHOT_BYTES, PAGE_SIZE, parseSnapshot, reconcile, sourceLabels, type Proposal, type ReviewRow } from "../shared/agent-backlog-import.js";

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function button(text: string, act: () => void) {
  const node = element("button", text);
  node.type = "button";
  node.onclick = act;
  return node;
}

function rowView(row: ReviewRow) {
  const item = row.original[0] ?? row.comparison[0]!;
  const card = element("details");
  card.className = "backlog-item";
  const summary = element("summary", item.title);
  const labels = new Set([item.area, row.difference, ...(row.existing ? ["Already listed"] : []),
    ...[...row.original, ...row.comparison].flatMap(p => sourceLabels(p.body))]);
  summary.append(element("small", " · " + [...labels].join(" · ")));
  card.append(summary);
  const describe = (name: string, proposal: Proposal) => {
    card.append(element("strong", name + " · P" + proposal.priority + " · " + proposal.title), element("p", proposal.body));
  };
  for (const p of row.original) describe("Original", p);
  if (row.difference !== "Unchanged") for (const p of row.comparison) describe("Comparison", p);
  return card;
}

/** Local-only import review. No vault or runner commands, and no persistent browser storage. */
export function backlogImportView(dialog: HTMLDialogElement, owner: () => string | null,
  loaded: () => readonly Pick<Proposal, "title" | "area">[]) {
  const view = element("details");
  const status = element("p");
  status.setAttribute("role", "status");
  const stats = element("p");
  const results = element("div");
  const filters = element("select");
  filters.setAttribute("aria-label", "Snapshot differences");
  const pages = element("div");
  pages.className = "backlog-actions";
  let page = 0;
  let version = 0;
  let original: readonly Proposal[] | undefined;
  let comparison: readonly Proposal[] | undefined;
  let rows: ReviewRow[] = [];
  const prev = button("Previous", () => { page--; render(); });
  const next = button("Next", () => { page++; render(); });
  const range = element("span");
  pages.append(prev, range, next);
  filters.onchange = () => { page = 0; render(); };

  function render() {
    const filtered = rows.filter(r => !filters.value || filters.value === r.difference || (filters.value === "existing" && r.existing));
    const start = page * PAGE_SIZE;
    const shown = filtered.slice(start, start + PAGE_SIZE);
    prev.disabled = !page;
    next.disabled = start + shown.length >= filtered.length;
    range.textContent = `${start + 1}–${start + shown.length} of ${filtered.length}`;
    filters.hidden = pages.hidden = !shown.length;
    results.replaceChildren(...shown.map(rowView));
  }

  function update() {
    page = 0;
    stats.textContent = "";
    rows = [];
    filters.replaceChildren(new Option("All requests", ""));
    if (original) {
      const review = reconcile(original, comparison, loaded());
      rows = review.rows;
      const counts = new Map<string, number>();
      for (const row of rows) counts.set(row.difference, (counts.get(row.difference) ?? 0) + 1);
      for (const [label, n] of counts) filters.append(new Option(`${label} (${n})`, label));
      const existing = rows.filter(row => row.existing).length;
      if (existing) filters.append(new Option(`Already listed (${existing})`, "existing"));
      stats.textContent = [
        `${review.originalCount} unique original requests.`,
        comparison ? `${review.comparisonCount} in the comparison. Later additions are outside the original set.` : "",
        review.repeated ? `${review.repeated} exact repeats grouped.` : "",
        `${existing} matches in the loaded backlog pages. Other pages may have more.`,
        "All requests would start as proposals. Source labels do not assign work."
      ].filter(Boolean).join(" ");
    }
    render();
  }

  function picker(label: string, second: boolean) {
    const wrap = element("label", label);
    const input = element("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const me = owner();
      const current = ++version;
      comparison = undefined;
      if (!second) {
        original = undefined;
        compare.input.value = "";
        compare.input.disabled = true;
      }
      update();
      const active = () => current === version && me && me === owner() && dialog.open;
      if (!active()) return;
      status.textContent = "Reading on this device…";
      try {
        if (file.size > MAX_SNAPSHOT_BYTES) throw Error("Choose a JSON file up to 4 MB.");
        const bytes = await file.arrayBuffer();
        if (!active()) return;
        const snapshot = parseSnapshot(bytes);
        if (second) comparison = snapshot;
        else original = snapshot;
        compare.input.disabled = false;
        status.textContent = "Preview only. Nothing signed or sent.";
        update();
      } catch (err) {
        if (!active()) return;
        input.value = "";
        status.textContent = err instanceof Error ? err.message : "Unable to read this file.";
      }
    };
    wrap.append(input);
    return { wrap, input };
  }

  const first = picker("Original requests", false);
  const compare = picker("Compare with a newer snapshot (optional)", true);
  compare.input.disabled = true;
  function reset() {
    version++;
    first.input.value = compare.input.value = "";
    compare.input.disabled = true;
    original = comparison = undefined;
    status.textContent = "";
    view.open = false;
    update();
  }
  view.append(element("summary", "Review an import"),
    element("p", "Choose a JSON file from backlog-import.mjs. This preview stays on this device until you close Backlog. Signing and importing are unavailable here."),
    first.wrap, compare.wrap, status, stats, filters, pages, results, button("Clear preview", reset));
  dialog.querySelector("#backlog-roster")!.after(view);
  dialog.addEventListener("close", reset);
  reset();
  return { reset, refresh() { if (original) update(); } };
}
