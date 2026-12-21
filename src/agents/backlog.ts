/**
 * Backlog (nswp-agents D348): the shared backlog, by area and status, through any computer the roster names a runner.
 * The visitor sets the roster here (which computers act for them, which agents may claim, the relays), signed by them. The visitor adds
 * items, marks them ready or done, releases a claim, and starts a session on the best computer with an item handed to it.
 * Every change is their press: nothing here acts on an item's words or an agent's proposal by itself.
 */
import { STATUSES, byArea, holderWords, readItem, readList, BITRELAY, rosterTemplate, startText, type BacklogItem } from "../shared/agent-backlog.js";
import type { Agents } from "../shared/agents.js";
import { readRoster, saveRoster } from "../shared/agent-roster.js";
import { canReviewRoster, reviewRoster } from "../shared/session.js";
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

export function backlogView(agents: Agents, owner: () => string | null, root: Document | ShadowRoot = document) {
  const dialog = root.getElementById("backlog") as HTMLDialogElement;
  const body = dialog.querySelector<HTMLDivElement>("#backlog-body")!;
  const status = dialog.querySelector<HTMLParagraphElement>("#backlog-status")!;
  const area = dialog.querySelector<HTMLSelectElement>("#backlog-area")!;
  const state = dialog.querySelector<HTMLSelectElement>("#backlog-state")!;
  const form = dialog.querySelector<HTMLFormElement>("#backlog-add")!;
  let items: BacklogItem[] = [];
  let total = 0;
  let next: string | undefined;
  let sequence = 0;
  const say = (t: string) => (status.textContent = t);
  state.replaceChildren(new Option("Every status", ""), ...STATUSES.map((s) => new Option(s[0]!.toUpperCase() + s.slice(1), s)));

  async function load(after?:string) {
    const request = ++sequence;
    const account = owner();
    if (!after) drawRoster();
    say("Asking your computers…");
    const r = await agents.backlog?.({ op: "list", ...(after ? {after} : {}) });
    if (account !== owner() || request !== sequence || !dialog.open) return;
    if (!r?.answered) return say(r?.why || "No computer answered. Is one of them on?");
    const l = readList(r.content);
    if (!l) return say(r.why || "The answer couldn't be read.");
    const seen = new Set(items.map(i=>i.id));
    if (after && l.items.some(i=>seen.has(i.id))) return say("Backlog changed. Refresh the list.");
    items = after ? items.concat(l.items) : l.items;
    next = l.next;
    total = l.total;
    const areas = [...new Set(items.map((i) => i.area))].sort();
    const was = area.value;
    area.replaceChildren(new Option("Every area", ""), ...areas.map((a) => new Option(a, a)));
    area.value = areas.includes(was) ? was : "";
    say([total > items.length ? `Showing ${items.length} of ${total}.` : "", l.enough ? "" : `Only ${l.answered} of ${l.relays} relays answered: claims wait until more are up.`].filter(Boolean).join(" "));
    draw();
  }

  /** One change on the keeper, then the list again. */
  async function change(content: Record<string, unknown>, done: string) {
    const r = await agents.backlog?.(content);
    if (!r?.ok) return say(r?.why || "No computer answered."), false;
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
      const holdId = String(hold?.content.hold ?? "");
      if (!hold?.ok || !/^[0-9a-f]{64}$/.test(holdId)) return (go.disabled = false), say(hold?.why || "It couldn't be held for the new session.");
      const r = await agents.startSession?.(best.pubkey, { kind: kind.value as "claude" | "codex", folder, text: startText(it, holdId), autonomy: "ask" });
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
    if (!items.length) out.push(make("p", "No items yet. Set who takes part, then add one below, or import the asks already written (nswp-agents backlog-import.mjs)."));
    for (const [name, list] of byArea(shown)) {
      const sec = make("section");
      sec.append(make("h3", `${name} · ${list.filter((i) => i.status !== "done").length} open`));
      for (const it of list) sec.append(itemRow(it));
      out.push(sec);
    }
    if (next) out.push(button("Load more",()=>load(next)));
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

  // ---- Who takes part: the roster, signed by the visitor ----
  const roster = dialog.querySelector<HTMLDetailsElement>("#backlog-roster")!;
  function drawRoster() {
    const box = roster.querySelector<HTMLDivElement>("div")!;
    const views = agents.computers().filter((v) => v.backlog?.bitRelayOnly);
    const out: HTMLElement[] = [];
    if (!views.length) {
      out.push(make("p", "No paired computer has reported a BitRelay-only backlog yet. Check your runner and refresh."));
      return box.replaceChildren(...out);
    }
    out.push(make("p", "The roster is public on BitRelay. Your selected computers and agents can read new task text. BitRelay can see item IDs and actions."));
    out.push(make("h3", "Computers that act for you"));
    for (const v of views) {
      const l = make("label");
      const c = make("input");
      c.type = "checkbox";
      c.name = "runner";
      c.value = v.host.pubkey;
      c.checked = !!v.backlog?.runner;
      l.append(c, ` ${v.host.name}${v.backlog?.runner ? " (a runner now)" : ""}`);
      out.push(l);
    }
    out.push(make("h3", "Agents that may take items"));
    const seen = new Set<string>();
    for (const v of views)
      for (const a of v.backlog?.agents ?? []) {
        if (seen.has(a.pubkey)) continue;
        seen.add(a.pubkey);
        const l = make("label");
        const c = make("input");
        c.type = "checkbox";
        c.name = "agent";
        c.value = a.pubkey;
        c.dataset.name = a.name;
        l.append(c, ` ${a.name} on ${v.host.name}`);
        out.push(l);
      }
    if (!seen.size) out.push(make("p", "No agent keys reported yet. An agent's mailbox makes its key on its first run."));

    const lease = make("select");
    lease.name = "lease";
    lease.setAttribute("aria-label", "Lease");
    lease.append(...[15, 30, 60, 120].map((m) => new Option(`A claim lasts ${m} minutes without a heartbeat`, String(m))));
    lease.value = "30";
    const claims = make("select");
    claims.name = "claims";
    claims.setAttribute("aria-label", "Items each agent may hold");
    claims.append(...[1, 2, 3].map((n) => new Option(n === 1 ? "One item at a time per agent" : `${n} items at a time per agent`, String(n))));
    const describe = ([tag, value, role, name]: string[]) => {
      if (tag === "p") {
        const computer = views.find(v => v.host.pubkey === value);
        const who = role === "agent" ? "Agent " + name : computer?.host.name ?? "Computer";
        return who + " · " + value;
      }
      if (tag === "lease") return "Claim duration · " + value + " minutes";
      if (tag === "claims") return "Claims per agent · " + value;
      if (tag === "settle") return "Claim wait · " + value + " seconds";
      if (tag === "relay") return "Backlog relay · " + value;
      if (tag === "decider") return "Deciding relay · " + value;
      return tag + " · " + value;
    };
    const preview = make("div");
    preview.setAttribute("role", "status");
    let revision = 0;
    const discard = () => { revision++; preview.replaceChildren(); };
    box.oninput = discard;
    roster.ontoggle = () => { if (!roster.open) discard(); };
    const save = button("Review roster", async () => {
      discard();
      const me = owner();
      if (!me || !canReviewRoster(me) || !agents.backlog)
        return void preview.append(make("p", "Sign in with an updated BitLogin to review your roster."));
      const runners = [...box.querySelectorAll<HTMLInputElement>("input[name=runner]:checked")].map(c => c.value);
      if (!runners.length) return void preview.append(make("p", "Choose at least one computer."));
      const chosen = [...box.querySelectorAll<HTMLInputElement>("input[name=agent]:checked")].map(c => ({ pubkey: c.value, name: c.dataset.name ?? "agent" }));
      const event = rosterTemplate({ runners, agents: chosen, relays: [BITRELAY], leaseMinutes: Number(lease.value), settleSeconds: 10, mostClaims: Number(claims.value) }, Date.now() / 1000);
      const current = sequence, version = revision;
      const active = () => dialog.open && roster.open && sequence === current && revision === version && owner() === me;
      const failure = (error: unknown) => {
        if (active()) preview.replaceChildren(make("p", error instanceof Error ? error.message : "Refresh to check the roster."));
      };
      save.disabled = true;
      preview.append(make("p", "Checking BitRelay…"));
      try {
        const previous = await readRoster(me);
        if (!active()) return;
        if (previous && previous.tags.some(t => (t[0] === "relay" || t[0] === "decider") && t[1] !== BITRELAY))
          throw Error("This roster uses another relay. This BitRelay-only review cannot replace it.");
        const changed = (a: string[][], b: string[][]) => a.slice(3).filter(tag => !b.some(other => JSON.stringify(other) === JSON.stringify(tag)));
        const removed = changed(previous?.tags ?? [], event.tags);
        const added = changed(event.tags, previous?.tags ?? []);
        if (!removed.length && !added.length) return void preview.replaceChildren(make("p", "No roster changes."));
        const approve = button("Review and sign in BitLogin", async () => {
          if (!active() || approve.disabled) return;
          approve.disabled = save.disabled = true;
          approve.textContent = "Waiting for confirmation…";
          try {
            await saveRoster({ op: "roster", owner: me, event }, previous, reviewRoster,
              async signed => !!(await agents.backlog?.({ op: "roster", event: signed }, runners[0]))?.ok, active);
            if (active()) {
              say("");
              preview.replaceChildren(make("p", "Roster verified on BitRelay. Refresh to load your backlog."));
            }
          } catch (err) { failure(err); }
          finally { save.disabled = false; }
        });
        preview.replaceChildren(make("strong", previous ? "This replaces your entire roster." : "Create your first roster"),
          ...removed.map(t => make("p", "Remove · " + describe(t))),
          ...added.map(t => make("p", "Add · " + describe(t))), approve);
      } catch (err) { failure(err); }
      finally { save.disabled = false; }
    });
    out.push(lease, claims, save, preview);
    box.replaceChildren(...out);
  }

  return {
    reset() {
      sequence++;
      dialog.close();
      items = [];
      total = 0;
      next = undefined;
      form.reset();
      area.replaceChildren();
      state.selectedIndex = 0;
      roster.querySelector("div")!.replaceChildren();
      body.replaceChildren();
      say("");
    },
    open() {
      say("");
      dialog.showModal();
      void load();
    },
  };
}

/** Read one item from a keeper's answer (for tests and callers that ask for one). */
export const itemOf = (c: Record<string, unknown>): BacklogItem | null => (c.ok === true ? readItem(c.item) : null);
