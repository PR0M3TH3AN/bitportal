/**
 * Hardware and jobs (nswp-agents D346): what each of the visitor's computers has, their named jobs, and a new session,
 * each placed on the computer best suited (`rank` in agent-compute.ts). And an agent's request, shown under its reply.
 *
 * Nothing runs or starts on an agent's word. A job, a new session or a summary of their computers goes only on the
 * visitor's press here, sealed with their key; what an agent's request line says is shown as the agent's.
 */
import { machineLine, machinesSummary, rank, runReport, runWords, type Candidate, type ComputeRequest, type Needs, type RunView } from "../shared/agent-compute.js";
import type { Agents, HostView } from "../shared/agents.js";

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

/** The visitor's computers as the choice sees them. */
export function candidates(views: readonly HostView[]): Candidate[] {
  return views.map((v) => ({ pubkey: v.host.pubkey, name: v.host.name, resources: v.resources ?? null, heardAt: v.resourcesAt ?? 0, online: !v.trouble && !v.silent, jobs: v.jobs ?? undefined }));
}

/** The best computer for this, by name and why; or why there is none. */
export function placeFor(agents: Agents, needs: Needs, job?: string, host?: string): { pubkey: string; name: string; why: string } | { none: string } {
  const { choices, not } = rank(candidates(agents.computers()).filter(v=>!host || v.pubkey === host), needs, Date.now(), job);
  if (choices[0]) return choices[0];
  return { none: not.length ? not.map((n) => `${n.name}: ${n.why}`).join("; ") : "No computers are paired yet." };
}

/** The dialog: each computer, its jobs and runs, and a new session on the best one. */
export function hardware(agents: Agents, root: Document | ShadowRoot = document) {
  const dialog = root.getElementById("compute") as HTMLDialogElement;
  const body = dialog.querySelector<HTMLDivElement>("#compute-body")!;
  const status = dialog.querySelector<HTMLParagraphElement>("#compute-status")!;
  let shown = "";
  const say = (t: string) => (status.textContent = t);

  async function runJob(job: string, needs: Needs) {
    const best = placeFor(agents, needs, job);
    if ("none" in best) return say(`No computer can run ${job} now. ${best.none}`);
    say(`Starting ${job} on ${best.name} (${best.why})…`);
    const r = await agents.run?.(best.pubkey, job);
    say(r?.ok ? `${job} is running on ${best.name}.` : `${job} didn't start on ${best.name}: ${r?.said ?? "this page can't run jobs"}`);
  }

  function draw() {
    if (!dialog.open) return;
    const views = agents.computers();
    const sig = JSON.stringify(views.map((v) => [v.host.pubkey, v.resources, v.jobs, v.noCompute, v.trouble, v.silent, agents.runs?.(v.host.pubkey)]));
    if (sig === shown) return;
    shown = sig;
    const out: HTMLElement[] = [];
    if (!views.length) out.push(make("p", "No computers are paired yet. Add one from Computers."));
    // Named jobs across computers: one row each, run on the best computer that has it.
    const jobs = new Map<string, { needs: Needs; label: string; on: string[] }>();
    for (const v of views) for (const j of v.jobs ?? []) {
      const row = jobs.get(j.name) ?? { needs: j.needs, label: j.label, on: [] };
      row.on.push(v.host.name);
      jobs.set(j.name, row);
    }
    if (jobs.size) {
      const sec = make("section", "", "compute-jobs");
      sec.append(make("h3", "Named jobs"));
      for (const [name, j] of jobs) {
        const best = placeFor(agents, j.needs, name);
        const row = make("div", "", "compute-row");
        const words = make("span", `${j.label || name} · `);
        words.append(make("small", "none" in best ? `can't run now: ${best.none}` : `best on ${best.name}: ${best.why}`));
        const go = button("Run", () => runJob(name, j.needs));
        go.disabled = "none" in best;
        row.append(words, go);
        sec.append(row);
      }
      out.push(sec);
    }
    for (const v of views) {
      const sec = make("section", "", "compute-machine");
      sec.append(make("h3", v.host.name + (v.trouble || v.silent ? " · off" : "")));
      if (v.noCompute) sec.append(make("p", "Its host is older than hardware and jobs. Update BitAgents (or nswp-agents) on that computer."));
      else {
        sec.append(make("p", machineLine(v.host.name, v.resources ?? null).replace(/^[^:]+: /, "")));
        const r = v.resources;
        if (r) {
          const tools = Object.entries(r.tools).map(([k, x]) => `${k} ${x}`).join(" · ");
          if (tools) sec.append(make("small", tools));
          if (r.running.jobs || r.running.turns) sec.append(make("small", ` · running ${r.running.jobs} jobs, ${r.running.turns} sessions`));
        }
        if (v.jobs && !v.jobs.length) sec.append(make("p", "No named jobs here yet. They go in this computer's host.json (jobs)."));
      }
      for (const run of agents.runs?.(v.host.pubkey) ?? []) sec.append(runBox(agents, v.host.pubkey, v.host.name, run));
      out.push(sec);
    }
    out.push(newSession(agents, say));
    body.replaceChildren(...out);
  }

  agents.onChange(draw);
  dialog.querySelector<HTMLButtonElement>("#compute-refresh")!.onclick = () => {
    say("Asking each computer…");
    void agents.refreshCompute?.().then(() => say(""));
  };
  return {
    open() {
      shown = "";
      say("");
      dialog.showModal();
      draw();
      void agents.refreshCompute?.();
    },
  };
}

/** A run's state, what it printed lately, and Stop while it runs. */
function runBox(agents: Agents, host: string, computer: string, run: RunView): HTMLElement {
  const box = make("details", "", "compute-run");
  box.append(make("summary", runWords(run, computer)));
  if (run.tail) box.append(make("pre", run.tail));
  if (run.state === "running") box.append(button("Stop", () => void agents.cancel?.(host, run.run)));
  return box;
}

/** A new Claude or Codex session in a repository, on the best computer that has it. */
function newSession(agents: Agents, say: (t: string) => void): HTMLElement {
  const sec = make("section", "", "compute-new");
  sec.append(make("h3", "New session on the best computer"));
  const kind = make("select");
  kind.append(new Option("Claude Code", "claude"), new Option("Codex", "codex"));
  kind.setAttribute("aria-label", "Agent");
  const repos = make("select");
  repos.setAttribute("aria-label", "Repository");
  const names = new Set<string>();
  for (const v of agents.computers()) for (const r of v.resources?.repos ?? []) names.add(r.name);
  repos.append(...[...names].sort().map((n) => new Option(n, n)));
  const gpu = make("input");
  gpu.type = "checkbox";
  const gpuLabel = make("label");
  gpuLabel.append(gpu, " Needs a graphics card");
  const level = make("select");
  level.setAttribute("aria-label", "How far it goes on its own");
  level.append(new Option("Asks before acting", "ask"), new Option("Edits files on its own", "edits"));
  const text = make("textarea");
  text.rows = 3;
  text.placeholder = "First message";
  text.setAttribute("aria-label", "First message");
  const where = make("small");
  const choose = () => {
    const best = placeFor(agents, { repo: repos.value, ...(gpu.checked ? { gpu: true } : {}) });
    where.textContent = "none" in best ? `No computer can take it now. ${best.none}` : `It would start on ${best.name}: ${best.why}. In its own worktree.`;
    return best;
  };
  repos.onchange = gpu.onchange = () => void choose();
  choose();
  const go = button("Start", async () => {
    const best = choose();
    if ("none" in best || !text.value.trim()) return say(!text.value.trim() ? "Write its first message first." : "No computer can take it now.");
    const view = agents.computers().find((v) => v.host.pubkey === best.pubkey);
    const folder = view?.resources?.repos.find((r) => r.name === repos.value)?.folder;
    if (!folder) return say(`${repos.value} isn't on ${best.name} any more. Refresh.`);
    go.disabled = true;
    say(`Starting it on ${best.name}…`);
    const r = await agents.startSession?.(best.pubkey, { kind: kind.value as "claude" | "codex", folder, text: text.value.trim(), autonomy: level.value as "ask" | "edits" });
    go.disabled = false;
    if (r?.ok) text.value = "";
    say(r?.ok ? `Started on ${best.name}. It shows in your threads once its first turn is listed.` : `It didn't start on ${best.name}: ${r?.why || "no answer in time"}`);
  });
  if (!names.size) sec.append(make("p", "No repositories reported yet."));
  else sec.append(kind, repos, gpuLabel, level, text, where, go);
  return sec;
}

/**
 * Under an agent's reply: its request, the computer it would use, and Approve. The caller keeps the element by the line
 * it came from, so a redraw shows the same one, as its run goes on.
 */
export function requestBox(agents: Agents, o: { host: string; session: string; request: ComputeRequest; agent: string; canSend: () => boolean }): HTMLElement {
  const q = o.request;
  const box = make("div", "", "agent-request");
  const head = make("b", `${o.agent} asks`);
  const what = q.kind === "run" ? `to run ${q.job}` : q.kind === "start" ? `for a new ${q.agent === "codex" ? "Codex" : "Claude Code"} session in ${q.repo}: “${q.text.slice(0, 300)}${q.text.length > 300 ? "…" : ""}”` : "for a summary of your computers";
  const ask = make("p", `${what}${q.why ? `. Its reason: ${q.why}` : ""}`);
  const needs: Needs = q.kind === "run" || q.kind === "start" ? q.needs : {};
  let said = "";
  let result: { v: RunView; computer: string } | null = null;
  let busy = false;
  const show = (...more: HTMLElement[]) => box.replaceChildren(head, ask, ...more);
  const finish = (t: string) => ((said = t), (busy = false), render());
  function render() {
    if (result && !said) {
      const r = result;
      const back = button("Send the result to this agent", async () => {
        back.disabled = true;
        const sent = await agents.send(o.host, o.session, runReport(r.computer, r.v));
        finish(sent.ok ? `${runWords(r.v, r.computer)}. You sent it the result.` : `${runWords(r.v, r.computer)}. Not sent: ${sent.said}`);
      });
      return show(make("small", runWords(r.v, r.computer)), ...(r.v.tail ? [make("pre", r.v.tail.trim().split("\n").slice(-12).join("\n"))] : []), back);
    }
    if (said || busy) return show(make("small", said || "Sending…"));
    const best = q.kind === "machines" ? null : placeFor(agents, needs, q.kind === "run" ? q.job : undefined);
    const where = best ? [make("small", "none" in best ? `No computer can take it now. ${best.none}` : `It would go to ${best.name}: ${best.why}.`)] : [];
    const approve = button(q.kind === "machines" ? "Send the summary" : "Approve", () => act(best));
    approve.disabled = !!best && "none" in best;
    show(...where, approve, button("Dismiss", () => finish("You dismissed it.")));
  }
  async function act(best: ReturnType<typeof placeFor> | null) {
    busy = true;
    render();
    if (q.kind === "machines") {
      if (!o.canSend()) return finish("This thread can't take a message now. Nothing was sent.");
      const r = await agents.send(o.host, o.session, machinesSummary(candidates(agents.computers())));
      return finish(r.ok ? "You sent it a summary of your computers." : `Not sent: ${r.said}`);
    }
    if (!best || "none" in best) return finish("No computer could take it. Nothing was started.");
    if (q.kind === "run") {
      const r = await agents.run?.(best.pubkey, q.job, (v) => {
        if (v.state === "running") return;
        result = { v, computer: best.name };
        said = "";
        busy = false;
        render();
      });
      if (!r?.ok) return finish(`It didn't start on ${best.name}: ${r?.said ?? "this page can't run jobs"}`);
      if (!result) said = `You approved it: ${q.job} is running on ${best.name}. Its result shows here.`;
      busy = false;
      return render();
    }
    const view = agents.computers().find((v) => v.host.pubkey === best.pubkey);
    const folder = view?.resources?.repos.find((r) => r.name === q.repo)?.folder;
    if (!folder) return finish(`${q.repo} isn't on ${best.name}. Nothing was started.`);
    const r = await agents.startSession?.(best.pubkey, { kind: q.agent, folder, text: q.text, autonomy: "ask" });
    finish(r?.ok ? `You approved it: a new session started on ${best.name}, asking before it acts.` : `It didn't start on ${best.name}: ${r?.why || "no answer in time"}`);
  }
  render();
  return box;
}
