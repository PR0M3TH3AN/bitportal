/**
 * The board: every request in one place, by stage, over the whole window. Columns beside each other where there is room,
 * one stage at a time on a phone. A card opens in full with their own words on top. New requests and moves stand at once
 * and wait on this device until a computer has them (shared/board-desk.ts); nothing here starts work by itself.
 */
import { STAGES, MOST_WORDS, agentName, chatWords, dueLine, dueWords, heldBy, inStage, moves, needsYou, projectsOf, stateLine, when, type Card, type Stage } from "../shared/board.js";
import type { BoardDesk } from "../shared/board-desk.js";

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const button = (text: string, act: () => unknown, cls = ""): HTMLButtonElement => {
  const b = make("button", text, cls);
  b.type = "button";
  b.onclick = () => void act();
  return b;
};
const FIRST = 15, OTHER = "\u0000other";

export interface BoardPlace {
  /** Opens the chat a card is worked on in; false where it isn't to be had just now. */
  chat(session: string, provider: string): boolean;
  /** Who takes part: the computers and agents on the board. */
  people(): void;
  /** Projects known from elsewhere, for the first request of all. */
  projects(): string[];
  /** Whether a computer of theirs answers just now. */
  on(): boolean;
}

export function boardView(desk: BoardDesk, place: BoardPlace, root: Document | ShadowRoot = document) {
  const dialog = root.getElementById("board") as HTMLDialogElement;
  const head = make("header"), asOf = make("p", "", "as-of"), chips = make("div", "", "chips"), tabs = make("div", "", "stages"), body = make("div", "", "columns");
  const toast = make("div", "", "toast"), form = make("form", "", "ask"), words = make("textarea"), project = make("select"), other = make("input"), add = make("button", "Add"), said = make("p", "", "said");
  const sheet = make("dialog", "", "card-sheet");
  const now = (): number => Date.now() / 1000;
  let chosen = "", needs = false, stage: Stage = "Requested", open = "", moving = false, asking = false;
  const all = new Set<Stage>();
  let undo: { entry: string; until: number; text: string } | null = null, timer: ReturnType<typeof setTimeout> | undefined, writing: ReturnType<typeof setTimeout> | undefined;

  const back = button("", () => dialog.close(), "back");
  back.setAttribute("aria-label", "Back to chats");
  back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  const title = make("h2", "Board");
  title.id = "board-title";
  // The page opens at its name, not with a frame around its first button.
  title.tabIndex = -1;
  title.autofocus = true;
  const named = make("div");
  named.append(title, asOf);
  head.append(back, named, button("Who takes part", () => place.people(), "people"));
  asOf.setAttribute("role", "status");
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Project");
  tabs.setAttribute("role", "group");
  tabs.setAttribute("aria-label", "Stage");
  toast.setAttribute("role", "status");
  said.setAttribute("role", "status");
  words.rows = 1;
  words.placeholder = "What should be done?";
  words.setAttribute("aria-label", "New request");
  project.setAttribute("aria-label", "Project of the new request");
  other.placeholder = "Project";
  other.maxLength = 40;
  other.setAttribute("aria-label", "Name of the project");
  add.type = "submit";
  form.append(words, project, other, add, said);
  dialog.replaceChildren(head, chips, tabs, body, toast, form, sheet);

  const pressed = (b: HTMLButtonElement, on: boolean): HTMLButtonElement => (b.setAttribute("aria-pressed", String(on)), b);
  const shown = (cards: Card[]): Card[] => cards.filter((c) => (!chosen || c.project === chosen) && (!needs || needsYou(c)));

  function stateOf(tag: "p" | "span", c: Card, refs: ReadonlyMap<string, Card>): HTMLElement {
    const mine = desk.said(c.id), line = make(tag, mine || stateLine(c, now(), refs), "state");
    if (!mine && c.stage === "Working" && !c.asks) line.classList.add("at-work");
    if (!mine && !c.asks && needsYou(c)) line.classList.add("wants-you");
    return line;
  }
  function small(c: Card, refs: ReadonlyMap<string, Card>): HTMLElement {
    const b = button("", () => { open = c.id; moving = false; draw(); }, "board-card");
    b.dataset.card = c.id;
    if (needsYou(c)) b.classList.add("needs");
    const top = make("span", "", "of");
    top.append(make("span", c.project || "No project"));
    const due = dueLine(c, now());
    if (due) top.append(make("span", due.text, due.late ? "due late" : "due"));
    const line = stateOf("span", c, refs);
    b.append(top, make("strong", c.title), line);
    if (c.asks) b.append(make("span", c.asks.says, "asks"));
    if (c.ref) b.append(make("span", c.ref, "ref"));
    return b;
  }

  function column(name: Stage, cards: Card[], refs: ReadonlyMap<string, Card>): HTMLElement {
    const list = inStage(cards, name), section = make("section"), h = make("h3", name);
    section.dataset.column = name;
    section.classList.toggle("chosen", name === stage);
    h.append(make("span", String(list.length), "count"));
    section.append(h);
    const most = all.has(name) ? list.length : FIRST;
    for (const c of list.slice(0, most)) section.append(small(c, refs));
    if (list.length > most) section.append(button(`${list.length - most} more`, () => { all.add(name); draw(); }, "more"));
    if (!list.length) section.append(make("p", needs ? "Nothing here needs you." : EMPTY[name], "none"));
    return section;
  }

  const part = (name: string, ...content: (Node | string)[]): HTMLElement => {
    const s = make("section");
    s.append(make("h4", name), ...content);
    return s;
  };
  function full(c: Card, refs: ReadonlyMap<string, Card>): HTMLElement[] {
    const top = make("header"), of = make("p", "", "of");
    of.append(make("span", c.stage, "stage"), make("span", c.project || "No project"));
    if (c.ref) of.append(make("span", c.ref, "ref"));
    const close = button("Close", () => { open = ""; draw(); });
    top.append(of, close);
    const h = make("h3", c.title);
    h.id = "board-card-title";
    h.tabIndex = -1;
    h.autofocus = true;
    const main = make("div", "", "whole"), line = stateOf("p", c, refs);
    main.append(h, line);
    if (c.live?.url) {
      const a = make("a", "Open ↗");
      a.href = c.live.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      line.append(" · ", a);
    }
    if (c.asks) {
      const box = make("section", "", "asks");
      box.append(make("h4", `${agentName(c.asks.by) || "The agent"} asks`), make("p", c.asks.says));
      main.append(box);
    }
    if (c.said) main.append(part("You said", make("p", c.said, "own-words")));
    if (c.body && c.body !== c.said) main.append(part(c.by && !c.said ? `${agentName(c.by)} proposes` : "What will be done", make("p", c.body)));
    if (c.checks.length) {
      const ul = make("ul");
      for (const x of c.checks) ul.append(make("li", x));
      main.append(part("Done when", ul));
    }
    const facts = make("dl");
    const fact = (name: string, value: string): void => { if (value) facts.append(make("dt", name), make("dd", value)); };
    if (!/^(Asked|Proposed) by/.test(line.textContent!)) fact(c.by ? "Proposed by" : "Asked by", `${agentName(c.by) || "You"}, ${when(c.created, now())}`);
    fact("Worked on by", c.claim ? chatWords(c) : "");
    fact("Due", c.due ? dueWords(c.due) : "");
    fact("Waits for", c.waitsFor.map((id) => refs.get(id)).filter((x): x is Card => !!x && x.stage !== "Live").map((x) => (x.ref ? `${x.ref}, ${x.title}` : x.title)).join("\n"));
    fact("Now", c.progress);
    fact("Version", c.live?.version ?? "");
    fact("Proof", c.live?.proof ?? "");
    fact("Branch", c.branch);
    if (facts.childElementCount) main.append(part("Details", facts));
    if (c.pr) {
      const a = make("a", "Pull request ↗");
      a.href = c.pr;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      main.append(a);
    }
    if (c.answer) main.append(part("You answered", make("p", c.answer.to, "quiet"), make("p", c.answer.says)));
    if (c.tried.length) main.append(part("What was tried", ...c.tried.map((x) => make("p", x))));
    if (c.heard.length) main.append(part("Your notes", ...c.heard.flatMap((x) => [make("p", x.says), ...(x.late ? [make("small", `Came too late, ${when(x.at, now())}`)] : [])])));
    const foot = make("footer"), held = heldBy(c);
    if (moving) {
      const rows = make("div", "", "moves");
      rows.setAttribute("role", "group");
      rows.setAttribute("aria-label", "Move to");
      for (const m of moves(c)) {
        const b = button("", () => void go(c, m.stage, m.op!), "move-row");
        b.append(make("strong", m.stage), make("small", m.why));
        b.disabled = !m.op;
        rows.append(b);
      }
      foot.append(rows, button("Back", () => { moving = false; draw(); }));
    } else {
      if (desk.refused(c.id)) foot.append(button(c.mine === "new" ? "Remove" : "I have read it", () => { open = ""; void desk.drop(c.id); }));
      else if (held) foot.append(make("p", `${held.replace(/ on .*/, "")} is working on this. Stop it in its chat before you move the card.`, "quiet"));
      else foot.append(button("Move", () => { moving = true; draw(); }, "main"));
      if (c.claim?.chat) foot.append(button("Open the chat", () => {
        if (place.chat(c.claim!.chat, c.claim!.provider)) return dialog.close();
        foot.append(make("p", place.on() ? "This chat isn't in your list just now." : "Its computer is off just now.", "quiet"));
      }));
    }
    return [top, main, foot];
  }

  async function go(c: Card, to: Stage, op: "proposed" | "ready" | "done"): Promise<void> {
    open = "";
    moving = false;
    const entry = await desk.move(c, op);
    if (!entry) return;
    undo = { entry, until: Date.now() + desk.undoMs, text: `${c.title}: moved to ${to}` };
    clearTimeout(timer);
    timer = setTimeout(() => { undo = null; draw(); }, desk.undoMs);
    draw();
  }

  function draw(): void {
    if (!dialog.open) return;
    const cards = desk.cards(), refs = new Map(cards.map((c) => [c.id, c])), list = shown(cards), projects = projectsOf(cards);
    if (chosen && !projects.includes(chosen)) chosen = "";
    asOf.textContent = desk.asOf(place.on());
    const waiting = cards.filter(needsYou).length;
    // Drawn anew, and what was in hand stays in hand.
    const inHand = { ...((dialog.getRootNode() as Document | ShadowRoot).activeElement as HTMLElement | null)?.dataset };
    chips.replaceChildren(
      ...(waiting || needs ? [pressed(button(`Needs you ${waiting}`, () => { needs = !needs; draw(); }, "needs"), needs)] : []),
      pressed(button("All projects", () => { chosen = ""; draw(); }), !chosen),
      ...projects.map((p) => { const b = pressed(button(p, () => { chosen = p; draw(); }), chosen === p); b.dataset.project = p; return b; }));
    tabs.replaceChildren(...STAGES.map((s) => {
      const b = pressed(button("", () => { stage = s; draw(); }), s === stage), n = inStage(list, s);
      b.dataset.stage = s;
      b.append(make("span", String(n.length), n.some(needsYou) ? "count needs" : "count"), make("span", s));
      return b;
    }));
    const first = !cards.length && desk.ready();
    dialog.classList.toggle("first", first);
    const scrolls = new Map([...body.querySelectorAll<HTMLElement>("[data-column]")].map((s) => [s.dataset.column, s.scrollTop]));
    body.replaceChildren(...(first ? [welcome()] : STAGES.map((s) => column(s, list, refs))));
    for (const s of body.querySelectorAll<HTMLElement>("[data-column]")) s.scrollTop = scrolls.get(s.dataset.column) ?? 0;
    for (const [k, v] of Object.entries(inHand)) if (["card", "stage", "project"].includes(k) && !sheet.open) dialog.querySelector<HTMLElement>(`button[data-${k}="${CSS.escape(v!)}"]`)?.focus({ preventScroll: true });
    const last = desk.board()?.left;
    if (last && !first) body.querySelector('[data-column="Live"]')?.append(make("p", `${last} older ones aren't in this copy.`, "none"));
    toast.replaceChildren();
    if (undo) toast.append(make("span", undo.text), button("Undo", async () => {
      const u = undo!;
      undo = null;
      clearTimeout(timer);
      if (!(await desk.undo(u.entry))) said.textContent = "It has gone out already. Move it back on the card.";
      draw();
    }));
    toast.hidden = !undo;
    choices(projects);
    const c = open ? refs.get(open) : undefined;
    if (c) {
      const at = sheet.querySelector(".whole")?.scrollTop ?? 0, same = sheet.dataset.card === c.id;
      sheet.dataset.card = c.id;
      sheet.setAttribute("aria-labelledby", "board-card-title");
      sheet.replaceChildren(...full(c, refs));
      if (!sheet.open) sheet.showModal();
      if (same) sheet.querySelector(".whole")!.scrollTop = at;
      if (moving) sheet.querySelector(".moves")?.scrollIntoView({ block: "nearest" });
    } else if (sheet.open) sheet.close();
  }
  const welcome = (): HTMLElement => {
    const s = make("section", "", "welcome");
    s.append(make("h3", "What should be done?"), make("p", "Write it below, in your own words. An agent can take it once you move it to Next."));
    if (!place.on()) s.append(make("p", "No computer is on. Your requests wait here.", "quiet"));
    return s;
  };

  /** The projects to choose from for a new one: those of the board, and those of their computers. */
  function choices(projects: string[]): void {
    const names = [...new Set([...projects, ...place.projects()])].sort((a, b) => a.localeCompare(b)), was = project.value, sig = names.join("\n");
    if (project.dataset.names !== sig) {
      project.dataset.names = sig;
      project.replaceChildren(new Option("No project", ""), ...names.map((n) => new Option(n, n)), new Option("Another project…", OTHER));
      project.value = names.includes(was) || was === OTHER ? was : chosen;
    }
    if (!words.value && project.value !== OTHER) project.value = chosen || (names.includes(project.value) ? project.value : "");
    other.hidden = project.value !== OTHER;
  }
  project.onchange = () => { other.hidden = project.value !== OTHER; if (!other.hidden) other.focus(); };
  const grow = (): void => {
    words.style.height = "auto";
    words.style.height = `${Math.min(words.scrollHeight, 220)}px`;
    form.classList.toggle("writing", !!words.value.trim());
  };
  words.oninput = () => {
    grow();
    const over = words.value.trim().length - MOST_WORDS;
    said.textContent = over > 0 ? `${over} characters too long for one request.` : "";
    clearTimeout(writing);
    writing = setTimeout(() => void desk.write(words.value.trim() && words.value), 600);
  };
  words.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && matchMedia("(pointer: fine)").matches) { e.preventDefault(); form.requestSubmit(); } };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const text = words.value.trim(), name = project.value === OTHER ? other.value.trim().replace(/\s+/g, " ") : project.value;
    if (!text || asking) return void words.focus();
    if (text.length > MOST_WORDS) return;
    if (name && !/^[A-Za-z0-9][\w .+-]{0,39}$/.test(name)) return void (said.textContent = "A project's name: letters, digits, spaces, . _ + -");
    asking = add.disabled = true;
    const ok = await desk.add(text, name).finally(() => { asking = add.disabled = false; });
    if (!ok) return void (said.textContent = "Not added: sign in first. Your words are still here.");
    words.value = said.textContent = "";
    clearTimeout(writing);
    void desk.write("");
    if (other.value) other.value = "";
    needs = false;
    stage = "Requested";
    if (chosen && chosen !== name) chosen = "";
    grow();
    draw();
  };

  sheet.addEventListener("close", () => { if (open && dialog.open) { open = ""; moving = false; draw(); } });
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.addEventListener("cancel", (e) => { if (moving) { e.preventDefault(); moving = false; draw(); } });
  dialog.addEventListener("close", () => { if (sheet.open) sheet.close(); open = ""; moving = false; undo = null; desk.closed(); });
  desk.onChange(draw);
  setInterval(() => { if (dialog.open && !document.hidden) void desk.open().then(() => { if (!sheet.open) draw(); }); }, 60_000);
  return {
    open(): void {
      if (!dialog.open) dialog.showModal();
      draw();
      void desk.open().then(() => {
        if (!words.value && desk.draft()) words.value = desk.draft(), grow();
        draw();
      });
    },
    reset(): void {
      dialog.close();
      chosen = open = words.value = other.value = said.textContent = "";
      needs = moving = false;
      stage = "Requested";
      all.clear();
      chips.replaceChildren();
      body.replaceChildren();
      sheet.replaceChildren();
      toast.replaceChildren();
    },
    /** Words typed here and not added yet. */
    holds: (): boolean => !!words.value.trim() || asking,
  };
}
const EMPTY: Record<Stage, string> = {
  Requested: "New requests come here.",
  Next: "Move a request here, and a free agent may take it.",
  Working: "No agent is at work.",
  Testing: "Nothing is being tested.",
  Live: "What is finished stands here.",
};
