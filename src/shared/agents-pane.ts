import { interactionPanel } from "./agent-interaction.js";
import type { OpenQuestion } from "./agent-questions.js";
import type { exportActions } from "../agents/downloads.js";
import { commandPicker, slash, type Commands } from "./agent-commands.js";
import { messageHeading } from "./agent-time.js";
import { agentDraft } from "./agent-draft.js";
import { richText } from "../agents/rich.js";
import { copyMessage } from "../agents/copy.js";
import { allowance, type Usage } from "./agent-usage.js";
import { switchLabels as ANSWERS } from "./agents-switch-words.js";
import type { Controls, Hud, UiAction } from "nswp-sdk/ui";
import type { AgentSession } from "./agents-format.js";
import type { Agents, SendResult } from "./agents.js";
import type { Follow } from "../agents/endings.js";
import { cardIn } from "../agents/comment-card.js";

export type Filter = "all" | "codex" | "claude" | "working" | "asks";
export type Conversation = Parameters<Controls["letters"]["attach"]>[0];
export interface Selection {
  files: ReturnType<typeof exportActions>;
  steer?: string;
  model?: string;
  showCommands?: boolean;
  commandMenu(): Commands | undefined;
  execute(query:string): {ok:boolean;said:string};
  /** A press on Send while whoever answers has surely run out (agents-hold.ts): what to say, and whether the words were
   *  put in the draft. Null where it goes. */
  holds?(words?:string): {said:string;kept:boolean} | null;
  /** What to say as long as it is held; "" for nothing. */
  holding?(): string;
  /** "Send anyway": the next press goes. */
  anyway?(): void;
  host: string;
  session: string;
  remote?: string;
  conversation: Conversation;
  /** Where the message it just sent is by now (`SendResult.line`). */
  sentNow(line: string): string;
  paneLines(): { key:string; at:number; undated?:boolean; who:string; text:string; agent:boolean; format:boolean; outgoing:boolean;
    /** It was cut: what its button says, and what brings the rest. */ more?:string; showMore?:()=>void; asking?:boolean }[];
}
interface View {
  owner: string;
  review?: OpenQuestion;
  selected: Selection | null;
  session?: AgentSession | null;
  query: string;
  filter: Filter;
  counts: Record<Filter,number>;
  matches: number;
  usage?: Usage;
  actions: UiAction[];
}

// Only the client's own menu receives this pane. Never mount in the world frame's chat-only HUD.
// The kit continues to own the tab strip, scrollable actions, messages, footer and key handling.
export function agentsPane(menu: Hud, filter: (show: Filter, query: string) => void, agents: Agents, sent?: Follow["sent"]) {
  const root = menu.element.shadowRoot;
  const sheet = root?.querySelector<HTMLElement>(".sheet");
  const rows = sheet?.querySelector(".rows");
  const tabs = sheet?.querySelector(".tabs");
  if (!root || !sheet || !rows || !tabs) return;
  const css = new CSSStyleSheet();
  css.replaceSync(styles);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, css];
  function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text = "") {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  }
  const tools = el("div","agent-tools");
  const providers = el("div","agent-filters");
  const states = el("div","agent-filters");
  const search = el("input");
  search.type = "search";
  search.placeholder = "Search threads";
  search.setAttribute("aria-label",search.placeholder);
  const pane = el("section","agent-chat");
  pane.setAttribute("aria-label","Agent conversation");
  const head = el("header");
  const back = el("button","agent-back","‹ Threads");
  const title = el("b");
  const lead = el("small");
  const actions = el("div","agent-actions");
  head.append(back,title,lead,actions);
  const history = el("div","agent-history");
  history.tabIndex = 0;
  history.setAttribute("role","log");
  history.setAttribute("aria-label","Message history");
  const form = el("form");
  const draft = el("textarea");
  draft.rows = 2;
  draft.placeholder = "Message";
  const send = el("button","agent-send","Send");
  const anyway = el("button","agent-suggest",ANSWERS.anyway);
  anyway.hidden = true;
  const suggest = el("button","agent-suggest","Use suggestion · Space");
  suggest.type = "button";
  const status = el("small");
  status.setAttribute("role","status");
  form.append(status,anyway,suggest,draft,send);
  const panel = interactionPanel();
  let shownReview: OpenQuestion|undefined;
  pane.append(head,history,panel.element,form);
  const comment = cardIn(agents,form,history,sent);
  const empty = el("small","","No matching threads");
  tools.append(providers,search,states,empty);
  rows.before(tools);
  rows.after(pane);

  let view: View | null = null;
  let thread = "";
  let owner = "";
  let last = "";
  // The rest of a long message is on its way: it comes in below what they are reading, so the end isn't followed.
  let stays = false;
  let rendered = new Map<string,{text:string; node:HTMLElement}>();
  let reading = false;
  const drafts = new Map<string,string>();
  const used = new Map<string,string>();
  const pending = new Map<string,Selection>();
  const notices = new Map<string,string>();
  /** The message a thread's notice is about: from then on it says where that is, as the Agents page does. */
  const sentLines = new Map<string,string>();
  const choices: [Filter,string][] = [["all","All"],["codex","Codex"],["claude","Claude"],["asks","Waiting on you"],["working","Working"]];
  const buttons = choices.map(([value,label],i) => {
    const b = el("button");
    (i < 3 ? providers : states).append(b);
    b.onclick = () => filter(view?.filter === value ? "all" : value, search.value);
    return { value, label, b };
  });
  search.oninput = () => filter(view?.filter ?? "all",search.value);
  back.onclick = () => { reading = false; draw(); search.focus(); };
  const picker = commandPicker(draft,()=>pending.has(thread) ? undefined : view?.selected?.commandMenu(),query=>{
    const target=view?.selected;
    if (!target || !visible() || pending.has(thread)) return;
    const result = target.execute(query);
    notices.set(thread,result.said);
    sentLines.delete(thread);
    if (result.ok && slash(draft.value)) {
      draft.value="";
      drafts.delete(thread);
    }
    picker.reset();
    draw();
  });
  draft.before(picker.panel,picker.toggle);
  function edit() {
    if (!view || !thread) return;
    if (draft.value) drafts.set(thread,draft.value);
    else drafts.delete(thread);
    const query = slash(draft.value);
    send.textContent = query ? "Run" : "Send";
    picker.draw();
    send.disabled = !draft.value.trim() || pending.has(thread) || (!query && !view.session?.can.includes("send")) ||
      view.session?.remote !== view.selected?.remote;
    const next = view.selected?.conversation.suggestion?.();
    const can = view.session?.can.includes("send") && view.session.remote === view.selected?.remote &&
      (view.session.state === "idle" || view.session.state === "stopped");
    suggest.hidden = !!draft.value || !can || pending.has(thread) || !next || used.get(thread) === next;
    draft.placeholder = suggest.hidden ? "Message" : next!;
  }
  draft.oninput = edit;
  function accept() {
    if (suggest.hidden || draft.value || !view?.selected || !visible()) return false;
    const value = view.selected.conversation.suggestion?.();
    if (!value || value !== draft.placeholder) return false;
    used.set(thread,value);
    draft.value = value;
    edit();
    draft.focus();
    draft.setSelectionRange(value.length,value.length);
    return true;
  }
  suggest.onclick = () => { accept(); };
  anyway.onclick = () => {
    if (anyway.hidden || send.disabled || !visible()) return;
    view?.selected?.anyway?.();
    send.click();
  };
  agentDraft(draft, send, accept);
  for (const field of [draft,search]) field.addEventListener("keydown", e => {
    if (e instanceof KeyboardEvent && e.key === "Escape") { e.preventDefault(); menu.setOpen(false); }
  });
  send.onclick = async () => {
    const target = view?.selected;
    const key = thread;
    const account = owner;
    if (!target || view?.review || !key || !visible() || send.disabled || pending.has(key)) return;
    picker.reset();
    const words = draft.value;
    const prior = target.conversation.suggestion?.();
    if (!slash(words) && target.holds?.(words)) { notices.delete(key); sentLines.delete(key); return draw(); }
    sentLines.delete(key);
    if (prior) used.set(key,prior);
    pending.set(key,target);
    notices.set(key,"Sending…");
    draw();
    const result = await target.conversation.send(words).catch(() => ({ ok:false, said:"Check the conversation before retrying." }));
    if (owner !== account || pending.get(key) !== target) return;
    pending.delete(key);
    if (result.ok && drafts.get(key) === words) drafts.delete(key);
    notices.set(key,result.said);
    const line = (result as SendResult).line;
    if (result.ok && line) sentLines.set(key,line);
    if (thread === key) draft.value = drafts.get(key) ?? "";
    draw();
  };
  const visible = () => menu.tab === "agents" && !menu.element.hidden;
  function seen() {
    if (visible() && !document.hidden && history.clientHeight && history.scrollHeight - history.scrollTop - history.clientHeight < 24)
      view?.selected?.conversation.seen?.();
  }
  history.onscroll = seen;
  function draw() {
    const active = !!view && visible();
    sheet!.classList.toggle("agent-split",active);
    comment.draw(active && view ? view.owner : null, active && view?.selected ? {...view.selected, id:view.selected.session} : null);
    if (!active || !view) {
      panel.clear();
      shownReview = undefined;
      return;
    }
    if (search.value !== view.query) search.value = view.query;
    for (const {value,label,b} of buttons) {
      b.textContent = label + " (" + view.counts[value] + ")";
      b.setAttribute("aria-pressed",String(value === view.filter));
    }
    empty.hidden = view.matches !== 0;
    const {selected,session} = view;
    const key = selected && session ? selected.host + "/" + selected.session : "";
    const changed = key !== thread;
    if (changed) {
      picker.reset();
      rendered.clear();
      thread = key;
      draft.value = drafts.get(key) ?? "";
      last = "";
      reading = !!key;
    }
    sheet!.classList.toggle("agent-reading",reading && !!key);
    form.hidden = !key || !!view.review;
    const current = key ? view.review : undefined;
    if (changed || current !== shownReview) {
      panel.clear();
      shownReview = current;
    }
    if (!key || !selected || !session) {
      title.textContent = "Choose a thread";
      lead.textContent = "Select a conversation to read and reply.";
      history.replaceChildren();
      return;
    }
    if (current) panel.update(current.request, async (id, answers) => {
      if (!visible() || view?.selected !== selected || view.review !== current)
        return {answered:false,ok:false,why:"Reopen the thread to review this request.",content:{}};
      return current.submit(id,answers);
    });
    const c = selected.conversation;
    const keep = new Set<HTMLElement>();
    for (const action of view.actions) {
      let b = Array.from(actions.querySelectorAll("button")).find(node => node.dataset.action === action.id);
      if (!b) {
        b = el("button");
        b.dataset.action = action.id;
        actions.append(b);
      }
      b.textContent = typeof action.label === "string" ? action.label : action.label();
      if (action.on) b.setAttribute("aria-pressed",String(action.on()));
      else b.removeAttribute("aria-pressed");
      b.onclick = () => { if (visible() && view?.selected === selected) void action.act(); };
      keep.add(b);
    }
    for (const child of actions.querySelectorAll("button")) if (!keep.has(child)) child.remove();
    const name = session.title || "Untitled thread";
    title.textContent = name;
    lead.textContent = (c.lead?.(name) ?? "") + " · " + allowance(view.usage).text;
    draft.setAttribute("aria-label","Write to " + name);
    draft.maxLength = c.limit ?? 2000;
    // Held (agents-hold.ts): it says so as long as that holds, not a moment longer.
    const wait = draft.value.trim() && !pending.has(key) ? selected.holding?.() ?? "" : "";
    anyway.hidden = !wait;
    const sent = sentLines.get(key);
    status.textContent = session.remote !== selected.remote ? "Destination changed. Reopen the thread." : wait || (sent ? selected.sentNow(sent) : notices.get(key) ?? "");
    edit();
    const lines = selected.paneLines();
    const stamp = JSON.stringify(lines);
    if (last !== stamp) {
      const asking = lines.some(l => l.asking);
      stays = !changed && (stays || asking);
      const atEnd = changed || !stays && history.scrollHeight - history.scrollTop - history.clientHeight < 32;
      const before = history.scrollHeight;
      const first = history.firstElementChild?.getAttribute("data-key");
      const top = history.scrollTop;
      const next = new Map<string,{text:string; node:HTMLElement}>();
      history.replaceChildren(...lines.map(l => {
        const item = el("article",l.outgoing ? "outgoing" : "");
        item.dataset.key = l.key;
        const kept = rendered.get(l.key);
        const content = !l.format ? el("div","",l.text) : kept?.text === l.text ? kept.node : richText(l.text,l.agent ? selected.files.button : undefined);
        if (l.format) next.set(l.key,{text:l.text,node:content});
        const author = el("b","",l.agent ? (session.kind === "codex" ? "Codex" : "Claude") : l.who);
        item.append(messageHeading(author,l.undated ? 0 : l.at),content);
        if (l.showMore) {
          const more = el("button","",l.more);
          more.type = "button";
          more.disabled = !!l.asking;
          more.onclick = l.showMore;
          item.append(more);
        }
        if (l.text) item.append(copyMessage(l.text));
        return item;
      }));
      selected.files.restore(history);
      rendered = next;
      last = stamp;
      if (atEnd) history.scrollTop = history.scrollHeight;
      else if (stays) history.scrollTop = top;
      else if (first && lines[0]?.key !== first) history.scrollTop = top + history.scrollHeight - before;
      stays = asking;
      requestAnimationFrame(seen);
    }
  }
  // The HUD replaces tab buttons when switching sections. Observe only the kit's visibility and tab strip.
  const observer = new MutationObserver(draw);
  observer.observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-selected"]});
  observer.observe(sheet,{attributes:true,attributeFilter:["hidden"]});
  observer.observe(menu.element,{attributes:true,attributeFilter:["hidden"]});
  return {
    visible,
    select() { reading = true; },
    update(next: View | null) {
      if (owner !== (next?.owner ?? "")) {
        panel.clear();
        shownReview = undefined;
        owner = next?.owner ?? "";
        picker.reset();
        drafts.clear(); pending.clear(); notices.clear(); sentLines.clear(); used.clear();
        thread = last = search.value = draft.value = title.textContent = lead.textContent = status.textContent = "";
        draft.placeholder = "Message";
        actions.replaceChildren();
        rendered.clear();
        history.replaceChildren();
      }
      view = next;
      draw();
    },
    dispose() { panel.clear(); observer.disconnect(); tools.remove(); pane.remove(); sheet.classList.remove("agent-split","agent-reading"); },
  };
}

const styles = `
.agent-tools, .agent-chat {display:none}
.sheet.agent-split:not([hidden]) {
  z-index:10; width:min(1180px,96vw); height:min(76dvh,780px,calc(100dvh - 154px)) !important;
  max-height:none; display:grid; grid-template-columns:clamp(280px,32%,380px) minmax(0,1fr);
  grid-template-rows:auto auto minmax(0,1fr) auto auto auto auto;
}
.agent-split > :is(.tabbar,.note,.says,.foot) {grid-column:1/-1}
.agent-split > .room {display:none}
.agent-split > .rows {grid-area:3/1;grid-template-columns:minmax(0,1fr);align-content:start;min-height:0;min-width:0;gap:4px;padding:8px}
.agent-split .rows .row {padding:9px 10px;min-width:0;overflow-wrap:anywhere}
.agent-split .rows .row[aria-pressed=true] {background:rgba(var(--accent),.14);border-left:3px solid rgb(var(--accent))}
.agent-split .rows .row .state {display:none}
.agent-split .rows .row:has(.detail) .grow {font-weight:600}
.agent-split .rows .row .detail {font-weight:400;font-size:.91em;margin-top:4px}
.agent-split .agent-tools {grid-area:2/1;display:grid;padding:8px;gap:6px;min-width:0}
.agent-filters {display:flex;gap:4px}
.agent-split .agent-filters button,.agent-chat button {padding:8px;min-height:38px;border:1px solid rgba(var(--ink),.18);border-radius:7px;background:rgba(var(--ink),.045)}
.agent-split .agent-filters button {flex:auto;font-size:.86em;padding:6px 3px}
.agent-split .agent-filters button:is(:hover,[aria-pressed=true]),.agent-chat button:hover {color:rgb(var(--accent));background:rgba(var(--accent),.13);border-color:rgba(var(--accent),.48)}
.agent-split .agent-tools input,.agent-chat textarea {font:inherit;color:inherit;min-width:0;width:100%;background:rgba(0,0,0,.24);border:1px solid rgba(var(--ink),.24);padding:10px;border-radius:7px}
.agent-chat textarea::placeholder {color:rgba(var(--ink),.63);opacity:1}
.agent-chat textarea {resize:vertical;max-height:16dvh}
.agent-split .agent-chat {grid-area:2/2/4/3;display:flex;flex-direction:column;min-height:0;min-width:0;border-left:1px solid rgba(var(--accent),.25);background:rgba(var(--glass),.45);overflow-wrap:anywhere}
.agent-chat header,.agent-chat form {padding:12px 16px;overflow:auto;max-height:34%;flex:none}
.agent-chat > .agent-interaction {flex:none;min-height:0;max-height:56%;overflow:auto;margin:4px 8px 8px}
.agent-chat header {border-bottom:1px solid rgba(var(--ink),.14)}
.agent-chat header b {display:block;font-size:1.22em}
.agent-chat .agent-actions {display:flex;overflow-x:auto;gap:6px;padding-top:8px;scrollbar-width:thin}
.agent-chat .agent-actions button {min-height:34px;white-space:nowrap;font-size:.95em;padding:6px 10px}
.agent-chat .agent-actions button[aria-pressed=true] {box-shadow:inset 0 0 0 1px currentColor;color:var(--bitportal-accent)}
.agent-chat .agent-actions:empty {display:none}
.agent-chat .agent-history, .agent-chat textarea {font-size:1.1em}
.agent-chat header small {font-size:.93em;margin-top:4px}
.agent-chat small {display:block;color:rgba(var(--ink),.73);line-height:1.4}
.agent-history {flex:1;overflow:auto;overscroll-behavior:contain;padding:0 16px;min-height:0;scrollbar-width:thin}
.agent-history article {padding:10px 12px;white-space:pre-wrap;line-height:1.48;margin:12px 0;max-width:94%}
.agent-history .message-heading {display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;margin-bottom:3px}
.agent-history .message-heading b {color:rgb(var(--accent));font-size:.88em}
.agent-history .message-heading time {order:1;font-size:.82em;color:rgba(var(--ink),.74);font-variant-numeric:tabular-nums;white-space:normal}
.agent-history .prose {white-space:normal;overflow-wrap:anywhere}
.agent-history .prose.verbatim,.agent-history .prose pre {white-space:pre-wrap}
.agent-history .prose :is(p,li) {white-space:pre-line}
.agent-history .prose :is(h3,h4,h5,p,ul,ol,blockquote,.snippet,.table-scroll) {margin:.6em 0}
.agent-history .prose > :first-child {margin-top:0}
.agent-history .prose :is(h3,h4,h5) {font-size:1.1em}
.agent-history .prose :is(ul,ol) {padding-left:1.5em}
.agent-history .prose li.task {list-style:none;margin-left:-1.25em}
.agent-history .prose blockquote {border-left:3px solid rgb(var(--accent));padding-left:.8em}
.agent-history .prose a {color:rgb(var(--accent))}
.agent-history .prose a small {display:inline}
.agent-history .prose :is(table,pre,code,.snippet) {background:rgba(0,0,0,.2)}
.agent-history .prose code {font:.9em/1.5 monospace}
.agent-history .prose :is(pre,.table-scroll) {overflow:auto;max-height:36dvh}
.agent-history .prose pre {padding:10px;margin:0}
.agent-history .prose pre code {background:none}
.agent-history .prose table {border-collapse:collapse;width:100%;text-align:left}
.agent-history .prose :is(td,th) {min-width:5em;padding:4px 8px;border:1px solid rgba(var(--ink),.23)}
.agent-history .prose .right {text-align:right}
.agent-history .prose .center {text-align:center}
.agent-history .snippet > div:first-child {display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:4px 8px}
.agent-history .snippet span {margin-right:auto}
.agent-history .agent-download {max-width:100%;min-height:44px;white-space:normal;overflow-wrap:anywhere}
.agent-history .snippet button {min-height:32px;padding:4px 8px}
.agent-history .art :is(svg,canvas) {width:100%;max-height:30dvh}
.agent-history .outgoing {background:rgba(var(--ink),.09);margin-left:auto;width:fit-content;border-radius:12px 4px 12px 12px}
.agent-history .outgoing b {color:rgba(var(--ink),.7)}
.agent-chat form:not([hidden]) {border-top:1px solid rgba(var(--ink),.14);display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px}
.agent-chat .agent-commands {grid-column:1/-1;max-height:15dvh;overflow:auto;overscroll-behavior:contain;background:rgba(0,0,0,.18)}
.agent-chat .agent-commands button {display:flex;align-items:center;gap:12px;min-height:40px;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere}
.agent-chat .agent-slash,.agent-chat .agent-commands b {color:var(--bitportal-accent)}
.agent-chat :is(form small,.agent-suggest) {grid-column:1/-1}
.agent-chat small:empty,.agent-chat .agent-back,.agent-chat [hidden] {display:none}
.agent-chat button.copy-message {display:block;font-size:.82em;color:rgba(var(--ink),.75);border:none;background:transparent;padding:4px 0;min-height:30px}
.agent-chat .comment-card:not([hidden]) {flex:none;padding:10px 16px;border-top:1px solid rgba(var(--accent),.48)}
.agent-chat .comment-card :is(.comment-body,pre) {overflow:auto;overflow-wrap:anywhere;white-space:pre-wrap}
.agent-chat .comment-card .comment-body {max-height:26dvh;white-space:normal}
.agent-chat .comment-card p {white-space:pre-wrap;margin:6px 0}
.agent-chat .comment-card figure {margin:6px 0}
.agent-chat .comment-card canvas {display:block;max-width:100%;max-height:13dvh}
.agent-chat .comment-actions:not([hidden]) {display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.agent-chat .comment-card button:disabled {opacity:.45;cursor:default}
.agent-chat .agent-send {padding:10px 18px;background:rgb(var(--accent));color:rgb(var(--glass));font-weight:bold}
.agent-chat .agent-send:disabled {opacity:.45;cursor:default}
@media(max-width:740px){
  .sheet.agent-split:not([hidden]) {grid-template-columns:minmax(0,1fr)}
  .agent-split.agent-reading :is(.rows,.agent-tools), .agent-split:not(.agent-reading) .agent-chat {display:none}
  .agent-split.agent-reading .agent-chat {grid-column:1; border-left:0}
  .agent-chat .agent-back {display:block;float:right;margin-left:6px}
}
@media(max-height:660px){
  .sheet.agent-split:not([hidden]) {height:88dvh !important;bottom:6dvh !important}
  .agent-split .agent-chat header,.agent-split .agent-chat form {padding:6px 10px}
  .agent-chat .agent-actions button {min-height:28px;padding:4px 9px}
  .agent-split > .note:not(.said) {max-height:3em;overflow:auto}
}
`;
