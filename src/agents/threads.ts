import { recentText } from "./continuation.js";
import { newThread, NEW_WORDS } from "./new-thread.js";
import { BOTH_EDITS, liveWords } from "./land-words.js";
import { voiceNote } from "./voice-note.js";
import { keepCursor } from "./keep-cursor.js";
import { interactionPanel } from "../shared/agent-interaction.js";
import { threadChoices } from "./thread-choices.js";
import { pageActions } from "./page-actions.js";
import { holdWhilePressed } from "./press-hold.js";
import { nextModels } from "./next-model.js";
import { exportActions, fileOffer } from "./downloads.js";
import { pictureView, type PictureView } from "./pictures.js";
import { commandPicker, commands, runCommand, slash } from "../shared/agent-commands.js";
import { agentDraft } from "../shared/agent-draft.js";
import { fileCards, fileReceipt, filesLabel, formatSize, previewFiles } from "./file-cards.js";
import { howMany, pickedFiles, roomFor, type Picked } from "./picked.js";
import { allowance, backAt, readUsage, type Usage } from "../shared/agent-usage.js";
import { copyMessage } from "./copy.js";
import { computerMic } from "./dictate.js";
import { inBitBrowser } from "../shared/shell-way.js";
import { richText } from "./rich.js";
import { shortNpub } from "@nswp/core";
import { asks, canBring, canShareAgentFiles, filesHeld, needsAllow, onSignedInChange, quietVault, reviewRoster } from "../shared/session.js";
import { readRoster } from "../shared/agent-roster.js";
import { mayShareFiles } from "../shared/agents-allow.js";
import { DAY, MOST_FILE, MOST_FILES, WEEK, WEEK_WORDS, download, mediaType, previewFile, sealedLength, signUpload, splitFile, uploadAll } from "./attachments.js";
import { isPicture, photoToSend } from "./photo.js";
import { describeDrawing, readDrawing, inkPreview } from "./spatial.js";
import { cardIn, sentComment } from "./comment-card.js";
import { readCommentMessage } from "../shared/comment-message.js";
import { address, consult, writable } from "./consult.js";
import { hardware, requestBox } from "./compute.js";
import { locator, messageLocator, taskLink } from "../shared/agent-backlog.js";
import { myRequests } from "./my-requests.js";
import { backlogView } from "./backlog.js";
import { boardView } from "./board.js";
import type { BoardDesk } from "../shared/board-desk.js";
import { contextMenus, fingerSized, quoted, type MenuItem } from "./menu.js";
import { readRequest } from "../shared/agent-compute.js";
import { pullRefresh } from "./refresh.js";
import { sidebar } from "./library.js";
import { keepPlace, type Row } from "./place.js";
import { getLibrary, markSeen, type Entry } from "../shared/agent-library.js";
import { reader } from "./read-aloud.js";
import { copySessionId } from "../shared/agent-session-id.js";
import { helperCard } from "../shared/agent-helper.js";
import { AGENTS_MOST_TEXT, resumeWords, stateWords, whyNoFiles, type AgentSession } from "../shared/agents-format.js";
import { ago, noAnswer, messageHeading, untilTime } from "../shared/agent-time.js";
import { holdBack } from "../shared/agents-hold.js";
import { carryRefs } from "../shared/agent-library.js";
import { switcher } from "../shared/agents-switch.js";
import { before as cameOf, givenBack, goesOnAt, olderIn, wholeChat } from "../shared/agents-one-chat.js";
import { besidesSent, endedWords, outWords, renameText, stepWords, stillInBox, waitsForBox, switchLabels as ANSWERS } from "../shared/agents-switch-words.js";
import { whoAnswers } from "./who-answers.js";
import { heldWords } from "./held-words.js";
import { withoutNote } from "../shared/agents-rest.js";
import { ANSWER_THERE, askedThere, cantReply, activeSteer, deliveryLabel, deliveryStep, overField, STEP, takenBack, typedIn, waitsFor } from "../shared/agent-delivery.js";
import type { Sent } from "./endings.js";
import { stepsLabel, type AgentLine, type Agents, type SendResult } from "../shared/agents.js";
import type { Voice } from "nswp-sdk/three";
import { findMark, lineName, type Again, type Mark, type Open } from "./open-again.js";
import type { News } from "./drafts.js";

const provider = (s: AgentSession) => s.kind === "codex" ? "Codex" : "Claude";
const label = (s: AgentSession) => s.title || "Untitled thread";
const NEEDS_FILES = "File sharing needs BitLogin permission. Try Send again.";
const NARROW = "(max-width: 449px)";
const ATTACH_KINDS = " of any size, audio or video under 2 MB, text, small SVG or OBJ files, or a Forge drawing";
const narrow = () => matchMedia(NARROW).matches;
/** Told on the message box as its words begin to go, and once they went or didn't. */
export const WORDS_MOVED = "agents-words-moved";

const MAYBE_SENT = "This was being sent when the page closed. Check above whether it arrived before you send it again.";

/** The box a headset's keys were opened for; `at`: the project of a first message; `sent`: its words have gone meanwhile. */
interface Typing { merge: ReturnType<typeof liveWords>; key: string; sent: boolean; at?: { host: string; folder: string } }
/** BitBrowser's private panel. Only the host/session pair identifies a thread. Never use its title or folder. */
export function threads(agents: Agents, settings: () => void, root: Document | ShadowRoot = document,
  xr?:{ capture():{label:string;text:string}; selection(value:unknown):void },
  /** Told of each message they pressed Send on, once it went or couldn't (endings.ts). */
  onSent?: (m: Sent) => void,
  /** The board as this device has it (shared/board-here.ts). Without one there is no board here. */
  desk?: BoardDesk) {
  const embedded = root !== document;
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.getElementById(id) as T;
  const button = (id: string) => el<HTMLButtonElement>(id);
  const panel = el("threads");
  const draft = el<HTMLTextAreaElement>("draft");
  const form = draft.form!;
  const status = el("status");
  const mic = button("voice");
  const delivery = el("delivery");
  const queue = button("queue");
  const steerButton = button("steer");
  const stopButton=button("stop-turn"), stopBox=el("turn-controls"), alerts=el("chat-alerts");
  let priorAlerts="";
  const modeHelp = el("delivery-help");
  const budget = el("allowance");
  const refresh = button("refresh-usage");
  const remaining = new Map<string,Usage>();
  const refreshing = new Set<string>();
  const failedUsage = new Set<string>();
  refresh.onclick = async () => {
    if (!selected || !owner || agents.session(selected.host,selected.id)?.kind !== "codex") return;
    const {host} = selected;
    const account = owner;
    const v = agents.computers().find(c => c.host.pubkey === host && c.host.owner === account && c.codexUsage);
    if (!v || refreshing.has(host)) return;
    refreshing.add(host);
    failedUsage.delete(host);
    draw();
    try {
      const answer = await agents.ask(v.host,"usage",{},15000);
      if (owner !== account) return;
      const u = answer.ok && readUsage(answer.content.usage);
      if (u) remaining.set(host,u);
      else failedUsage.add(host);
    } catch {
      if (owner === account) failedUsage.add(host);
    } finally {
      if (owner === account) { refreshing.delete(host); draw(); }
    }
  };
  let turn = "";
  /** The chat whose "After this step / Right now" they were shown. */
  let choosing = "";
  /** The message whose exact state they opened. */
  let exactOpen = "";
  let receipt = "";
  let fileId = "";
  let uploading: { files:File[]; text:string; stage:string; at:number } | undefined;
  let keyboardReady = false;
  /** Keyboard mic was pressed, and the message box has kept the focus since. */
  let keyboardOpen = false;
  queue.onclick = () => { turn = ""; draw(); };
  steerButton.onclick = () => {
    if (!selected || picked.some(selected.key) || nextModel()) return;
    const active = activeSteer(agents.session(selected.host,selected.id),agents.detail?.(selected.host,selected.id)?.steerTurn);
    if (active) turn = active;
    draw();
  };
  function invalidSteer() {
    return !!turn && (!selected || picked.some(selected.key) || !!nextModel() ||
      turn !== activeSteer(agents.session(selected.host,selected.id),agents.detail?.(selected.host,selected.id)?.steerTurn));
  }
  const voiceHelp = el("voice-help");
  let keyboardFallback = false;
  // BitBrowser's keyboard dictation is separate from the page's Web Speech service.
  const keyboardMic = () => inBitBrowser() || keyboardFallback ||
    !("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  const send = button("send");
  const machines = el<HTMLSelectElement>("machines");
  let machine = "";
  let machineList = "";
  machines.onchange = () => {
    machine = machines.value;
    if (selected && machine && machine !== selected.host) { clear(); expand(false); }
    draw();
  };
  const copies = el<HTMLDetailsElement>("copies");
  const groups = el("groups");
  const record = el("record");
  const visibleReply = new IntersectionObserver(() => readVisible(), { root:record });
  let latestReply: HTMLElement | undefined;
  const recent = el("recent");
  const retry = recent.querySelector("button")!;
  retry.onclick = () => { if (selected) void agents.open(selected.host,selected.id); };
  const search = el<HTMLInputElement>("search");
  const remote = el<HTMLAnchorElement>("remote");
  const filters = panel.querySelectorAll<HTMLButtonElement>("nav button");
  const drafts = new Map<string, string>();
  /** Messages to show with the draft next time it comes into view. */
  const unsent = new Map<string,string>();
  // Only the active keyboard needs to remember an intervening Send.
  let typing: Typing | undefined;
  // On the page and in the lobby's menu. In a world the panel is drawn on a sheet, where this isn't shown yet.
  const menus = xr ? undefined : contextMenus(panel, beside => place.wait(!!beside && record.contains(beside)));
  if (menus) {
    panel.classList.add("menus");
    fingerSized(panel, inBitBrowser());
  }
  /** A link to a message is made from its words as they first came: with the rest of them it is still the same one. */
  const asCame = (line: AgentLine) => ({ ...line, text: line.rest?.first ?? line.text });
  /** What each message drawn says, as it was written: for its menu. */
  const messageWords = new WeakMap<HTMLElement, string>();
  /** A short word on what a menu just did. It goes by itself, and what stood there ("Not sent…", "Sending…") is back. */
  let said = "", before = "", saying: ReturnType<typeof setTimeout> | undefined;
  function say(words: string) {
    if (!said || hint !== said) before = hint;
    said = hint = words;
    draw();
    clearTimeout(saying);
    saying = setTimeout(() => {
      said = "";
      if (hint !== words) return;
      hint = before;
      draw();
    }, 2500);
  }
  const copyId = button("copy-session-id"), idNotice = el("session-id-notice");
  let copyPress = 0, hideNotice: ReturnType<typeof setTimeout> | undefined;
  function dismissId() {
    copyPress++;
    clearTimeout(hideNotice);
    idNotice.hidden = true;
    idNotice.querySelector("code")!.textContent = "";
  }
  button("dismiss-session-id").onclick = dismissId;
  function copyThreadId(host: string, id: string) {
    dismissId();
    const press = copyPress, me = owner;
    const current = () => !!me && owner === me && !panel.hidden && press === copyPress && agents.session(host, id)?.id === id;
    void copySessionId(id, current, (copied, full) => {
      idNotice.querySelector("span")!.textContent = copied ? "Copied" : "Copy blocked. Select the session ID below.";
      idNotice.querySelector("code")!.textContent = full;
      idNotice.hidden = false;
      if (copied) hideNotice = setTimeout(dismissId, 4000);
    });
  }
  const library = sidebar(() => owner, () => {
    previousList = "";
    if (pressed()) pressed.acted();
    else list();
  }, x => choose(x.host,x.s),copyThreadId,root,menus,say,(host,id,event)=>agents.noticeSeen?.(host,id,event));
  const pending = new Set<string>();
  const used = new Map<string, string>();
  const model = el<HTMLSelectElement>("model");
  const suggest = el("suggest");
  let options = "";
  const models = nextModels();
  const nextModel = () => selected ? models.of(selected.key) : "";
  const pickModel = (name: string) => { if (selected) models.pick(selected.key, name); };
  // Another AI goes on with this chat (agents-switch.ts): only where its computer can do that.
  /** Whether what they wrote is kept on this device, so that the page may be closed. */
  let safe = false;
  /** The old chat is theirs again, but its computer's list doesn't say so yet. */
  const freed = new Set<string>();
  const changing = switcher({ agents, owner: () => owner, changed: () => draw(), done(o) {
    const from = o.host + "/" + o.from, to = o.to ? o.host + "/" + o.to : "";
    if (!owner) return;
    const words = held.of(from, o.id);
    if (o.state === "on") {
      const stands = drafts.get(from);
      if (words !== undefined && stands !== undefined) {
        const rest = besidesSent(stands, words);
        if (rest) drafts.set(from, rest); else drafts.delete(from);
        if (selected?.key === from && draft.value === stands) { draft.value = rest; updateInk(); }
      }
      freed.delete(from);
      if (to) carryRefs(owner, from, to);
    } else if (o.state === "freed" || o.state === "failed") {
      // Their words are back in the box, above what they have begun since: the other one never did anything with them.
      const theirs = words ?? (o.to ? agents.lines(o.host, o.to).find(l => l.who === "user" || l.who === "you")?.text : "") ?? "";
      if (theirs) held.bring(from, o.id, theirs, to);
      if (o.state === "freed") {
        freed.add(from);
        if (to) carryRefs(owner, to, from);
        const old = agents.session(o.host, o.from);
        if (old && selected?.key === to) choose(o.host, old);
      }
    } else held.over(from, o.id);
    wordsMoved();
    void agents.list(o.host);
  } });
  const held = heldWords({ drafts, presses: changing, most: AGENTS_MOST_TEXT,
    busy: key => pending.has(key) || (selected?.key === key && (note.busy() || (!!voice && voice.state !== "idle"))),
    show(key, words) { if (selected?.key === key && draft.value !== words) { draft.value = words; updateInk(); } },
    told(key, kind, fits) {
      const why = endedWords({ why: "", free: true }, kind) + " " + (fits ? stillInBox : waitsForBox);
      if (selected?.key === key) hint = why;
      else unsent.set(key, why);
    } });
  const answers = whoAnswers(root, panel);
  /** Sends nothing at the first press while whoever answers has surely run out. */
  const holds = holdBack(() => draw());
  /** What its computer said last of its allowance: with the chat, or when asked. */
  const usageOf = (host: string, s: AgentSession) => {
    const fresh = s.kind === "codex" ? remaining.get(host) : undefined, usage = agents.detail?.(host, s.id)?.usage;
    return fresh && fresh.at >= (usage?.at ?? 0) ? fresh : usage;
  };
  let filter = "all";
  let selected: { host: string; id: string; key: string; remote?: string; before?: string } | null = null;
  const refreshChat = button("refresh-chat");
  const pin=document.createElement("button"), wake=document.createElement("button");
  let view:ReturnType<NonNullable<typeof xr>["capture"]> | undefined;
  if (xr) {
    pin.hidden=wake.hidden=true;
    pin.textContent="Pin view";
    pin.onclick=()=>{
      if (!selected) return;
      view=view ? undefined : xr.capture();
      pin.setAttribute("aria-pressed",String(!!view));
      pin.textContent=view ? "Remove view" : "Pin view";
      hint=view ? "Next message includes "+view.label : "View removed.";
      draw();
    };
    wake.textContent="Wake";
    wake.onclick=async()=>{
      const target=selected;
      if (!target || !agents.session(target.host,target.id)?.can.includes("wake")) return;
      const result=await agents.wake(target.host,target.id);
      if (selected===target) {hint=result.said || "Sent.";draw();}
    };
    refreshChat.before(wake,pin);
  }
  const cancelChat = pullRefresh(record, "bottom", refreshChat, async () => {
    if (selected && !agents.historyStatus?.(selected.host, selected.id)?.loading)
      await agents.open(selected.host, selected.id);
  });
  const cancelGroups = pullRefresh(groups, "top", button("refresh-groups"), () => agents.list(machine || undefined));
  let owner: string | null = null;
  let voice: Voice | undefined;
  let previousList = "";
  // Any change on any computer draws the list anew: never under a finger, or the thread they press doesn't open.
  const pressed = holdWhilePressed(groups, () => list());
  let previousLines = "";
  // History refreshes can change the page cursor (and therefore every row key).
  // Keep only the current thread's unchanged documents, never its attachment grants.
  // By session: a chat that changed its AI is two of them, and each file belongs to the one it was made in.
  const downloads = new Map<string, ReturnType<typeof exportActions>>();
  const pictures = new Map<string, PictureView>();
  const picturesOf = (line: AgentLine) => selected ? pictures.get(line.session ?? selected.id) : undefined;
  /** Each steps line, by what it is known by, and how many were ever made. */
  let stepRows = new Map<string, HTMLElement>();
  let stepsMade = 0;
  let documents = new Map<string, HTMLElement[]>();
  let hint = "", tookBack = "";
  let loading = false;
  let generation = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const speech = reader(message => { hint = message; draw(); });
  const hw = hardware(agents,root);
  const interaction = interactionPanel();
  const helpers=helperCard(agents,draw,say);
  const helperBox=document.createElement("section");
  helperBox.className="reader-card";
  helperBox.setAttribute("aria-label","Read-only helper");
  helperBox.hidden=true;
  let helperMark="";
  form.parentElement!.prepend(interaction.element,helperBox);
  const comment = cardIn(agents, form, groups, onSent);
  const launchStatus = document.createElement("small");
  launchStatus.setAttribute("role","status");
  launchStatus.className="launch-status";
  groups.before(launchStatus);
  let launch: {host:string;id:string;until:number}|undefined;
  const originals = new Map<string,{host:string;id:string}>();
  const create = newThread(agents,el<HTMLDialogElement>("new-thread-dialog"),(host,id,source,note)=>{
    if (note) unsent.set(host+"/"+id,note); // said under the thread when it opens
    if (source) originals.set(host+"/"+id,{host:source.host,id:source.id});
    launch={host,id,until:Date.now()+45_000};
    launchStatus.textContent="Started · waiting for the thread to sync…";
    draw();
  },{get:key=>drafts.get(key),set:(key,text)=>void(text ? drafts.set(key,text) : drafts.delete(key))},unsent);
  button("new-thread").onclick=button("start-here").onclick=()=>{
    stopAudio();
    create.show(machine || selected?.host || "",filter==="all" ? "" : filter,undefined,machine ? {only:machine} : {});
  };
  const continueIn = button("continue-in");
  const original = button("return-source");
  continueIn.onclick=()=>{
    const from=selected;
    if (!from || !owner || panel.hidden || form.hidden || pending.has(from.key)) return;
    const {host,id}=from;
    const account=owner;
    const s=agents.session(host,id);
    const pairing=agents.computers().find(c=>c.host.pubkey===host && c.host.owner===account)?.host.addedAt;
    if (!s || pairing===undefined) return;
    stopAudio();
    create.show(host,s.kind,{host,id,title:label(s),draft:draft.value,
      current:()=>owner===account && selected===from && !!agents.session(host,id) &&
        agents.computers().some(c=>c.host.owner===account && c.host.pubkey===host && c.host.addedAt===pairing),
      context:()=>recentText(agents.lines(host,id))});
  };
  original.onclick=()=>{
    const back=selected && originals.get(selected.key);
    const s=back && agents.session(back.host,back.id);
    if (back && s) {
      machine=machines.value="";
      choose(back.host,s);
    }
  };
  let wantedMessage: string | undefined;
  /** Where they were reading this thread, until its messages are here to show it or they move themselves. */
  let reading: { mark: Mark; until: number; pages: number } | undefined;
  /** The message at the top, named once for as long as it stands there. */
  let marked: { at: ReturnType<typeof place.at>; mark: Mark | undefined } | undefined;
  function readingAt(): Mark | undefined {
    if (reading) return reading.mark;
    const at = place.at();
    if (!at || !selected) return undefined;
    if (marked?.at?.key !== at.key || marked.at.by !== at.by || marked.at.path !== at.path) {
      const line = wholeChat(agents, selected.host, selected.id).find(l => l.key === at.key);
      marked = { at, mark: line && { line: lineName(line), at: line.undated ? 0 : line.at, path: at.path, by: at.by } };
    }
    return marked.mark;
  }
  /** Back to it, once it is here: a few pages of older messages are asked for where it lies before them. */
  function comeBack(lines: AgentLine[], loading: boolean): void {
    if (!reading || !selected) return;
    if (Date.now() > reading.until) return void (reading = undefined);
    const { index, older, same } = findMark(reading.mark, lines), line = lines[index];
    if (line && (same || !loading)) {
      if (place.to(line.key, reading.mark.path, reading.mark.by)) reading = undefined;
      return;
    }
    if (loading || !lines.length) return;
    const { host, id } = selected, from = olderIn(agents, host, id);
    if (!older || !from || reading.pages++ >= 4) return void (reading = undefined);
    // Not from within the drawing that found out.
    queueMicrotask(() => { if (reading && selected?.host === host && selected.id === id) void agents.showEarlier(host, from); });
  }
  /** They did something here since it was shown: nothing is opened or moved for them any more. */
  let touched = false;
  const touch = (e: Event) => { if (e.type !== "scroll" || !e.isTrusted) { touched = true; reading = undefined; } };
  // A headset's panel presses with a bare click and says itself that it was scrolled (src/walk/agentsPanel.ts).
  for (const kind of ["pointerdown", "touchstart", "wheel", "keydown", "click", "scroll"]) panel.addEventListener(kind, touch, { capture: true, passive: true });
  const board = myRequests(agents,root,(host,s)=>{
    machine=machines.value=search.value="";
    filter="all";
    for (const b of filters) b.setAttribute("aria-pressed",String(b.dataset.kind===filter));
    if (selected?.key!==host+"/"+s.id) choose(host,s);
    else void agents.open(host,s.id);
  },()=>{ previousList=""; list(); });
  const kanban = desk && boardView(desk, {
    chat(session, provider) {
      for (const v of agents.computers()) {
        const s = v.host.owner === owner ? agents.session(v.host.pubkey, session) : null;
        if (!s || s.unavailable || (provider && s.kind !== provider)) continue;
        machine = machines.value = search.value = "";
        filter = "all";
        for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.kind === filter));
        choose(v.host.pubkey, s);
        return true;
      }
      return false;
    },
    people: () => backlog.people(),
    bring: { can: () => !!owner && canBring(owner), me: () => owner, roster: readRoster, review: reviewRoster },
    projects: () => [...new Set(agents.computers().flatMap((v) => (v.state?.sessions ?? []).map((s) => s.folder.split(/[\\/]/).pop() ?? "")))].filter((n) => /^[A-Za-z0-9][\w .+-]{0,39}$/.test(n)).slice(0, 40),
    on: (name) => agents.computers().some((v) => v.host.owner === owner && !!v.state && !v.silent && !v.trouble && (!name || name === v.state.host || name === v.host.name)),
  }, root);
  const backlog = backlogView(agents, () => owner, root, async (link, handover) => {
    const account = owner;
    const epoch = generation;
    if (!account || !link.thread || !link.provider) return false;
    const matches = [];
    for (const v of agents.computers()) {
      if (v.host.owner !== account) continue;
      if (link.computer && await locator(v.host.pubkey) !== link.computer) continue;
      if (agents.session(v.host.pubkey,link.thread)?.kind === link.provider) matches.push(v.host.pubkey);
    }
    const host = matches[0];
    if (!host || matches.length !== 1 || epoch !== generation || owner !== account || panel.hidden ||
        !el<HTMLDialogElement>("backlog").open || !agents.computers().some(v=>v.host.pubkey===host && v.host.owner===account)) return false;
    const session = agents.session(host,link.thread);
    const key = host + "/" + link.thread;
    if (!session || session.kind !== link.provider || session.unavailable ||
        (handover && (!session.can.includes("send") || drafts.get(key) || pending.has(key) || picked.has(key) ||
          (selected?.key === key && draft.value)))) return false;
    machine = machines.value = "";
    search.value = "";
    filter = "all";
    for (const b of filters) b.setAttribute("aria-pressed",String(b.dataset.kind===filter));
    choose(host,session);
    if (handover) {
      draft.value = handover;
      draft.dispatchEvent(new Event("input"));
      status.textContent = "Held for this thread. Review the draft and tap Send to hand it over.";
    }
    if (link.message) {
      wantedMessage = link.message;
      previousLines = "";
      draw();
    }
    return true;
  });
  /** Agents' requests shown under their replies, by thread and line, so a redraw keeps the same one (compute.ts). */
  const requests = new Map<string, { owner: string; box: HTMLElement }>();
  const peer = consult(agents, () => owner, (host, s) => {
    machine = machines.value = "";
    filter = "all";
    search.value = "";
    for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.kind === filter));
    choose(host, s);
  },root);
  function insertTranscript(words:string) {
    const text = [draft.value.trimEnd(), words].filter(Boolean).join(" ");
    if (text.length > draft.maxLength) {
      voiceHelp.textContent = "Transcript won’t fit. Shorten the draft first.";
      return;
    }
    draft.value = text;
    draft.dispatchEvent(new Event("input"));
    voiceHelp.textContent = "Transcribed · review your draft, then tap Send.";
  }
  const local = computerMic(agents,()=>selected?.host,button("local-voice"),message=>{voiceHelp.textContent=message;},insertTranscript,draw);
  button("local-voice").onclick = () => { speech.stop(); void local.press(); };
  const noteButton=button("voice-note");
  const note=voiceNote(noteButton,button("discard-note"),file=>void chooseFile([file]),
    message=>{voiceHelp.textContent=message;},draw);
  noteButton.onclick=()=>{
    if (note.busy()) return void note.press();
    if (!selected || picked.some(selected.key) || !supportsFiles() || form.hidden || pending.has(selected.key)) return;
    stopAudio();
    void note.press();
  };
  /** `leaving`: the page only goes out of sight, and may be back in a moment. */
  function stopAudio(leaving = false) {
    if (leaving) note.leave(); else note.cancel();
    local.cancel();
    keyboardReady = false;
    speech.stop();
    clearTimeout(timer);
    const old = voice;
    voice = undefined;
    old?.cancel();
    voiceHelp.textContent = "";
    keyboardFallback = false;
    loading = false;
  }
  draft.maxLength = AGENTS_MOST_TEXT;
  // Only explicit Forge documents. No network lookups, HTML injection or auto-loading of image URLs.
  const preview = el("drawing");
  let lastInk = "";
  function updateInk() {
    const tail = draft.value.split("\n").at(-1) ?? "";
    const json = tail.startsWith('{"type":"forge-review"') ? tail : "";
    if (lastInk === json) return;
    lastInk = json;
    preview.replaceChildren();
    if (json) try { preview.append(inkPreview(readDrawing(json))); } catch { /* still editing */ }
  }

  // A native page action activates a row without the pointer-down that normally
  // moves focus. Never carry a text connection into another conversation.
  function releaseEditor() {
    if (root.activeElement === draft) draft.blur();
    else if (root.activeElement === search) search.blur();
  }

  function expand(on: boolean) {
    panel.classList.toggle("expanded", on);
    const toggle = button("toggle");
    toggle.title = on ? "Show threads" : "Hide threads";
    toggle.setAttribute("aria-label", toggle.title);
    // At once: a headset's page draws no frames, so nothing else would tell that the conversation is back.
    place.settle();
  }
  // Give a phone's full-screen conversation one Back step above the list.
  // Never put the account, thread, draft or pairing link in the history entry.
  const atChat = () => history.state?.agentsView === "chat";
  let mobileChat = false;
  function showChat() {
    expand(true);
    if (embedded || !selected || (!narrow() && !matchMedia("(pointer: coarse)").matches)) return;
    try {
      if (!atChat()) history.pushState({ agentsView: "chat" }, "");
      mobileChat = true;
    } catch {
      // An embedded browser may disallow history changes. Keep the on-screen toggle usable.
    }
  }
  if (!embedded) window.addEventListener("popstate", () => {
    if (panel.hidden || !selected) return;
    if (atChat()) {
      mobileChat = true;
      expand(true);
    } else if (mobileChat) {
      mobileChat = false;
      expand(false);
      // Beside the list the conversation is still there, on a tablet or a headset's wide panel: what runs in it goes on.
      if (narrow()) pause(false);
    }
  });
  // Beside its list a thread is in front as well: narrowed to one of the two, as a phone turned upright, it is the thread
  // that stays. Wide again, the list is back, if this is what had put it away.
  let turned = false;
  if (!xr) matchMedia(NARROW).addEventListener("change", e => {
    if (panel.hidden || !selected) return;
    if (e.matches && !panel.classList.contains("expanded")) {
      turned = true;
      showChat();
    } else if (!e.matches && turned) {
      turned = mobileChat = false;
      expand(false);
    }
  });
  const outgoing = el("outgoing");
  let cardVersion = 0;
  const cards = fileCards(()=>{ cardVersion++; draw(); });
  /** The files chosen for each thread's next message. Send waits until they are ready, so the words never go without them. */
  const picked = pickedFiles(async item => {
    const made = await photoToSend(item,MOST_FILE);
    mediaType(made.file);
    return made;
  }, key => {
    if (selected?.key !== key) return;
    showPicked();
    if (!picked.preparing(key)) hint = picked.blocked(key) ? "Remove or replace the file before sending." :
      "Review your " + (picked.list(key).length > 1 ? "files" : "attachment") + " before sending.";
    draw();
  });
  const notice = document.createElement("strong");
  notice.setAttribute("role","status");
  function removeButton(p: Picked, several: boolean) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    if (several) remove.setAttribute("aria-label","Remove " + p.item.name);
    remove.onclick = () => {
      if (!selected || pending.has(selected.key)) return;
      const at = picked.list(selected.key).indexOf(p);
      picked.remove(selected.key,p);
      picked.say(selected.key,"");
      showPicked();
      hint = several ? p.item.name + " removed." : "Attachment removed.";
      draw();
      // The next one's Remove is under the hand that pressed this one.
      if (several) [...outgoing.querySelectorAll("button")].at(Math.min(at,picked.list(selected.key).length-1))?.focus({ preventScroll:true });
    };
    return remove;
  }
  /** One of them, as it stands now: its preview in `box`, and how to put that away. */
  function showOne(box: HTMLElement, p: Picked) {
    if (p.ready) return previewFile(box,p.ready,mediaType(p.ready));
    if (p.why || !isPicture(p.item)) return () => {};
    const free = previewFile(box,p.item,"image/*"), shown = box.querySelector("img")!;
    shown.onerror = () => shown.remove(); // such as HEIC: its name is there
    return free;
  }
  /** The rows of several files: each is made again only when it changed. */
  const pickedRows = new Map<Picked, { row: HTMLElement; state: unknown; free: () => void }>();
  const stays = (files: File[]) => "Encrypted on send · " + (files.every(f => keepFor(mediaType(f)) === WEEK) ? WEEK_WORDS :
    files.length > 1 && files.some(f => keepFor(mediaType(f)) === WEEK) ? "pictures stay 7 days at most, other files 24 hours" : "expires in 24 hours");
  function showPicked() {
    const key = selected?.key, list = picked.list(key), one = list.length === 1 ? list[0]! : undefined, ready = picked.files(key);
    if (list.length < 2) hidePicked();
    if (!list.length) return;
    const waiting = picked.preparing(key), sending = pending.has(key!);
    const small = (text: string) => {
      const line = document.createElement("small");
      line.textContent = text;
      return line;
    };
    notice.textContent = waiting ? (sending ? "Sending when your " : "Preparing your ") + (one ? "picture" : "files") + (sending ? (one ? " is" : " are") + " ready…" : "…") :
      one?.why ? "Not attached · " + one.why : !ready.length ? "Not attached" :
      filesLabel(ready.map(mediaType)) + " ready · " + formatSize(ready.reduce((n,f) => n + f.size,0)) + " · not sent";
    // Above the previews, where it is seen: those scroll in a low window.
    if (picked.note(key)) {
      const note = document.createElement("span");
      note.textContent = picked.note(key);
      notice.append(/[.…]$/.test(notice.textContent!) ? " " : ". ",note);
    }
    const below = ready.length && !waiting ? [small((one?.said ? one.said + " · " : "") + stays(ready))] : [];
    if (one) {
      outgoing.append(notice);
      release = showOne(outgoing,one);
      outgoing.append(...below,removeButton(one,false));
    } else {
      let rows = outgoing.querySelector("ul");
      if (!rows) {
        hidePicked();
        rows = document.createElement("ul");
        outgoing.append(notice,rows);
      }
      for (const [p, was] of pickedRows) if (!list.includes(p)) { was.free(); was.row.remove(); pickedRows.delete(p); }
      const now = list.map(p => {
        const state = p.why ?? p.ready, was = pickedRows.get(p);
        if (was && was.state === state) return was.row;
        was?.free();
        const row = document.createElement("li"), shown = document.createElement("div");
        const free = showOne(shown,p);
        if (!shown.childNodes.length) shown.append(p.item.name);
        // Remove right under the preview: in a low window the box ends there, and nobody looks for it further down.
        row.append(shown,removeButton(p,true),small(p.why ? "Not attached · " + p.why : p.ready ? formatSize(p.ready.size) + (p.said ? " · " + p.said : "") : "Preparing…"));
        was?.row.replaceWith(row);
        pickedRows.set(p,{ row, state, free });
        return row;
      });
      // Those already there stay where they are: a clip plays on, and a hand stays on its button.
      now.forEach((row,i) => { if (rows.children[i] !== row) rows.insertBefore(row,rows.children[i] ?? null); });
      while (rows.nextSibling) rows.nextSibling.remove();
      outgoing.append(...below);
    }
    outgoing.hidden = false;
  }
  let release: (() => void) | undefined;
  /** What each message's row has to put away when it goes: open previews, and their timers. */
  const previews = new WeakMap<HTMLElement, Set<() => void>>();
  /** The words each row shows, laid out: a row drawn again with the same words takes them over. */
  const proses = new WeakMap<HTMLElement, { identity: string; prose: HTMLElement }>();
  let speaker: HTMLElement | undefined;
  const place = keepPlace(record, el("lines"), button("new-messages"), row => {
    for (const fn of previews.get(row) ?? []) fn();
    if (speaker === row) speech.stop();
    const kept = proses.get(row);
    if (kept) documents.set(kept.identity, [...documents.get(kept.identity) ?? [], kept.prose]);
  });
  /** Takes them off the screen. Which files are chosen stays as it is. */
  function hidePicked() {
    release?.();
    release = undefined;
    for (const { free } of pickedRows.values()) free();
    pickedRows.clear();
    outgoing.replaceChildren();
    outgoing.hidden = true;
  }
  function noFiles() {
    if (!selected) return "Open a thread first.";
    const s = agents.session(selected.host,selected.id);
    if (s && s.remote !== selected.remote) return "Connection changed. Reopen this thread first.";
    return whyNoFiles(s, agents.computers().find(v => v.host.pubkey === selected?.host && v.host.owner === owner));
  }
  const supportsFiles = () => !noFiles();
  /** A picture stays a week where its computer takes one that does; anything else a day. */
  const keepFor = (mime: string, host = selected?.host, id = selected?.id) =>
    mime.startsWith("image/") && host && id && agents.detail?.(host, id)?.fileDays === 7 ? WEEK : DAY;
  function clear() {
    menus?.close();
    wantedMessage = undefined;
    reading = marked = undefined;
    const hadSelection = !!selected;
    releaseEditor();
    hidePicked();
    peer.clear();
    generation++;
    stopAudio();
    mobileChat = false;
    cancelChat();
    cancelGroups();
    refreshChat.hidden = copyId.hidden = true;
    copyId.title = "";
    copyId.onclick = null;
    dismissId();
    xr?.selection(null);
    view=undefined;
    wake.hidden=pin.hidden=true;
    pin.textContent="Pin view";
    pin.setAttribute("aria-pressed","false");
    selected = null;
    interaction.clear();
    el("welcome").hidden=false;
    uploading = undefined;
    turn = fileId = receipt = budget.querySelector("span")!.textContent = "";
    budget.hidden = delivery.hidden = true;
    recent.hidden = true;
    recent.querySelector("span")!.textContent = "";
    if (hadSelection) agents.close();
    documents.clear();
    stepRows.clear();
    for (const map of [downloads, pictures]) { for (const one of map.values()) one.clear(); map.clear(); }
    picker.reset();
    noticeCommand.textContent="";
    draft.value = hint = previousLines = "";
    updateInk();
    visibleReply.disconnect();
    latestReply = undefined;
    place.clear();
    documents.clear();
    status.textContent = "";
    stopBox.hidden=true;
    helperMark="";helperBox.hidden=true;helperBox.replaceChildren();
    remote.removeAttribute("href");
    model.replaceChildren();
    options = "";
    answers.hide();
    suggest.hidden = true;
    draft.placeholder = "Message";
    draft.classList.remove("suggested");
    button("recheck").hidden = button("copy-draft").hidden = true;
    remote.hidden = form.hidden = button("earlier").hidden = true;
    el("title").textContent = "Choose a thread";
    el("title").title = "";
    el("detail").textContent = "";
    el("detail").classList.remove("spinning");
  }
  function choose(host: string, s: AgentSession) {
    clear();
    launch=undefined;
    launchStatus.textContent="";
    el("welcome").hidden=true;
    const key = host + "/" + s.id;
    selected = { host, id: s.id, key, remote: s.remote };
    refreshChat.hidden = copyId.hidden = false;
    copyId.title = "Copy session ID · " + s.id;
    copyId.onclick = () => { if (selected?.key === key) copyThreadId(host, s.id); };
    xr?.selection(selected);
    draft.value = drafts.get(key) ?? "";
    showPicked();
    hint = unsent.get(key) ?? "";
    unsent.delete(key);
    updateInk();
    if (!xr && narrow()) showChat();
    void agents.open(host, s.id);
    const old = cameOf(agents, host, s.id);
    if (old) agents.glance?.(host, old);
    draw();
    place.end();
    render.placed?.();
  }
  // Native browser actions belong only to the dedicated trusted page.
  const revoke = embedded ? () => {} : pageActions(() => {
    const account = owner;
    if (!account) return [];
    const expanded = panel.classList.contains("expanded");
    return threadChoices(groups, expanded, button("toggle"),
      () => account === owner && !panel.hidden && !needsAllow() && asks().includes("messages") &&
        expanded === panel.classList.contains("expanded") && !root.querySelector("dialog[open]"),
      key => {
        const split = key.indexOf("/");
        const host = key.slice(0, split);
        const id = key.slice(split + 1);
        if (split <= 0 || !agents.computers().some(v => v.host.pubkey === host &&
            v.host.owner === account && !v.trouble && !v.silent)) return null;
        return agents.menuSession?.(account, host, id) ?? null;
      });
  }, groups);
  onSignedInChange(revoke);
  function list() {
    if (pressed()) return;
    const views = agents.computers();
    const inbox = agents.copies?.() ?? [];
    copies.hidden = inbox.length === 0 || !!machine;
    if (!copies.hidden) {
      const items = inbox.map(c => {
        const block = document.createElement("p");
        const head = document.createElement("strong");
        head.textContent = shortNpub(c.from) + " → " + shortNpub(c.to);
        const expiry = document.createElement("small");
        expiry.textContent = "Expires " + new Date(c.expires * 1000).toLocaleString();
        block.append(messageHeading(head,c.at), c.text, expiry);
        return block;
      });
      copies.querySelector("div")!.replaceChildren(...items);
    } else copies.querySelector("div")!.replaceChildren();
    const names = views.map(v => v.state?.host || v.host.name);
    const options = views.map((v, i) => [v.host.pubkey, names.indexOf(names[i]!) === names.lastIndexOf(names[i]!) ?
      names[i]! : names[i]! + " · " + shortNpub(v.host.pubkey)] as const);
    if (machineList !== JSON.stringify(options)) {
      machineList = JSON.stringify(options);
      if (!options.some(([key]) => key === machine)) machine = "";
      machines.replaceChildren(new Option("All computers", ""), ...options.map(([key, name]) => new Option(name, key)));
      machines.value = machine;
      machines.hidden = views.length < 2;
    }
    const q = search.value.trim().toLowerCase();
    const notices=views.flatMap(v=>(v.state?.sessions??[]).filter(s=>s.notice).map(s=>({host:v.host.pubkey,s})));
    const alertsKey=JSON.stringify(notices.map(({host,s})=>[host,s.id,s.notice?.id,s.title]));
    if (alertsKey!==priorAlerts) {
      priorAlerts=alertsKey;
      alerts.hidden=!notices.length;
      alerts.replaceChildren(...notices.map(({host,s})=>{
        const b=document.createElement("button");
        b.type="button";
        b.textContent=(s.notice!.kind==="asks" ? "Needs you" : "Finished")+" · "+label(s);
        b.onclick=()=>{
          const chat=agents.session(host,s.id);
          if (!chat || chat.notice?.id!==s.notice?.id) return;
          choose(host,chat);
          agents.noticeSeen?.(host,s.id,s.notice!.id);
        };
        return b;
      }));
    }
    const prefs = library.state(views);
    const signature = JSON.stringify([prefs,views.map(v => [v.host.pubkey, v.state, v.trouble, v.silent, v.seenAt]), machineList, machine, filter, q, selected?.key]);
    if (previousList === signature) return library.tick(groups);
    revoke();
    previousList = signature;
    const scroll = groups.scrollTop;
    const active = root.activeElement;
    const focused = active instanceof HTMLElement && groups.contains(active) ? active.dataset.thread ?? active.dataset.shortcut : undefined;
    const entries: Entry[] = [];
    for (const v of views) {
      const host = v.host.pubkey;
      if (machine && host !== machine) continue;
      for (const s of v.state?.sessions ?? []) {
        if (filter !== "all" && filter !== s.kind) continue;
        if (q && ![s.title,s.folder,provider(s)].some(val => val.toLowerCase().includes(q))) continue;
        entries.push({ host, key: host + "/" + s.id, s, machine: v.state?.host || v.host.name, offline: !!v.trouble || v.silent });
      }
    }
    const rows = document.createDocumentFragment();
    for (const v of views) {
      if ((machine && machine !== v.host.pubkey) || (!v.silent && !v.trouble)) continue;
      const name = v.state?.host || v.host.name;
      const line = document.createElement("h2");
      line.textContent = v.trouble ? name + ": " + v.trouble : noAnswer(name, v.seenAt, Date.now());
      const retry = document.createElement("button");
      retry.textContent = "Try again";
      retry.setAttribute("aria-label", "Try again · " + name);
      retry.onclick = () => void agents.list(v.host.pubkey);
      rows.append(line, retry);
    }
    const hasWarning = !!rows.childElementCount;
    rows.append(library.rows(entries, selected?.key, q, ...prefs));
    for (const v of views) {
      const host = v.host.pubkey;
      if (machine && host !== machine) continue;
      if (v.state?.browse && agents.browse) {
        const older = document.createElement("button");
        older.textContent = "Browse older threads" + (views.length > 1 ? " · " + (v.state?.host || v.host.name) : "");
        older.onclick = () => {
          older.disabled = true;
          older.textContent = "Loading threads…";
          void agents.browse!(host);
          setTimeout(() => {
            if (!older.isConnected) return;
            older.disabled = false;
            older.textContent = "Browse older threads" + (views.length > 1 ? " · " + (v.state?.host || v.host.name) : "");
          }, 8000);
        };
        rows.append(older);
      }
    }
    if (!entries.length && !hasWarning) {
      const empty = document.createElement("h2");
      const chosen = views.find(v => v.host.pubkey === machine);
      empty.textContent = chosen && !chosen.state ? "Connecting…" : q ? "No matching threads" : "No threads here yet";
      rows.append(empty);
    }
    // While something waits on them, the first question is the loudest thing on the page, not New thread.
    button("new-thread").classList.toggle("calm", !!rows.querySelector(".waiting"));
    groups.replaceChildren(rows);
    groups.scrollTop = scroll;
    if (focused) library.refocus(focused);
  }
  function commandMenu() {
    if (!selected || !owner || pending.has(selected.key)) return;
    const {host,id,remote} = selected;
    const session = agents.session(host,id);
    if (!session || session.remote !== remote) return;
    const info = agents.detail?.(host,id) ?? {};
    const fresh = session.kind === "codex" ? remaining.get(host) : undefined;
    const usage = fresh && fresh.at >= (info.usage?.at ?? 0) ? fresh : info.usage;
    const computer = agents.computers().find(v=>v.host.pubkey===host && v.host.owner===owner);
    return commands({session,detail:{...info,usage}, model:nextModel(), steering:turn,
      writable:session.can.includes("send"), attachment:picked.some(selected?.key), earlier:!!olderIn(agents,host,id),
      refreshUsage:computer?.codexUsage && !computer.trouble && !refreshing.has(host) ? ()=>refresh.click() : undefined,
      previous:()=>void agents.showEarlier(host,olderIn(agents,host,id) || id), refresh:()=>void agents.open(host,id),
      delivery:value=>{ turn=value; }, select:pickModel });
  }
  const noticeCommand = document.createElement("small");
  noticeCommand.className="command-result";
  noticeCommand.setAttribute("role","status");
  const picker = commandPicker(draft,commandMenu,execute);
  draft.before(noticeCommand,picker.panel);
  // The button's own name says it to a screen reader.
  const room = document.createElement("small");
  room.id = "attach-room";
  room.setAttribute("aria-hidden","true");
  room.append(document.createElement("span"));
  button("attach").after(picker.toggle,room);
  function execute(query:string) {
    const menu = commandMenu();
    if (!menu || !selected) return;
    const result = runCommand(menu,query);
    if (result.ok) {
      if (slash(draft.value)) {
        draft.value="";
        drafts.delete(selected.key);
        updateInk();
      }
      picker.reset();
    }
    noticeCommand.textContent=result.said;
    draw();
  }
  function draftButtons(can: boolean, key: string) {
    button("copy-draft").disabled = !draft.value.trim();
    const query = slash(draft.value);
    send.firstChild!.textContent = query ? "Run " : "Send ";
    send.disabled = note.busy() || (query ? !commandMenu() : invalidSteer() || picked.blocked(key) || !can || (!draft.value.trim() && !picked.has(key))) ||
      local.busy() || pending.has(key) ||
      voice?.state === "listening" || voice?.state === "working";
  }
  /** The other AI goes on with the chat in front, from here or from another device: that is where they read and write on. */
  function follow() {
    if (!selected) return;
    const { host, id, key } = selected, s = agents.session(host, id), to = goesOnAt(agents, host, s);
    if (freed.has(key)) { if (!s?.goesOn) freed.delete(key); return; }
    if (!to || pending.has(key)) return;
    const next = host + "/" + to;
    // The list may know of it before the press is answered: words that have gone don't come along, to be sent twice.
    const press = changing.press(host, id), sent = press ? held.of(key, press) ?? "" : "", rest = besidesSent(draft.value, sent);
    if (rest && !drafts.has(next)) {
      drafts.set(next, rest);
      if (sent && rest !== draft.value) drafts.set(key, sent); else drafts.delete(key);
    }
    choose(host, agents.session(host, to)!);
  }
  /** Whether the words in the box can go now, to whoever answers next. */
  const goes = (s: AgentSession, host: string, key: string) => changing.chosen(host, s.id) ? changing.ready(host, s.id) && !picked.has(key) :
    s.can.includes("send") && selected?.remote === s.remote && !changing.busy(host, s.id) &&
    !(s.kind==="codex" && s.where==="saved" && (agents.detail?.(host,s.id)?.resumeLimits==="unavailable" ||
      !agents.detail?.(host,s.id)?.resumeLimits && agents.historyStatus?.(host,s.id)?.loading));
  function draw() {
    if (panel.hidden) return;
    create.refresh();
    if (launch) {
      const {host,id,until}=launch;
      const started=agents.session(host,id);
      if (started) {
        machine=machines.value=host;
        filter="all";
        search.value="";
        for (const b of filters) b.setAttribute("aria-pressed",String(b.dataset.kind===filter));
        return choose(host,started);
      }
      if (Date.now()>until) {
        launch=undefined;
        launchStatus.textContent="Thread started. Refresh the list to find it.";
      }
    }
    if (selected && !agents.session(selected.host, selected.id)) {
      // Its first turn failed and the list says so before the answer does: they stay in the conversation.
      const { host, before } = selected, back = givenBack(agents, host, before ?? "");
      if (back) return choose(host, agents.session(host, back)!);
      clear(); expand(false);
    }
    follow();
    list();
    comment.draw(owner, selected);
    if (!selected) return;
    const { host, id, key } = selected;
    const s = agents.session(host, id)!;
    selected.before = cameOf(agents, host, id);
    const can = s.can.includes("send") && selected.remote === s.remote;
    const other = changing.chosen(host, id), moving = changing.busy(host, id);
    if (other) turn = "";
    if (xr) {
      wake.hidden=!s.can.includes("wake");
      pin.hidden=!can;
      pin.disabled=pending.has(key);
    }
    el("title").textContent = label(s);
    el("title").title = label(s);
    const computer=agents.computers().find(v=>v.host.pubkey===host);
    el("detail").textContent = [provider(s),computer?.state?.host || computer?.host.name,stateWords(s.state)].filter(Boolean).join(" · ");
    const offline = !!computer?.trouble || !!computer?.silent;
    el("detail").classList.toggle("spinning", s.state === "working" && !offline);
    if (offline) el("detail").textContent = provider(s) + " · Offline" + (computer?.seenAt ? " · last answered " + ago(computer.seenAt) : "");
    remote.hidden = !s.remote || can || !!other;
    if (s.remote) remote.href = s.remote;
    else remote.removeAttribute("href");
    form.hidden = false;
    button("recheck").hidden = button("copy-draft").hidden = can || !!other || moving;
    status.textContent = other || moving ? "" : !can
      ? selected.remote !== s.remote ? "Connection changed. Reopen this thread to verify the destination."
        : askedThere(s) ? `Needs you. ${ANSWER_THERE} Your draft stays here.`
        : `Can’t reply here: ${cantReply(s) || "its connection is changing"}. Your draft stays here.`
      : hint || (computer?.silent && !computer.trouble ? "This computer isn’t answering. Send asks it again first, and keeps your draft if it doesn’t." : "");
    const listening = voice?.state === "listening";
    mic.setAttribute("aria-pressed", String(listening));
    mic.querySelector("span")!.textContent = keyboardMic() ? "Keyboard mic" : listening ? "Stop" : voice?.state === "asking" ? "Allow voice" : "Dictate";
    local.paint(loading || pending.has(key) || !!voice && voice.state !== "idle");
    mic.disabled = local.busy() || loading || voice?.state === "working" || pending.has(key);
    for (const b of [button("attach"),...outgoing.querySelectorAll("button")]) b.disabled = pending.has(key);
    if (turn) button("attach").disabled = true;
    // How many, before they choose: a picker can't know it.
    const most = mostFiles();
    button("attach").setAttribute("aria-label", most > 1 ? `Attach up to ${most} files, or a Forge drawing` : "Attach a file or Forge drawing");
    button("attach").title = (most > 1 ? `Up to ${most} files: pictures` : "Pictures") + ATTACH_KINDS;
    room.firstElementChild!.textContent = roomFor(most,picked.list(key));
    draftButtons(goes(s, host, key), key);
    noteButton.hidden=!note.busy() && (!note.supported || !supportsFiles() || picked.some(key) || !!turn);
    noteButton.disabled=pending.has(key) || local.busy() || loading || !!voice && voice.state!=="idle";
    if (note.busy()) {
      send.disabled=mic.disabled=button("attach").disabled=button("local-voice").disabled=true;
    }
    const info = agents.detail?.(host, id) ?? {};
    const target=selected;
    const card=helpers(host,id,()=>selected===target && !panel.hidden);
    const readerMark=JSON.stringify([owner,host,id,info.helper?.id,card.lines,card.buttons.map(b=>b.label)]);
    if (readerMark!==helperMark) {
      helperMark=readerMark;
      helperBox.hidden=!card.lines.length;
      helperBox.replaceChildren(...card.lines.map((line,i)=>{
        const row=document.createElement(i===0 ? "strong" : "div");
        row.textContent=line;
        return row;
      }),...card.buttons.map(b=>{
        const press=document.createElement("button");
        press.type="button";press.textContent=b.label;press.onclick=b.press;
        return press;
      }));
    }
    const stopping=agents.stopStatus?.(host,id) ?? "", stoppable=info.stopTurn;
    stopBox.hidden=!stopping && (!agents.stopTurn || !stoppable);
    stopButton.hidden=!!stopping || !stoppable;
    stopButton.disabled=offline;
    stopBox.querySelector("span")!.textContent=stopping;
    stopButton.onclick=()=>{
      if (stoppable && selected===target && !offline) void agents.stopTurn?.(host,id,stoppable);
    };
    if (info.interaction && interaction.element.hidden) stopAudio();
    interaction.update(agents.answer ? info.interaction : undefined,async (request,answers)=>{
      if (!agents.answer || selected!==target || panel.hidden) throw Error();
      const result=await agents.answer(host,id,request,answers);
      if (target===selected) {
        hint=result.ok ? "Computer received your answer." : result.why || "Answer unconfirmed. Refresh the thread to check.";
        draw();
      }
      return result;
    });
    const spent = usageOf(host, s), usage = allowance(spent);
    refresh.hidden = s.kind !== "codex" || !agents.computers().some(v => v.host.pubkey === host && v.codexUsage);
    refresh.disabled = refreshing.has(host) || offline;
    refresh.textContent = refreshing.has(host) ? "Checking…" : failedUsage.has(host) ? "Refresh failed · Retry" : "Refresh usage";
    budget.hidden = false;
    budget.classList.toggle("limited",usage.limited);
    const budgetText = provider(s) + " · " + usage.text;
    const report = budget.querySelector("span")!;
    if (report.textContent !== budgetText) report.textContent = budgetText;
    const active = activeSteer(s,info.steerTurn);
    // The two show where both are possible. Once there they stay while somebody writes: they don't go from under a finger.
    const possible = !!active || !!turn;
    if (possible && can) choosing = key;
    else if (choosing !== key || !draft.value) choosing = "";
    const two = possible || choosing === key;
    queue.hidden = steerButton.hidden = !two;
    const stale = invalidSteer();
    queue.disabled = pending.has(key);
    steerButton.disabled = pending.has(key) || !active || picked.some(key) || !!nextModel();
    queue.setAttribute("aria-pressed",String(!turn));
    steerButton.setAttribute("aria-pressed",String(!!turn));
    send.classList.toggle("steering",!!turn);
    // Without the two, only when it goes in, where that isn't at once.
    const after = !can || s.state !== "working" ? "" : s.where === "app" ? "It reads this after its current step." : `It goes in when ${provider(s)} has finished.`;
    const limits=s.kind==="codex" && s.state==="idle" ? resumeWords(info.resumeLimits) : "";
    const help = limits || (!two ? after : stale ? "That step has ended. Choose again." :
      turn ? "Goes into the step it is on." : picked.some(key) ? "Files go in after this step." :
      nextModel() ? "Another model starts after this step." :
      active ? "It finishes this step first." : "That step has ended.");
    delivery.hidden = !!other || moving || !two && !help;
    if (modeHelp.textContent!==help) modeHelp.textContent=help;
    if (stale) status.textContent = "That step has ended. Your words are still here: choose when they go in.";
    const lines = wholeChat(agents, host, id);
    if ((receipt || fileId) && !turn && can && !pending.has(key)) {
      const i = lines.map(l => {
        if (!fileId) return l.text === receipt && !!(l.sent || l.who === "you");
        if (l.who === "user") return fileReceipt(l.text)?.id === fileId;
        return l.who === "you" && l.text.endsWith(receipt);
      }).lastIndexOf(true);
      if (i >= 0) status.textContent = overField(lines, i);
    }
    if (info.model) el("detail").textContent += " · " + info.model;
    const source = originals.get(key);
    original.hidden = !source || !agents.session(source.host,source.id);
    continueIn.disabled = pending.has(key) || note.busy();
    const choices = info.models ?? [];
    const next = JSON.stringify(choices);
    if (options !== next) {
      options = next;
      model.replaceChildren(new Option("Session model", ""), ...choices.map(name => new Option(name, name)));
    }
    // Until the computer has said what it offers, a choice made before stands.
    if ("models" in info) models.offered(key, choices);
    const shown = choices.includes(models.of(key)) ? models.of(key) : "";
    if (model.value !== shown) model.value = shown;
    model.hidden = !can || !choices.length;
    model.disabled = pending.has(key) || !!turn;
    const offers = changing.offered(host, id), back = changing.trouble(host, id) && s.cameFrom ? offers : "";
    if (offers) model.hidden = continueIn.hidden = true;
    else continueIn.hidden = false;
    const saying = changing.words(host, id, usage.limited), files = picked.list(key), stays = other ? changing.stays(host, id) : null;
    // Claude stopped for lack of allowance: right there is who could go on. Where the other one couldn't either, both are said.
    const both = changing.gaveBack(host, id);
    const out = offers && !other && !moving && (!saying.length || both) && usage.limited && (s.state === "idle" || s.state === "stopped") ? outWords(s.kind, untilTime(backAt(spent))) : "";
    // Their press on Send was held: that line says it all, and "Send anyway" stands beside it.
    const wait = !other && !moving && (draft.value.trim() || picked.some(key)) ? holds.words(key, s, spent) : "";
    // Both have run out: first the one that answers now, then the other one "either".
    const first = both ? wait || out : "";
    const said = [...(first ? [first] : []), ...saying, ...(moving && safe && changing.taken(host, id) && !embedded ? [stepWords.close] : []), ...(both ? held.waiting(key) ? [waitsForBox] : draft.value && !wait ? [stillInBox] : [] : []),
      ...(other && picked.has(key) ? [stepWords.files(other, files.length === 1 && files[0]!.item.type.startsWith("image/"))] : []), ...(first ? [] : wait ? [wait] : out ? [out] : [])];
    answers.draw({ key, now: s.kind, other: offers, chosen: other, moving, model: models.of(key) || info.model || "", models: can ? choices : [], picked: models.of(key),
      words: said, disabled: pending.has(key) || moving || note.busy(), more: changing.more(host, id),
      also: stays?.why === "in-the-way" && stays.file ? { label: ANSWERS.rename(s.kind), act: () => {
        if (selected?.key !== key) return;
        changing.choose(host, id, false);
        // Never over what they have written: beside it.
        draft.value = [draft.value.trim(), renameText(stays.file)].filter(Boolean).join("\n\n");
        draft.dispatchEvent(new Event("input"));
        draft.focus();
      } } : wait ? { label: ANSWERS.anyway, act: () => {
        if (selected?.key !== key || send.disabled) return;
        holds.pass(key, spent);
        send.click();
      } } : undefined,
      undo: other && !moving ? (stays ? ANSWERS.goOn(s.kind) : ANSWERS.stay(s.kind)) : back ? ANSWERS.back(back) : (out || wait) && !both && offers ? ANSWERS.let(offers) : "",
      choose(kind, name) {
        if (selected?.key !== key || !owner) return;
        if (kind === s.kind) { pickModel(name); turn = ""; }
        changing.choose(host, id, kind !== s.kind);
      },
      elsewhere: () => continueIn.click() });
    if (can && !turn && !other && !moving && !pending.has(key)) status.textContent = models.words(key) || status.textContent;
    const history = agents.historyStatus?.(host,id);
    const lastReply = lines.slice().reverse().find(l => l.who === "agent")?.replyMs;
    const token = JSON.stringify([lastReply, info.suggestion]);
    suggest.hidden = picked.some(key) || !can || !!other || moving || offline || !!draft.value || pending.has(key) || !!voice && voice.state !== "idle" ||
      !!history?.loading || !!history?.retry || local.busy() || (s.state !== "idle" && s.state !== "stopped") ||
      !info.suggestion || token === used.get(key);
    draft.placeholder = !suggest.hidden ? info.suggestion! : can ? "Message" : "Draft a reply";
    draft.classList.toggle("suggested", !suggest.hidden);
    recent.hidden = !history;
    const words = recent.querySelector("span")!;
    if (words.textContent !== history?.text) words.textContent = history?.text ?? "";
    words.classList.toggle("spinning", !!history?.loading);
    retry.hidden = !history?.retry;
    // With nothing else in the thread, why it is empty stands in the middle of it, not in the corner above.
    recent.classList.toggle("alone", !!history?.retry && !lines.length);
    button("earlier").hidden = !olderIn(agents, host, id) || !!history?.loading;
    picker.draw();
    const outcomes = new Map(lines.filter(l=>l.of && l.delivery).map(l=>[l.of,l]));
    // A refreshed snapshot can give identical rows new transport keys and
    // fallback times. Keep open previews and speech until visible data changes.
    const working = s.state === "working" && !offline;
    const signature = JSON.stringify([cardVersion,uploading?.stage,working,lines], function (field, value) {
      return field === "key" || (field === "at" && this.undated) ? undefined : value;
    });
    requestAnimationFrame(readVisible);
    // Show earlier, above the messages, may just have come or gone.
    if (signature === previousLines) {
      place.settle();
      return comeBack(lines, !!history?.loading);
    }
    if (!previousLines) place.end();
    previousLines = signature;
    const newest = lines.map(l => !!l.steps).lastIndexOf(true);
    // A new turn that has done nothing yet: the newest line is still the finished one's.
    const over = newest >= 0 && stepRows.get(stepsKey(lines[newest]!))?.dataset.words === stepsSaid(lines[newest]!, false);
    const doing = working && newest >= 0 && !over && !lines.slice(newest).some(l => l.who === "user") ? lines[newest] : undefined;
    visibleReply.disconnect();
    latestReply = undefined;
    const accountForFiles = owner;
    const selection = selected;
    const exports = accountForFiles;
    for (const id of accountForFiles ? new Set([selected.id, ...lines.flatMap(l => l.session ?? [])]) : []) {
    if (!downloads.has(id)) downloads.set(id, exportActions(agents,accountForFiles!,host,id,
      ()=>selected===selection && owner===accountForFiles && !panel.hidden));
    if (!pictures.has(id) && agents.detail?.(host, id)?.showsPictures) pictures.set(id, pictureView(record, (ids, more) => {
      const from = agents.computers().find(c => c.host.pubkey === host && c.host.owner === accountForFiles)?.host;
      return from ? agents.ask(from, "pictures", { session: id, ids, ...(more.proof ? {} : { sign: 1 }), ...more }, 60_000) : Promise.reject(Error());
    }, () => selected === selection && owner === accountForFiles && !panel.hidden, {
      held: filesHeld,
      allow: () => mayShareFiles("Not allowed. Pictures go to your file server under your own key.", "Allow"),
      sign: async hash => {
        const vault = await quietVault(accountForFiles!);
        if (!vault) throw Error();
        return JSON.stringify(await signUpload(hash, vault, WEEK));
      },
      week: () => agents.detail?.(host, id)?.fileDays === 7,
    }));
    }
    /** A file its agent links to: a picture Claude sent shows in place, anything else is a button. */
    const linked = (href: string, from: string, by: string) => {
      const shows = by === "claude" ? pictures.get(from) : undefined, file = shows ? fileOffer(href) : undefined;
      return file && /\.(?:png|jpe?g|webp|gif)$/i.test(file.name) ? shows!.show({ id: file.id, name: file.name, named: true }) : downloads.get(from)?.button(href);
    };
    const make = (line: AgentLine) => {
      const row = document.createElement("article");
      if (line.turnover) {
        const words = document.createElement("b");
        words.textContent = line.text;
        row.className = "note turnover";
        const heading = messageHeading(words, line.at);
        if (line.opens) {
          const open = document.createElement("details"), first = document.createElement("summary"), rest = document.createElement("p"), arrow = document.createElement("i");
          arrow.setAttribute("aria-hidden", "true");
          const turn = () => { arrow.textContent = open.open ? "▾" : "▸"; };
          open.ontoggle = turn;
          turn();
          first.append(arrow, heading);
          rest.textContent = line.opens;
          open.append(first, rest);
          row.append(open);
        } else row.append(heading);
        return row;
      }
      // Which of the two said it, where another AI went on with the chat.
      const from = line.session ?? id, name = (line.by ?? s.kind) === "codex" ? "Codex" : "Claude", lineKey = host + "/" + from;
      const put = new Set<() => void>();
      previews.set(row, put);
      row.className = line.starter ? "note starter" : line.who;
      if (line.replyMs) row.dataset.reply = String(line.replyMs);
      const author = document.createElement("b");
      const route = deliveryLabel(line);
      const step = deliveryStep(line);
      if (step) row.dataset.step = step.step;
      author.textContent = route || (line.who === "agent" ? name : line.who === "note" ? "Computer" :
        line.sent === "delivered" ? "You" : line.command ? "Command" : typedIn(line, agents.session(host, from)));
      if (line.who === "note" && line.text.startsWith("↳ Subagent")) author.textContent = "Subagent";
      if (line.starter) author.textContent = "Turn";
      const words = line.rest ? withoutNote(line.text) : line.text;
      const {text: said, seal} = splitFile(words);
      // An agent's request (nswp-agents D346): its own words, shown as a request that does nothing until Approve.
      const asked = line.who === "agent" && !seal ? readRequest(said) : null;
      const text = asked ? asked.text : said;
      const received = line.who === "user" ? fileReceipt(text) : undefined;
      // Their own pictures, from the session's computer (nswp-agents D398): so they stand there after a reload, and on
      // every device. The page that sent one still has it.
      const own = line.who === "user" && picturesOf(line) && line.pictures && !(received && cards.has(received.id, lineKey)) ? line.pictures : [];
      // What came with them and isn't a picture still has its card.
      const others = own.length ? received?.files.filter(f => !f.mime.startsWith("image/")) ?? [] : [];
      const display = own.length ? own.reduce(words => words.replace(/(?:^|\n)\[picture\]$/, ""), received?.text ?? text) : received?.text ?? text;
      const outcome = outcomes.get(line.key);
      if (!route && seal && line.who === "you") author.textContent = "You";
      const heading = messageHeading(author, line.undated ? 0 : line.at);
      row.append(heading);
      // What is known, to the letter, behind a press on where it is.
      if (step) {
        const open = document.createElement("button"), exact = document.createElement("small");
        open.type = "button";
        open.className = "message-step"; // "step" alone is a numbered part of a page (bitportal.css)
        open.textContent = author.textContent;
        author.replaceChildren(open);
        exact.className = "exact";
        exact.textContent = step.exact;
        const unfold = (on: boolean) => { exact.hidden = !on; open.setAttribute("aria-expanded", String(on)); };
        unfold(exactOpen === line.key);
        open.onclick = () => { unfold(!!exact.hidden); exactOpen = exact.hidden ? "" : line.key; };
        heading.after(exact);
      }
      const tools = document.createElement("div");
      tools.className = "reply-tools";
      if (line.who === "note" || line.command) row.append(display);
      else {
        const identity = line.who + "/" + display;
        const prose = documents.get(identity)?.shift() ?? richText(display,line.who==="agent" && exports ? href => linked(href, from, line.by ?? s.kind) : undefined);
        proses.set(row, { identity, prose });
        row.append(prose);
      }
      if (seal && line.who === "agent" && seal.pubkey === host && owner) {
        const account = owner;
        const box = document.createElement("div");
        box.className = "attachment";
        const open = document.createElement("button");
        open.type = "button";
        open.textContent = "Open encrypted attachment · 24 h";
        const active = () => box.isConnected && selected?.key === key && owner === account;
        open.onclick = async () => {
          open.disabled = true;
          try {
            const vault = await quietVault(account);
            if (!vault || !active()) throw Error();
            const result = await download(seal, host, id, vault, active);
            if (!active()) return;
            box.replaceChildren("Expires " + new Date(result.expires*1000).toLocaleString());
            const free = previewFile(box, result.file, result.file.type);
            const timer = setTimeout(() => { free(); box.textContent = "Expired"; }, result.expires*1000-Date.now());
            put.add(() => { clearTimeout(timer); free(); });
          } catch {
            open.disabled = false;
            open.textContent = "Expired or unavailable · Retry";
          }
        };
        box.append(open);
        row.append(box);
      } else if (own.length) {
        const strip = document.createElement("div");
        strip.className = "own-pictures";
        strip.append(...own.map(p => picturesOf(line)!.show({ ...p, named: true })));
        row.append(strip);
        if (others.length) cards.render(row,lineKey,received!.id,{ ...received!, files:others },outcome,put,line.sent==="queued" || line.sent==="accepted");
      } else if (received || (seal && seal.pubkey === owner && line.who === "you")) {
        cards.render(row,lineKey,received?.id ?? seal!.id,received,outcome,put,line.sent==="queued" || line.sent==="accepted");
      } else if (seal) row.append(" [Encrypted attachment]");
      if (line.rest?.left && agents.showRest) {
        const foot = document.createElement("p"), more = document.createElement("button"), size = document.createElement("span");
        foot.className = "show-rest";
        more.type = "button";
        more.disabled = !!line.rest.asking;
        more.textContent = line.rest.asking ? "Getting the rest…" : line.rest.why ? "Try again" : "Show the rest";
        // It comes in below what they are reading: they stay there, also where the chat was following its end.
        more.onclick = () => { place.stay(); void agents.showRest!(host, from, line); };
        size.textContent = line.rest.why || `${line.rest.left.toLocaleString()} more characters`;
        size.setAttribute("role", "status");
        foot.append(more, size);
        row.append(foot);
      }
      const tail = words.split("\n").at(-1);
      if (tail?.startsWith('{"type":"forge-review"')) try {
        const drawing = readDrawing(tail);
        const raw = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "Exact coordinates";
        raw.append(summary, tail);
        row.replaceChildren(heading, richText(line.text.slice(0, -tail.length)), inkPreview(drawing), raw);
      } catch { /* Keep a malformed or incomplete attachment as ordinary text. */ }
      const made = line.who === "agent" ? null : readCommentMessage(line.text);
      if (made) row.replaceChildren(heading, sentComment(line.text, made));
      if (asked && owner) {
        const id = key + "\n" + line.key;
        let kept = requests.get(id);
        if (!kept || kept.owner !== owner) {
          const account = owner;
          kept = { owner: account, box: requestBox(agents, { host, session: s.id, request: asked.request, agent: name, canSend: () => writable(agents, address(host, s), account) }) };
          requests.set(id, kept);
        }
        row.append(kept.box);
      }
      if (line.who === "agent" && text.trim()) {
        const read = document.createElement("button");
        read.type = "button";
        read.title = "Read aloud with the " + name + " voice";
        read.className = "read";
        read.textContent = "Read aloud";
        read.onclick = () => {
          if (loading || voice && voice.state !== "idle") return;
          void speech.read(text, read, line.by ?? s.kind, active => {
            read.textContent = active ? "Stop reading" : "Read aloud";
            speaker = active ? row : undefined;
            row.classList.toggle("reading", active);
          }, key);
        };
        const ask = document.createElement("button");
        ask.type = "button";
        ask.className = "peer";
        ask.textContent = "Ask another agent";
        ask.onclick = () => { stopAudio(); peer.ask(address(host, s), text); };
        tools.append(read, ask);
      }
      if (line.who !== "note" && display.trim()) {
        const copy = copyMessage(display);
        tools.append(copy);
        if ((line.who === "agent" || line.who === "user" && (!line.sent || line.sent === "here")) && crypto.subtle) {
          const add = document.createElement("button");
          add.type = "button";
          add.className = "task-link";
          add.textContent = "Add to backlog";
          add.onclick = async () => {
            const link = taskLink({provider:line.by ?? s.kind, thread:from, machine:computer?.state?.host || computer?.host.name,
              repo:s.folder.split(/[\\/]/).pop(), message:await messageLocator(asCame(line)), computer:await locator(host)});
            if (link && row.isConnected && !panel.hidden && selected === selection && owner === accountForFiles) backlog.fromMessage(link);
          };
          tools.append(add);
        }
        if (menus) {
          messageWords.set(row, display);
          const more = document.createElement("button");
          more.type = "button";
          more.className = "message-more";
          more.textContent = "•••";
          more.title = "Message actions";
          more.setAttribute("aria-label", more.title);
          more.setAttribute("aria-haspopup", "menu");
          more.onclick = e => menus.under(more, messageMenu(row), !e.detail, focusMessage(row));
          heading.append(more);
        }
      }
      if (tools.childElementCount) row.append(tools);
      const waits = waitsFor(line, computer?.state?.host || computer?.host.name || "");
      if (waits || (line.back && agents.takeBack)) {
        const foot = document.createElement("p");
        foot.className = "waits-for";
        if (waits) foot.append(Object.assign(document.createElement("span"), { textContent: waits }));
        if (line.back && agents.takeBack) {
          const back = document.createElement("button");
          back.type = "button";
          back.className = "take-back";
          back.textContent = "Take back";
          back.onclick = async () => {
            back.disabled = true;
            const got = await agents.takeBack!(host, from, line);
            if (selected !== selection || panel.hidden) {
              // They have gone on to another thread: its words wait in this one.
              if (got.ok) drafts.set(key, [drafts.get(key)?.trimEnd(), display].filter(Boolean).join("\n\n").slice(0, draft.maxLength));
              return;
            }
            back.disabled = false;
            let where = "Attach its file again if you still want it.";
            if (got.ok) {
              receipt = fileId = "";
              const had = draft.value.trimEnd();
              draft.value = [had, display].filter(Boolean).join("\n\n").slice(0, draft.maxLength);
              draft.dispatchEvent(new Event("input"));
              if (!received && !seal) where = had ? "Its words are under your draft." : "Its words are in the field.";
            }
            status.textContent = hint = tookBack = takenBack(got, where);
          };
          foot.append(back);
        }
        row.append(foot);
      }
      return row;
    };
    const wereSteps = stepRows;
    stepRows = new Map();
    // A new reply would take a list of steps they have open away from under their pointer.
    if (stepsInView()) place.stay();
    const rows = lines.map((line): Row => {
      if (line.steps) return stepsRow(line, line === doing, line === lines[newest], wereSteps);
      // All a row is made from but its key, and the time of one without a time of its own: a refreshed snapshot may
      // change those and nothing else.
      const { key: _, at, ...said } = line;
      const { seal } = splitFile(line.text);
      const carded = !!seal || !!fileReceipt(line.text);
      return { key: line.key, news: line.who === "agent" ? asCame(line).text : undefined, make: () => make(line),
        same: JSON.stringify([said, line.undated ? 0 : at, outcomes.get(line.key)?.text, outcomes.get(line.key)?.delivery, carded && cardVersion, !!line.pictures && !!picturesOf(line), s.remote]) };
    });
    if (uploading) {
      const { files, text, stage: word, at } = uploading;
      rows.push({ key: "sending", same: "sending " + at + word, make() {
        const row = document.createElement("article");
        const put = new Set<() => void>();
        previews.set(row, put);
        row.className = "you";
        const heading = document.createElement("b");
        heading.textContent = "You · " + STEP.sending;
        const box = document.createElement("section");
        box.className = "attachment file-card";
        const stage = document.createElement("span");
        stage.setAttribute("role","status");
        stage.textContent = word;
        box.append(stage);
        put.add(previewFiles(box,files));
        row.append(messageHeading(heading,at),text,box);
        return row;
      } });
    }
    documents.clear();
    place.draw(rows);
    documents.clear();
    latestReply = [...el("lines").querySelectorAll<HTMLElement>(":scope > article[data-reply]")].pop();
    for (const one of pictures.values()) one.look();
    if (exports) {
      for (const one of downloads.values()) one.restore(el("lines"));
      place.settle();
    }
    comeBack(lines, !!history?.loading);
    if (wantedMessage && crypto.subtle) {
      const digest = wantedMessage;
      const rows = Array.from(el("lines").querySelectorAll<HTMLElement>(":scope > article"));
      void Promise.all(lines.map(async (line,i) => {
        if (line.who !== "agent" && (line.who !== "user" || line.sent && line.sent !== "here")) return;
        return (await messageLocator(asCame(line))) === digest ? rows[i] : undefined;
      })).then(found => {
        if (selection !== selected || owner !== accountForFiles || digest !== wantedMessage || panel.hidden ||
            (rows.length && !rows[0]?.isConnected)) return;
        const hits = found.filter((row): row is HTMLElement => !!row);
        if (hits.length === 1 && hits[0]) {
          wantedMessage = undefined;
          hits[0].classList.add("backlog-highlight");
          hits[0].scrollIntoView({block:"center"});
          place.stay();
          status.textContent = "Original backlog message";
        } else if (hits.length > 1) {
          status.textContent = "Multiple matching messages. Select the original in chat.";
        } else {
          status.textContent = olderIn(agents,host,id) ? "Load earlier messages to find the original." : "Original message is outside the synced history.";
        }
      });
    }
    if (latestReply) visibleReply.observe(latestReply);
  }
  const picturesLabel = (line: AgentLine) => {
    const n = (line.pictures?.length ?? 0) + (line.morePictures ?? 0);
    return n ? ` · ${n} ${n === 1 ? "picture" : "pictures"}` : "";
  };
  /** What it looked at, small, under its steps. Those already there stay as they are. */
  function drawStepPictures(box: HTMLDetailsElement, line: AgentLine) {
    let strip = box.querySelector<HTMLElement>(":scope > .step-pictures");
    const shows = picturesOf(line);
    if (!shows || !line.pictures?.length) return strip?.remove();
    if (!strip) {
      strip = document.createElement("div");
      strip.className = "step-pictures";
      box.append(strip);
    }
    const had = new Map([...strip.querySelectorAll<HTMLElement>(":scope > .agent-shown")].map(p => [p.dataset.picture, p]));
    const all: HTMLElement[] = line.pictures.map(p => {
      const kept = had.get(p.id) ?? shows.show(p);
      kept.dataset.picture = p.id;
      return kept;
    });
    if (line.morePictures) {
      const more = document.createElement("small");
      more.textContent = `${line.morePictures} earlier ${line.morePictures === 1 ? "picture is" : "pictures are"} on its computer.`;
      all.push(more);
    }
    strip.replaceChildren(...all);
  }
  /** Whether a list of steps they have open is in view. */
  function stepsInView() {
    const view = record.getBoundingClientRect();
    return [...el("lines").querySelectorAll(".steps details[open]")].some(d => {
      const r = d.getBoundingClientRect();
      return r.bottom > view.top && r.top < view.bottom;
    });
  }
  /** What a finished line of steps is known by. A long thread sends its steps cut short, so by the start of the first. */
  const stepsKey = (line: AgentLine) => (line.undated ? "" : line.at) + "/" + line.steps![0]!.slice(0, 40);
  const stepsSaid = (line: AgentLine, now: boolean) => JSON.stringify([line.steps, line.more, line.pictures, line.morePictures, now]);
  /** What the session did between its words, folded to one quiet line. It keeps its own element while steps come in and
   *  as the turn ends, so an open one stays open, under the same pointer and with the keyboard on it. */
  function stepsRow(line: AgentLine, now: boolean, last: boolean, was: Map<string, HTMLElement>): Row {
    // The steps and time of a running turn change as it goes: its line is known by being the one that runs.
    const own = stepsKey(line);
    let which = now ? "now" : own;
    // An older computer sends no times, so two lines may start alike.
    for (let i = 2; stepRows.has(which); i++) which = own + "/" + i;
    let row = was.get(which) ?? (last && !now ? was.get("now") : undefined);
    if (!row) {
      row = document.createElement("article");
      row.className = "note steps";
      row.dataset.steps = String(++stepsMade);
      const box = document.createElement("details");
      box.append(document.createElement("summary"), document.createElement("ul"));
      box.ontoggle = () => { picturesOf(line)?.look(); if (!box.open && box.isConnected && !stepsInView()) place.rejoin(); };
      row.append(box);
    }
    was.delete(which);
    if (row === was.get("now")) was.delete("now");
    stepRows.set(which, row);
    const box = row.querySelector("details")!, words = stepsSaid(line, now);
    if (row.dataset.words !== words) {
      row.dataset.words = words;
      box.querySelector("summary")!.textContent = (now ? "Working: " : "Worked: ") + stepsLabel(line) + (pictures ? picturesLabel(line) : "") + (now ? " · now " + line.steps!.at(-1) : "");
      box.querySelector("ul")!.replaceChildren(...line.steps!.map(step => {
        const item = document.createElement("li");
        item.textContent = step;
        return item;
      }));
      box.querySelector(":scope > small")?.remove();
      drawStepPictures(box, line);
      if (line.more) {
        const missing = document.createElement("small");
        missing.textContent = "Some earlier steps aren’t listed.";
        box.append(missing);
      }
    }
    const made = row;
    return { key: line.key, same: "steps " + row.dataset.steps, make: () => made };
  }
  // ---- A message's menu: the same actions as the row under it, and two more ----
  /** The same message, in the chat as it is drawn now. */
  const nowDrawn = (row: HTMLElement) => row.isConnected ? row :
    [...el("lines").querySelectorAll<HTMLElement>(":scope > article")].find(r => r.dataset.key === row.dataset.key && messageWords.get(r) === messageWords.get(row));
  const focusMessage = (row: HTMLElement) => () => nowDrawn(row)?.querySelector<HTMLElement>(".message-more")?.focus({ preventScroll: true });
  function messageMenu(row: HTMLElement) {
    const words = messageWords.get(row) ?? "";
    const copy = (text: string) => void navigator.clipboard.writeText(text).then(() => say("Copied."), () => say("Copy blocked by this browser."));
    const items: MenuItem[] = [{ label: "Copy", act: () => copy(words) },
      { label: "Copy as plain text", act: () => copy((nowDrawn(row)?.querySelector<HTMLElement>(".prose")?.innerText ?? words).trim()) }];
    // A held finger opens this menu, so choosing words with one starts here. Not in BitBrowser's Agents panel, which
    // has nothing yet to copy chosen words with.
    if (panel.classList.contains("finger") && document.body.dataset.agentsSurface !== "bitbrowser") items.push({ label: "Select text", act: () => {
      const prose = nowDrawn(row)?.querySelector<HTMLElement>(".prose");
      if (!prose) return;
      for (const r of el("lines").querySelectorAll(".selecting")) r.classList.remove("selecting");
      prose.closest("article")!.classList.add("selecting");
      getSelection()?.selectAllChildren(prose);
    } });
    // Each of these presses the message's own button, so there is one way it is done.
    [".read", ".peer", ".task-link"].forEach((which, i) => {
      const own = row.querySelector<HTMLButtonElement>(".reply-tools " + which);
      if (own) items.push({ label: own.textContent!, apart: !i, act: () => nowDrawn(row)?.querySelector<HTMLButtonElement>(".reply-tools " + which)?.click() });
    });
    if (!form.hidden) items.push({ label: "Reply with a quote", act: () => {
      const next = [draft.value.trimEnd(), quoted(words)].filter(Boolean).join("\n\n") + "\n\n";
      if (next.length > draft.maxLength) return say("This won’t fit in one message.");
      draft.value = next;
      draft.dispatchEvent(new Event("input"));
      draft.focus();
      draft.setSelectionRange(next.length, next.length);
      draft.scrollTop = draft.scrollHeight;
    } });
    return { name: "Message actions", items };
  }
  menus?.on(el("lines"), at => {
    const row = at.closest<HTMLElement>("article");
    return row && messageWords.has(row) ? { menu: messageMenu(row), refocus: focusMessage(row) } : undefined;
  });
  function readVisible() {
    if (document.hidden || panel.hidden || !selected || !owner || !record.clientHeight) return;
    const {host,id,key} = selected;
    const history = agents.historyStatus?.(host,id);
    if (history?.loading || history?.retry) return;
    // A suggestion or an on-screen keyboard can move the bottom edge after
    // history renders. Check the reply itself, not the end of the scroll area.
    const chat=agents.session(host,id);
    const unobscured=!root.querySelector("dialog[open]");
    if (unobscured && chat?.notice?.kind==="asks" && !interaction.element.hidden && interaction.element.getClientRects().length)
      agents.noticeSeen?.(host,id,chat.notice.id);
    if (!latestReply) return;
    const box = record.getBoundingClientRect(), reply = latestReply.getBoundingClientRect();
    if (Math.min(box.bottom,reply.bottom) - Math.max(box.top,reply.top) < 20) return;
    if (unobscured && chat?.notice?.kind==="done" && chat.lastReply && Number(latestReply.dataset.reply)>=chat.lastReply)
      agents.noticeSeen?.(host,id,chat.notice.id);
    if (markSeen(owner,key,Number(latestReply.dataset.reply))) list();
  }
  record.addEventListener("scroll", readVisible);
  record.addEventListener("scroll", () => render.placed?.());
  record.addEventListener("scroll", () => { for (const one of pictures.values()) one.look(); });
  document.addEventListener("visibilitychange", readVisible);
  window.addEventListener("bitportal:synced", draw);
  window.addEventListener("storage", e => { if (e.key?.startsWith("bitportal:agent-")) draw(); });
  button("recheck").onclick = () => { if (selected) void agents.list(selected.host); };
  button("copy-draft").onclick = async () => {
    const target = selected;
    try {
      await navigator.clipboard.writeText(draft.value);
      if (target === selected) status.textContent = "Draft copied. Paste it into the same conversation.";
    } catch {
      if (target === selected) { draft.select(); status.textContent = "Use Copy to copy the selected text."; }
    }
  };
  // Beside the list the conversation stays on screen, so someone speaking through their keyboard's microphone keeps it:
  // the box keeps the focus, else a headset or a tablet puts the keyboard away.
  const speaking = () => keyboardOpen && root.activeElement === draft && !narrow();
  draft.addEventListener("blur", () => { keyboardOpen = false; });
  button("toggle").addEventListener("mousedown", (e) => { if (speaking()) e.preventDefault(); });
  button("toggle").onclick = () => {
    if (!speaking()) releaseEditor();
    if (!panel.classList.contains("expanded")) return showChat();
    if (mobileChat && atChat()) history.back();
    else expand(false);
  };
  button("computers").onclick = settings;
  button("hardware").onclick = () => { stopAudio(); hw.open(); };
  button("board-open").hidden = !kanban;
  // Where there is no board yet (a world's menu, a headset) the plain list stays.
  button("backlog-open").hidden = !!kanban;
  button("backlog-open").onclick = () => { stopAudio(); backlog.open(); };
  button("board-open").onclick = () => { stopAudio(); kanban?.open(); };
  button("earlier").onclick = () => { if (selected) void agents.showEarlier(selected.host, olderIn(agents, selected.host, selected.id) || selected.id); };
  for (const b of filters) b.onclick = () => {
    filter = b.dataset.kind!;
    for (const f of filters) f.setAttribute("aria-pressed", String(f === b));
    list();
  };
  search.oninput = list;
  model.onchange = () => { pickModel(model.value); draw(); };
  function rememberSuggestion() {
    if (!selected) return;
    const { host, id, key } = selected;
    const suggestion = agents.detail?.(host, id)?.suggestion;
    if (suggestion) used.set(key, JSON.stringify([agents.lines(host,id).slice().reverse().find(l => l.who === "agent")?.replyMs, suggestion]));
  }
  function useSuggestion() {
    if (!selected || suggest.hidden || draft.value || form.hidden) return false;
    const value = draft.placeholder;
    if (!value || value !== agents.detail?.(selected.host, selected.id)?.suggestion) return false;
    rememberSuggestion();
    draft.value = value;
    draft.dispatchEvent(new Event("input"));
    draft.focus();
    draft.setSelectionRange(value.length, value.length);
    return true;
  }
  button("use").onclick = () => { useSuggestion(); };
  button("accept").onclick = () => { if (useSuggestion() && !slash(draft.value)) send.click(); };
  agentDraft(draft, send, useSuggestion);
  draft.oninput = () => {
    // They have seen where its words went once they write on.
    if (tookBack && hint === tookBack) hint = status.textContent = "";
    tookBack = "";
    noticeCommand.textContent="";
    updateInk();
    fileId = receipt = "";
    if (keyboardReady) {
      keyboardReady = false;
      voiceHelp.textContent = "Draft updated · review before sending.";
    }
    if (!selected) return;
    if (draft.value && !suggest.hidden) {
      suggest.hidden = true;
      draft.placeholder = "Message";
      draft.classList.remove("suggested");
    }
    if (draft.value) drafts.set(selected.key, draft.value);
    else { drafts.delete(selected.key); draw(); return; }
    const s = agents.session(selected.host, selected.id);
    draftButtons(!!s && goes(s, selected.host, selected.key), selected.key);
  };
  /** The kept words follow at once (main.ts): left for the next look every two seconds, a page closed right after a send
   *  brought the sent words back, to be sent twice. */
  const wordsMoved = () => draft.dispatchEvent(new Event(WORDS_MOVED, { bubbles: true, composed: true }));
  send.onclick = async () => {
    if (!selected || send.disabled || form.hidden) return;
    const query = slash(draft.value);
    if (query) return execute(query);
    picker.reset();
    noticeCommand.textContent="";
    const target = agents.session(selected.host, selected.id);
    if (target && changing.chosen(selected.host, target.id)) {
      const { host, id, key } = selected, words = draft.value, text = view ? words + "\n\n" + view.text : words;
      if (!goes(target, host, key) || text.length > AGENTS_MOST_TEXT) { draw(); return; }
      stopAudio();
      drafts.set(key, words);
      safe = false;
      const press = changing.go(host, id, text);
      if (press) held.keep(key, press, words), wordsMoved();
      return draw();
    }
    if (!target?.can.includes("send") || target.remote !== selected.remote || changing.busy(selected.host, target.id)) { draw(); return; }
    const { host, id, key } = selected;
    if (!turn && holds.press(key, target, usageOf(host, target))) { hint = ""; return draw(); }
    changing.read(host, id);
    const value = draft.value;
    const account = owner;
    const choice = nextModel();
    const steer = turn;
    if (steer && (picked.some(key) || choice || agents.detail?.(host,id)?.steerTurn !== steer)) { draw(); return; }
    voiceHelp.textContent = fileId = receipt = "";
    rememberSuggestion();
    pending.add(key);
    wordsMoved();
    const making = picked.preparing(key) && picked.wait(key);
    // BitLogin's window opens only in the press itself, so it is asked for before the wait.
    // Undefined, never false, where nothing is waited for: then it is asked for as they go (`deliver`).
    const asked: Promise<string> | undefined = making ? mayShareFiles(NEEDS_FILES).catch(() => NEEDS_FILES) : undefined;
    if (making) {
      const here = selected;
      showPicked();
      hint = notice.textContent!;
      draw();
      await making;
      const now = agents.session(host,id);
      if (owner !== account) return;
      const ready = picked.has(key) && !picked.blocked(key);
      if (selected !== here || !ready || !now?.can.includes("send") || now.remote !== here.remote) {
        pending.delete(key);
        if (selected?.key !== key) unsent.set(key,"Not sent: another thread was opened before the picture was ready. Press Send again.");
        else if (ready) hint = "Not sent. Press Send again.";
        draw();
        return;
      }
    }
    hint = "Sending…";
    const items = picked.files(key), several = items.length > 1;
    if (!items.length) hidePicked(); // only a note on why pictures can’t go
    let sealed = "", envelope = "";
    const pressed = Date.now(), at = Math.floor(pressed/1000);
    if (items.length) {
      outgoing.hidden = true;
      uploading = { at, files:items, text:value, stage:canShareAgentFiles() ? several ? "Preparing encrypted files…" : "Preparing encrypted attachment…" : "Waiting for BitLogin approval…" };
    }
    draw();
    place.end();
    let confirm: ((ok:boolean)=>void) | undefined;
    const current = selected;
    const sameDraft = () => owner === account && selected === current && picked.same(key,items);
    const active = () => sameDraft() && !!supportsFiles();
    const pinned=view;
    const deliver = async (): Promise<SendResult> => {
      let words=pinned ? value+"\n\n"+pinned.text : value;
      if (words.length>AGENTS_MOST_TEXT) return {ok:false,said:"Shorten the message to include your view."};
      if (items.length) {
        if (!account || !active()) return { ok:false, said:"Reconnect or update this computer to send files." };
        const over = words.length + 2 + sealedLength(items) - AGENTS_MOST_TEXT;
        if (over > 0) return { ok:false, said:`Shorten the message by ${over} characters to leave room for the ${several ? "files" : "attachment"}.` };
        const refused = await (asked ?? mayShareFiles(NEEDS_FILES));
        if (refused) return { ok:false, said:refused };
        for (const one of pictures.values()) one.allowed();
        const off = await agents.notThere?.(host);
        if (off) return { ok:false, said:off, step:"silent" };
        const vault = await quietVault(account);
        // A background refresh can disconnect the relay while BitLogin is
        // asking for the extra permission. Reconnect before touching the file.
        if (vault && sameDraft() && !supportsFiles()) {
          uploading = { at, files:items, text:value, stage:"Reconnecting to your computer…" };
          agents.start();
          const until = Date.now() + 5000;
          while (sameDraft() && !supportsFiles() && Date.now() < until)
            await new Promise(resolve => setTimeout(resolve,100));
        }
        if (!active() || !vault) return { ok:false, said:"Check your account and computer before sending." };
        try {
          const tail = await uploadAll(items,host,id,vault,active,{
            at:n => {
              uploading = { at, files:items, text:value, stage:several ? `Encrypting and uploading ${n} of ${items.length}…` : "Encrypting and uploading…" };
              draw();
            },
            onSealed:(sealId,expires)=>{
              confirm = cards.remember(sealId,key,items,expires);
              sealed = sealId;
            },
            keep:file => keepFor(mediaType(file),host,id),
          });
          if (!active()) throw Error();
          uploading = undefined;
          envelope = tail;
          words = [words,tail].filter(Boolean).join("\n\n");
        } catch { return { ok:false, said:"Couldn’t confirm a temporary upload. Message not sent.", step:"failed" }; }
      }
      return agents.send(host, id, words, choice || undefined,steer || undefined);
    };
    const result: SendResult = await deliver().catch(() => ({ ok: false, said: "Check the conversation before retrying." }));
    if (owner !== account) return;
    onSent?.({ host, session: id, kind: target.kind, at: pressed, busy: target.state === "working", result });
    pending.delete(key);
    confirm?.(result.ok);
    const same = picked.same(key,items);
    if (result.ok && items.length && same) picked.delete(key);
    if (result.ok && drafts.get(key) === value) {
      drafts.delete(key);
      if (typing?.key === key) typing.sent = true;
    }
    if (result.ok) models.used(key, choice);
    if (selected?.key !== key) return wordsMoved();
    hint = result.said;
    if (items.length && same) {
      uploading = undefined;
      if (result.ok) { fileId = sealed; receipt = envelope; }
      else {
        outgoing.hidden = false;
        notice.textContent = confirm ? "Not sure it arrived. Look before you send it again." : several ? "Not sent · files kept for retry" : "Not sent · attachment kept for retry";
      }
    }
    if (result.ok) {
      if (!items.length) receipt = value.trim();
      turn = "";
    }
    if (result.ok && pinned && pinned===view && current===selected) {
      view=undefined;
      pin.textContent="Pin view";
      pin.setAttribute("aria-pressed","false");
    }
    if (result.ok && draft.value === value) draft.value = "";
    wordsMoved();
    if (result.ok && items.length && same) hidePicked();
    updateInk();
    draw();
  };
  // Send was pressed for a file that hasn't gone yet: the browser asks before the page closes and loses both.
  if (!embedded) window.addEventListener("beforeunload", e => {
    if (selected && pending.has(selected.key) && (picked.preparing(selected.key) || uploading)) e.preventDefault();
  });
  const file = el<HTMLInputElement>("file");
  /** How many files a message to this thread's computer takes. */
  const mostFiles = () => Math.min(MOST_FILES,agents.computers().find(v => v.host.pubkey === selected?.host)?.mostFiles ?? 1);
  /** A text file's words, as they go into the draft. */
  async function wordsOf(item: File) {
    if (item.size > 240000) throw Error("This file is too large for one message.");
    const text = new TextDecoder("utf-8", { fatal: true }).decode(await item.arrayBuffer());
    if (!text.trim() || text.includes("\0")) throw Error("Choose a non-empty text file.");
    const format = /\.(svg|obj)$/i.exec(item.name)?.[1]?.toLowerCase();
    const fence = "~".repeat((text.match(/~+/g) ?? []).reduce((n, run) => Math.max(n, run.length + 1), 3));
    return format ? [fence + format, text, fence].join("\n") :
      /\.json$/i.test(item.name) ? describeDrawing(readDrawing(text)).message : text;
  }
  /** Adds what was chosen, dropped or pasted: a text file's words to the draft, any other file beside it. */
  async function chooseFile(files: File[]) {
    if (!files.length || note.busy() || !selected || form.hidden || pending.has(selected.key)) return;
    const here = selected, { key } = here;
    const isText = (item: File) => /\.(md|txt|json|obj|svg)$/i.test(item.name);
    const others = files.filter(item => !isText(item)), why = others.length ? noFiles() : "", most = mostFiles();
    picked.forgive(key);
    picked.say(key,"");
    hint = "";
    if (why) picked.refuse(key,others[0]!,why);
    else if (others.length) {
      if (most === 1) picked.delete(key); // the new one takes its place
      const room = Math.max(0,most - picked.list(key).length), over = others.length - room;
      for (const item of others.slice(0,room)) picked.add(key,item);
      if (over > 0) picked.say(key,most === 1 ? "Only the first was added. BitAgents on this computer needs an update to take more than one." :
        `A message takes ${most} files. ${over} ${over > 1 ? "weren’t" : "wasn’t"} added.`);
    }
    showPicked();
    if (picked.note(key)) outgoing.scrollTop = 0;
    draw();
    for (const item of files.filter(isText)) {
      let words = "", no = "";
      try { words = await wordsOf(item); }
      catch (err) { no = err instanceof SyntaxError ? "Choose a valid Forge review." : err instanceof Error ? err.message : "Couldn’t open that file."; }
      if (selected !== here || form.hidden || pending.has(key)) return;
      const next = [draft.value, words].filter(Boolean).join("\n\n");
      if (!no && next.length > draft.maxLength) no = "This won’t fit in one message. Nothing was added.";
      if (no) {
        picked.refuse(key,item,no);
        showPicked();
        hint = "Remove or replace the file before sending.";
      } else {
        draft.value = next;
        draft.dispatchEvent(new Event("input"));
        draft.focus();
        if (!picked.blocked(key)) hint = "Inserted in the draft. Review before sending.";
      }
      draw();
    }
    if (why && selected === here) { hint = "Remove or replace the file before sending."; draw(); }
  }
  // Said before anything is chosen. A text file still works: its words go in the message itself.
  function explain(why: string) {
    const again = !!outgoing.querySelector("[data-why]");
    hidePicked();
    if (again) return;
    const title = document.createElement("strong"), reason = document.createElement("small"), text = document.createElement("button");
    title.dataset.why = "";
    title.setAttribute("role","status");
    title.textContent = "Pictures can’t go to this thread yet";
    reason.textContent = why;
    text.type = "button";
    text.textContent = "Choose a text file";
    text.onclick = () => { hidePicked(); browse(TEXT_FILES); };
    outgoing.append(title,reason,text);
    outgoing.hidden = false;
  }
  const ANY_FILE = file.accept, TEXT_FILES = ".txt,.md,.json,.svg,.obj";
  button("attach").onclick = () => {
    if (!selected || form.hidden) return;
    const why = noFiles();
    if (why && !picked.has(selected.key)) return explain(why);
    browse(why ? TEXT_FILES : ANY_FILE);
  };
  function browse(accept: string) {
    if (!selected || form.hidden) return;
    const here = selected;
    file.accept = accept;
    file.multiple = accept === TEXT_FILES || mostFiles() > 1;
    file.value = "";
    const said = accept === TEXT_FILES ? "" : howMany(mostFiles(),picked.list(here.key));
    const quiet = () => { if (said && hint === said) { hint = ""; draw(); } };
    if (said) { hint = said; draw(); }
    file.oncancel = quiet;
    file.onchange = () => {
      const files = Array.from(file.files ?? []);
      file.value = "";
      quiet();
      if (selected === here && files.length) void chooseFile(files);
    };
    file.click();
  }
  draft.addEventListener("paste",e=>{
    const data = e.clipboardData;
    if (!data || (!data.files.length && !data.types.includes("Files"))) return;
    e.preventDefault();
    const files = Array.from(data.files, file => {
      const image = /^image\/(png|jpeg|gif|webp)$/.exec(file.type);
      return image && !file.name.includes(".") ? new File([file],"screenshot."+image[1],{type:file.type}) : file;
    });
    void chooseFile(files);
  });
  const chat = el("chat");
  chat.addEventListener("dragover",e=>{
    if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
  });
  chat.addEventListener("drop",e=>{
    if (!e.dataTransfer?.types.includes("Files")) return;
    e.preventDefault();
    void chooseFile(Array.from(e.dataTransfer.files));
  });
  function offerKeyboard(reason: string) {
    stopAudio();
    keyboardFallback = true;
    voiceHelp.textContent = reason + " Tap Keyboard mic or type.";
    draw();
  }
  mic.onclick = async () => {
    if (!selected || form.hidden) return;
    speech.stop();
    if (keyboardMic()) {
      keyboardReady = true;
      // Keep focus synchronous with the press so a headset can show its keyboard.
      voiceHelp.textContent = "Tap the microphone on your keyboard. Review the text, then tap Send.";
      draft.focus();
      keyboardOpen = true;
      return;
    }
    const current = generation;
    if (!voice) {
      loading = true;
      draw();
      try {
        const { createVoice } = await import("../shared/kitVoice.js");
        if (current !== generation) return;
        const active = voice = createVoice({ storage: null });
        voice.subscribe(() => {
          if (current !== generation || voice !== active) return;
          clearTimeout(timer);
          if (voice?.state === "working" || voice?.state === "listening") timer = setTimeout(() => {
            if (current !== generation || voice !== active) return;
            if (voice.state === "listening") mic.click();
            else offerKeyboard("No transcript received.");
          }, voice.state === "working" ? 6000 : 30000);
          draw();
        });
        // Allow the kit to check for an on-device recogniser before the first press.
        if (!voice.source) await new Promise<void>(resolve => {
          const done = () => { unsubscribe(); clearTimeout(timeout); resolve(); };
          const unsubscribe = voice!.subscribe(done);
          const timeout = setTimeout(done, 1200);
        });
      } catch {
        if (current === generation) offerKeyboard("Dictation is unavailable.");
      } finally {
        if (current === generation) { loading = false; draw(); }
      }
    }
    if (current !== generation || document.hidden || !voice || form.hidden) return;
    const active = voice;
    let transcribed = false;
    try { voice.toggle({
      say: message => {
        if (current !== generation || voice !== active) return;
        if (!message && transcribed) return;
        if (message && active.state === "idle") return offerKeyboard(message.includes("allowed") ?
          "Speech recognition was blocked. Check site and device microphone permissions or use your keyboard." : message);
        voiceHelp.textContent = message;
        draw();
      },
      onText: words => {
        if (current !== generation || voice !== active || form.hidden) return;
        transcribed = true;
        insertTranscript(words);
      },
    }); } catch {
      offerKeyboard("Couldn’t start dictation.");
    }
  };
  const cursor = keepCursor(draft, {
    chat: () => selected && !panel.hidden && !form.hidden && !draft.disabled ? selected.key : "",
    writing: () => root.activeElement === draft,
    free: () => (!document.activeElement || document.activeElement === document.body) && !root.querySelector("dialog[open]"),
    mouse: () => !!globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches,
    bitbrowser: () => inBitBrowser(),
  });
  const sized = () => cursor.size(innerWidth, innerHeight);
  sized();
  window.addEventListener("resize", sized);
  const pause = (leaving: boolean) => {
    if (leaving) cursor.leave();
    releaseEditor();
    cancelChat();
    cancelGroups();
    generation++;
    // What was said of listening is over; "Not sent" and the like stay until they are read.
    if (voice || local.busy()) hint = "";
    stopAudio(leaving);
    draw();
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(true); else cursor.back(); });
  window.addEventListener("pagehide", () => pause(false));
  const render: { (account: string | null, visible: boolean): void; placed?: () => void } = (account, visible) => {
    if (owner!==account || !visible) {
      for (const dialog of panel.querySelectorAll<HTMLDialogElement>("dialog[open]")) dialog.close();
      create.reset();
      launch=undefined;
      launchStatus.textContent="";
    }
    if (!visible || owner !== account || needsAllow() || !asks().includes("messages")) revoke();
    if (owner !== account) {
      groups.replaceChildren();
      previousList = "";
      owner = account;
      used.clear();
      backlog.reset();
      kanban?.reset();
      remaining.clear();
      holds.clear();
      refreshing.clear();
      failedUsage.clear();
      typing = undefined;
      drafts.clear();
      models.clear();
      originals.clear();
      freed.clear();
      picked.clear();
      unsent.clear();
      cards.clear();
      pending.clear();
      library.reset();
      priorAlerts="";
      alerts.replaceChildren();
      alerts.hidden=true;
      search.value = "";
      machine = machineList = "";
      machines.replaceChildren();
      copies.open = false;
      copies.querySelector("div")!.replaceChildren();
      filter = "all";
      for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.kind === filter));
      clear();
      expand(false);
    }
    // An offline paired computer keeps its drafts. Forget them on unlink,
    // even when another computer keeps the thread list open.
    if (owner && (selected || drafts.size || models.size || picked.size)) {
      const linked = new Set(agents.computers().filter(v => v.host.owner === owner).map(v => v.host.pubkey));
      models.keep(key => linked.has(key.slice(0, key.indexOf("/"))));
      for (const map of [drafts, picked, unsent]) {
        for (const key of map.keys()) if (!key.startsWith(NEW_WORDS) && !linked.has(key.slice(0, key.indexOf("/")))) map.delete(key);
      }
      if (selected && !linked.has(selected.host)) { clear(); expand(false); }
    }
    if (!visible && !panel.hidden) { library.reset(); clear(); groups.replaceChildren(); previousList = ""; expand(false); }
    if (visible && panel.hidden) touched = false;
    panel.hidden = !visible;
    board(visible ? account : null);
    changing.resume();
    if (owner) held.look();
    if (!visible) comment.draw(null, null);
    draw();
  };
  /** Something of theirs is being sent, made ready or spoken. */
  const busy = (): boolean => board.busy() || !!launch || !!uploading || pending.size > 0 || comment.busy() || picked.making() || note.busy() || local.busy() ||
    !!voice && voice.state !== "idle";
  /** The thread in front, for wherever it is opened next on this device. On a phone the threads may stand in its place. */
  const front = (): Open => {
    const small = !xr && narrow(), wide = panel.classList.contains("expanded"), mark = readingAt();
    return { host: selected!.host, id: selected!.id, wide: wide && !small, ...(mark ? { mark } : {}), ...(small && !wide ? { list: true as const } : {}) };
  };
  /** What can't be brought back once the page has loaded again, as words after "You have"; "" for nothing. */
  const losing = (): string => board.unsaved() || desk?.holds() ? "an unsent request" : picked.any() ? "a file that isn’t sent" :
    !el("exchange").hidden && el("exchange").querySelector("button")!.textContent === "Cancel return" ? "an answer still to be sent back to another thread" : "";
  return Object.assign(render, {
    /** Nothing typed, chosen, spoken or on its way, no answer being written, and the newest message in view: the page can load again and nobody notices. */
    quiet: () => !panel.hidden && !busy() && !losing() && !changing.any() && !draft.value && !drafts.size && !unsent.size && !models.size && !search.value && el("exchange").hidden &&
      !root.querySelector("dialog[open]") && !!getSelection()?.isCollapsed &&
      (!selected || agents.session(selected.host, selected.id)?.state !== "working" && !agents.lines(selected.host, selected.id).some(l => l.sent === "waiting") &&
        (!record.clientHeight || record.scrollHeight - record.scrollTop - record.clientHeight < 80)),
    busy, losing, afterLeave: note.afterLeave,
    safe(on: boolean): void {
      if (on === safe) return;
      safe = on;
      if (selected && changing.busy(selected.host, selected.id)) draw();
    },
    /** What would be lost if the page were closed now and can't be kept on the device, in one word; "" for nothing. */
    holds: (): string => note.busy() || !!voice && voice.state !== "idle" ? "voice" : picked.size ? "file" :
      busy() ? "sending" : !el("exchange").hidden && losing() ? "answer" : models.size ? "model" : "",
    /** Whether this thread is in front of them. */
    watching: (host: string, id: string): boolean => !document.hidden && !panel.hidden && selected?.host === host && selected.id === id,
    /** The thread in front, the words not sent yet and the models chosen for them, for after the page has loaded again. */
    again: () => owner ? { owner, drafts: [...new Map([...drafts, ...(selected && draft.value ? [[selected.key, draft.value] as const] : [])])] as [string, string][],
      ...(pending.size ? { sending: [...pending] } : {}),
      ...(models.size ? { models: models.all() } : {}),
      ...(selected ? { open: front() } : {}) } : undefined,
    touched: () => touched,
    archived: (was: Open) => !!owner && !!getLibrary(owner).archived?.[was.host + "/" + was.id],
    /** Puts them back. False while their computers aren't here yet. `open`: whether the thread is still to be opened. */
    openAgain(was: Again, open: boolean): boolean {
      if (owner !== was.owner || panel.hidden) return false;
      const o = open && !selected && !was.open?.list ? was.open : undefined, s = o && agents.session(o.host, o.id);
      if (o && !s) return false;
      for (const [key, words] of was.drafts) if (!drafts.has(key)) {
        drafts.set(key, words);
        if (key.startsWith(NEW_WORDS)) create.takeWords(key, words);
        if (was.sending?.includes(key)) unsent.set(key, MAYBE_SENT);
      }
      models.back(was.models);
      if (o && s) {
        choose(o.host, s);
        if (o.wide) expand(true);
        if (o.mark) {
          reading = { mark: o.mark, until: Date.now() + 30_000, pages: 0 };
          previousLines = "";
          draw();
        }
      } else if (selected && !draft.value && drafts.has(selected.key)) {
        draft.value = drafts.get(selected.key)!;
        draft.dispatchEvent(new Event("input"));
      }
      if (was.models && selected) draw();
      return true;
    },
    // On the wrist, focusing the hidden textarea would summon a separate system keyboard.
    wristField(pressed: HTMLElement) {
      if (pressed !== mic || !keyboardMic()) return pressed;
      speech.stop();
      return draft;
    },
    /** Only message boxes keep their destination while the keys are up. */
    boxOf(field: Element) {
      const first = field === create.prompt, key = first ? create.key() : field === draft ? selected?.key : "";
      if (!key) return;
      typing = { merge: liveWords(), key, sent: false, ...(first ? { at: create.begin() } : {}) };
      return typing;
    },
    /**
     * What they wrote for that box on a headset's keys, whatever is in front by now, in sight or not (land-words.ts).
     * False: somebody else is signed in here, and nothing of it is kept.
     */
    land(who: string, target: Typing, was: string, text: string, cancel = false): boolean {
      if (owner !== who) return false;
      const { key, sent } = target;
      if (target.at) {
        create.land(key, target.at, was, text, target.merge, cancel);
        return true;
      }
      const front = selected?.key === key;
      const got = target.merge(front ? draft.value : drafts.get(key) ?? "", was, text, sent, cancel);
      if (got.words) drafts.set(key, got.words);
      else drafts.delete(key);
      if (got.both || got.notice) unsent.set(key, got.notice ?? BOTH_EDITS);
      if (front) {
        hint = unsent.get(key) ?? "";
        unsent.delete(key);
        draft.value = got.words;
        draft.dispatchEvent(new Event("input", { bubbles: true }));
        draw();
      }
      return true;
    },
    finished(target: Typing) { if (typing === target) typing = undefined; },
    /** Words another place of theirs on this device wrote, sent or cleared (drafts.ts). Never over what is written here. */
    takeWords(news: News[]): void {
      for (const { key, was, text, sending, sent } of news) {
        const front = selected?.key === key;
        if (pending.has(key) || picked.preparing(key) || note.busy() || (front && !!voice && voice.state !== "idle") ||
          (front ? draft.value : drafts.get(key) ?? "") !== was) continue;
        if (text) drafts.set(key, text);
        else drafts.delete(key);
        if (sent && typing?.key === key) typing.sent = true;
        if (key.startsWith(NEW_WORDS)) create.takeWords(key, text);
        if (sending) unsent.set(key, MAYBE_SENT);
        if (!front) continue;
        hint = unsent.get(key) ?? "";
        unsent.delete(key);
        draft.value = text;
        draft.dispatchEvent(new Event("input"));
        draw();
      }
    },
  });
}
