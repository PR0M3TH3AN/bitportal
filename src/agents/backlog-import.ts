import { MAX_SNAPSHOT_BYTES, PAGE_SIZE, parseSnapshot, reconcile, sourceLabels, type Proposal, type ReviewRow } from "../shared/agent-backlog-import.js";

import { canReviewBacklog, canImportBacklog, reviewBacklog } from "../shared/session.js";
import { bitRelayOnly, currentRoster, preflightImport, proposalBatch, publishBatch, stageImport, importSigned, confirmImport, type SignedImport } from "../shared/agent-backlog-review.js";
import type { Agents } from "../shared/agents.js";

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

/** Reading a file is local only. Signing and sending require an explicit BitLogin review for each batch. */
export function backlogImportView(dialog: HTMLDialogElement, owner: () => string | null,
  loaded: () => readonly Pick<Proposal, "title" | "area">[], ask: Agents["backlog"]) {
  const view = element("details");
  view.className = "backlog-import";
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
  let pending = false;
  let invalid = false;
  const handled = new Set<Proposal>();
  const scope = element("div");
  const prepare = button("Review next batch", async () => {
    const me = owner();
    if (!me || !ask || !canReviewBacklog(me) || pending || invalid || !original) return;
    const token = ++version;
    const active = () => version === token && me === owner() && dialog.open && view.open;
    prepare.disabled = true;
    scope.replaceChildren();
    try {
      const candidates = proposalBatch(rows,handled);
      if (!candidates.length) {
        status.textContent = "No original requests remain in this preview. Refresh Backlog to check the shared list.";
        return;
      }
      status.textContent = "Checking who can read the proposals…";
      const roster = await currentRoster(ask,me);
      if (!active()) return;
      const dedicated = bitRelayOnly(roster) && canImportBacklog(me);
      const batch = dedicated ? await preflightImport(roster,candidates,ask,active) : candidates;
      if (!active()) return;
      for (const item of candidates) if (!batch.includes(item)) handled.add(item);
      if (!batch.length) {
        status.textContent = "All requests in this batch are already listed. Review the next batch to continue.";
        return;
      }
      const readers = roster.tags.filter(t => t[0] === "p");
      const relays = roster.tags.filter(t => t[0] === "relay").map(t=>t[1]);
      const details = element("details");
      details.append(element("summary", "Readers and relay addresses"),element("p","Account " + me));
      for (const t of readers) details.append(element("p",[t[2],t[3],t[1]].filter(Boolean).join(" · ")));
      for (const relay of relays) details.append(element("p",relay));
      const count = batch.length;
      const chosen = element("details");
      chosen.append(element("summary", "Requests in this batch"));
      for (const item of batch) {
        const entry = element("details");
        entry.append(element("summary", item.area + " · P" + item.priority + " · " + item.title),element("p",item.body));
        chosen.append(entry);
      }
      const setBusy = (busy:boolean) => {
        pending = first.input.disabled = compare.input.disabled = prepare.disabled = busy;
      };
      const message = (error:unknown) => {
        if (active()) status.textContent = error instanceof Error ? error.message : "Import interrupted. Refresh before retrying.";
      };
      const finish = (text:string) => {
        if (!active()) return;
        for (const p of batch) handled.add(p);
        status.textContent = text;
        scope.replaceChildren();
      };
      // No publication fallback or implicit retry after an uncertain outcome.
      const publish = async (signed:SignedImport, readOnly:boolean) => {
        if (!active() || pending) return;
        if (!readOnly && (!canImportBacklog(me) || Date.now()-signed.checkedAt > 60000)) {
          scope.replaceChildren();
          status.textContent = "The approval window expired or your sign-in changed. Nothing sent. Review the batch again.";
          return;
        }
        setBusy(true);
        scope.replaceChildren();
        status.textContent = readOnly ? "Checking the exact signed requests…" : "Waiting for your BitLogin import approval…";
        try {
          if (readOnly) {
            await confirmImport(signed,ask,active);
            finish(`${count} proposals confirmed on BitRelay. Refresh to see them.`);
          } else {
            const report = await importSigned(signed,ask,reviewBacklog,active);
            finish(`${report.added} proposals confirmed. ${report.skipped} already present. Refresh to see them.`);
          }
        } catch (err) {
          message(err);
          if (active()) scope.append(button("Check saved requests without sending",()=>void publish(signed,true)));
        } finally {
          if (version === token) {
            setBusy(false);
            prepare.disabled = scope.childElementCount > 0;
          }
        }
      };
      const approve = button(dedicated ? `Review and sign ${count} with BitLogin` : `Review and send ${count} with BitLogin`, async () => {
        if (!active() || pending) return;
        setBusy(true);
        approve.disabled = true;
        status.textContent = "Waiting for your BitLogin approval…";
        let staged = false;
        try {
          if (dedicated) {
            const signed = await stageImport(me,roster,batch,ask,reviewBacklog,active);
            if (!active()) return;
            staged = true;
            status.textContent = "Signed only. The runner checked the roster and duplicates. Approve the import separately within one minute.";
            approve.replaceWith(button(`Review import of ${count} into BitRelay`,()=>void publish(signed,false)));
          } else {
            const report = await publishBatch(me,roster,batch,ask,reviewBacklog,active,(complete,added)=>{
              if (!active()) return;
              for (const p of batch.slice(0,complete)) handled.add(p);
              status.textContent = `${complete} of ${count} checked. ${added} added.`;
            });
            finish(`${report.added} proposals confirmed. ${report.skipped} already present. Refresh to see them.`);
          }
        } catch (err) {
          message(err);
        } finally {
          if (version === token) {
            setBusy(false);
            if (!staged) scope.replaceChildren();
          }
        }
      });
      status.textContent = `${count} original requests in this batch. Readers include your account and ${readers.length} selected computers or agents.`;
      const path = dedicated ? "BitLogin signs first. A second approval uses BitRelay’s import allowance and your storage." :
        "Your runner will send signed requests as ordinary writes. Public limits may apply even if you enrolled in BitLogin.";
      scope.append(details, chosen, element("p", path + " Proposals remain on the relays. Public tags identify readers. Later additions are excluded. Filters above only change the preview."), approve);
    } catch (err) {
      if (active()) status.textContent = err instanceof Error ? err.message : "Cannot confirm the roster.";
    } finally {
      if (token === version) prepare.disabled = false;
    }
  });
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
    pages.classList.toggle("backlog-actions", !!shown.length);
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
    scope.replaceChildren();
    prepare.hidden = !original || invalid || !ask || !canReviewBacklog(owner() ?? "");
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
      handled.clear();
      invalid = true;
      prepare.disabled = false;
      comparison = undefined;
      if (!second) {
        original = undefined;
        compare.input.value = "";
        compare.input.disabled = true;
      }
      update();
      if (!me) return;
      const active = () => current === version && me === owner() && dialog.open;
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
        invalid = false;
        status.textContent = ask && canReviewBacklog(me) ? "Preview only. Nothing signed or sent." : "Preview only. Update BitLogin and your runner to approve imports.";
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
    handled.clear();
    invalid = pending = first.input.disabled = prepare.disabled = false;
    first.input.value = compare.input.value = "";
    compare.input.disabled = true;
    original = comparison = undefined;
    status.textContent = "";
    view.open = false;
    update();
  }
  view.append(element("summary", "Review an import"),
    element("p", "Choose a JSON file from backlog-import.mjs. Files stay on this device. Reviewing a batch can send hashes of titles and areas to your paired computer to check for duplicates. Signing and importing require BitLogin approval."),
    first.wrap, compare.wrap, status, stats, filters, pages, results, prepare, scope, button("Clear preview", reset));
  dialog.querySelector("#backlog-roster")!.after(view);
  dialog.addEventListener("close", reset);
  view.addEventListener("toggle", () => {
    if (view.open) return;
    version++;
    if (pending) status.textContent = "Stopped. Some requests may already be saved. Refresh before continuing.";
    pending = first.input.disabled = prepare.disabled = false;
    compare.input.disabled = !original;
    scope.replaceChildren();
  });
  reset();
  return { reset, refresh() {
    if (!original || pending) return;
    version++;
    prepare.disabled = false;
    if (scope.childElementCount) status.textContent = "The list was refreshed. Review the batch again before sending.";
    update();
  } };
}
