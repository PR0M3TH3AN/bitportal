/** "Bring in a list": a file of requests, what is in it, and one approval in BitLogin (shared/board-bring.ts). */
import type { NostrEvent } from "@nswp/core";
import type { Card } from "../shared/board.js";
import { byProject, keepRun, notThere, readBrought, readersLine, readList, runFor, waitFor, type BringItem, type BringRequest, type Run } from "../shared/board-bring.js";

export interface BringPlace {
  /** Whether this BitLogin can do it, for who is signed in now. */
  can(): boolean;
  me(): string | null;
  roster(owner: string): Promise<NostrEvent | null>;
  review(request: BringRequest): Promise<unknown>;
  cards(): Card[];
  /** Whether all that is on the board is known here just now. */
  known(): boolean;
  /** When the board shown here was put together, in seconds; 0: there is none. */
  boardAt(): number;
  /** They are in: asks a computer for the board as it stands now. */
  came(): Promise<void>;
  people(): void;
  storage?: Pick<Storage, "getItem" | "setItem">;
}
const n = (k: number): string => k.toLocaleString("en-US"), requests = (k: number): string => `${n(k)} ${k === 1 ? "request" : "requests"}`;

export function bringView(place: BringPlace) {
  const sheet = document.createElement("dialog"), file = document.createElement("input");
  sheet.className = "card-sheet bring-sheet";
  sheet.setAttribute("aria-labelledby", "bring-title");
  file.type = "file";
  file.accept = ".json,application/json";
  file.hidden = true;
  const storage = place.storage ?? localStorage, sec = (): number => Math.floor(Date.now() / 1000);
  let at = 0;
  /** The board as it stands after what just came in. */
  let coming: Promise<void> = Promise.resolve();
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] => {
    const e = document.createElement(tag);
    e.textContent = text;
    e.className = cls;
    return e;
  };
  const button = (text: string, act: () => unknown, cls = ""): HTMLButtonElement => {
    const b = el("button", text, cls);
    b.type = "button";
    b.onclick = () => void act();
    return b;
  };
  function draw(content: Node[], foot: Node[]): void {
    const head = el("header"), title = el("h3", "Bring in a list"), whole = el("div", "", "whole"), footer = el("footer");
    title.id = "bring-title";
    title.tabIndex = -1;
    title.autofocus = true;
    head.append(el("p", "", "of"), button("Close", () => sheet.close()));
    whole.setAttribute("aria-live", "polite");
    whole.append(title, ...content);
    footer.append(...foot);
    sheet.replaceChildren(head, whole, ...(foot.length ? [footer] : []), file);
  }
  const first = (why = ""): void => draw(
    [...(why ? [el("p", why, "wrong")] : []), el("p", "Requests you kept somewhere else come onto your board, each as a card of its own. They all begin under Requested; nothing starts by itself.")],
    [button("Choose the file", () => file.click(), "main")]);
  const projects = (items: BringItem[]): HTMLElement => {
    const dl = el("dl");
    for (const [name, count] of byProject(items)) dl.append(el("dt", n(count)), el("dd", name || "No project"));
    return dl;
  };

  async function take(raw: string): Promise<void> {
    const mine = ++at, owner = place.me();
    let all: BringItem[];
    try { all = readList(raw); } catch (e) { return first((e as Error).message); }
    draw([el("p", "Looking at your board…", "quiet")], []);
    await coming;
    const roster = owner ? await place.roster(owner).catch(() => undefined) : undefined;
    if (mine !== at || !sheet.open) return;
    if (roster === undefined) return first(owner ? "BitRelay didn't answer just now. Choose the file again in a moment." : "Sign in first.");
    if (!place.known()) return first("Your board isn't all here yet, so this page can't tell what is on it already. Choose the file again in a moment.");
    if (!roster) return draw([el("p", "First choose which of your computers keep the board. They have to be able to read the cards that come in.")], [button("Who takes part", () => { sheet.close(); place.people(); }, "main")]);
    const wait = waitFor(roster.created_at, sec());
    if (wait) {
      draw([el("p", "You chose your computers just now. This goes on by itself in a minute.")], []);
      return void setTimeout(() => { if (mine === at && sheet.open) void take(raw); }, wait * 1000 + 500);
    }
    let run = await runFor(owner!, all, roster.created_at, storage, sec(), place.boardAt());
    if (!run) {
      // An earlier try may have written cards: the board has to show them first, or they would come twice.
      await place.came();
      run = await runFor(owner!, all, roster.created_at, storage, sec(), place.boardAt());
    }
    if (mine !== at || !sheet.open) return;
    if (!run) return first("Part of a list may have come in before, and your board doesn't show it yet. With one of your computers on, choose the file again in a few minutes. Then nothing comes twice.");
    ready(owner!, roster, run, notThere(all, place.cards()), all.length);
  }
  function ready(owner: string, roster: NostrEvent, run: Run, items: BringItem[], of: number, before: Node[] = []): void {
    const there = of - items.length;
    if (!items.length) return draw([...before, el("p", `All ${requests(of)} are on your board.`)], [button("Done", () => sheet.close(), "main")]);
    const rest = items.filter((i) => i.priority === 3).length;
    draw([...before, ...(there ? [el("p", `${requests(there)} from this file ${there === 1 ? "is" : "are"} on your board already.`)] : []),
      el("p", `${requests(items.length)} ${items.length === 1 ? "comes" : "come"} in${there ? " now" : ""}:`), projects(items), ...(rest ? [el("p", `${rest === 1 ? "One of them is" : `${n(rest)} of them are`} on hold. The board keeps those behind the button "On hold".`, "quiet")] : []),
      el("p", `BitLogin shows you all of them and asks once. ${readersLine(roster)}`, "quiet")],
    [button(before.length ? "Go on in BitLogin" : "Review in BitLogin", () => go(owner, roster, run, items, of, before), "main")]);
  }
  async function go(owner: string, roster: NostrEvent, run: Run, items: BringItem[], of: number, before: Node[]): Promise<void> {
    const mine = ++at;
    draw([el("p", "BitLogin has your list. It asks you there, and counts them as they go in. Leave this page open until it's done.")], []);
    const { over: _, ...begun } = run;
    keepRun({ ...begun, asked: sec() }, storage);
    const answer = place.me() === owner ? await place.review({ op: "bring", owner, roster, run: run.run, at: run.at, items }).catch(() => null) : null, got = readBrought(items, answer);
    // Asked too early nothing went out: the run is as it was. Where no answer came, a last batch may still be on its way.
    keepRun(got.early ? run : { ...begun, asked: sec(), over: sec() + (answer ? 0 : 60) }, storage);
    if (got.done) coming = place.came().catch(() => undefined);
    if (mine !== at || !sheet.open) return;
    if (got.early) {
      draw([el("p", "You chose your computers just now. In a minute you can go on.")], []);
      return void setTimeout(() => { if (mine === at && sheet.open) ready(owner, roster, run.asked ? run : { ...run, at: sec() }, items, of, before); }, 60_500);
    }
    const not = got.refused.length ? [el("p", `BitRelay refused ${requests(got.refused.length)}:`, "wrong"), ...got.refused.slice(0, 10).map((i) => el("p", i.title)), ...(got.refused.length > 10 ? [el("p", `and ${n(got.refused.length - 10)} more`)] : [])] : [];
    if (got.left.length) return ready(owner, roster, run, got.left, of, [el("p", got.why, "wrong"), ...not]);
    const wait = el("p", "They show here as soon as one of your computers has put the board together, in a minute or two.", "quiet");
    draw([el("p", `${requests(of - got.refused.length)} ${of - got.refused.length === 1 ? "is" : "are"} on your board.`), ...not, wait], [button("Done", () => sheet.close(), "main")]);
    // Said only until the board behind this window has them all.
    const came = items.filter((i) => !got.refused.includes(i));
    const look = (): void => { if (mine !== at || !sheet.open) return; if (notThere(came, place.cards()).length) setTimeout(look, 2000); else wait.remove(); };
    look();
  }
  file.onchange = async () => {
    const f = file.files?.[0];
    file.value = "";
    if (!f) return;
    if (f.size > 12 * 1024 * 1024) return first("This file is too large: at most 6 MB of requests.");
    await take(await f.text().catch(() => ""));
  };
  return {
    sheet,
    open(): void { at++; first(); sheet.showModal(); },
    close(): void { at++; if (sheet.open) sheet.close(); },
  };
}
