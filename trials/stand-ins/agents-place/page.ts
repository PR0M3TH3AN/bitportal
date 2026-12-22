// The real chat (src/agents/threads.ts) on a made-up thread that only this page holds, so that what arrives, and when,
// is the trial's to say. Nothing is asked of a relay, a signer or a computer.
import { threads } from "../../../src/agents/threads.js";
import type { AgentLine, Agents } from "../../../src/shared/agents.js";
import type { AgentSession } from "../../../src/shared/agents-format.js";

const HOST = "a".repeat(64), ME = "b".repeat(64), ID = "a1111111-1111-4111-8111-111111111111";
const session = { id: ID, kind: "codex", where: "runner", title: "Garden wall", folder: "/made-up/garden", state: "idle",
  updated: 1_790_000_000, can: ["send"], preview: "" } as unknown as AgentSession;
let lines: AgentLine[] = [], more = false, keys = "a", sent: string[] = [];
const computer = { host: { pubkey: HOST, owner: ME, name: "Workshop", relays: [], addedAt: 0 }, state: { host: "Workshop", sessions: [session] },
  heardAt: Date.now(), trouble: "", silent: false, seenAt: 1_790_000_000, outdated: false, version: "" };
const known: Record<string, unknown> = {
  computers: () => [computer], session: (h: string, id: string) => h === HOST && id === ID ? session : undefined,
  lines: () => lines, detail: () => ({}), earlier: () => more, copies: () => [],
  historyStatus: () => ({ text: "", loading: false, retry: false }),
  send: async (_h: string, _id: string, text: string) => { sent.push(text); return { ok: true, said: "" }; },
};
const agents = new Proxy(known, { get: (o, k) => k in o ? o[k as string] : async () => undefined }) as unknown as Agents;

const long = (i: number) => `Reply ${i}. ` + "The wall follows the slope in four rises, so each run stays level and the gate keeps its height. ".repeat(3) +
  "\n\n- The bench moves one metre east\n- The ivy starts at the second rise\n\n" + "In evening light it leaves the stone visible from the path. ".repeat(4);
let n = 0;
const line = (who: AgentLine["who"], text: string, at: number): AgentLine =>
  ({ key: keys + n++, who, text, at, ...(who === "agent" ? { replyMs: at * 1000 } : {}) }) as AgentLine;
for (let i = 0; i < 14; i++) lines.push(line("user", `Question ${i}?`, 1_790_000_000 + i * 60), line("agent", long(i), 1_790_000_030 + i * 60));

const render = threads(agents, () => {});
render(ME, true);
const draw = () => render(ME, true);
document.querySelector<HTMLElement>("#groups button[data-thread],#groups button[data-shortcut]")!.click();

const record = document.getElementById("record")!, list = document.getElementById("lines")!;
/** Some frames. A page nobody sees gets few or none: then it is a wait, long enough for one. */
const frames = (k = 3) => new Promise<void>((done) => { setTimeout(done, 1500); const f = () => k-- ? requestAnimationFrame(f) : done(); f(); });
const scrollTo = async (top: number) => { record.scrollTop = top; record.dispatchEvent(new Event("scroll")); await frames(); };
const end = () => Math.round(record.scrollHeight - record.scrollTop - record.clientHeight);
const scale = () => record.getBoundingClientRect().height / record.offsetHeight;
/** The words under the reader's eye: the paragraph or point nearest a third of the way down (or `down` of it), and how
 *  far they have moved since. */
function eye(down = 1 / 3) {
  const box = record.getBoundingClientRect(), at = box.top + box.height * down;
  const blocks = [...list.querySelectorAll<HTMLElement>("article p,article li")].filter((e) => e.getBoundingClientRect().height);
  const near = blocks.sort((a, b) => Math.abs(a.getBoundingClientRect().top - at) - Math.abs(b.getBoundingClientRect().top - at))[0]!;
  const starts = (a: Element) => a.querySelector(".prose")?.textContent?.trim().slice(0, 40);
  const said = near.textContent!, row = starts(near.closest("article")!);
  const now = () => [...list.querySelectorAll<HTMLElement>("article")].filter((a) => starts(a) === row)
    .flatMap((a) => [...a.querySelectorAll<HTMLElement>("p,li")]).find((e) => e.textContent!.startsWith(said.slice(0, 200)));
  const top = near.getBoundingClientRect().top;
  return () => { const e = now(); return e ? Math.round((e.getBoundingClientRect().top - top) * 10) / 10 : null; };
}
const middle = async () => { await scrollTo(0); await scrollTo((record.scrollHeight - record.clientHeight) / 2); };
const bottom = () => scrollTo(record.scrollHeight);
const fresh = () => { const b = document.getElementById("new-messages"); return !!b && b.getClientRects().length > 0; };
const reply = (words: string) => { lines = [...lines, line("agent", words, 1_790_009_000 + n)]; draw(); };
const rekey = () => { keys += "x"; lines = lines.map((l) => ({ ...l, key: keys + n++ })); };
const wheel = (by: number) => scrollTo(record.scrollTop + by);

type Seen = { name: string; ok: boolean; got: unknown };
/** Each on its own: what the reader has under their eye, before and after. */
export async function run(): Promise<Seen[]> {
  const out: Seen[] = [];
  const say = (name: string, ok: boolean, got: unknown) => void out.push({ name, ok, got });
  const still = (d: number | null) => d !== null && Math.abs(d) <= 2;
  await frames();
  say("a thread opens at its end", end() <= 2, end());

  await middle();
  let moved = eye();
  reply("A short new reply."); await frames();
  say("(a) a reply arrives below: nothing under the eye moves", still(moved()), moved());
  say("(a) and the arrow shows", fresh(), fresh());
  await bottom(); await middle();
  reply("A short new reply."); await frames();
  say("(a) and again when it says the same words again", fresh(), fresh());

  await middle();
  moved = eye();
  for (let i = 0; i < 4; i++) { const last = lines.at(-1)!; lines = [...lines.slice(0, -1), { ...last, text: last.text + " It grows by some words, and some more." }]; draw(); await frames(1); }
  await frames();
  say("(b) the last reply grows: nothing moves", still(moved()), moved());

  const grow = async (which: (r: DOMRect, edge: number) => boolean) => {
    const edge = record.getBoundingClientRect().top;
    const i = [...list.children].findLastIndex((r) => which(r.getBoundingClientRect(), edge));
    lines = lines.map((l, k) => k === i ? { ...l, text: l.text + "\n\nOne more paragraph." } : l); draw(); await frames();
  };
  await middle();
  moved = eye();
  await grow((r, edge) => r.bottom < edge && r.height > 100 * scale());
  say("(b) a reply above grows: nothing moves", still(moved()), moved());

  await middle();
  await wheel(list.querySelectorAll("article.agent")[9]!.getBoundingClientRect().top / scale() - record.getBoundingClientRect().top / scale() + 60);
  moved = eye(0);
  await grow((r, edge) => r.top < edge && r.bottom > edge);
  say("(b) the reply they are in grows at its end: the words at the top stay", still(moved()), moved());

  await middle();
  moved = eye();
  rekey(); reply("New keys, and one new reply."); await frames();
  say("(c) a refreshed snapshot, new keys: nothing moves", still(moved()), moved());

  await middle();
  moved = eye();
  rekey(); lines = [line("user", "Older question?", 1_789_000_000), line("agent", "Older. " + long(99), 1_789_000_030), ...lines]; draw(); await frames();
  say("(c) new keys and older messages above: nothing moves", still(moved()), moved());

  await middle();
  moved = eye();
  {
    const above = [...list.children].reverse().find((r) => r.getBoundingClientRect().bottom < record.getBoundingClientRect().top)!;
    const canvas = document.createElement("canvas"); canvas.width = 300; canvas.height = 240;
    const img = new Image(); above.append(img); await frames();
    img.src = canvas.toDataURL(); await img.decode().catch(() => {}); await frames(5);
    say("(d) a picture above loads: nothing moves", still(moved()) && img.offsetHeight > 100, [moved(), img.offsetHeight]);
    img.remove(); await frames();
  }

  await bottom();
  await wheel(-30);
  moved = eye();
  reply("Thirty pixels up is not the end."); await frames();
  say("30 px above the end: nothing moves", still(moved()), moved());

  await bottom();
  say("at the end the arrow is gone", !fresh(), fresh());
  reply("Followed. " + long(50)); await frames();
  say("at the end: a new reply is followed", end() <= 2, end());
  await wheel(-4);
  reply("Not followed."); await frames();
  say("a scroll of 4 px up stops that", end() > 2, end());
  document.getElementById("new-messages")?.click(); await frames();
  say("the arrow goes to the end", end() <= 2 && !fresh(), end());
  reply("Followed again."); await frames();
  say("and following starts again", end() <= 2, end());

  await wheel(-300);
  reply("Below what they read."); await frames();
  const shown = fresh();
  const button = document.getElementById("new-messages"), box = button?.getBoundingClientRect();
  const under = document.querySelector("#chat footer")!.getBoundingClientRect().top;
  say("the arrow is big enough, says what it does and stays off the message box", !!box && box.width >= 38 && box.height >= 38 && box.bottom <= under &&
    button!.getAttribute("aria-label") === "New message, go to the end" && !button!.textContent!.trim(), box && [box.width, box.height, under - box.bottom]);
  await wheel(record.scrollHeight - record.scrollTop - record.clientHeight - 6);
  say("it goes once the last message is in view, short of the very end", shown && !fresh() && end() > 2, [shown, fresh(), end()]);

  await middle();
  const draft = document.getElementById("draft") as HTMLTextAreaElement;
  draft.value = "And the gate?"; draft.dispatchEvent(new Event("input"));
  document.getElementById("send")!.click();
  lines = [...lines, { ...line("you", "And the gate?", 1_790_020_000), sent: "waiting" }]; draw(); await frames();
  say("sending a message goes to the end", end() <= 2 && sent.length === 1, [end(), sent.length]);

  await middle();
  const words = [...list.querySelectorAll<HTMLElement>("article.agent p")].find((p) => p.getBoundingClientRect().top > record.getBoundingClientRect().top)!;
  // Under a finger, words are chosen by Select text in the message's menu.
  const opens = (on: Element) => { const at = on.getBoundingClientRect(); on.dispatchEvent(new MouseEvent("contextmenu",
    { bubbles: true, cancelable: true, composed: true, button: 2, clientX: at.left + 20, clientY: at.top + 8 })); };
  if (document.querySelector("#threads.finger")) {
    opens(words);
    [...document.querySelectorAll<HTMLElement>(".context-menu button")].find((b) => b.textContent === "Select text")!.click();
  } else getSelection()!.selectAllChildren(words);
  const chosen = getSelection()!.toString();
  reply("Someone else's line."); await frames();
  say("chosen text stays chosen when a reply arrives", !!chosen && getSelection()!.toString() === chosen, getSelection()!.toString().slice(0, 40));
  getSelection()!.removeAllRanges();

  await bottom();
  const touch = (type: string, on: boolean) => {
    const t = new Touch({ identifier: 1, target: record, clientX: 100, clientY: 200 });
    record.dispatchEvent(new TouchEvent(type, { bubbles: true, touches: on ? [t] : [], changedTouches: [t] }));
  };
  if (typeof Touch === "function") {
    touch("touchstart", true);
    moved = eye();
    reply("While a finger is down."); await frames();
    say("a finger on the page: nothing moves under it", still(moved()), moved());
    touch("touchend", false); await frames();
    say("and once lifted at the end, it follows", end() <= 2, end());
  }

  // A message's menu, on a row that stays while somebody else writes: still up, still that message's, nothing moved.
  const menu = () => !!document.querySelector<HTMLElement>(".context-menu")?.getClientRects().length;
  const item = (name: string) => [...document.querySelectorAll<HTMLElement>(".context-menu button")].find((b) => b.textContent === name);
  for (const where of ["in the middle", "at the end"]) {
    await (where === "at the end" ? bottom() : middle());
    // Words no other message has.
    lines = lines.map((l, i) => l.who === "agent" ? { ...l, text: `Row ${i}. ` + l.text.replace(/^Row \d+\. /, "") } : l); draw(); await frames();
    const edge = record.getBoundingClientRect(), prose = [...list.querySelectorAll<HTMLElement>("article.agent .prose")];
    const on = prose.filter((e) => { const b = e.getBoundingClientRect(); return b.bottom > edge.top + 30 && b.top < edge.bottom - 30; }).pop()!;
    const row = on.closest("article")!, first = /^Row \d+\./.exec(on.textContent!.trim())![0];
    opens(on);
    const up = menu();
    moved = eye();
    reply("Somebody else wrote. " + long(60)); await frames();
    rekey(); draw(); await frames();
    say(`a message's menu is up ${where} and a reply arrives: it stays, and nothing moves under it`, up && menu() && still(moved()), [up, menu(), moved()]);
    draft.value = "";
    item("Reply with a quote")?.click(); await frames();
    say(`and it is still that message's menu ${where}`, row.isConnected && draft.value.startsWith("> " + first) && !menu(), [first, row.isConnected, draft.value.slice(0, 40)]);
    if (where === "at the end") say("once it closes at the end, the reply is followed", end() <= 2, end());
    opens(on);
    say(`a kept message opens its menu again ${where}`, menu() && row.isConnected, menu());
    document.querySelector(".context-menu")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await frames();
    // The ••• on that row, too.
    row.querySelector<HTMLElement>(".message-more")!.click();
    const byButton = menu();
    reply("And once more, " + where); await frames();
    say(`its ••• does too, and stays through a reply ${where}`, byButton && menu(), [byButton, menu()]);
    draft.value = "";
    item("Reply with a quote")?.click(); await frames();
    say(`for that same message ${where}`, draft.value.startsWith("> " + first), draft.value.slice(0, 40));
  }
  draft.value = ""; draft.dispatchEvent(new Event("input"));

  // The same on the messages Show earlier brought, near the start of what is loaded.
  const older = (k: number) => [0, 1, 2].flatMap((i) => [line("user", `Earlier question ${k}.${i}?`, 1_780_000_000 - k * 1000 + i * 60),
    line("agent", `Early ${k}.${i}. ` + long(200 + k * 10 + i), 1_780_000_030 - k * 1000 + i * 60)]);
  lines = [...older(1), ...lines]; draw(); await frames();
  await scrollTo(0); await wheel(40);
  const early = [...list.querySelectorAll<HTMLElement>("article.agent .prose")].find((e) => e.textContent!.startsWith("Early 1.0"))!;
  opens(early);
  const raised = menu();
  moved = eye();
  lines = [...older(2), ...lines]; draw(); await frames();
  say("an earlier message's menu is up and older ones load above: it stays, and nothing moves under it", raised && menu() && still(moved()), [raised, menu(), moved()]);
  reply("Said far below. " + long(70)); await frames();
  say("and a reply far below: still up, with the arrow showing", menu() && still(moved()) && fresh(), [menu(), moved(), fresh()]);
  item("Reply with a quote")?.click(); await frames();
  say("it is still that earlier message's menu", early.isConnected && draft.value.startsWith("> Early 1.0."), draft.value.slice(0, 40));
  draft.value = ""; draft.dispatchEvent(new Event("input"));
  early.closest("article")!.querySelector<HTMLElement>(".message-more")!.click();
  const again = menu();
  await wheel(200);
  say("their own scroll still closes it", again && !menu(), [again, menu()]);

  await middle();
  moved = eye();
  const chat = document.getElementById("chat")!.style;
  chat.maxHeight = "60vh"; await frames(); chat.maxHeight = ""; await frames();
  say("a keyboard comes and goes: nothing moves", still(moved()), moved());

  await bottom();
  record.style.marginBottom = "40px"; await frames();
  record.style.marginBottom = ""; void record.scrollTop;
  record.style.marginBottom = "150px"; await frames();
  say("the window grows and shrinks at once: still at the end", end() <= 2, end());
  record.style.marginBottom = ""; await frames();

  // A phone's list takes the place of the conversation, and gives it back.
  const away = async (meanwhile?: () => void) => {
    chat.display = "none"; await frames();
    meanwhile?.(); await frames();
    chat.display = ""; await frames();
  };
  await middle();
  moved = eye();
  await away();
  say("put away and brought back: nothing moves", still(moved()), moved());
  moved = eye();
  await away(() => reply("Said while the list was open."));
  say("a reply while it is away: nothing moves", still(moved()), moved());
  await bottom();
  await away(() => reply("Said while the list was open, again."));
  say("away from the end, a reply, and back: at the end", end() <= 2, end());

  // A line of steps, opened: a press on the same spot opens and closes it, whatever comes meanwhile.
  const working = (on: boolean) => { (session as { state: string }).state = on ? "working" : "idle"; };
  const steps = (...did: string[]) => ({ ...line("note", did.join(" · "), 1_790_030_000), steps: did }) as AgentLine;
  const summary = () => [...list.querySelectorAll<HTMLElement>(".steps summary")].pop()!;
  const is = () => (summary().parentElement as HTMLDetailsElement).open;
  for (const where of ["at the end", "with a reply under it"]) {
    await bottom();
    working(true);
    const before = lines;
    lines = [...before, line("user", "And the path?", 1_790_029_000), steps("Read: path.md")]; draw(); await frames();
    say(`a working session's steps are one closed line ${where}`, end() <= 2 && !is() && /^Working: 1 step · now Read: path.md$/.test(summary().textContent!), [end(), summary().textContent]);
    const own = summary(), top = own.getBoundingClientRect().top, spot = () => Math.round((summary().getBoundingClientRect().top - top) * 10) / 10;
    own.focus(); own.click(); await frames();
    say(`opened, the line stays under the pointer ${where}`, is() && still(spot()), [is(), spot()]);
    lines = [...lines.slice(0, -1), steps("Read: path.md", "Edit: path.md", "Bash: npm test", "Read: gate.md", "Edit: gate.md", "Bash: npm test")]; draw(); await frames();
    say(`and as more steps come in, with the keyboard on it ${where}`, is() && still(spot()) && summary() === own && document.activeElement === own, [is(), spot(), summary() === own]);
    if (where !== "at the end") {
      reply("The path is done. " + long(80)); await frames();
      say("a reply arrives under the open line: it stays, and the arrow shows", is() && still(spot()) && fresh(), [is(), spot(), fresh()]);
    }
    working(false); draw(); await frames();
    say(`the turn ends: still open, still there ${where}`, is() && still(spot()) && summary() === own && summary().textContent === "Worked: 6 steps", [is(), spot(), summary().textContent]);
    const box = own.getBoundingClientRect(), under = document.elementFromPoint(box.left + 30, top + box.height / 2);
    say(`the same spot presses it again ${where}`, !!under && own.contains(under), under?.outerHTML.slice(0, 80));
    own.click(); await frames();
    if (where === "at the end") {
      reply("Followed once it is closed. " + long(81)); await frames();
      say("closed at the end, the next reply is followed", !is() && end() <= 2, [is(), end()]);
    } else say("closed, with a reply under it: it stays", !is() && still(spot()), [is(), spot()]);
  }
  // The next turn begins: at first the session only says that it works, then it takes a step of its own. In a long
  // thread the finished line's steps then come cut short.
  const did = ["Bash: npm run build and then a good deal more, to be cut short later on", "Edit: path.md"];
  lines = [...lines, steps(...did), line("agent", "Built.", 1_790_030_500)]; draw(); await bottom();
  const done = summary();
  done.click(); await frames();
  const at = done.getBoundingClientRect().top, off = () => Math.round((done.getBoundingClientRect().top - at) * 10) / 10;
  working(true); draw(); await frames();
  say("a new turn that has done nothing yet: the finished line still says Worked", summary() === done && done.textContent === "Worked: 2 steps", summary().textContent);
  lines = [...lines.map((l) => l.steps?.[0] === did[0] ? { ...l, steps: [did[0]!.slice(0, 59) + "…", did[1]!] } : l), { ...steps("Read: gate.md"), at: 1_790_030_900 }]; draw(); await frames();
  say("its first step has a line of its own, and the finished one stays open and in place", done.isConnected && (done.parentElement as HTMLDetailsElement).open && still(off()) &&
    done.textContent === "Worked: 2 steps" && summary() !== done && summary().textContent === "Working: 1 step · now Read: gate.md", [done.isConnected, off(), done.textContent, summary().textContent]);
  done.click(); working(false); draw(); await frames();
  // Scrolled to the end with the open list still in view: a second press may be on its way there.
  lines = [...lines, steps("Read: path.md", "Edit: path.md")]; draw(); await bottom();
  summary().click(); await frames(); await bottom();
  moved = (() => { const top = summary().getBoundingClientRect().top; return () => Math.round((summary().getBoundingClientRect().top - top) * 10) / 10; })();
  reply("Under the open list. " + long(82)); await frames();
  say("an open list in view at the end: a reply doesn't take it away, and the arrow shows", is() && still(moved()) && fresh(), [is(), moved(), fresh()]);
  return out;
}
(window as unknown as { place: { run: typeof run; middle: typeof middle; reply: typeof reply } }).place = { run, middle, reply };
