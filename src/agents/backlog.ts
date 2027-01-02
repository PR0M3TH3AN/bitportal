/**
 * Backlog (nswp-agents D348): the shared backlog, by area and status, through any computer the roster names a runner.
 * The visitor sets the roster here (which computers act for them, which agents may claim, the relays), signed by them. The visitor adds
 * items, marks them ready or done, releases a claim, and starts a session on the best computer with an item handed to it.
 * Every change is their press: nothing here acts on an item's words or an agent's proposal by itself.
 */
import { STATUSES, byArea, holderWords, readItem, readList, BITRELAY, rosterTemplate, startText, type BacklogItem } from "../shared/agent-backlog.js";
import type { Agents } from "../shared/agents.js";
import { publishRoster, readRoster, saveRoster } from "../shared/agent-roster.js";
import { quietVault, canReviewRoster, reviewRoster } from "../shared/session.js";
import { placeFor } from "./compute.js";
import { sessionAccess } from "./session-access.js";
import { linkLabel, locator, taskLink, type TaskLink } from "../shared/agent-backlog.js";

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

export function backlogView(agents: Agents, owner: () => string | null, root: Document | ShadowRoot = document, navigate?: (link: TaskLink, draft?: string) => Promise<boolean>) {
  const dialog = root.getElementById("backlog") as HTMLDialogElement;
  const body = dialog.querySelector<HTMLDivElement>("#backlog-body")!;
  const status = dialog.querySelector<HTMLParagraphElement>("#backlog-status")!;
  const area = dialog.querySelector<HTMLSelectElement>("#backlog-area")!;
  const state = dialog.querySelector<HTMLSelectElement>("#backlog-state")!;
  const form = dialog.querySelector<HTMLFormElement>("#backlog-add")!;
  let source: TaskLink | undefined;
  const origin = make("div");
  form.prepend(origin);
  function setSource(link?: TaskLink) {
    source = link;
    origin.replaceChildren();
    if (link) origin.append(make("p", "From " + linkLabel(link) + ". The roster can read this reference. Message text stays in chat."),
      button("Remove link", () => setSource()));
  }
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
    const account = owner();
    const request = sequence;
    const r = await agents.backlog?.(content);
    if (account !== owner() || request !== sequence || !dialog.open) return false;
    if (!r?.ok) return say(r?.why || "No computer answered."), false;
    await load();
    if (account !== owner() || sequence !== request+1 || !dialog.open) return false;
    if (!status.textContent) say(done);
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
    repo.value = sorted.find((n) => n.toLowerCase() === (it.target?.repo || it.area).toLowerCase()) ?? sorted[0] ?? "";
    const computer = make("select");
    computer.setAttribute("aria-label", "Computer");
    computer.append(new Option("Best available", ""));
    for (const v of agents.computers()) computer.append(new Option(v.state?.host || v.host.name, v.host.pubkey));
    const where = make("small");
    const choose = () => {
      const best = placeFor(agents, { repo: repo.value }, undefined, computer.value);
      where.textContent = "none" in best ? `No computer can take it now. ${best.none}` : `It would start on ${best.name}: ${best.why}. It asks before it acts.`;
      return best;
    };
    computer.onchange = repo.onchange = () => void choose();
    choose();
    const go = button("Start", async () => {
      const best = choose();
      if ("none" in best) return;
      const folder = agents.computers().find((v) => v.host.pubkey === best.pubkey)?.resources?.repos.find((r) => r.name === repo.value)?.folder;
      if (!folder) return say(`${repo.value} isn't on ${best.name}. Refresh Hardware and jobs.`);
      const account = owner();
      const pairing = agents.computers().find(v=>v.host.pubkey===best.pubkey && v.host.owner===account)?.host.addedAt;
      const current = () => dialog.open && row.isConnected && account === owner() && pairing !== undefined &&
        agents.computers().some(v=>v.host.pubkey===best.pubkey && v.host.owner===account && v.host.addedAt===pairing);
      const provider = kind.value as "claude" | "codex";
      go.disabled = computer.disabled = repo.disabled = kind.disabled = true;
      const target = {provider, project:it.area, repo: repo.value, machine:best.name, computer:await locator(best.pubkey)};
      if (!current()) return;
      // Held for the new session first, so no agent takes it meanwhile; the hold's number goes in its first message.
      const hold = await agents.backlog?.({ op: "assign", id: it.id, expectReady:true, to: { target, session: `new ${provider} session`, machine: best.name } });
      const holdId = String(hold?.content.hold ?? "");
      if (!current()) return;
      if (!hold?.ok || !/^[0-9a-f]{64}$/.test(holdId)) {
        go.disabled = computer.disabled = repo.disabled = kind.disabled = false;
        return say(hold?.why || "Hold unconfirmed. Refresh before retrying.");
      }
      const r = await agents.startSession?.(best.pubkey, { kind: provider, folder, text: startText(it, holdId), autonomy: "ask" });
      if (!current()) return;
      if (!r?.ok) {
        // A timeout cannot prove the session failed. A blind release could undo a later assignment.
        return say(`Start unconfirmed on ${best.name}. ${r?.why || ""} Refresh and check the computer before releasing the hold.`);
      }
      const link = taskLink({...target,thread:r.content.session});
      const linked = link?.thread && await agents.backlog?.({op:"link", id:it.id, hold:holdId, target:link});
      if (!current()) return;
      await load();
      if (account === owner() && dialog.open) say(linked && linked.ok ? `Started on ${best.name}.` : "Started. The working thread link was not confirmed. Refresh before retrying.");
    });
    if (!sorted.length) box.append(make("small", "No repositories reported yet. Open Hardware and jobs first."));
    else box.append(kind, repo, computer, where, go);
    row.append(box);
  }

  function itemRow(it: BacklogItem): HTMLElement {
    const row = make("details", "", `backlog-item status-${it.status.replace(" ", "-")}`);
    const sum = make("summary");
    sum.append(make("span", it.title, "backlog-title"), make("small", ` · ${it.status} · P${it.priority}${it.claim ? ` · ${holderWords(it)}` : ""}${it.requester !== "owner" ? ` · proposed by ${it.requester.replace(/^agent /, "")}` : ""}`));
    row.append(sum);
    function reference(title:string, who:string, link?: TaskLink, container:HTMLElement = row) {
      const section = make("div","","backlog-reference");
      section.append(make("strong",title),make("span",[who,linkLabel(link)].filter(Boolean).join(" · ")));
      if (link?.thread && navigate) section.append(button(link.message ? "Open message" : "Open thread", async () => {
        if (await navigate(link)) dialog.close();
        else say("This exact thread is unavailable. Sync the paired computer or browse older threads first.");
      }));
      container.append(section);
    }
    reference("From", it.requester === "owner" ? "You" : it.requester, it.source);
    const assigned = it.claim?.holder === "owner" ? (it.target?.thread ? "Held for thread" : it.claim.session || "You") : it.claim?.holder;
    reference("Assigned to", assigned || "Unassigned", it.target);
    if (it.progress) row.append(make("p",it.progress));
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
    if (it.status === "proposed") acts.append(button("Mark ready", () => change({ op: "ready", id: it.id }, `"${it.title}" is ready for agents.`)));
    if (it.status === "ready") acts.append(button("Start a new thread", () => (acts.hidden = true, startOn(it, row))));
    if (it.status === "ready" && navigate) acts.append(button("Assign to a thread", () => {
      const box = make("div","","backlog-start");
      const threads = make("select");
      threads.setAttribute("aria-label","Working thread");
      const choices: {host:string; link:TaskLink; addedAt:number}[] = [];
      for (const v of agents.computers()) for (const s of v.state?.sessions ?? []) {
        if (!s.can.includes("send") || s.unavailable || v.trouble || v.silent || v.host.owner !== owner()) continue;
        const machine = v.state?.host || v.host.name;
        const link = taskLink({machine, thread:s.id, provider:s.kind, repo:s.folder.split(/[\\/]/).pop()});
        if (!link?.thread) continue;
        threads.append(new Option(`${machine} · ${s.kind} · ${link.repo || it.area} · ${s.title || s.id}`, String(choices.length)));
        choices.push({host:v.host.pubkey, link, addedAt:v.host.addedAt});
      }
      if (!choices.length) return say("No writable threads available. Sync your computers first.");
      const prepare = button("Hold and prepare draft", async () => {
        const choice = choices[threads.selectedIndex];
        if (!choice) return;
        const account = owner();
        prepare.disabled = threads.disabled = true;
        const target = {...choice.link,project:it.area,computer:await locator(choice.host)};
        const current = () => dialog.open && account === owner() && row.isConnected &&
          agents.computers().some(v=>v.host.owner===account && v.host.pubkey===choice.host && v.host.addedAt===choice.addedAt);
        if (!current()) return;
        const hold = await agents.backlog?.({op:"assign",id:it.id,expectReady:true,to:{target,session:target.thread,machine:target.machine}});
        if (!current()) return;
        const token = String(hold?.content.hold ?? "");
        if (!hold?.ok || !/^[a-f0-9]{64}$/.test(token)) return say(hold?.why || "Hold unconfirmed. Refresh before retrying.");
        if (await navigate(target,startText(it,token))) dialog.close();
        else say("Held, but the thread is unavailable or has a draft. Nothing sent. Refresh to review the hold.");
      });
      box.append(threads,prepare);
      acts.hidden = true;
      row.append(box);
    }));
    if (["claimed", "in progress", "review"].includes(it.status)) acts.append(button("Release", () => change({ op: "release", id: it.id }, `"${it.title}" is ready again.`)));
    if (it.status !== "done" && it.status !== "proposed") acts.append(button("Mark done", () => change({ op: "done", id: it.id }, `"${it.title}" is done.`)));
    if (it.status === "done") acts.append(button("Reopen", () => change({ op: "ready", id: it.id }, `"${it.title}" is ready again.`)));
    if (it.status === "proposed" || it.status === "done") {
      const rm = button("Remove", () => {
        if (rm.dataset.sure !== "1") return (rm.dataset.sure = "1"), (rm.textContent = "Press again to remove");
        return change({ op: "remove", id: it.id }, `"${it.title}" was removed.`);
      });
      acts.append(rm);
    }
    const history = make("div");
    const show = button("Activity",async()=>{
      if (history.childElementCount) {
        history.hidden = !history.hidden;
        return;
      }
      const account = owner();
      show.disabled = true;
      const reply = await agents.backlog?.({op:"get",id:it.id});
      show.disabled = false;
      if (!dialog.open || !row.isConnected || owner() !== account) return;
      const latest = reply?.ok && itemOf(reply.content);
      if (!latest || latest.id !== it.id) return say("Could not load activity for this task.");
      if (!latest.history?.length) history.append(make("small","No activity recorded yet."));
      for (const event of (latest.history ?? []).slice().reverse()) {
        reference(new Date(event.at*1000).toLocaleString(), [event.who,event.what].filter(Boolean).join(" · "),event.target,history);
      }
    });
    row.append(acts,show,history);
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
      title, source: source && taskLink({...source,project:String(f.get("area") ?? "").trim()}),
      area: String(f.get("area") ?? "").trim() || "general",
      priority: Number(f.get("priority") ?? 2),
      body: String(f.get("body") ?? ""),
      checks: String(f.get("checks") ?? "").split("\n").map((s) => s.trim()).filter(Boolean),
      ...(f.get("ready") ? { status: "ready" } : {}),
    };
    if (await change({ op: "add", item }, `Added "${title}".`)) { form.reset(); setSource(); }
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
      l.append(c, ` ${v.host.name}${v.backlog?.runner ? " (acts for you now)" : ""}`);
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
    // Half the heartbeats of 30: BitRelay takes only so many records a day from a computer.
    lease.value = "60";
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
              async signed => {
                const vault = await quietVault(me);
                if (!vault) throw Error("Open BitLogin with the account that reviewed the roster.");
                try { return await publishRoster(signed, vault, active); }
                finally { vault.close(); }
              }, active);
            if (active()) {
              say("");
              preview.replaceChildren(make("p", "Roster verified on BitRelay. Your computers check for changes every five minutes. Refresh after they check in."));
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
    out.push(lease, claims, save, preview, sessionAccess(agents, owner, dialog));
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
      setSource();
      area.replaceChildren();
      state.selectedIndex = 0;
      roster.querySelector("div")!.replaceChildren();
      body.replaceChildren();
      say("");
    },
    fromMessage(link: TaskLink) {
      setSource(link);
      const areaInput = form.querySelector<HTMLInputElement>('[name="area"]')!;
      if (!areaInput.value && link.repo && /^[A-Za-z0-9][\w .+-]{0,39}$/.test(link.repo)) areaInput.value = link.repo;
      dialog.querySelector<HTMLDetailsElement>("#backlog-new")!.open = true;
      this.open();
      form.querySelector<HTMLInputElement>('[name="title"]')!.focus();
    },
    open() {
      say("");
      dialog.classList.remove("people-only");
      dialog.showModal();
      void load();
    },
    /** Who takes part, by itself: from the board, which has the requests. */
    people() {
      say("");
      dialog.classList.add("people-only");
      roster.open = true;
      dialog.showModal();
      void load();
    },
  };
}

/** Read one item from a keeper's answer (for tests and callers that ask for one). */
export const itemOf = (c: Record<string, unknown>): BacklogItem | null => (c.ok === true ? readItem(c.item) : null);
