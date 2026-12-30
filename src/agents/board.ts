/**
 * The board: every request in one place, by stage, over the whole window. Columns beside each other where there is room,
 * one stage at a time on a phone. A card opens in full with their own words on top. New requests and moves stand at once
 * and wait on this device until a computer has them (shared/board-desk.ts); nothing here starts work by itself.
 */
import { STAGES, MOST_WORDS, agentName, byThemselves, chatWords, dueLine, dueWords, findIn, heldBy, inStage, moves, needsYou, onHold, projectsOf, stateLine, toTry, today, type Card, type Move, type Stage } from "../shared/board.js";
import type { BoardDesk } from "../shared/board-desk.js";
import { bringView, type BringPlace } from "./bring.js";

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
const FIRST = 15, STEP = 100, OTHER = "\u0000other";

export interface BoardPlace {
  /** Opens the chat a card is worked on in; false where it isn't to be had just now. */
  chat(session: string, provider: string): boolean;
  /** Who takes part: the computers and agents on the board. */
  people(): void;
  /** Projects known from elsewhere, for the first request of all. */
  projects(): string[];
  /** Whether a computer of theirs answers just now; with a name, that one. */
  on(name?: string): boolean;
  /** Bringing in a file of requests, where this page can. */
  bring?: Pick<BringPlace, "can" | "me" | "roster" | "review">;
}

export function boardView(desk: BoardDesk, place: BoardPlace, root: Document | ShadowRoot = document) {
  const dialog = root.getElementById("board") as HTMLDialogElement;
  const head = make("header"), asOf = make("p", "", "as-of"), chips = make("div", "", "chips"), tabs = make("div", "", "stages"), body = make("div", "", "columns");
  const filters = make("div", "", "filters"), find = make("input");
  const toast = make("div", "", "toast"), form = make("form", "", "ask"), words = make("textarea"), project = make("select"), other = make("input"), add = make("button", "Add"), said = make("p", "", "said");
  const sheet = make("dialog", "", "card-sheet");
  const now = (): number => Date.now() / 1000;
  let picked = false, chosen = "", needs = false, resting = false, stage: Stage = "Requested", open = "", moving = false, asking = false;
  /** How many of a column are drawn: fifteen, and a hundred more with each press. */
  const most = new Map<Stage, number>();
  /** Cards whose other words were asked for from a computer: under way, or not to be had. */
  const rest = new Map<string, "asked" | "none">();
  let seen = "", carried: (() => void) | null = null;
  /** A press or a drop just now, to be seen where it went: the card, brought into view once. */
  let landed = "";
  let undo: { entry: string; text: string } | null = null, hint = "", timer: ReturnType<typeof setTimeout> | undefined, writing: ReturnType<typeof setTimeout> | undefined;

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
  const bring = place.bring && bringView({ ...place.bring, people: () => place.people(), cards: () => desk.cards(), known: () => desk.ready() && !desk.missing(), boardAt: () => desk.board()?.at ?? 0, came: () => desk.fresh() });
  const bringIn = button("Bring in a list", () => bring?.open(), "people bring-in");
  head.append(back, named, bringIn, button("Who takes part", () => place.people(), "people"));
  asOf.setAttribute("role", "status");
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Project");
  find.type = "search";
  find.placeholder = "Search";
  find.setAttribute("aria-label", "Search the board");
  find.oninput = () => {
    most.clear();
    draw();
    for (const e of [body, ...body.children]) e.scrollTop = 0;
  };
  // Escape empties the field first, and closes the board only where it is empty.
  find.onkeydown = (e) => { if (e.key === "Escape" && find.value) { e.preventDefault(); e.stopPropagation(); find.value = ""; draw(); } };
  filters.append(find, chips);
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
  dialog.replaceChildren(head, filters, tabs, body, toast, form, sheet, ...(bring ? [bring.sheet] : []));

  const pressed = (b: HTMLButtonElement, on: boolean): HTMLButtonElement => (b.setAttribute("aria-pressed", String(on)), b);
  const count = (n: number): string => n.toLocaleString("en-US");
  const among = (cards: Card[]): Card[] => findIn(cards, find.value).filter((c) => !chosen || c.project === chosen);
  /** What is on hold stays away until they ask for it, by its button; then it stands alone. */
  const shown = (cards: Card[]): Card[] => among(cards).filter((c) => (needs ? needsYou(c) : onHold(c) === resting));

  /** The computer its chat is on answers just now: then it is at work, and not only was. */
  const there = (c: Card): boolean => place.on(c.claim?.machine || undefined);
  const link = (text: string, url: string): HTMLAnchorElement => {
    const a = make("a", text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  };
  function stateOf(tag: "p" | "span", c: Card, refs: ReadonlyMap<string, Card>): HTMLElement {
    const mine = desk.said(c.id), line = make(tag, mine || stateLine(c, now(), refs, there(c)), "state");
    if (!mine && c.stage === "Working" && !c.asks && there(c)) line.classList.add("at-work");
    if (!mine && !c.asks && needsYou(c)) line.classList.add("wants-you");
    return line;
  }
  function small(c: Card, refs: ReadonlyMap<string, Card>): HTMLElement {
    const box = make("article", "", "board-card"), b = button("", () => { open = c.id; moving = false; draw(); }), test = toTry(c);
    b.dataset.card = c.id;
    if (needsYou(c)) box.classList.add("needs");
    if (moves(c).length && !desk.refused(c.id)) box.classList.add("movable");
    if (c.id === landed) box.classList.add("landed");
    const top = make("span", "", "of");
    top.append(make("span", c.project || "No project"));
    const due = dueLine(c, now());
    if (due) top.append(make("span", due.text, due.late ? "due late" : "due"));
    const line = stateOf("span", c, refs);
    b.append(top, make("strong", c.title), line);
    if (c.asks) b.append(make("span", c.asks.says, "asks"));
    if (test?.says) b.append(make("span", test.says, "to-try"));
    if (c.ref) b.append(make("span", c.ref, "ref"));
    box.append(b);
    if (test?.url) box.append(link("Open it ↗", test.url));
    box.onpointerdown = (e) => grab(e, c, box);
    return box;
  }

  function column(name: Stage, cards: Card[], refs: ReadonlyMap<string, Card>): HTMLElement {
    const list = inStage(cards, name), section = make("section"), h = make("h3", name);
    section.dataset.column = name;
    section.classList.toggle("chosen", name === stage);
    h.append(make("span", count(list.length), "count"));
    section.append(h);
    // One they just moved is never behind the button for the rest.
    const at = list.findIndex((c) => c.id === landed);
    if (at >= (most.get(name) ?? FIRST)) most.set(name, at + 1);
    const n = most.get(name) ?? FIRST, left = list.length - n;
    for (const c of list.slice(0, n)) section.append(small(c, refs));
    if (left > 0) section.append(button(left > STEP ? `${STEP} more of ${count(left)}` : `${left} more`, () => { most.set(name, n + STEP); draw(); }, "more"));
    if (!list.length) section.append(make("p", find.value.trim() ? "Nothing found here." : needs ? "Nothing here needs you." : resting ? "Nothing on hold here." : EMPTY[name], "none"));
    return section;
  }

  const part = (name: string, ...content: (Node | string)[]): HTMLElement => {
    const s = make("section");
    s.append(make("h4", name), ...content);
    return s;
  };
  /** The words a copy had no room for, asked for once when a card is opened. */
  function others(c: Card): string {
    if (!c.cut) return "";
    if (!rest.has(c.id) && place.on()) {
      rest.set(c.id, "asked");
      void desk.rest(c).then((ok) => { if (ok) rest.delete(c.id); else rest.set(c.id, "none"); draw(); });
    }
    return rest.get(c.id) === "asked" ? "Getting the rest from your computer…" : place.on() ? "Your computer didn't give the rest just now." : "The rest shows as soon as one of your computers is on.";
  }
  function full(short: Card, refs: ReadonlyMap<string, Card>): HTMLElement[] {
    const c = desk.whole(short), more = others(c);
    const top = make("header"), of = make("p", "", "of");
    of.append(make("span", c.stage, "stage"), make("span", c.project || "No project"));
    if (c.ref) of.append(make("span", c.ref, "ref"));
    const close = button("Close", () => { open = ""; rest.clear(); draw(); });
    top.append(of, close);
    const h = make("h3", c.title);
    h.id = "board-card-title";
    h.tabIndex = -1;
    h.autofocus = true;
    const main = make("div", "", "whole"), line = stateOf("p", c, refs);
    main.append(h, line);
    if (c.live?.url) line.append(" · ", link("Open ↗", c.live.url));
    const test = toTry(c);
    if (test?.says || test?.url) {
      const box = part("What to try", ...(test.says ? [make("p", test.says)] : []), ...(test.url ? [link("Open it ↗", test.url)] : []));
      box.className = "to-try";
      main.append(box);
    }
    if (c.asks) {
      const box = make("section", "", "asks");
      box.append(make("h4", `${agentName(c.asks.by) || "The agent"} asks`), make("p", c.asks.says));
      main.append(box);
    }
    if (c.said) main.append(part("You said", make("p", c.said, "own-words")));
    if (c.body && c.body !== c.said) main.append(part(c.by && !c.said ? `${agentName(c.by)} proposes` : "What will be done", make("p", c.body)));
    if (more) main.append(make("p", more, "quiet"));
    if (c.checks.length) {
      const ul = make("ul");
      for (const x of c.checks) ul.append(make("li", x));
      main.append(part("Done when", ul));
    }
    const facts = make("dl");
    const fact = (name: string, value: string): void => { if (value) facts.append(make("dt", name), make("dd", value)); };
    if (!/^(Asked|Proposed) by/.test(line.textContent!)) fact(c.by ? "Proposed by" : "Asked by", `${agentName(c.by) || "You"}, ${today(c.created, now())}`);
    fact("Worked on by", c.claim ? chatWords(c) : "");
    fact("Due", c.due ? dueWords(c.due) : "");
    fact("Waits for", c.waitsFor.map((id) => refs.get(id)).filter((x): x is Card => !!x && x.stage !== "Live").map((x) => (x.ref ? `${x.ref}, ${x.title}` : x.title)).join("\n"));
    if (!test?.says) fact("Now", c.progress);
    fact("Version", c.live?.version ?? "");
    fact("Proof", c.live?.proof ?? "");
    fact("Branch", c.branch);
    if (facts.childElementCount) main.append(part("Details", facts));
    if (c.pr) {
      main.append(link("Pull request ↗", c.pr));
    }
    if (c.answer) main.append(part("You answered", make("p", c.answer.to, "quiet"), make("p", c.answer.says)));
    if (c.tried.length) main.append(part("What was tried", ...c.tried.map((x) => make("p", x))));
    if (c.heard.length) main.append(part("Your notes", ...c.heard.flatMap((x) => [make("p", x.says), ...(x.late ? [make("small", `Came too late, ${today(x.at, now())}`)] : [])])));
    const foot = make("footer"), held = heldBy(c);
    if (moving) {
      const rows = make("div", "", "moves");
      rows.setAttribute("role", "group");
      rows.setAttribute("aria-label", "Move to");
      for (const m of moves(c)) {
        const b = button("", () => void go(c, m.stage, m.op), "move-row");
        b.append(make("strong", m.stage), make("small", m.why));
        rows.append(b);
      }
      rows.append(make("p", byThemselves(c), "quiet"));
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

  async function go(c: Card, to: Stage, op: Move): Promise<void> {
    open = "";
    moving = false;
    const entry = await desk.move(c, op);
    if (!entry) return;
    undo = { entry, text: `Moved to ${to}: ${c.title}` };
    hint = "";
    landed = c.id;
    clearTimeout(timer);
    timer = setTimeout(() => { undo = null; landed = ""; draw(); }, desk.undoMs);
    draw();
  }

  function draw(): void {
    if (!dialog.open || carried) return;
    const cards = desk.cards(), refs = new Map(cards.map((c) => [c.id, c])), projects = projectsOf(cards);
    if (chosen && !projects.includes(chosen)) chosen = "";
    const some = cards.some(onHold);
    if (!some) resting = false;
    const list = shown(cards);
    asOf.textContent = desk.asOf(place.on());
    bringIn.hidden = !place.bring?.can();
    const waiting = cards.filter(needsYou).length;
    // Drawn anew, and what was in hand stays in hand.
    const inHand = { ...((dialog.getRootNode() as Document | ShadowRoot).activeElement as HTMLElement | null)?.dataset };
    chips.replaceChildren(
      ...(waiting || needs ? [pressed(button(`Needs you ${count(waiting)}`, () => { needs = !needs; resting = false; draw(); }, "needs"), needs)] : []),
      // How many of them are among what they look for: a search says so without mixing them in.
      ...(some ? [pressed(button(`On hold ${count(among(cards).filter(onHold).length)}`, () => { resting = !resting; needs = false; most.clear(); if (resting) stage = "Requested"; draw(); }, "resting"), resting)] : []),
      pressed(button("All projects", () => { chosen = ""; draw(); }), !chosen),
      ...projects.map((p) => { const b = pressed(button(p, () => { chosen = p; draw(); }), chosen === p); b.dataset.project = p; return b; }));
    tabs.replaceChildren(...STAGES.map((s) => {
      const b = pressed(button("", () => { stage = s; draw(); }), s === stage), n = inStage(list, s);
      b.dataset.stage = s;
      b.append(make("span", count(n.length), n.some(needsYou) ? "count needs" : "count"), make("span", s));
      return b;
    }));
    const first = !cards.length && desk.ready();
    dialog.classList.toggle("first", first);
    const scrolls = new Map([...body.querySelectorAll<HTMLElement>("[data-column]")].map((s) => [s.dataset.column, s.scrollTop]));
    body.replaceChildren(...(first ? [welcome()] : STAGES.map((s) => column(s, list, refs))));
    for (const s of body.querySelectorAll<HTMLElement>("[data-column]")) s.scrollTop = scrolls.get(s.dataset.column) ?? 0;
    for (const [k, v] of Object.entries(inHand)) if (["card", "stage", "project"].includes(k) && !sheet.open) dialog.querySelector<HTMLElement>(`button[data-${k}="${CSS.escape(v!)}"]`)?.focus({ preventScroll: true });
    const last = desk.board()?.left;
    if (last && !first) body.querySelector('[data-column="Live"]')?.append(make("p", `${count(last)} older ones aren't in this copy.`, "none"));
    toast.replaceChildren();
    if (undo) toast.append(make("span", undo.text), button("Undo", async () => {
      const u = undo!;
      undo = null;
      landed = "";
      clearTimeout(timer);
      if (!(await desk.undo(u.entry))) said.textContent = "It has gone out already. Move it back on the card.";
      draw();
    }));
    else if (hint) toast.append(make("span", hint));
    toast.classList.toggle("says", !undo);
    toast.hidden = !undo && !hint;
    const moved_ = landed && body.querySelector<HTMLElement>(".landed");
    if (moved_ && seen !== landed) moved_.scrollIntoView({ block: "nearest" });
    seen = landed;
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
    // What they look at just now, else what they chose last; their own choice stands until the request is added.
    if (!picked && project.value !== OTHER) project.value = chosen || (names.includes(desk.project()) ? desk.project() : "");
    other.hidden = project.value !== OTHER;
  }
  project.onchange = () => { picked = true; if (project.value !== OTHER) void desk.choose(project.value); other.hidden = project.value !== OTHER; if (!other.hidden) other.focus(); };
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
    if (project.value === OTHER) void desk.choose(name), project.value = "";
    other.value = "";
    picked = false;
    needs = false;
    stage = "Requested";
    if (chosen && chosen !== name) chosen = "";
    find.value = "";
    grow();
    draw();
  };

  /** A card taken with the mouse and put into another column, where the columns stand beside each other. A finger scrolls. */
  function grab(e: PointerEvent, c: Card, box: HTMLElement): void {
    if (e.button || e.pointerType !== "mouse" || carried || (e.target as Element).closest("a") || tabs.offsetParent) return;
    const to = new Map(desk.refused(c.id) ? [] : moves(c).map((m) => [m.stage, m])), from = { x: e.clientX, y: e.clientY };
    let ghost: HTMLElement | null = null, over: Stage | "" = "", dx = 0, dy = 0;
    let columns: HTMLElement[] = [];
    // The page is drawn smaller than its measures: what the pointer says is in the window's, what a style says isn't.
    const scale = (): number => box.getBoundingClientRect().width / box.offsetWidth || 1;
    const move = (m: PointerEvent): void => {
      if (!ghost) {
        if (Math.hypot(m.clientX - from.x, m.clientY - from.y) < 6) return;
        if (!to.size) {
          const held = heldBy(c);
          stop();
          if (held) hint = `${held.replace(/ on .*/, "")} is working on this. Stop it in its chat before you move the card.`, clearTimeout(timer), undo = null, timer = setTimeout(() => { hint = ""; draw(); }, 6000);
          return draw();
        }
        // Drawn anew since the press: the same card, in its new place.
        if (!box.isConnected) box = body.querySelector<HTMLElement>(`button[data-card="${c.id}"]`)?.closest("article") ?? box;
        columns = [...body.querySelectorAll<HTMLElement>("[data-column]")];
        const r = box.getBoundingClientRect();
        dx = from.x - r.left;
        dy = from.y - r.top;
        ghost = box.cloneNode(true) as HTMLElement;
        ghost.classList.add("carried");
        ghost.style.width = `${box.offsetWidth}px`;
        ghost.setAttribute("aria-hidden", "true");
        dialog.append(ghost);
        box.classList.add("away");
        carried = stop;
        dialog.classList.add("carrying");
        for (const s of columns) {
          const m = to.get(s.dataset.column as Stage);
          s.classList.toggle("takes", !!m);
          if (m) s.querySelector("h3")!.append(make("small", m.why));
        }
      }
      const k = scale();
      ghost.style.transform = `translate(${(m.clientX - dx) / k}px, ${(m.clientY - dy) / k}px) rotate(1.2deg)`;
      const at = columns.find((s) => { const r = s.getBoundingClientRect(); return m.clientX >= r.left && m.clientX < r.right && m.clientY >= r.top && m.clientY < r.bottom; });
      over = at && to.has(at.dataset.column as Stage) ? (at.dataset.column as Stage) : "";
      for (const s of columns) s.classList.toggle("over", s.dataset.column === over);
    };
    const stop = (): void => {
      carried = null;
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", drop);
      removeEventListener("pointercancel", stop);
      removeEventListener("blur", stop);
      removeEventListener("keydown", key, true);
      if (!ghost) return;
      ghost.remove();
      dialog.classList.remove("carrying");
      // The press that ends it isn't one on the card.
      const no = (x: MouseEvent): void => { x.stopPropagation(); x.preventDefault(); };
      addEventListener("click", no, { capture: true, once: true });
      setTimeout(() => removeEventListener("click", no, true));
      draw();
    };
    const drop = (): void => {
      const m = ghost && over ? to.get(over) : undefined;
      stop();
      if (m) void go(c, m.stage, m.op);
    };
    const key = (x: KeyboardEvent): void => { if (x.key === "Escape" && ghost) { x.preventDefault(); x.stopPropagation(); stop(); } };
    addEventListener("pointermove", move);
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", stop);
    addEventListener("blur", stop);
    addEventListener("keydown", key, true);
  }

  sheet.addEventListener("close", () => { if (open && dialog.open) { open = ""; moving = false; draw(); } });
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.addEventListener("cancel", (e) => { if (moving) { e.preventDefault(); moving = false; draw(); } });
  dialog.addEventListener("close", () => { carried?.(); if (sheet.open) sheet.close(); bring?.close(); open = ""; moving = false; undo = null; hint = landed = ""; desk.closed(); });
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
      needs = moving = picked = false;
      stage = "Requested";
      find.value = "";
      most.clear();
      rest.clear();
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
