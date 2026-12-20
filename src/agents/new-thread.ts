import { firstMessage, modelName, type Continuation } from "./continuation.js";
import type { Agents, HostAnswer, HostView } from "../shared/agents.js";
import { AGENTS_MOST_TEXT, isSessionId } from "../shared/agents-format.js";
import { RESOURCES_FRESH_MS } from "../shared/agent-compute.js";

type Choice = [value: string, label: string];
type Provider = "codex" | "claude";
type Permission = "plan" | "ask" | "edits";
const providers: Choice[] = [["codex", "Codex"], ["claude", "Claude Code"]];
const permissions = (kind: string): Choice[] => [
  ["ask", kind === "claude" ? "Ask before acting" : "Ask before untrusted commands"],
  ...(kind === "claude" ? [["plan", "Plan only"] as Choice] : []),
  ["edits", kind === "claude" ? "Allow file edits" : "Ask when Codex requests approval"],
];

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", part = "") {
  const el = document.createElement(tag);
  if (part) el.className = "new-thread-" + part;
  if (text) el.textContent = text;
  return el;
}

function button(label: string, part: string) {
  const el = element("button", label, part);
  el.type = "button";
  return el;
}

function field(part: string, title: string, control: HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement) {
  const label = element("label", title, part);
  control.id = "new-thread-" + part;
  label.htmlFor = control.id;
  label.append(control);
  return label;
}

// Leave a native picker alone while routine thread updates arrive.
function choices(input: HTMLSelectElement, rows: Choice[], selected: string) {
  if (input.options.length !== rows.length || rows.some(([value, text], i) =>
    input.options[i]?.value !== value || input.options[i]?.textContent !== text)) {
    input.replaceChildren(...rows.map(([value, text]) => {
      const el = element("option", text);
      el.value = value;
      return el;
    }));
  }
  if (input.value !== selected) input.value = selected;
}

function projects(view?: HostView): Choice[] {
  const byPath = new Map<string, string>();
  for (const { name, folder } of view?.resources?.projects ?? view?.resources?.repos ?? []) {
    if (folder && folder.trim() === folder && !/[\u0000-\u001f\u007f]/.test(folder)) byPath.set(folder, name);
  }
  const rows = [...byPath];
  return rows.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))
    .map(([folder, name]) => [folder, rows.some(([other, n]) => other !== folder && n === name) ? name + " · " + folder : name]);
}

function unavailable(v: HostView, now: number) {
  if (v.trouble) return v.trouble;
  if (v.silent) return "This computer hasn't answered. Check its runner and refresh.";
  if (v.outdated || v.noCompute) return "Update the runner on this computer to list projects.";
  if (!v.resources) return "Waiting for this computer’s projects…";
  if (!v.resourcesAt || v.resourcesAt > now || now - v.resourcesAt > RESOURCES_FRESH_MS)
    return "The project list is out of date. Refresh before starting.";
  if (v.resources.running.turns >= v.resources.most.turns) return "This computer is at its thread limit. Refresh after a turn finishes.";
  return "";
}

/** No launch on mount, Return, or a changing computer list. Only a press of Start can submit. */
export function newThread(agents: Agents, dialog: HTMLDialogElement, opened: (host: string, id: string, source?: Continuation) => void) {
  const head = element("div", "", "head");
  const title = element("h2", "New thread");
  title.id = "new-thread-title";
  dialog.setAttribute("aria-labelledby", title.id);
  const close = button("Cancel", "close");
  head.append(title, close);
  const fields = element("div", "", "fields");
  const computer = element("select"), provider = element("select"), project = element("select"), permission = element("select");
  const model = element("select");
  const custom = element("input");
  custom.autocomplete = "off";
  custom.spellcheck = false;
  custom.placeholder = "Exact model ID";
  custom.maxLength = 80;
  const customField = field("custom-model", "Model ID", custom);
  const summary = element("p", "", "summary");
  const context = element("textarea");
  context.maxLength = 4500;
  const review = field("context", "Review text to copy", context);
  const include = button("Add recent messages", "include");
  const search = element("input");
  search.type = "search";
  search.autocomplete = "off";
  search.placeholder = "Search by name or folder";
  const filter = field("search", "Find a project", search);
  const destination = field("project", "Project", project);
  const path = element("small", "", "path");
  destination.append(path);
  fields.append(field("computer", "Computer", computer), field("provider", "Agent", provider),
    filter, destination, field("model", "Model", model), customField, field("permission", "Permissions", permission));
  const prompt = element("textarea");
  prompt.rows = 5;
  prompt.maxLength = AGENTS_MOST_TEXT;
  prompt.placeholder = "What would you like to work on?";
  const status = element("p", "", "status");
  status.setAttribute("role", "status");
  const reload = button("Refresh projects", "refresh");
  const start = button("Start", "start");
  const actions = element("div", "", "actions");
  actions.append(status, reload, start);
  dialog.replaceChildren(head, summary, fields, include, review, field("prompt", "First message", prompt), actions);
  let source: Continuation | undefined;
  let contextOpen = false;
  const modelId = () => model.value === "*" ? custom.value.trim() : model.value;

  let owner = "", preferred = "", host = "", folder = "", note = "";
  let pairedAt = 0, generation = 0, retry = false;
  let busy: "loading" | "starting" | null = null;
  let expiry: ReturnType<typeof setTimeout> | undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const selected = () => agents.computers().find(v => v.host.owner === owner &&
    v.host.pubkey === host && v.host.addedAt === pairedAt);

  function reset() {
    generation++;
    clearTimeout(expiry);
    clearTimeout(timeout);
    owner = preferred = host = folder = note = "";
    source = undefined;
    contextOpen = false;
    custom.value = model.value = context.value = summary.textContent = "";
    title.textContent = "New thread";
    pairedAt = 0;
    busy = null;
    retry = false;
    status.textContent = path.textContent = prompt.value = search.value = "";
    computer.replaceChildren();
    project.replaceChildren();
    if (dialog.open) dialog.close();
  }

  function refresh() {
    if (!dialog.open) return;
    clearTimeout(expiry);
    if (source && !source.current()) return reset();
    const views = agents.computers();
    if (!owner && views.length) owner = views[0]!.host.owner;
    const v = selected();
    if (views.some(w => w.host.owner !== owner) || (owner && !views.length) || (host && !v)) return reset();
    const names = views.map(w => w.host.name || w.state?.host || "Computer");
    const hosts: Choice[] = views.map((w, i) => [w.host.pubkey,
      names.indexOf(names[i]!) !== names.lastIndexOf(names[i]!) ? names[i] + " · " + w.host.pubkey.slice(-8) : names[i]!]);
    hosts.sort(([a], [b]) => Number(b === preferred) - Number(a === preferred));
    choices(computer, [["", "Choose a computer"], ...hosts], host);
    const known = new Set<string>();
    for (const s of v?.state?.sessions ?? []) {
      if (s.kind !== provider.value) continue;
      const info = agents.detail?.(host,s.id);
      for (const name of [info?.model,...(info?.models ?? [])]) if (name && modelName(name)) known.add(name);
    }
    const seen: Choice[] = [...known].sort().map(name=>[name,name + " · recent"]);
    // A recent model can disappear during sync. Keep the choice visible and
    // block Start until the user explicitly picks a replacement.
    if (model.value && model.value !== "*" && !known.has(model.value))
      seen.push([model.value, model.value + " · unavailable"]);
    choices(model,[["","Provider default"],...seen,["*","Other model ID…"]],model.value);
    model.disabled = !!busy || !v;
    customField.hidden = model.value !== "*";
    custom.disabled = !!busy || customField.hidden;
    include.hidden = summary.hidden = !source;
    include.disabled = !!busy;
    include.textContent = contextOpen ? "Remove context" : "Add recent messages";
    review.hidden = !source || !contextOpen;
    context.disabled = !!busy || review.hidden;
    const available = projects(v);
    filter.hidden = available.length <= 12;
    if (filter.hidden) search.value = "";
    search.disabled = !!busy;
    const term = search.value.trim().toLowerCase();
    const repos = available.filter(([path, title]) => !term || (title + " " + path).toLowerCase().includes(term));
    search.placeholder = "Search " + available.length + " projects";
    if (!busy && v?.resources && folder && !repos.some(([id]) => id === folder)) {
      folder = "";
      note = "That folder is no longer available. Choose a project again.";
    }
    if (!busy && (v?.resources || !folder)) choices(project, [["", "Choose a project"], ...repos], folder);
    path.textContent = folder;
    path.hidden = !folder;
    const now = Date.now();
    const until = (v?.resourcesAt ?? 0) + RESOURCES_FRESH_MS - now;
    if (until >= 0 && until <= RESOURCES_FRESH_MS) expiry = setTimeout(refresh, until + 1);
    const issue = !views.length ? "Pair a computer to start a thread." :
      !agents.startSession ? "This client can’t start threads. Update Agents." :
      !v ? "Choose the computer that will run this thread." :
      unavailable(v, now) || (!repos.length && term ? "No matching projects. Try another name." : !repos.length ? "This computer has no projects available. Check its allowed folders." : "");
    const valid = providers.some(([k]) => provider.value === k) && permissions(provider.value).some(([p]) => permission.value === p);
    const missing = !folder ? "Choose a project." : !valid ? "Choose an agent and permissions." :
      (model.value === "*" && !modelName(modelId())) ? "Enter a valid model ID from this provider." :
      (model.value && model.value !== "*" && !known.has(model.value)) ? "Select an available model." :
      !prompt.value.trim() ? "Write a first message." :
      firstMessage(prompt.value,context.value).length > AGENTS_MOST_TEXT ? "Shorten the first message or context." : "";
    computer.disabled = !!busy || !views.length;
    project.disabled = !!busy || !v || !repos.length;
    permission.disabled = provider.disabled = !!busy;
    prompt.disabled = !owner || busy === "starting";
    reload.hidden = !agents.refreshCompute || !v;
    reload.disabled = !!busy || !v;
    start.disabled = !!busy || !!issue || !!missing;
    close.textContent = busy === "starting" ? "Close" : "Cancel";
    start.textContent = busy === "starting" ? "Starting…" : retry ? "Retry start" : source ? "Start continuation" : "Start";
    const message = busy === "starting" ? "Starting on " + computer.selectedOptions[0]!.textContent + "… Closing won’t cancel it." :
      busy === "loading" ? "Refreshing projects…" : note || issue || missing || (modelId() ? "The provider checks the model at launch. Rates may differ." : "Starts in a new worktree from the latest local commit.");
    if (status.textContent !== message) status.textContent = message;
  }

  function changed() {
    note = "";
    retry = false;
    refresh();
  }
  search.oninput = () => {
    folder = "";
    changed();
  };
  computer.onchange = () => {
    if (busy) return;
    host = computer.value;
    model.value = custom.value = "";
    search.value = "";
    pairedAt = agents.computers().find(v => v.host.owner === owner && v.host.pubkey === host)?.host.addedAt ?? 0;
    folder = "";
    permission.value = "ask";
    changed();
  };
  include.onclick = () => {
    if (!source || busy || !source.current()) return;
    context.value = contextOpen ? "" : source.context();
    contextOpen = !!context.value;
    note = contextOpen || include.textContent === "Remove context" ? "" : "No recent text fits. Write a summary instead.";
    refresh();
    if (contextOpen) context.focus();
  };
  context.oninput = custom.oninput = changed;
  model.onchange = () => { custom.value = ""; changed(); };
  provider.onchange = () => {
    model.value = custom.value = "";
    choices(permission, permissions(provider.value), "ask");
    changed();
  };
  project.onchange = () => { folder = project.value; changed(); };
  permission.onchange = prompt.oninput = changed;
  close.onclick = reset;
  dialog.addEventListener("close", () => { if (!dialog.open) reset(); });

  function finish(token: number, message: string, again = false) {
    if (generation !== token || !dialog.open) return;
    if (!selected()) return reset();
    clearTimeout(timeout);
    generation++;
    busy = null;
    note = message;
    retry = again;
    refresh();
  }

  reload.onclick = async () => {
    if (busy || !dialog.open || !selected() || !agents.refreshCompute) return;
    busy = "loading";
    const token = ++generation;
    const before = selected()?.resourcesAt;
    refresh();
    if (generation !== token) return;
    const failed = "No fresh project list received. Check the runner and refresh again.";
    timeout = setTimeout(() => finish(token, failed), 20_000);
    try {
      await agents.refreshCompute(host);
      finish(token, before === selected()?.resourcesAt ? failed : "");
    } catch { finish(token, failed); }
  };

  start.onclick = async () => {
    if (!dialog.open || busy) return;
    refresh(); // Recheck live pairing, availability and exact folder immediately before dispatch.
    if (!dialog.open || start.disabled || !agents.startSession) return;
    const target = host;
    const kind = provider.value as Provider;
    const autonomy = permission.value as Permission;
    const request = { kind, folder, autonomy, text: firstMessage(prompt.value,context.value),
      ...(modelId() ? {model:modelId()} : {}) };
    const token = ++generation;
    busy = "starting";
    refresh();
    if (generation !== token) return;
    const uncertain = "Start unconfirmed. Check your threads before retrying to avoid a duplicate.";
    timeout = setTimeout(() => finish(token, uncertain, true), 45_000);
    let result: HostAnswer;
    try {
      result = await agents.startSession(target, request);
    } catch { return finish(token, uncertain, true); }
    if (generation !== token || !dialog.open) return;
    if (!selected()) return reset();
    if (!result.answered) return finish(token, result.why ? result.why + " Check your threads before retrying." : uncertain, true);
    if (!result.ok) return finish(token, result.why || "The runner declined to start this thread.", true);
    const { session, kind: actual } = result.content;
    if (!isSessionId(session) || (actual !== undefined && actual !== kind)) return finish(token, uncertain, true);
    const previous = source;
    reset();
    if (previous) opened(target, session, previous);
    else opened(target, session);
  };

  return {
    show(preferredHost: string, preferredKind: string, from?: Continuation) {
      if (dialog.open) return refresh();
      reset();
      preferred = preferredHost;
      source = from;
      if (from) {
        title.textContent = "Continue in…";
        summary.textContent = "From “" + from.title + "”. Starts a new thread. Only the text below goes with it. Files, permissions and unsent changes stay here.";
        prompt.value = from.draft;
      }
      choices(provider, providers, preferredKind === "claude" ? "claude" : "codex");
      choices(permission, permissions(provider.value), "ask");
      dialog.showModal();
      refresh();
      if (dialog.open && !computer.disabled) computer.focus();
    },
    refresh,
    reset,
  };
}
