/**
 * Backlog (nswp-agents D348): the shared backlog, by area and status, through any computer the roster names a runner.
 * The visitor sets the roster here (which computers act for them, which agents may claim, the relays), signed by them. The visitor adds
 * items, marks them ready or done, releases a claim, and starts a session on the best computer with an item handed to it.
 * Every change is their press: nothing here acts on an item's words or an agent's proposal by itself.
 *
 * Their own key (the owner's word of 2026-12-19): the asks already written down are imported as items they sign, sent
 * to the relays signed in as them, so their plan's allowance applies; and the export is kept as a private file on
 * Blossom under their key, every hour while this page is open and they're signed in, or when they press for it. Both ask
 * their sign-in address once for the backlog's kinds ("backlog" in session.ts), then sign without a window each time.
 */
import { BITRELAY, STATUSES, askTemplate, byArea, holderWords, planWords, readImportPlan, readItem, readList, relayWords, rosterRelays, rosterTemplate, startText, type BacklogItem, type ImportPlan } from "../shared/agent-backlog.js";
import { EXPORT_NOTE_D, dropExport, keepExport, readExportNote, restoreExport, type KeptExport } from "../shared/backlog-export.js";
import { fetchNewest, publishSigned } from "../shared/backlog-publish.js";
import type { Agents } from "../shared/agents.js";
import type { NostrEvent } from "@nswp/core";
import { askFor, asks, quietVault } from "../shared/session.js";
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

export function backlogView(agents: Agents, owner: () => string | null) {
  const dialog = document.getElementById("backlog") as HTMLDialogElement;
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
    if (!after) drawRoster(), drawImport(), drawExport();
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
    sum.append(make("span", it.title, "backlog-title"), make("small", ` · ${it.status}${it.state ? ` (was ${it.state})` : ""} · P${it.priority}${it.claim ? ` · ${holderWords(it)}` : ""}${it.requester !== "owner" ? ` · proposed by ${it.requester.replace(/^agent /, "")}` : ""}`));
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
    if (!items.length) out.push(make("p", "No items yet. Set who takes part, then add one below, or import the asks already written down."));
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
    const views = agents.computers().filter((v) => v.backlog);
    const out: HTMLElement[] = [];
    if (!views.length) {
      out.push(make("p", 'None of your computers takes part yet. Add "backlog": {} to a computer\'s host.json and restart its runner.'));
      return box.replaceChildren(...out);
    }
    out.push(make("p","The people and computers you choose can read item text. Relay filters can expose names, public keys, item IDs and actions."));
    out.push(make("h3", "Computers that act for you"));
    for (const v of views) {
      const l = make("label");
      const c = make("input");
      c.type = "checkbox";
      c.name = "runner";
      c.value = v.host.pubkey;
      c.checked = true;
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
    const relays = make("textarea");
    relays.name = "relays";
    relays.rows = 2;
    relays.value = "wss://relay.bitblocks.network";
    relays.setAttribute("aria-label", "Relays");
    const note = make("small", relayWords(1));
    relays.oninput = () => {
      const r = rosterRelays(relays.value);
      note.textContent = "why" in r ? r.why : relayWords(r.length);
    };
    const lease = make("select");
    lease.name = "lease";
    lease.setAttribute("aria-label", "Lease");
    lease.append(...[15, 30, 60, 120].map((m) => new Option(`A claim lasts ${m} minutes without a heartbeat`, String(m))));
    lease.value = "30";
    const claims = make("select");
    claims.name = "claims";
    claims.setAttribute("aria-label", "Items each agent may hold");
    claims.append(...[1, 2, 3].map((n) => new Option(n === 1 ? "One item at a time per agent" : `${n} items at a time per agent`, String(n))));
    const save = button("Sign and save the roster", async () => {
      const me = owner();
      const r = rosterRelays(relays.value);
      if ("why" in r) return say(r.why);
      const runners = [...box.querySelectorAll<HTMLInputElement>("input[name=runner]:checked")].map((c) => c.value);
      if (!me || !runners.length) return say(!me ? "Sign in first." : "Choose at least one computer.");
      const chosen = [...box.querySelectorAll<HTMLInputElement>("input[name=agent]:checked")].map((c) => ({ pubkey: c.value, name: c.dataset.name ?? "agent" }));
      save.disabled = true;
      try {
        if (!(await backlogAllowed())) return say("Your sign-in address needs to let BitPortal sign the backlog's events first. Nothing was saved.");
        const vault = await quietVault(me);
        if (!vault) return say("Your sign-in address isn't letting BitPortal sign for you just now.");
        const event = await vault.sign(rosterTemplate({ runners, agents: chosen, relays: r, leaseMinutes: Number(lease.value), settleSeconds: 10, mostClaims: Number(claims.value) }, Date.now() / 1000));
        const sent = await agents.backlog?.({ op: "roster", event });
        say(sent?.ok ? "The roster is saved on your relays. Those computers act for you, and those agents may take ready items." : `The roster wasn't saved: ${sent?.why || "no computer answered"}`);
        if (sent?.ok) void load();
      } catch {
        say("Your sign-in address wouldn't sign the roster. Nothing was saved.");
      } finally {
        save.disabled = false;
      }
    });
    out.push(make("h3", "Relays"), relays, note, lease, claims, save);
    box.replaceChildren(...out);
  }

  /** Their sign-in address lets BitPortal sign the backlog's kinds: asked once, in its own window, on their press. */
  async function backlogAllowed(): Promise<boolean> {
    if (asks().includes("backlog")) return true;
    return (await askFor("backlog")) === "allowed";
  }

  // ---- The asks already written down, imported signed with their own key ----
  const importer = dialog.querySelector<HTMLDetailsElement>("#backlog-import")!;
  let plan: ImportPlan | null = null;
  function drawImport() {
    const box = importer.querySelector<HTMLDivElement>("div")!;
    const out: HTMLElement[] = [make("p", "Each docs/backlog page and each open line of docs/TODO.md in your computers' repositories becomes a proposed item, with how it stood (done, in progress, on hold, asked or open). Nothing is ready until you mark it. You sign them, so they count against your own relay plan.")];
    const words = make("p");
    const count = button("Count them first", async () => {
      count.disabled = true;
      words.textContent = "Counting…";
      plan = await planAll();
      count.disabled = false;
      if (!plan) return void (words.textContent = lastWhy || "No computer answered.");
      words.textContent = `${planWords(plan)} From ${plan.repos.length} repositor${plan.repos.length === 1 ? "y" : "ies"}.`;
      go.hidden = !plan.total;
      go.textContent = `Import ${plan.total}, signed by you`;
    });
    const go = button("Import", () => importAll(words, go));
    go.hidden = true;
    out.push(count, words, go);
    box.replaceChildren(...out);
  }
  let lastWhy = "";
  async function planAll(): Promise<ImportPlan | null> {
    const first = await agents.backlog?.({ op: "import-plan" });
    const p = first?.ok ? readImportPlan(first.content) : null;
    if (!p) return (lastWhy = first?.why || "The answer couldn't be read."), null;
    for (let next = p.next, pages = 0; next !== null && pages < 60; pages++) {
      const more = await agents.backlog?.({ op: "import-plan", from: next });
      const m = more?.ok ? readImportPlan(more.content) : null;
      if (!m) return (lastWhy = more?.why || "A page of the count didn't come."), null;
      p.items.push(...m.items);
      next = m.next;
    }
    return p;
  }
  async function importAll(words: HTMLElement, go: HTMLButtonElement) {
    const me = owner();
    if (!me || !plan?.items.length) return;
    go.disabled = true;
    try {
      if (!(await backlogAllowed())) return void (words.textContent = "Your sign-in address needs to let BitPortal sign the backlog's events first. Nothing was imported.");
      const vault = await quietVault(me);
      if (!vault) return void (words.textContent = "Your sign-in address isn't letting BitPortal sign for you just now.");
      // Signed first, a few at a time: the sign-in address counts what it signs a minute, so a refusal waits and tries again.
      const signed: NostrEvent[] = [];
      const base = Math.floor(Date.now() / 1000) - plan.items.length;
      for (const [n, ask] of plan.items.entries()) {
        let e: NostrEvent | null = null;
        for (let tries = 0; !e && tries < 6; tries++) {
          try {
            e = await vault.sign(askTemplate(ask, plan.readers, base + n));
          } catch {
            words.textContent = `Signed ${signed.length} of ${plan.items.length}. Your sign-in address asked to slow down; going on in a moment…`;
            await new Promise((r) => setTimeout(r, 20_000));
          }
        }
        if (!e) return void (words.textContent = `Your sign-in address stopped signing after ${signed.length}. Nothing was sent; press Import again to try.`);
        signed.push(e);
        if (n % 20 === 0) words.textContent = `Signed ${signed.length} of ${plan.items.length}…`;
      }
      // Then to each of the roster's relays, signed in as them, BitRelay first.
      const relays = [...plan.relays].sort((a, b) => Number(b === BITRELAY) - Number(a === BITRELAY));
      const said: string[] = [];
      for (const url of relays) {
        const r = await publishSigned(url, signed, vault, { each: (done) => done % 20 === 0 && (words.textContent = `${new URL(url).host}: ${done} of ${signed.length} sent…`) });
        said.push(`${new URL(url).host} took ${r.took}${r.stopped ? ` and stopped: ${r.stopped}` : ""}`);
      }
      words.textContent = `${said.join(". ")}. They're proposed items now; mark the ones you want worked on ready.`;
      plan = null;
      go.hidden = true;
      await load();
    } finally {
      go.disabled = false;
    }
  }

  // ---- The export: a private file on Blossom, under their key ----
  const exporter = dialog.querySelector<HTMLDetailsElement>("#backlog-export")!;
  const exportWords = make("p");
  let kept: KeptExport[] = [];
  let exporting = false;
  function drawExport() {
    const box = exporter.querySelector<HTMLDivElement>("div")!;
    const now = button("Keep a copy now", () => exportNow(true));
    const get = button("Download the newest copy", () => downloadNewest());
    box.replaceChildren(make("p", "A copy of the whole backlog, sealed so only you can open it, kept on BitRelay's file host under your own account. It's kept every hour while this page is open and you're signed in, when something changed, with the last three copies kept."), now, get, exportWords);
  }
  async function noteFrom(relays: readonly string[], me: string): Promise<NostrEvent | null> {
    for (const url of [BITRELAY, ...relays.filter((u) => u !== BITRELAY)]) {
      const n = await fetchNewest(url, { kinds: [30078], authors: [me], "#d": [EXPORT_NOTE_D] });
      if (n) return n;
    }
    return null;
  }
  async function exportNow(pressed: boolean) {
    const me = owner();
    if (!me || exporting) return;
    if (!pressed && !asks().includes("backlog")) return; // the hourly copy never opens a window by itself
    exporting = true;
    try {
      if (pressed && !(await backlogAllowed())) return void (exportWords.textContent = "Your sign-in address needs to let BitPortal keep files for the backlog first.");
      const vault = await quietVault(me);
      if (!vault) return void (exportWords.textContent = "Your sign-in address isn't letting BitPortal sign for you just now.");
      const first = await agents.backlog?.({ op: "export", part: 0 });
      if (!first?.ok) return void (exportWords.textContent = `No copy kept: ${first?.why || "no computer answered"}.`);
      const c = first.content as { text?: unknown; parts?: unknown; token?: unknown; items?: unknown; relays?: unknown };
      let text = typeof c.text === "string" ? c.text : "";
      const parts = typeof c.parts === "number" ? Math.min(c.parts, 60) : 1;
      for (let part = 1; part < parts; part++) {
        const more = await agents.backlog?.({ op: "export", part, token: c.token });
        if (!more?.ok || typeof more.content.text !== "string") return void (exportWords.textContent = "No copy kept: a part of the export didn't come.");
        text += more.content.text;
      }
      const relays = (Array.isArray(c.relays) ? c.relays : []).filter((u): u is string => typeof u === "string" && u.startsWith("wss://"));
      kept = await readExportNote(await noteFrom(relays, me), vault);
      const r = await keepExport(text, typeof c.items === "number" ? c.items : 0, kept, vault);
      if (r.unchanged) return void (exportWords.textContent = `Nothing changed since the copy kept ${when(kept[0]!.at)}.`);
      let took = 0;
      for (const url of relays.length ? relays : [BITRELAY]) took += (await publishSigned(url, [r.note], vault)).took;
      if (!took) return void (exportWords.textContent = "The copy is on the file host, but no relay took the note that says where. It'll try again next hour.");
      kept = r.kept;
      for (const old of r.drop) await dropExport(old, vault).catch(() => false);
      exportWords.textContent = `A copy of ${kept[0]!.items} items was kept ${when(kept[0]!.at)}.`;
    } catch (err) {
      exportWords.textContent = `No copy kept: ${err instanceof Error ? err.message : "it didn't work"}.`;
    } finally {
      exporting = false;
    }
  }
  async function downloadNewest() {
    const me = owner();
    if (!me) return;
    const vault = await quietVault(me);
    if (!vault) return void (exportWords.textContent = "Your sign-in address isn't letting BitPortal open your files just now.");
    try {
      kept = await readExportNote(await noteFrom([], me), vault);
      if (!kept[0]) return void (exportWords.textContent = "No copy has been kept yet.");
      const text = await restoreExport(kept[0]);
      const a = make("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      a.download = `backlog-${new Date(kept[0].at * 1000).toISOString().slice(0, 16).replace(":", "")}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      exportWords.textContent = `The copy kept ${when(kept[0].at)} is downloaded.`;
    } catch (err) {
      exportWords.textContent = `It couldn't be opened: ${err instanceof Error ? err.message : "unknown"}.`;
    }
  }
  const when = (at: number): string => new Date(at * 1000).toLocaleString();
  // Every hour while this page is open: only when they've allowed the backlog's kinds before and are signed in.
  setInterval(() => void exportNow(false), 60 * 60 * 1000);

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
