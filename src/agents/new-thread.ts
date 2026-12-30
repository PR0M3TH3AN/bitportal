import { BOTH_EDITS, landWords } from "./land-words.js";
import { firstMessage, modelName, type Continuation } from "./continuation.js";
import { COPIES_SHOWN, copiesLast, matching, nameOf, NO_PROJECT, notAnswering, onlyOne, projects, PROJECTS_FIRST, SEARCH_FROM, usedAt, providers, permissions, recentModels, unavailable,
  type Choice, type Permission, type Provider } from "../shared/agents-launch-options.js";
import { beginnings, beginsFrom, efforts, lastFetched, leftBehind, startedFrom, type BeforeStart } from "../shared/agents-before-start.js";
import { awake, beforehand, chosenBefore, everywhere, keepChosen, lastAgent, lastAnywhere, noChatYet, STEADY_MS, OWN_COPY, ownChoice, startLine, type Place, type Used } from "../shared/agents-short-start.js";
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

/** The row of the project list that opens the search: never a folder's name, which begins at the root. */
const FIND = "?";
/** Where the words of a new thread are kept until it has started; those of "Continue in…" by the chat they come from. */
export const NEW_WORDS = "new/";
interface Words { get(key: string): string | undefined; set(key: string, text: string): void }
const inThisPage = (): Words => { const all = new Map<string, string>(); return { get: (key) => all.get(key), set: (key, text) => void all.set(key, text) }; };

/**
 * New thread, and "Continue in…": the project, the first message, one line that says the rest, and Start. "Change" opens
 * every choice in the line's place. What stands there beforehand is filled in once, and only while they have touched nothing.
 *
 * No launch on mount, Return, or a changing computer list. Only a press of Start can submit.
 */
export function newThread(agents: Agents, dialog: HTMLDialogElement, opened: (host: string, id: string, source?: Continuation, note?: string) => void, written: Words = inThisPage(), notices = new Map<string, string>()) {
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
  filter.hidden = true;
  const destination = field("project", "Project", project);
  const path = element("small", "", "path");
  const begins = element("small", "", "begins");
  const about = element("div", "", "about");
  about.append(path, begins);
  path.id = "new-thread-path";
  begins.id = "new-thread-begins";
  project.setAttribute("aria-describedby", path.id + " " + begins.id);
  const more = button("", "more-copies");
  const fromField = field("from", "Start from", from), left = element("p", "", "left");
  const effortField = field("effort", "Effort", effort);
  fields.append(field("computer", "Computer", computer), field("provider", "Agent", provider),
    fromField, field("model", "Model", model), effortField, customField, field("permission", "Permissions", permission));
  const prompt = element("textarea");
  prompt.rows = 5;
  prompt.maxLength = AGENTS_MOST_TEXT;
  prompt.placeholder = "What would you like to work on?";
  const status = element("p", "", "status");
  status.setAttribute("role", "status");
  const reload = button("Refresh projects", "refresh");
  const start = button("Start", "start");
  const place = element("div", "", "place");
  place.append(filter, destination, more, about);
  /** All that Start will do, always whole. What is missing stands beside Start. */
  const line = element("div", "", "line"), what = element("p", "", "what"), change = button("Change", "change");
  what.setAttribute("aria-live", "polite");
  line.append(what, change);
  const actions = element("div", "", "actions");
  actions.append(status, reload, start);
  const words = field("prompt", "", prompt); // named by its placeholder, a question of its own
  /** What is continued goes with its text alone: that stands first there, in sight before anything can be sent. */
  const arrange = (continuing: boolean) => dialog.replaceChildren(head, summary,
    ...(continuing ? [words, include, review, place] : [place, include, review, words]), line, left, fields, actions);
  arrange(false);
  let source: Continuation | undefined;
  let contextOpen = false;
  const modelId = () => model.value === "*" ? custom.value.trim() : model.value;

  let owner = "", preferred = "", host = "", folder = "", note = "";
  let pairedAt = 0, generation = 0, retry = false;
  /** All choices are in sight. */
  let open = false;
  /** The computer whose projects alone are listed, once they chose one; else those of all of them. */
  let only = "";
  /** They have begun to type or choose: from then on nothing is filled in for them. */
  let touched = false, settled = false;
  /** The one computer they are looking at, and the one that isn't answering, where another steps in for it. */
  let looking = "", instead = "";
  /** What Start would do as it last stood there, "" after a choice of their own; and when that changed by itself. */
  let stood = "", movedAt = 0;
  /** Words on their way in a start that isn't answered yet: they don't stand in a form opened meanwhile. */
  const going = new Map<string, string>();
  const baseKey = () => NEW_WORDS + (source ? source.host + "/" + source.id : "");
  const wordsKey = () => baseKey() + "/" + JSON.stringify([host, folder]);
  let showing = "", carry = false;
  // A deliberate project change can take freshly typed words along. A restored draft belongs to its project.
  function showWords() {
    const key = wordsKey();
    if (key === showing) return;
    const saved = written.get(key);
    if (!saved && carry && prompt.value && written.get(showing) === prompt.value) {
      written.set(showing, "");
      written.set(key, prompt.value);
    } else {
      carry = false;
      prompt.value = (saved && saved !== going.get(key) ? saved : "") || (source?.draft ?? "");
      // First messages saved before project keys existed had no destination.
      if (!showing && !saved && written.get(baseKey())) {
        prompt.value = written.get(baseKey())!;
        written.set(baseKey(), "");
        written.set(key, prompt.value);
      }
    }
    if (!host || !folder) carry = !!prompt.value && !source;
    showing = key;
    if (notices.has(key)) note = notices.get(key)!, notices.delete(key);
  }
  /** The agent, or the model, is one they chose here themselves. */
  let agentPicked = false, modelPicked = false;
  /** What they last chose for this project on this device, until it stands in its fields. */
  let kept = { model: "", effort: "" };
  let findIt = false, reloadIn: HTMLElement = actions;
  /** The projects used last on each computer, as they were when its list first came or was refreshed; and its working copies. */
  let used: Used = { at: new Map(), copies: new Map() };
  /** Whether all working copies are to show. */
  let allCopies = false;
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
  const pairing = (key: string) => agents.computers().find(v => v.host.owner === owner && v.host.pubkey === key)?.host.addedAt ?? 0;
  const forget = () => { used = { at: new Map(), copies: new Map() }; };
  /** A model belongs to a program and a computer; without one of their own choosing there it is the one from last time. */
  function recall() {
    if (modelPicked) return;
    model.value = custom.value = effort.value = "";
    kept = host && folder ? chosenBefore({ owner, host, folder, kind: provider.value }) : { model: "", effort: "" };
  }
  /** Another project: on another computer, or with another agent, it begins with the careful permissions again. */
  function put(key: string, where: string, kind = provider.value as Provider) {
    if (key !== host || kind !== provider.value) {
      host = key;
      pairedAt = pairing(key);
      modelPicked = false;
      choices(provider, providers, kind);
      choices(permission, permissions(kind), "ask");
    }
    folder = where;
    picked = undefined;
    instead = "";
    recall();
  }
  function settle(views: ReturnType<Agents["computers"]>) {
    if (settled || touched || busy) return;
    const chat = source && agents.session?.(source.host, source.id);
    const found = beforehand(views, { ...(chat ? { chat: { host: source!.host, folder: chat.folder, kind: chat.kind } } : {}), ...(looking ? { only: looking } : {}) });
    if (!found) {
      // Nothing to go by for the project: the agent of their last chat, and where there never was one, every choice in sight.
      if (!agentPicked) put(host, folder, lastAnywhere(views));
      if (!agentPicked && noChatYet(views)) open = true;
      return;
    }
    settled = true;
    put(found.host, found.folder, agentPicked ? undefined : found.kind);
    instead = found.instead ?? "";
    if (!agentPicked && !found.kind && noChatYet(views)) open = true;
  }

  function reset() {
    generation++;
    clearTimeout(expiry);
    clearTimeout(timeout);
    owner = preferred = host = folder = note = "";
    source = undefined;
    showing = "";
    carry = false;
    forget();
    only = looking = instead = stood = "";
    movedAt = 0;
    kept = { model: "", effort: "" };
    typed = allCopies = contextOpen = open = touched = settled = agentPicked = modelPicked = findIt = false;
    custom.value = model.value = context.value = summary.textContent = "";
    title.textContent = "New thread";
    pairedAt = 0;
    busy = null;
    retry = false;
    status.textContent = what.textContent = path.textContent = prompt.value = search.value = "";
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
    if (!views.some(w => w.host.owner !== owner)) settle(views);
    const v = selected();
    if (views.some(w => w.host.owner !== owner) || (owner && !views.length) || (host && !v)) return reset();
    const hosts: Choice[] = views.map((w) => [w.host.pubkey, nameOf(w, views) + notAnswering(w)]);
    // One that isn't answering never stands first, where another is awake.
    const asleep = (key: string) => views.some(w => w.host.pubkey === key && w.silent);
    hosts.sort(([a], [b]) => Number(asleep(a)) - Number(asleep(b)) || Number(b === preferred) - Number(a === preferred));
    choices(computer, [["", "Choose a computer"], ...hosts], host);
    const known = recentModels(agents, v, provider.value);
    // Not among those used lately: it stands under "Other model ID", as they once typed it or as it was then.
    const last = kept.model;
    kept.model = "";
    if (last && !known.has(last)) custom.value = last;
    const wanted = !last ? model.value : known.has(last) ? last : "*";
    const seen: Choice[] = [...known].sort().map(name=>[name,name + " · recent"]);
    // A recent model can disappear during sync. Keep the choice visible and
    // block Start until the user explicitly picks a replacement.
    if (wanted && wanted !== "*" && !known.has(wanted))
      seen.push([wanted, wanted + " · unavailable"]);
    choices(model,[["",ownChoice(provider.value)],...seen,["*","Other model ID…"]],wanted);
    model.disabled = !!busy || !v;
    customField.hidden = model.value !== "*";
    custom.disabled = !!busy || customField.hidden;
    include.hidden = summary.hidden = !source;
    include.disabled = !!busy;
    include.textContent = contextOpen ? "Remove context" : "Add recent messages";
    review.hidden = !source || !contextOpen;
    context.disabled = !!busy || review.hidden;
    for (const w of views) {
      const key = w.host.pubkey, at = used.at.has(key) ? null : usedAt(w), under = used.copies.has(key) ? null : copiesLast(w);
      if (at) used.at.set(key, at);
      if (under) used.copies.set(key, under);
    }
    const firstOf = (key: string) => (used.at.get(key) ?? []).slice(0, PROJECTS_FIRST).map((p) => p.folder);
    const available: Place[] = only ? projects(v, firstOf(only), used.copies.get(only) ?? []).map((p) => ({ ...p, host: only })) : everywhere(views, used);
    const main = matching(available, "");
    if (findIt && available.length < SEARCH_FROM) findIt = false;
    filter.hidden = !findIt;
    if (!findIt) search.value = "";
    search.disabled = !!busy;
    const term = search.value.trim();
    const repos = [...matching(available, term)];
    // Headings only where there are two kinds of rows.
    const chosen = (p: Place) => p.host === host && p.folder === folder, valueOf = (p: Place) => only ? p.folder : p.host + " " + p.folder;
    const heads = { first: "Used last", rest: available.some((p) => p.group === "first") && !term ? "All others" : "Projects", copy: "Working copies" };
    // A copy they chose stays in the list once the search is gone.
    if (!term) for (const p of available) if (chosen(p) && !repos.includes(p)) repos.push(p);
    const mixed = new Set(repos.map((p) => p.group)).size > 1;
    search.placeholder = "Search " + main.length + " projects";
    if (!busy && v?.resources && folder && !available.some(chosen)) {
      folder = "";
      note = "That folder is no longer available. Choose a project again.";
    }
    // What they typed leaves one: it is chosen, in sight and theirs to change. Only from their typing, never by itself.
    const one = typed && term && !folder && !busy ? onlyOne(repos, term) : undefined;
    if (one) {
      typed = false;
      take(one.host, one.folder);
      return refresh();
    }
    const under = repos.filter((p) => p.group === "copy"), hiding = new Set(allCopies ? [] : under.slice(COPIES_SHOWN).filter((p) => !chosen(p)));
    more.hidden = !hiding.size;
    more.disabled = !!busy;
    more.textContent = "Show " + hiding.size + " more working " + (hiding.size === 1 ? "copy" : "copies");
    if (!busy && (v?.resources || !folder)) choices(project, [["", term && !repos.length ? NO_PROJECT : "Choose a project"],
      ...(available.length >= SEARCH_FROM && !findIt ? [[FIND, "Search " + main.length + " projects…"] as Choice] : []),
      ...repos.filter((p) => !hiding.has(p)).map((p): Choice => mixed ? [valueOf(p), p.label, heads[p.group]] : [valueOf(p), p.label])], folder && (only ? folder : host + " " + folder));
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
    about.hidden = !open || path.hidden && begins.hidden;
    left.textContent = leftBehind(before, both.length > 0, v ? nameOf(v, views) : "", !open);
    left.hidden = !left.textContent;
    const levels = provider.value === "codex" ? efforts(before, modelId()) : [], own = kept.effort || effort.value, level = levels.some(([e]) => e === own) ? own : "";
    if (levels.length) kept.effort = "";
    effortField.hidden = !levels.length;
    effort.disabled = !!busy || effortField.hidden;
    choices(effort, levels.length ? levels : [["", ""]], level);
    const until = (v?.resourcesAt ?? 0) + RESOURCES_FRESH_MS - now;
    if (until >= 0 && until <= RESOURCES_FRESH_MS) expiry = setTimeout(refresh, until + 1);
    const issue = !views.length ? "Pair a computer to start a thread." :
      !agents.startSession ? "This client can’t start threads. Update BitAgents." :
      v ? unavailable(v, now) || (!available.length ? "This computer has no projects available. Check its allowed folders." : "") :
      available.length ? "" : unavailable(views.find((w) => !w.silent && !w.trouble) ?? views[0]!, now) || "None of your computers has a project to start in. Check their allowed folders.";
    showWords();
    const valid = providers.some(([k]) => provider.value === k) && permissions(provider.value).some(([p]) => permission.value === p);
    const missing = !repos.length && term ? NO_PROJECT + "." : !folder ? "Choose a project." : !valid ? "Choose an agent and permissions." :
      (model.value === "*" && !modelName(modelId())) ? "Enter a valid model ID from this provider." :
      (model.value && model.value !== "*" && !known.has(model.value)) ? "Select an available model." :
      !prompt.value.trim() ? "Write a first message." :
      firstMessage(prompt.value,context.value).length > AGENTS_MOST_TEXT ? "Shorten the first message or context." : "";
    computer.disabled = !!busy || !views.length;
    project.disabled = !!busy || !repos.length;
    permission.disabled = provider.disabled = !!busy;
    prompt.disabled = !owner || busy === "starting";
    // The choices open under the line; "Refresh projects" belongs to the project then, and before that only to what is missing.
    fields.hidden = !open;
    change.textContent = open ? "Done" : "Change";
    change.setAttribute("aria-expanded", String(open));
    change.disabled = !!busy;
    const beside = open ? place : actions;
    if (reloadIn !== beside) (reloadIn = beside, open ? more : start).before(reload); // right after the list, or before Start
    reload.hidden = !agents.refreshCompute || !views.length || (!open && !issue && busy !== "loading");
    reload.disabled = !!busy;
    const away = views.find((w) => w.host.pubkey === instead && !awake(w));
    const said = startLine({ machine: v ? nameOf(v, views) : "", ...(away ? { instead: nameOf(away, views) } : {}), kind: provider.value as Provider, model: modelId(), effort: effort.value, before, main: from.value === "main", folder, may: permission.value as Permission, now: now / 1000 });
    if (what.textContent !== said) what.textContent = said;
    start.disabled = !!busy || !!issue || !!missing;
    close.textContent = busy === "starting" ? "Close" : "Cancel";
    const named = available.find(chosen)?.name, where = named ? " in " + named : "";
    start.textContent = busy === "starting" ? "Starting…" : (retry ? "Retry" : "Start") + where;
    const stands = [host, folder, said, left.textContent].join("\n");
    if (stood && stood !== stands) movedAt = now;
    stood = stands;
    const message = busy === "starting" ? "Starting on " + (v ? nameOf(v, views) : "your computer") + "… Closing won’t cancel it." :
      busy === "loading" ? "Refreshing projects…" : note || (issue || missing || (modelId() ? "The provider checks the model at launch. Rates may differ." : OWN_COPY));
    if (status.textContent !== message) status.textContent = message;
  }

  /** A project they chose, or that their search left. Its last agent comes with it, unless every choice is in sight or they chose one. */
  function take(key: string, where: string) {
    const views = agents.computers();
    put(key, where, open || agentPicked ? undefined : lastAgent(views.find((w) => w.host.pubkey === key), where) ?? lastAnywhere(views));
  }
  function wrote() {
    touched = true;
    carry = true;
    written.set(wordsKey(), source && prompt.value === source.draft ? "" : prompt.value);
    note = "";
    retry = false;
    refresh();
  }
  /** A choice of their own: the line follows it, and Start counts at once. */
  function changed() {
    touched = true;
    note = stood = "";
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
    host = only = computer.value;
    instead = "";
    forget();
    model.value = custom.value = "";
    kept = { model: "", effort: "" };
    modelPicked = false;
    search.value = "";
    typed = allCopies = findIt = false;
    pairedAt = pairing(host);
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
  context.oninput = wrote;
  custom.oninput = () => { modelPicked = true; changed(); };
  model.onchange = () => { custom.value = ""; kept.effort = ""; modelPicked = true; changed(); };
  provider.onchange = () => {
    agentPicked = true;
    modelPicked = false;
    recall();
    choices(permission, permissions(provider.value), "ask");
    changed();
  };
  more.onclick = () => { allCopies = true; refresh(); project.focus(); };
  project.onchange = () => {
    const to = project.value;
    if (to === FIND) {
      findIt = touched = true;
      drawn.delete(project);
      refresh();
      return search.focus();
    }
    typed = false;
    if (!to) folder = "", picked = undefined;
    else if (only) take(only, to);
    else take(to.slice(0, to.indexOf(" ")), to.slice(to.indexOf(" ") + 1));
    if (to) findIt = false;
    changed();
  };
  // A list that is being looked at isn't filled in under the finger.
  for (const list of [project, computer]) list.addEventListener("pointerdown", () => { touched = true; });
  change.onclick = () => {
    if (busy) return;
    open = !open;
    touched = true;
    if (!open && folder) only = "";
    stood = "";
    refresh();
  };
  from.onchange = () => { picked = from.value; changed(); };
  effort.onchange = () => { kept.effort = ""; modelPicked = true; changed(); };
  permission.onchange = changed;
  prompt.oninput = wrote;
  close.onclick = reset;
  dialog.addEventListener("close", () => { if (!dialog.open) reset(); });

  function finish(token: number, message: string, again = false) {
    if (generation !== token || !dialog.open) return;
    if (host && !selected()) return reset();
    clearTimeout(timeout);
    generation++;
    busy = null;
    note = message;
    retry = again;
    refresh();
  }

  reload.onclick = async () => {
    if (busy || !dialog.open || (host && !selected()) || !agents.refreshCompute) return;
    busy = "loading";
    forget();
    const token = ++generation;
    const heard = () => Math.max(0, ...agents.computers().filter((w) => !host || w.host.pubkey === host).map((w) => w.resourcesAt ?? 0)), before = heard();
    refresh();
    if (generation !== token) return;
    const failed = "No fresh project list received. Check that BitAgents is running there, then refresh again.";
    timeout = setTimeout(() => finish(token, failed), 20_000);
    try {
      await agents.refreshCompute(host || undefined);
      finish(token, before === heard() ? failed : "");
    } catch { finish(token, failed); }
  };

  start.onclick = async () => {
    if (!dialog.open || busy) return;
    touched = true; // Nothing is filled in under the press.
    refresh(); // Recheck live pairing, availability and exact folder immediately before dispatch.
    // What it would do has only just changed by itself, maybe under this very press: they are to see it first.
    if (!dialog.open || start.disabled || !agents.startSession || Date.now() - movedAt < STEADY_MS) return;
    const target = host;
    const kind = provider.value as Provider;
    const autonomy = permission.value as Permission;
    const request = { kind, folder, autonomy, text: firstMessage(prompt.value,context.value),
      ...(modelId() ? {model:modelId()} : {}), ...(!effortField.hidden && effort.value ? {effort:effort.value} : {}), ...(!fromField.hidden && from.value === "main" ? {from:"main" as const} : {}) };
    const token = ++generation, key = wordsKey(), sent = prompt.value;
    going.set(key, sent);
    busy = "starting";
    refresh();
    if (generation !== token) return;
    const uncertain = "Start unconfirmed. Check your threads before retrying to avoid a duplicate.";
    timeout = setTimeout(() => finish(token, uncertain, true), request.from ? 70_000 : 45_000);
    let result: HostAnswer;
    try {
      result = await agents.startSession(target, request);
    } catch { going.delete(key); return finish(token, uncertain, true); }
    going.delete(key);
    const began = result.answered && result.ok && isSessionId(result.content.session);
    if (began && written.get(key) === sent) written.set(key, ""); // also where the form was closed meanwhile
    if (generation !== token || !dialog.open) return;
    if (!selected()) return reset();
    if (!result.answered) return finish(token, result.why ? result.why + " Check your threads before retrying." : uncertain, true);
    if (!result.ok) return finish(token, result.why || "The computer declined to start this thread.", true);
    const { session, kind: actual } = result.content;
    if (!isSessionId(session) || (actual !== undefined && actual !== kind)) return finish(token, uncertain, true);
    keepChosen({ owner, host: target, folder: request.folder, kind }, request.model ?? "", request.effort ?? kept.effort);
    const previous = source, note = startedFrom(result.content);
    reset();
    if (note) opened(target, session, previous, note);
    else if (previous) opened(target, session, previous);
    else opened(target, session);
  };

  return {
    /** `preferredKind`: the agent they asked for, "" where they didn't. `at.only`: the one computer whose chats they are looking at. */
    show(preferredHost: string, preferredKind: string, from?: Continuation, at: { only?: string } = {}) {
      if (dialog.open) return refresh();
      reset();
      preferred = preferredHost;
      source = from;
      looking = from ? "" : at.only ?? "";
      agentPicked = !!preferredKind;
      if (from) {
        title.textContent = "Continue in…";
        summary.textContent = "From “" + from.title + "”. Starts a new thread. Only the text below goes with it. Files, permissions and unsent changes stay here.";
        arrange(true);
      }
      choices(provider, providers, preferredKind === "claude" ? "claude" : "codex");
      choices(permission, permissions(provider.value), "ask");
      dialog.showModal();
      refresh();
      if (!dialog.open) return;
      // Where there is a keyboard on the table, they write at once. On a phone or in a headset a keyboard would come up unasked.
      if (folder && !from && typeof matchMedia === "function" && matchMedia("(hover:hover) and (pointer:fine)").matches && dialog.getRootNode() === document) prompt.focus();
      else if (!project.disabled) project.focus();
    },
    refresh,
    reset,
    /** Where the words in its box are kept just now; "" while it is closed. */
    key: (): string => dialog.open ? wordsKey() : "",
    begin(): string {
      carry = false;
      return dialog.open ? wordsKey() : "";
    },
    takeWords(key: string, text: string) {
      if (!dialog.open || showing !== key || busy === "starting") return;
      carry = false;
      prompt.value = text;
      refresh();
    },
    land(key: string, was: string, text: string) {
      const here = dialog.open && showing === key && busy !== "starting";
      const now = written.get(key) ?? (here ? source?.draft : "") ?? "";
      const got = landWords(now, was, text);
      written.set(key, got.words);
      const message = got.both ? BOTH_EDITS : got.notice ? "The first message changed. Check your threads." : "";
      if (!here) {
        if (message) notices.set(key, message);
        return;
      }
      prompt.value = got.words;
      touched = true;
      carry = !host || !folder;
      retry = false;
      note = message;
      refresh();
    },
    prompt,
  };
}
