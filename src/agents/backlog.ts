/**
 * Backlog (nswp-agents D347): the shared backlog, by area and status, from the computer that keeps it. The visitor adds
 * items, marks them ready or done, releases a claim, and starts a session on the best computer with an item handed to it.
 * Every change is their press: nothing here acts on an item's words or an agent's proposal by itself.
 */
import { STATUSES, byArea, holderWords, readItem, readList, startText, type BacklogItem } from "../shared/agent-backlog.js";
import type { Agents } from "../shared/agents.js";
import { placeFor } from "./compute.js";

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const button = (text: string, act: () => unknown): HTMLButtonElement => {
  const b = make("button", text);
  b.type = "button";
  b.onclick = () => void act();
  return b;
};

export function backlogView(agents: Agents) {
  const dialog = document.getElementById("backlog") as HTMLDialogElement;
  const body = dialog.querySelector<HTMLDivElement>("#backlog-body")!;
  const status = dialog.querySelector<HTMLParagraphElement>("#backlog-status")!;
  const area = dialog.querySelector<HTMLSelectElement>("#backlog-area")!;
  const state = dialog.querySelector<HTMLSelectElement>("#backlog-state")!;
  const form = dialog.querySelector<HTMLFormElement>("#backlog-add")!;
  let items: BacklogItem[] = [];
  let total = 0;
  const say = (t: string) => (status.textContent = t);
  state.replaceChildren(new Option("Every status", ""), ...STATUSES.map((s) => new Option(s[0]!.toUpperCase() + s.slice(1), s)));

  async function load() {
    say("Asking the keeper…");
    const r = await agents.backlog?.({ op: "list" });
    if (!r?.answered) return say(r?.why || "The keeper didn't answer. Is its host running?");
    const l = readList(r.content);
    if (!l) return say(r.why || "The keeper's answer couldn't be read.");
    items = l.items;
    total = l.total;
    const areas = [...new Set(items.map((i) => i.area))].sort();
    const was = area.value;
    area.replaceChildren(new Option("Every area", ""), ...areas.map((a) => new Option(a, a)));
    area.value = areas.includes(was) ? was : "";
    say(total > items.length ? `Showing ${items.length} of ${total}.` : "");
    draw();
  }

  /** One change on the keeper, then the list again. */
  async function change(content: Record<string, unknown>, done: string) {
    const r = await agents.backlog?.(content);
    if (!r?.ok) return say(r?.why || "The keeper didn't answer."), false;
    say(done);
    await load();
    return true;
  }

  function startOn(it: BacklogItem, row: HTMLElement) {
    const repos = new Set<string>();
    for (const v of agents.computers()) for (const r of v.resources?.repos ?? []) repos.add(r.name);
    const box = make("div", "", "backlog-start");
    const kind = make("select");
    kind.setAttribute("aria-label", "Agent");
    kind.append(new Option("Claude Code", "claude"), new Option("Codex", "codex"));
    const repo = make("select");
    repo.setAttribute("aria-label", "Repository");
    const sorted = [...repos].sort();
    repo.append(...sorted.map((n) => new Option(n, n)));
    repo.value = sorted.find((n) => n.toLowerCase() === it.area.toLowerCase()) ?? sorted[0] ?? "";
    const where = make("small");
    const choose = () => {
      const best = placeFor(agents, { repo: repo.value });
      where.textContent = "none" in best ? `No computer can take it now. ${best.none}` : `It would start on ${best.name}: ${best.why}. It asks before it acts.`;
      return best;
    };
    repo.onchange = () => void choose();
    choose();
    const go = button("Start", async () => {
      const best = choose();
      if ("none" in best) return;
      const folder = agents.computers().find((v) => v.host.pubkey === best.pubkey)?.resources?.repos.find((r) => r.name === repo.value)?.folder;
      if (!folder) return say(`${repo.value} isn't on ${best.name}. Refresh Hardware and jobs.`);
      go.disabled = true;
      // Held for the new session first, so no agent takes it meanwhile; the hold's number goes in its first message.
      const hold = await agents.backlog?.({ op: "assign", id: it.id, to: { session: `new ${kind.value} session`, machine: best.name } });
      const seq = Number(hold?.content.seq);
      if (!hold?.ok || !Number.isSafeInteger(seq)) return (go.disabled = false), say(hold?.why || "The keeper wouldn't hold it.");
      const r = await agents.startSession?.(best.pubkey, { kind: kind.value as "claude" | "codex", folder, text: startText(it, seq), autonomy: "ask" });
      if (!r?.ok) {
        await agents.backlog?.({ op: "release", id: it.id });
        go.disabled = false;
        return say(`It didn't start on ${best.name}: ${r?.why || "no answer in time"}. The item is ready again.`);
      }
      say(`Started on ${best.name}, with "${it.title}" handed to it.`);
      await load();
    });
    if (!sorted.length) box.append(make("small", "No repositories reported yet. Open Hardware and jobs first."));
    else box.append(kind, repo, where, go);
    row.append(box);
  }

  function itemRow(it: BacklogItem): HTMLElement {
    const row = make("details", "", `backlog-item status-${it.status.replace(" ", "-")}`);
    const sum = make("summary");
    sum.append(make("span", it.title, "backlog-title"), make("small", ` · ${it.status} · P${it.priority}${it.claim ? ` · ${holderWords(it)}` : ""}${it.requester !== "owner" ? ` · proposed by ${it.requester.replace(/^agent /, "")}` : ""}`));
    row.append(sum);
    if (it.body) row.append(make("p", it.body));
    if (it.checks.length) {
      const ul = make("ul");
      for (const c of it.checks) ul.append(make("li", c));
      row.append(make("small", "Done when:"), ul);
    }
    if (it.branch) row.append(make("small", `Branch ${it.branch} `));
    if (it.pr) {
      const a = make("a", "Pull request ↗");
      a.href = it.pr;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      row.append(a);
    }
    const acts = make("div", "", "backlog-actions");
    if (it.status === "proposed") acts.append(button("Mark ready", () => change({ op: "edit", id: it.id, item: { status: "ready" } }, `"${it.title}" is ready for agents.`)));
    if (it.status === "ready") acts.append(button("Start on the best computer", () => (acts.hidden = true, startOn(it, row))));
    if (["claimed", "in progress", "review"].includes(it.status)) acts.append(button("Release", () => change({ op: "release", id: it.id }, `"${it.title}" is ready again.`)));
    if (it.status !== "done" && it.status !== "proposed") acts.append(button("Mark done", () => change({ op: "edit", id: it.id, item: { status: "done" } }, `"${it.title}" is done.`)));
    if (it.status === "done") acts.append(button("Reopen", () => change({ op: "edit", id: it.id, item: { status: "ready" } }, `"${it.title}" is ready again.`)));
    if (it.status === "proposed" || it.status === "done") {
      const rm = button("Remove", () => {
        if (rm.dataset.sure !== "1") return (rm.dataset.sure = "1"), (rm.textContent = "Press again to remove");
        return change({ op: "remove", id: it.id }, `"${it.title}" was removed.`);
      });
      acts.append(rm);
    }
    row.append(acts);
    return row;
  }

  function draw() {
    const shown = items.filter((i) => (!area.value || i.area === area.value) && (!state.value || i.status === state.value));
    const out: HTMLElement[] = [];
    if (!items.length) out.push(make("p", "No items yet. Add one below, or import the asks already written (nswp-agents backlog-import.mjs)."));
    for (const [name, list] of byArea(shown)) {
      const sec = make("section");
      sec.append(make("h3", `${name} · ${list.filter((i) => i.status !== "done").length} open`));
      for (const it of list) sec.append(itemRow(it));
      out.push(sec);
    }
    body.replaceChildren(...out);
  }
  area.onchange = state.onchange = draw;

  form.onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const title = String(f.get("title") ?? "").trim();
    if (!title) return say("Give it a title.");
    const item = {
      title,
      area: String(f.get("area") ?? "").trim() || "general",
      priority: Number(f.get("priority") ?? 2),
      body: String(f.get("body") ?? ""),
      checks: String(f.get("checks") ?? "").split("\n").map((s) => s.trim()).filter(Boolean),
      ...(f.get("ready") ? { status: "ready" } : {}),
    };
    if (await change({ op: "add", item }, `Added "${title}".`)) form.reset();
  };
  dialog.querySelector<HTMLButtonElement>("#backlog-refresh")!.onclick = () => void load();

  return {
    open() {
      say("");
      dialog.showModal();
      void load();
    },
  };
}

/** Read one item from a keeper's answer (for tests and callers that ask for one). */
export const itemOf = (c: Record<string, unknown>): BacklogItem | null => (c.ok === true ? readItem(c.item) : null);
