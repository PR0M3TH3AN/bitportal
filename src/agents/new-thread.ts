import { firstMessage, modelName, type Continuation } from "./continuation.js";
import { COPIES_SHOWN, copiesLast, matching, NO_PROJECT, notAnswering, onlyOne, projects, SEARCH_FROM, usedLast, providers, permissions, recentModels, unavailable,
  type Choice, type Permission, type Provider } from "../shared/agents-launch-options.js";
import { beginnings, beginsFrom, efforts, lastFetched, leftBehind, startedFrom, type BeforeStart } from "../shared/agents-before-start.js";
import type { Agents, HostAnswer } from "../shared/agents.js";
import { AGENTS_MOST_TEXT, isSessionId } from "../shared/agents-format.js";
import { RESOURCES_FRESH_MS } from "../shared/agent-compute.js";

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

const drawn = new WeakMap<HTMLSelectElement, string>();
// Leave a native picker alone while routine thread updates arrive.
function choices(input: HTMLSelectElement, rows: Choice[], selected: string) {
  const now = JSON.stringify(rows);
  if (input.options.length !== rows.length || drawn.get(input) !== now) {
    drawn.set(input, now);
    const all: HTMLElement[] = [];
    let under: HTMLOptGroupElement | undefined;
    for (const [value, text, group] of rows) {
      const el = element("option", text);
      el.value = value;
      if (!group) { all.push(el); continue; }
      if (under?.label !== group) all.push(under = Object.assign(element("optgroup"), { label: group }));
      under.append(el);
    }
    input.replaceChildren(...all);
  }
  if (input.value !== selected) input.value = selected;
}

/** No launch on mount, Return, or a changing computer list. Only a press of Start can submit. */
export function newThread(agents: Agents, dialog: HTMLDialogElement, opened: (host: string, id: string, source?: Continuation, note?: string) => void) {
  const head = element("div", "", "head");
  const title = element("h2", "New thread");
  title.id = "new-thread-title";
  dialog.setAttribute("aria-labelledby", title.id);
  const close = button("Cancel", "close");
  head.append(title, close);
  const fields = element("div", "", "fields");
  const computer = element("select"), provider = element("select"), project = element("select"), permission = element("select");
  const model = element("select"), effort = element("select"), from = element("select");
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
  const begins = element("small", "", "begins");
  // Beside the search the project has half the width: what is said of it stands under both.
  const about = element("div", "", "about");
  about.append(path, begins);
  path.id = "new-thread-path";
  begins.id = "new-thread-begins";
  project.setAttribute("aria-describedby", path.id + " " + begins.id);
  const more = button("", "more-copies");
  const fromField = field("from", "Start from", from), left = element("p", "", "left");
  const effortField = field("effort", "Effort", effort);
  fields.append(field("computer", "Computer", computer), field("provider", "Agent", provider),
    filter, destination, about, more, fromField, left, field("model", "Model", model), effortField, customField, field("permission", "Permissions", permission));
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
  const words = field("prompt", "First message", prompt);
  /** What is continued goes with its text alone: that stands first there, in sight before anything can be sent. */
  const arrange = (continuing: boolean) => dialog.replaceChildren(head, summary,
    ...(continuing ? [words, include, review, fields] : [fields, include, review, words]), actions);
  arrange(false);
  let source: Continuation | undefined;
  let contextOpen = false;
  const modelId = () => model.value === "*" ? custom.value.trim() : model.value;

  let owner = "", preferred = "", host = "", folder = "", note = "";
  let pairedAt = 0, generation = 0, retry = false;
  /** The projects used last there, as they were when the computer was chosen or its list refreshed. */
  let first: string[] | null = null;
  /** The working copies used last there, kept the same way; and whether all of them are to show. */
  let copies: string[] | null = null, allCopies = false;
  /** They have typed in the search since a project was last chosen. */
  let typed = false;
  /** What the computer said of the project chosen: asked once for each, and only the newest answer counts. */
  let asked = "", before: BeforeStart | null = null, answeredAt = 0;
  /** What they chose to begin from in that folder; until then what stands there beforehand. */
  let picked: string | undefined;
  function look() {
    const wanted = host && folder && agents.beforeStart ? host + "/" + pairedAt + "/" + provider.value + "/" + folder : "";
    if (wanted === asked) return;
    asked = wanted;
    before = null;
    if (wanted) void agents.beforeStart!(host, folder, provider.value as Provider).then((said) => { if (asked === wanted && dialog.open) { before = said; answeredAt = Date.now() / 1000; refresh(); } }, () => {});
  }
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
    first = copies = null;
    typed = allCopies = contextOpen = false;
    custom.value = model.value = context.value = summary.textContent = "";
    title.textContent = "New thread";
    pairedAt = 0;
    busy = null;
    retry = false;
    status.textContent = path.textContent = prompt.value = search.value = "";
    computer.replaceChildren();
    project.replaceChildren();
    asked = "";
    before = null;
    picked = undefined;
    effort.replaceChildren();
    from.replaceChildren();
    begins.textContent = left.textContent = "";
    arrange(false);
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
    const names = views.map(w => w.host.name);
    const hosts: Choice[] = views.map((w, i) => [w.host.pubkey,
      (names.indexOf(names[i]!) !== names.lastIndexOf(names[i]!) ? names[i] + " · " + w.host.pubkey.slice(-8) : names[i]!) + notAnswering(w)]);
    // One that isn't answering never stands first, where another is awake.
    const asleep = (key: string) => views.some(w => w.host.pubkey === key && w.silent);
    hosts.sort(([a], [b]) => Number(asleep(a)) - Number(asleep(b)) || Number(b === preferred) - Number(a === preferred));
    choices(computer, [["", "Choose a computer"], ...hosts], host);
    const known = recentModels(agents, v, provider.value);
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
    first ??= usedLast(v);
    copies ??= copiesLast(v);
    const available = projects(v, first ?? [], copies ?? []), main = matching(available, "");
    filter.hidden = available.length < SEARCH_FROM;
    if (filter.hidden) search.value = "";
    search.disabled = !!busy;
    const term = search.value.trim();
    const repos = matching(available, term);
    // Headings only where there are two kinds of rows.
    const heads = { first: "Used last", rest: first?.length && !term ? "All others" : "Projects", copy: "Working copies" };
    const mixed = new Set(repos.map((p) => p.group)).size > 1;
    search.placeholder = "Search " + main.length + " projects";
    if (!busy && v?.resources && folder && !repos.some((p) => p.folder === folder)) {
      folder = "";
      note = "That folder is no longer available. Choose a project again.";
    }
    // What they typed leaves one: it is chosen, in sight and theirs to change. Only from their typing, never by itself.
    const one = typed && term && !folder && !busy ? onlyOne(repos, term) : undefined;
    if (one) typed = false, folder = one.folder;
    const under = repos.filter((p) => p.group === "copy"), hiding = new Set(allCopies ? [] : under.slice(COPIES_SHOWN).filter((p) => p.folder !== folder));
    more.hidden = !hiding.size;
    more.disabled = !!busy;
    more.textContent = "Show " + hiding.size + " more working " + (hiding.size === 1 ? "copy" : "copies");
    if (!busy && (v?.resources || !folder)) choices(project, [["", term && !repos.length ? NO_PROJECT : "Choose a project"], ...repos.filter((p) => !hiding.has(p)).map((p): Choice => mixed ? [p.folder, p.label, heads[p.group]] : [p.folder, p.label])], folder);
    path.textContent = folder;
    path.hidden = !folder;
    const now = Date.now();
    look();
    // Its rows say ages as they were when the computer answered: a list that is open isn't drawn anew for a minute gone by.
    const both = beginnings(before, answeredAt);
    fromField.hidden = !both.length;
    from.disabled = !!busy || fromField.hidden;
    choices(from, both.length ? both : [["", ""]], both.length ? picked ?? both[0]![0] : "");
    begins.textContent = from.value === "main" ? lastFetched(before, now / 1000) : beginsFrom(before, now / 1000);
    begins.hidden = !begins.textContent;
    about.hidden = path.hidden && begins.hidden;
    left.textContent = leftBehind(before, both.length > 0);
    left.hidden = !left.textContent;
    const levels = provider.value === "codex" ? efforts(before, modelId()) : [], level = levels.some(([e]) => e === effort.value) ? effort.value : "";
    effortField.hidden = !levels.length;
    effort.disabled = !!busy || effortField.hidden;
    choices(effort, levels.length ? levels : [["", ""]], level);
    const until = (v?.resourcesAt ?? 0) + RESOURCES_FRESH_MS - now;
    if (until >= 0 && until <= RESOURCES_FRESH_MS) expiry = setTimeout(refresh, until + 1);
    const issue = !views.length ? "Pair a computer to start a thread." :
      !agents.startSession ? "This client can’t start threads. Update BitAgents." :
      !v ? "Choose the computer that will run this thread." :
      unavailable(v, now) || (!repos.length && term ? NO_PROJECT + "." : !repos.length ? "This computer has no projects available. Check its allowed folders." : "");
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
      busy === "loading" ? "Refreshing projects…" : note || issue || missing || (modelId() ? "The provider checks the model at launch. Rates may differ." : from.value === "main" ? "Starts in a new worktree from the newest version, fetched when you press Start." : begins.textContent ? "Starts in a new worktree." : "Starts in a new worktree from the latest local commit.");
    if (status.textContent !== message) status.textContent = message;
  }

  function changed() {
    note = "";
    retry = false;
    refresh();
  }
  search.oninput = () => {
    folder = "";
    typed = true;
    allCopies = false;
    changed();
  };
  computer.onchange = () => {
    if (busy) return;
    host = computer.value;
    first = copies = null;
    model.value = custom.value = "";
    search.value = "";
    typed = allCopies = false;
    pairedAt = agents.computers().find(v => v.host.owner === owner && v.host.pubkey === host)?.host.addedAt ?? 0;
    folder = "";
    picked = undefined;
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
  more.onclick = () => { allCopies = true; refresh(); project.focus(); };
  project.onchange = () => { typed = false; folder = project.value; picked = undefined; changed(); };
  from.onchange = () => { picked = from.value; changed(); };
  permission.onchange = effort.onchange = prompt.oninput = changed;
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
    first = copies = null;
    const token = ++generation;
    const before = selected()?.resourcesAt;
    refresh();
    if (generation !== token) return;
    const failed = "No fresh project list received. Check that BitAgents is running there, then refresh again.";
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
      ...(modelId() ? {model:modelId()} : {}), ...(!effortField.hidden && effort.value ? {effort:effort.value} : {}), ...(!fromField.hidden && from.value === "main" ? {from:"main" as const} : {}) };
    const token = ++generation;
    busy = "starting";
    refresh();
    if (generation !== token) return;
    const uncertain = "Start unconfirmed. Check your threads before retrying to avoid a duplicate.";
    timeout = setTimeout(() => finish(token, uncertain, true), request.from ? 70_000 : 45_000);
    let result: HostAnswer;
    try {
      result = await agents.startSession(target, request);
    } catch { return finish(token, uncertain, true); }
    if (generation !== token || !dialog.open) return;
    if (!selected()) return reset();
    if (!result.answered) return finish(token, result.why ? result.why + " Check your threads before retrying." : uncertain, true);
    if (!result.ok) return finish(token, result.why || "The computer declined to start this thread.", true);
    const { session, kind: actual } = result.content;
    if (!isSessionId(session) || (actual !== undefined && actual !== kind)) return finish(token, uncertain, true);
    const previous = source, note = startedFrom(result.content);
    reset();
    if (note) opened(target, session, previous, note);
    else if (previous) opened(target, session, previous);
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
        arrange(true);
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
