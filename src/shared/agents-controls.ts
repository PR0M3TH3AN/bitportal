import { xrHistory } from "./agents-xr-history.js";
import { xrDrafts } from "./agents-xr-drafts.js";
import { xrVoice } from "./agents-xr-voice.js";
import { allowance, backAt, readUsage, type Usage } from "./agent-usage.js";
import { machineLine } from "./agent-compute.js";
import { exportActions } from "../agents/downloads.js";
import { commands, runCommand, slash } from "./agent-commands.js";
/**
 * The Agents tab (NSWP docs/plans/bitportal-agents.md, "The panel"): the visitor's computers, each with its Claude
 * Code and Codex sessions, and a session's conversation, to read and write in. Drawn by the kit as any tab is: the
 * HUD at a desk, the console in a headset; the flat menu keeps the list and conversation in one sheet, while the
 * headset uses the kit's letters panel beside its console. Both use the same conversation and private sender.
 *
 * The shell's menu has it over every world at a desk (shell/menu.ts); BitPortal's own room and Cyberspace have it in
 * their menu, in a headset too (walk/main.ts). A world never sees it: it is BitPortal's page's alone.
 */
import { xrLaunch } from "./agents-xr-launch.js";
import { carefulRowId } from "./agents-press.js";
import { worldQuestions } from "./agent-questions.js";
import { ago, noAnswer, messageClock, untilTime } from "./agent-time.js";
import { holdBack } from "./agents-hold.js";
import { switcher } from "./agents-switch.js";
import { nameOf as aiName, outWords, renameText, shortLines, stepWords, stillInBox, waitsForBox, switchLabels as ANSWERS } from "./agents-switch-words.js";
import { before as cameOf, givenBack, goesOnAt, olderIn, wholeChat } from "./agents-one-chat.js";
import { ANSWER_THERE, askedThere, cantReply, activeSteer, deliveryLabel, overField, STEP, takenBack, typedIn, waitsFor } from "./agent-delivery.js";
import { fileReceipt, filesLabel } from "./agents-file-receipt.js";
import { commentInShort } from "./comment-message.js";
import { workspace, type Staying } from "./agents-workspace.js";
import { agentsPane, type Conversation, type Filter, type Selection } from "./agents-pane.js";
import { plainReply, threadPreview } from "../agents/markdown.js";
import { archiveAction, readOnArchive, setArchived, reopenActive, carryRefs, getLibrary, getSeen, markSeen, organize, saveLibrary, toggleRef, unread } from "./agent-library.js";
import { reader } from "../agents/read-aloud.js";
import { BITRELAY, checkInboxes } from "./agents-inbox.js";
import { shortNpub } from "@nswp/core";
import { signInHere, type Controls, type Hud, type UiAction } from "nswp-sdk/ui";
import { copySessionId } from "./agent-session-id.js";
import { helperCard } from "./agent-helper.js";
import { AGENTS_MOST_TEXT, kindWords, resumeWords, rowWords, stateWords, type AgentSession } from "./agents-format.js";
import type { Agents, HostView } from "./agents.js";
import type { Follow } from "../agents/endings.js";
import { addAgentHost, forgetAgentHost, loadAgentHosts, loadForgotten, readHostLine, storeAgentHosts } from "./agent-hosts.js";

function attachmentSummary(line: {who:string; text:string; sent?:string}) {
  const file = line.who === "user" ? fileReceipt(line.text) : undefined;
  return file ? [file.text,filesLabel(file.files.map(f=>f.mime))+(file.files.length>1 ? "" : " attachment")+" · "+(line.sent==="queued" || line.sent==="accepted" ? STEP.there : STEP.read)].filter(Boolean).join("\n") : line.text;
}

export interface AgentsTabOptions {
  agents: Agents;
  syncComputers?(): Promise<string>;
  checkingComputers?(): boolean;
  /** Why their list of computers isn't in step with their account (agent-sync.ts), or "". */
  listTrouble?(): string;
  /** Who is signed in, or null. */
  pubkey(): string | null;
  /** Whether their signer may seal to their computers yet (the "messages" permission). */
  allowed(): boolean;
  /** Whether their sign-in address holds them for less than BitPortal now asks, and wants them to allow it again. */
  again?(): boolean;
  /** Allow BitPortal the rest at their sign-in address, as You's "Allow" row does; resolves to whether they did. */
  allowAgain?(): Promise<boolean>;
  /** Ask for that permission; resolves to a few words for the visitor. */
  allow(): Promise<string> | string;
  /** Where the visitor can't type in the menu (a headset): ask for words their own way. Null for nothing typed. */
  ask?(title: string, value: string, draftLimit?: number, onLeft?: (words: string) => void): Promise<string | null>;
  /** In a headset now. */
  presenting(): boolean;
  xrAgentsVisible?(): boolean;
  /** Where this menu isn't in a headset's reach (the shell's, over a world): what the tab says there instead. */
  elsewhere?: string;
  /**
   * Whether another menu shows Agents here just now: the room's, while the shell's menu over it has its own (at a
   * desk). Its rows and words are then left out, so the shell's menu shows Agents once.
   */
  quiet?(): boolean;
  /** The tab's id: "agents" unless said. */
  section?: string;
  /**
   * The "Sign in" row for nobody signed in, where this page has no world's signer to offer one (the Agents page,
   * src/agents/main.ts): BitPortal's own client of the sign-in address, which is the one Agents signs with.
   * Left out, the kit's row, as in every world.
   */
  signInRow?: { label(): string; press(): void };
  /**
   * A computer whose host opened this page to be added (its link: `readAddLink`), or null. Shown first, with
   * [Add this computer], once they are signed in and have allowed Agents.
   */
  pairing?(): PairOffer | null;
  /** This page keeps the chat over a load of its own (`AgentsTab.staying`), and has it back after. */
  comesBack?: boolean;
  /** Sample the room only when the visitor presses Pin. */
  captureView?(): { room: string; label: string; text: string };
  /** The add is settled, added or not: no more to show. `added`: it is one of theirs now. */
  paired?(added: boolean): void;
  /** Keys that added computers on this device other than whoever is signed in now: the "wrong key" fix. */
  others?(): string[];
  now?: () => number;
  /** Told how what they send ends, for the daily totals (endings.ts). */
  follow?: Follow;
}

/** A computer asking to be added, from the link its host opened (nswp-agents A1). */
export interface PairOffer {
  pubkey: string;
  name: string;
  relays: string[];
  code: string;
}

export interface AgentsTab {
  /** Who is signed in, or what the signer may do, has changed. */
  refresh(): void;
  mount(menu: Hud): void;
  /** What the menu's chat holds that a page loading itself again would lose; nothing before `mount`. */
  staying(): Staying | undefined;
}



/** What to say when their list and their account aren't in step, by why (`SyncOutcome.why`, sync.ts). The button under
 *  it is "Sync computers", or "Find my computers" while there are none. */
export function listTroubleWords(why: string): string {
  if (why === "unsent") return "Changes here aren't in your account yet, so your other devices may show another list. Press the button below to try again.";
  if (why === "capacity") return "This list and your account's don't fit together: there are too many computers. Forget one you no longer use, then press the button below.";
  if (why === "locked") return "This list may be missing a computer: BitLogin didn't open your account's copy. Unlock BitLogin, then press the button below.";
  return "Your account's copy of this list couldn't be checked just now, so a computer you added elsewhere may not show yet. Nothing is lost, and it's tried again by itself.";
}

/** A computer's line: its name, and whether it is there. */
export function computerWords(v: HostView, nowMs: number): string {
  const name = v.state?.host || v.host.name;
  if (v.trouble) return `${name}: ${v.trouble}`;
  if (!v.state && v.silent) return noAnswer(name, v.seenAt, nowMs);
  if (!v.state) return `${name}: asking…`;
  const n = v.state.sessions.length;
  if (v.silent)
    return `${name}: no answer. ${v.seenAt ? `It last answered ${ago(v.seenAt, Math.floor(nowMs / 1000))}.` : "It hasn't answered here yet."} ${n} session${n === 1 ? "" : "s"}, as it last said.`;
  const heard = nowMs - v.heardAt < 10 * 60_000 ? "online" : `last heard ${ago(Math.floor(v.heardAt / 1000), Math.floor(nowMs / 1000))}`;
  const missing = Object.values(v.state.missing);
  const old = v.outdated ? ". BitAgents on it is out of date: update it, for adding and unlinking from here" : "";
  return `${name}: ${heard}, ${n} session${n === 1 ? "" : "s"}${v.state.cut ? " (more than fit)" : ""}${missing.length ? `. ${missing.join(" ")}` : ""}${old}`;
}

/** A session's row: its name, its kind, and its state. */
export function sessionWords(s: AgentSession, open: boolean): string {
  const name = s.title || "A session with no name";
  const reach = s.can.includes("send") ? "" : s.where === "app" ? ", in the Claude app" : s.where === "terminal" ? ", in a terminal" : s.where === "cli" ? ", held by another Codex" : "";
  return `${name}, ${kindWords(s.kind)}, ${stateWords(s.state)}${reach}${open ? ", open" : ""}`;
}

/** What BitAgents is and what it needs, to somebody not signed in: before they allow anything. */
export const WAY_IN = "Talk to Claude Code and Codex on your own computer, from your phone or headset. It needs a small program on that computer, which isn’t out yet.";
/** On the page's own button: only who has that program gets anything from signing in. */
export const HAVE_IT = "I have it: sign in";

export function addAgentsControls(controls: Controls, o: AgentsTabOptions): AgentsTab {
  const a = o.agents;
  const id = o.section ?? "agents";
  const now = o.now ?? (() => Date.now());
  const helpers=helperCard(a,()=>refresh(),words=>controls.say(words),now);
  let shown: string[] = [];
  let wasMe: string | null | undefined;
  let show: Filter = "all";
  let query = "";
  let pane: ReturnType<typeof agentsPane>;
  let chat: ReturnType<typeof workspace>;
  let attached = false;
  const releaseLetters = () => {
    if (attached) controls.letters.detach();
    attached = false;
  };
  const filter = (kind: Filter, value: string) => {
    more = false;
    show = kind;
    query = value;
    folder = "";
    refresh();
  };
  let machine = "";
  let folder = "";
  // Browsing never detaches the letters panel or changes its delivery target.
  let page: "threads" | "computers" | "thread" = "threads";
  let activity: "all" | "working" | "asks" = "all";
  let more = false;
  let modelsOpen = false;
  let deleting = "";
  const previews = new WeakMap<AgentSession,{raw:string;text:string}>();
  function previewOf(s: AgentSession) {
    if (!s.preview) return "";
    const cached = previews.get(s);
    if (cached?.raw === s.preview) return cached.text;
    const text = threadPreview(s.preview);
    previews.set(s,{raw:s.preview,text});
    return text;
  }
  let generation = 0;
  let syncing = false;
  const speech = reader(message => controls.say(message));
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (document.hidden) speech.stop(); });
  let legacy = false;
  /** "Other ways" to add a computer, folded out. */
  let ways = false;
  let pairing = false;
  let pin: { host: string; session: string; room: string; label: string; text: string } | null = null;
  let open: Selection | null = null;
  /** The chat that the open one came from, as last listed: "" for none. */
  let cameBy = "";
  /** The chat whose "More" on who answers next is open. */
  let moreOpen: Selection | null = null;
  let hud: Hud | undefined;
  const quiet = (): boolean => o.quiet?.() ?? false;
  o.follow?.watch((host, session) => open?.host === host && open.session === session && !document.hidden &&
    (o.presenting() ? !!o.xrAgentsVisible?.() : !!hud && ((hud.open && hud.tab === "agents") || hud.chatOpen)));

  // Another AI goes on with a chat (agents-switch.ts). Sending waits until it is known how the press went, so that the
  // words stay where they were typed for as long as they could come back.
  const goingOn = new Map<string, (r: { ok: boolean; said: string }) => void>();
  /** Old chats that are theirs again, before their computer's list says so. */
  const freed = new Set<string>();
  const hold = holdBack(() => refresh());
  const changing = switcher({ agents: a, owner: () => o.pubkey(), changed: () => refresh(), done(r) {
    const me = o.pubkey(), from = r.host + "/" + r.from, to = r.to ? r.host + "/" + r.to : "", settled = goingOn.get(from);
    goingOn.delete(from);
    if (!me) return settled?.({ ok: false, said: "" });
    if (r.state === "on") {
      freed.delete(from);
      if (to) carryRefs(me, from, to);
      settled?.({ ok: true, said: `${aiName(r.kind)} goes on with this chat.` });
    } else if (settled) settled({ ok: r.state !== "failed" && r.state !== "freed", said: r.words });
    else if (r.words) controls.say(r.words);
    // Pressed here, so the words are here too, and no other page has to bring them back.
    if (r.text && (r.state === "freed" || r.state === "failed")) changing.putBack(r.id);
    if (r.state === "freed") {
      freed.add(from);
      if (to) carryRefs(me, to, from);
      const c = a.computers().find(v => v.host.pubkey === r.host);
      if (c) drafts.back(r.host, r.from, c.host.addedAt, r.text, r.to);
      if (r.to && open?.host === r.host && open.session === r.to && a.session(r.host, r.from)) stayOn(() => openSession(r.host, r.from));
    }
    void a.list(r.host);
  } });
  /** Opens a thread without taking them away from the page they are on. */
  const stayOn = (work: () => void) => { const was = page; work(); if (page !== was) { page = was; refresh(); } };
  /** The other AI goes on with the open chat, from here or another device: that is where they read and write on. */
  const goAlong = () => {
    if (!open) return;
    const { host, session } = open, s = a.session(host, session), key = host + "/" + session, to = goesOnAt(a, host, s);
    if (freed.has(key)) { if (!s?.goesOn) freed.delete(key); return; }
    if (to) queueMicrotask(() => { if (open?.host === host && open.session === session) stayOn(() => openSession(host, to)); });
  };

  const questions = worldQuestions({
    agents:a, now, ask:o.ask, pubkey:o.pubkey, presenting:o.presenting,
    allowed: target => open === target && !quiet() && !(o.elsewhere && o.presenting()) && !o.again?.() && o.allowed(),
    refresh: () => refresh(), say: message => controls.say(message),
  });

  const openSession = (host: string, session: string): void => {
    if (o.presenting()) {
      page = "thread";
      modelsOpen = false;
      if (open?.host === host && open.session === session && open.remote === a.session(host,session)?.remote) {
        controls.letters.attach(open.conversation);
        attached = true;
        controls.signal("open:letters");
        refresh();
        return;
      }
    }
    if (pin && (pin.host !== host || pin.session !== session)) pin = null;
    speech.stop();
    const remote = a.session(host,session)?.remote;
    const nameOf = () => a.session(host, session)?.title || "A session";
    const computer = () => a.computers().find((c) => c.host.pubkey === host);
    let latestUsage: Usage | undefined;
    let checkingUsage = false;
    const refreshUsage = async () => {
      const view=computer(), current=open, account=o.pubkey();
      if (!view?.codexUsage || view.trouble || !current || !account || view.host.owner!==account ||
          current.conversation!==conversation || checkingUsage || !o.allowed()) return;
      const live = () => open===current && o.pubkey()===account && !quiet() && o.allowed() &&
        computer()?.host.addedAt===view.host.addedAt;
      checkingUsage=true;
      try {
        const response=await a.ask(view.host,"usage",{},15000);
        if (!live()) return;
        latestUsage=response.ok ? readUsage(response.content.usage) : undefined;
        controls.say(allowance(latestUsage).text);
      } catch { if (live()) controls.say("Couldn’t refresh subscription usage."); }
      finally { checkingUsage=false; if (live()) refresh(); }
    };
    const usageNow = () => {
      const usage = a.detail?.(host,session)?.usage;
      return latestUsage && latestUsage.at >= (usage?.at ?? 0) ? latestUsage : usage;
    };
    const about = host+"/"+session;
    const holding = () => o.presenting() && changing.chosen(host,session) ? "" : hold.words(about,a.session(host,session),usageNow());
    /** Only where "Send anyway" can stand beside it: the menu's own pane, and the headset's rows. */
    function holds(words = ""): {said:string;kept:boolean} | null {
      const paired = computer()?.host.addedAt;
      if (!(o.presenting() ? o.ask : pane?.visible()) || open?.steer || !hold.press(about,a.session(host,session),usageNow())) return null;
      const kept = o.presenting() && !!words && !!open && !!paired && !drafts.sending(about) && drafts.give(open,paired,words);
      refresh();
      return { said:holding(), kept };
    }
    // Keep only this session's text and avoid lexing the history on every HUD redraw.
    const cached = new WeakMap<object, { raw: string; text: string }>();
    const source = (line: { who:string; text:string }) => (line.who !== "agent" && commentInShort(line.text) || attachmentSummary(line))
      .replace(/^\{"bitagentsFile":.*$/gm, "[Encrypted attachment · open in the BitAgents panel]")
      .replace(/^\{"bitagentsRequest":.*$/gm, "[A request for a job or a session · approve it in the BitAgents panel]");
    const messages = (flat: boolean) => wholeChat(a,host,session).map(l => {
      const agent = l.who === "agent";
      const format = l.who !== "note" && !l.command;
      const raw = source(l);
      let text = raw;
      if (format && !flat) {
        let cachedLine = cached.get(l);
        if (cachedLine?.raw !== raw) {
          cachedLine = {raw, text: plainReply(raw) || raw};
          cached.set(l,cachedLine);
        }
        text = cachedLine.text;
      }
      const waits = waitsFor(l, computer()?.state?.host || computer()?.host.name || "");
      if (waits) text += "\n\n" + waits;
      const who = deliveryLabel(l) || (
        l.sent === "delivered" ? "You" : l.command ? "Command" :
        agent ? nameOf() : l.turnover ? "This chat" : l.starter ? "Turn" : l.who === "note" ? "Its computer" : typedIn(l, a.session(host,l.session ?? session)));
      // The headset draws the relative age itself. Keep the inline clock
      // compact and leave the full thread title in the panel header.
      const clock = !flat && !l.undated && messageClock(l.at);
      const speaker = agent ? aiName(l.by ?? a.session(host,session)?.kind ?? "claude") : who;
      const label = clock ? clock + " · " + speaker : who;
      return { key:l.key, mine:false, who:label, text, at:l.at, undated:l.undated, agent, format, outgoing:l.who === "user" || l.who === "you",
        ...(l.rest?.left && a.showRest ? { more: l.rest.asking ? "Getting the rest…" : l.rest.why ? l.rest.why + " Try again" : "Show the rest",
          asking: !!l.rest.asking, showMore: () => void a.showRest!(host,l.session ?? session,l) } : {}) };
    });
    function commandMenu() {
      const target = open;
      const s = a.session(host,session);
      if (!s || !target || target.conversation!==conversation || wasMe!==o.pubkey() || !o.allowed() || remote!==s.remote) return;
      const detail = a.detail?.(host,session) ?? {};
      const usage = usageNow();
      return commands({session:s,detail:{...detail,usage},model:target.model,steering:target.steer,
        refreshUsage:computer()?.codexUsage && !computer()?.trouble && !checkingUsage ? refreshUsage : undefined,
        writable:s.can.includes("send"), earlier:!!olderIn(a,host,session),
        previous:()=>void a.showEarlier(host,olderIn(a,host,session) || session), refresh:()=>void a.open(host,session),
        delivery:value=>{ target.steer=value || undefined; }, select:value=>{ target.model=value || undefined; }});
    }
    function execute(query:string) {
      const menu = commandMenu();
      if (!menu) return {ok:false,said:"Reopen the thread to check available commands."};
      const result = runCommand(menu,query);
      if (open?.conversation===conversation) {
        open.showCommands=query==="/" || query==="/help";
        controls.letters.touch();
        refresh();
      }
      return result;
    }
    const typist = o.pubkey();
    const conversation: Conversation = {
      // What is typed and not sent waits for this session, and for whoever is signed in now: the kit doesn't see
      // BitPortal's own sign-in.
      ...(typist ? { key: `agent ${typist} ${host}/${session}` } : {}),
      with: nameOf,
      // Its record as its computer has it, in that order. The visitor's own words: "You · Sent", "On your computer",
      // and "Read" once the session has them (agent-delivery.ts). A slash command as typed. Drawn as the record's (the kit names every
      // line of the visitor's own "You", which would hide which have landed).
      lines: () => {
        const lines=messages(false);
        if (!o.presenting()) return lines;
        // A reply taller than the chat would otherwise hide every message.
        return lines.slice(-12).map(line=>line.text.length>160 ?
          {...line,text:[...line.text].slice(0,140).join("")+"… (Read history)"} : line);
      },
      ordered: true,
      suggestion: () => {
        if (o.presenting()) {
          const s = a.session(host,session);
          if (!s?.can.includes("send") || (s.state!=="idle" && s.state!=="stopped") ||
              drafts.has(host+"/"+session) || a.detail?.(host,session)?.interaction) return "";
        }
        const status = a.historyStatus?.(host, session);
        if (status?.loading || status?.retry || computer()?.trouble || computer()?.silent) return "";
        const text = a.detail?.(host, session)?.suggestion ?? "";
        return o.presenting() && slash(text) ? "" : text;
      },
      send: async (text) => {
        if (launch?.active()) return {ok:false, said:"Close the new thread picker before replying here."};
        if (a.detail?.(host,session)?.interaction)
          return {ok:false, said:"Review the pending request in BitAgents before sending a message."};
        const query = slash(text);
        if (query) return execute(query==="/" ? "/help" : query);
        const current = a.session(host,session);
        if (open?.conversation !== conversation || wasMe !== o.pubkey() || !o.allowed() ||
            !current?.can.includes("send") || current.remote !== remote)
          return { ok:false, said:"Check this thread on your computer and reopen it before sending." };
        const target = open;
        const other = changing.chosen(host,session), key = host+"/"+session;
        if (changing.busy(host,session)) return { ok:false, said:changing.words(host,session)[0] ?? "" };
        if (other) {
          if (pin) return { ok:false, said:"Remove the pinned view first." };
          return new Promise(done => {
            goingOn.set(key,done);
            if (!changing.go(host,session,text)) { goingOn.delete(key); done({ ok:false, said:changing.words(host,session)[0] ?? stepWords.checking(other) }); }
          });
        }
        // Whoever answers has surely run out: the words wait in the draft, wherever they were written.
        const wait = holds(text);
        if (wait) return { ok:wait.kept, said:wait.said };
        changing.read(host,session);
        const ref = pin?.host === host && pin.session===session ? pin : null;
        const body = ref ? text + "\n\n" + ref.text : text;
        if (body.length > AGENTS_MOST_TEXT) return { ok:false, said:"Shorten the message to include your view." };
        const turn = target.steer;
        if (turn && turn!==activeSteer(current,a.detail?.(host,session)?.steerTurn))
          return {ok:false,said:"That step has ended. Choose again when it goes in."};
        const model = target.model;
        if (model && (turn || !a.detail?.(host,session)?.models?.includes(model)))
          return {ok:false,said:"Model unavailable. Reset the model or choose another."};
        const at = now();
        const result = await a.send(host,session,body,model,turn);
        if (wasMe === o.pubkey()) o.follow?.used(), o.follow?.sent({ host, session, kind:current.kind, at, busy:current.state==="working", result });
        if (result.ok && target===open) {
          if (pin===ref) pin=null;
          if (target.steer===turn) target.steer=undefined;
          if (target.model===model) target.model=undefined;
          controls.letters.touch();
          refresh();
        }
        return result;
      },
      seen: () => {
        a.looking();
        const account = o.pubkey();
        if (!account || wasMe !== account || open?.host !== host || open.session !== session || document.hidden) return;
        const status = a.historyStatus?.(host,session);
        const line = a.lines(host,session).filter(x => x.replyMs).at(-1);
        const chat=a.session(host,session);
        if (!status?.loading && !status?.retry && line?.replyMs && chat?.notice?.kind==="done" &&
            chat.lastReply && line.replyMs>=chat.lastReply) a.noticeSeen?.(host,session,chat.notice.id);
        if (!status?.loading && !status?.retry && line?.replyMs && markSeen(account,host + "/" + session,line.replyMs)) refresh();
      },
      limit: AGENTS_MOST_TEXT,
      title: (name) => `${name}, on ${computer()?.state?.host || computer()?.host.name || "your computer"}`,
      lead: () => {
        const goes = o.presenting() ? changing.words(host,session) : [];
        if (goes.length) return goes.join(" ");
        const s = a.session(host, session);
        const c = computer();
        const model = open?.conversation===conversation ? open.model : undefined;
        const detail = a.detail?.(host,session);
        const currentModel = detail?.model;
        const limits = s?.kind==="codex" && s.state==="idle" ? resumeWords(detail?.resumeLimits) : "";
        const modelInfo = model ? " · next message " + model : currentModel ? " · " + currentModel : "";
        const where = s ? `${a.historyStatus?.(host,session).text ?? ""} · ${kindWords(s.kind)} on ${c?.state?.host || c?.host.name}${s.folder ? `, in ${s.folder}` : ""}, ${c?.silent ? `offline${c.seenAt ? `, last answered ${ago(c.seenAt, Math.floor(now() / 1000))}` : ""}` : stateWords(s.state)}${modelInfo}.` : "";
        if (detail?.interaction) return "Review the request in the BitAgents tab. " + where;
        if (limits && s?.can.includes("send")) return limits+" "+where;
        if (open?.conversation===conversation && open.steer)
          return open.steer===activeSteer(s,a.detail?.(host,session)?.steerTurn) ?
            "Goes into the step it is on. " + (pin ? "Includes your pinned view. " : "") + where :
            "That step has ended. Choose again when it goes in.";
        if (s?.remote && s.can.includes("send")) return where + " What you write reaches it in the Claude app, privately.";
        if (s?.unavailable) return where + " Codex can’t find this transcript. Restore it on the paired computer, then refresh BitAgents.";
        if (s?.where === "app" && s.state === "stopped") return where + " BitAgents couldn’t verify this stopped conversation. Check its folder on the computer.";
        if (s && askedThere(s)) return where + " " + ANSWER_THERE;
        if (s?.where === "app" && !s.can.includes("send")) return where + ` Can’t reply here: ${cantReply(s)}.` +
          (s.remote ? " Continue in Claude on the BitAgents tab opens it there." : "");
        const can = !s ? "" : s.can.includes("send") ? c?.silent ? " It isn't answering now. Send asks it again first, and nothing goes if it doesn't answer." : " What you write goes in as if you typed it there, privately, to that computer alone." : ` It can't be written to from here now${s.where === "terminal" ? ": it's open in a terminal. Write to it there, or give it the Sessions channel" : s.where === "cli" ? ": another Codex holds it. Write to it there" : s.state === "unknown" ? ": its computer can't tell what it is doing" : ""}.`;
        return pin?.host === host && pin.session === session
          ? "Next message includes your pinned view · " + pin.label + ". Remove it in BitAgents."
          : o.presenting() && s?.can.includes("send") ? where : `${where}${can}`;
      },
    };
    const accountForFiles = o.pubkey();
    const files = exportActions(a,accountForFiles ?? "",host,session,
      ()=>open?.conversation===conversation && accountForFiles===o.pubkey() && o.allowed() && !quiet(),refresh);
    open = {host,session,remote,conversation,commandMenu,execute,files,holds,holding,anyway:()=>hold.pass(about,usageNow()), paneLines:()=>messages(true),
      sentNow:line=>{ const lines=wholeChat(a,host,session), i=lines.findIndex(l=>l.key===line || l.mine===line); return i<0 ? "" : overField(lines,i); }};
    o.follow?.used();
    if (pane?.visible() && !o.presenting()) { releaseLetters(); pane.select(); }
    else {
      attached = true;
      controls.letters.attach(conversation);
      controls.signal("open:letters");
    }
    void a.open(host, session);
    const old = cameOf(a,host,session);
    if (old) a.glance?.(host,old);
    a.looking();
    refresh();
  };

  const launch = o.ask && a.startSession ? xrLaunch({
    agents:a, ask:o.ask, now,
    current:() => {
      const owner = o.pubkey();
      if (!owner || owner !== wasMe || !o.presenting() || o.elsewhere || quiet() || !o.allowed() ||
          o.again?.() || o.pairing?.() || (open && a.detail?.(open.host,open.session)?.interaction)) return null;
      return {owner, selected:open};
    },
    refresh:() => refresh(),
    open:(host,session) => {
      machine = folder = query = "";
      show = "all";
      more = false;
      activity = "all";
      openSession(host,session);
    },
  }) : null;
  const voice = o.xrAgentsVisible && o.ask && typeof document!=="undefined" ? xrVoice({
    agents:a, owner:o.pubkey,visible:o.xrAgentsVisible,
    current:()=>open && !quiet() && !o.again?.() && o.allowed() && !pin && !launch?.active() &&
      !a.detail?.(open.host,open.session)?.interaction ? open : null,
    say:message=>controls.say(message), refresh:()=>refresh(),
    edit:words=>o.ask!("Review transcript",words),
  }) : null;
  const history = xrHistory(a,()=>refresh());
  const drafts = xrDrafts(a,()=>refresh(),message=>controls.say(message));
  const refresh = (): void => {
    const next: UiAction[] = [];
    draw(next);
    // Updating each row separately redraws the entire wrist canvas for every
    // button. Keep rows in order, replacing the unchanged prefix in place.
    let keep = 0;
    while (keep < shown.length && shown[keep] === next[keep]?.id) keep++;
    for (let i=keep; i<shown.length; i++) controls.remove(shown[i]);
    shown = next.map(x=>x.id);
    if (next.length) controls.add(...next);
  };
  const draw = (next: UiAction[]): void => {
    const me = o.pubkey();
    if (me !== wasMe || !o.allowed() || quiet() || o.again?.()) {
      deleting = "";
      hold.clear();
      drafts.clear();
      generation++;
      page = "threads";
      activity = "all";
      more = modelsOpen = false;
      query = machine = folder = "";
      show = "all";
    }
    if (me !== wasMe) {
      wasMe = me;
      speech.stop();
      pin = null;
      legacy = false;
      if (open) releaseLetters(), a.close();
      open = null;
      if (me) a.start();
      else a.stop();
    }
    const asking = me ? a.asking() : 0;
    const computers = me ? a.computers() : [];
    if (!o.presenting()) drafts.clear();
    else drafts.retain(computers);
    if (!computers.some(v => v.host.pubkey === machine)) machine = "";
    const views = computers.filter(v => !machine || machine === v.host.pubkey);
    // Its first turn failed and the list says so before the answer does: they stay in the conversation.
    const lost = open && !a.session(open.host, open.session) ? open : null, back = lost && o.allowed() ? givenBack(a, lost.host, cameBy) : "";
    if (lost && back) queueMicrotask(() => { if (open === lost) stayOn(() => openSession(lost.host, back)); });
    else if (open && (!o.allowed() || !a.session(open.host,open.session) || !views.some(v => v.host.pubkey === open?.host))) {
      open = null;
      pin = null;
      releaseLetters();
      a.close();
      speech.stop();
    }
    changing.resume();
    if (open && a.session(open.host, open.session)) cameBy = cameOf(a, open.host, open.session);
    goAlong();
    const review = questions(open,me);
    const launchRows = launch?.rows(id+"-launch-");
    const voiceRows = voice?.rows(id+"-voice-");
    const split = !!pane && !quiet() && !o.presenting() && !!me && o.allowed() && !!views.length;
    if (!split) pane?.update(null);
    chat?.update(me, !quiet() && !o.presenting() && computers.some(v =>
      !!v.state && (!!v.state.sessions.length || !!v.state.browse || !!v.resources)), o.allowed());
    const offer = o.pairing?.() ?? null;
    const xr = o.presenting() && !o.elsewhere && !offer && !!computers.length;
    if (!xr || (!open && page === "thread")) page = "threads";
    const threads = !xr || page === "threads";
    const toolsVisible = !xr || page === "thread";
    const settings = !xr || page === "computers";
    const epoch = generation;
    const live = () => epoch === generation && me === o.pubkey() && !quiet() && o.allowed() && o.presenting() && !o.again?.();
    const others = me ? (o.others?.() ?? []) : [];
    controls.addSection({
      id,
      label: asking ? `BitAgents · ${asking} need${asking === 1 ? "s" : ""} you` : "BitAgents",
      icon: "chat",
      note: () => {
        const said = quiet()
          ? ""
          : o.again?.()
          ? "Allow BitPortal once more at your sign-in address. It now also signs you in to relays that ask, for your messages and your computers."
          : !me
            ? offer
              ? `Sign in to add ${offer.name} as your computer. Its Claude Code and Codex sessions then show here, and in BitBrowser.`
              : WAY_IN
            : !o.allowed()
            ? "See and answer the Claude Code and Codex sessions on your computers. They reach you as encrypted private messages, so this press lets BitPortal read and send private messages as you, and sign you in to relays that ask. Your sign-in address lists it all first, and asks once."
            : offer
              ? `Add ${offer.name} (${shortNpub(offer.pubkey)}) as your computer? Only confirm if you just started BitAgents.${offer.relays.includes("wss://relay.bitblocks.network") ? " For replies, open your BitRelay inbox with this account first. Opening publishes your inbox relay address. Messages stay encrypted." : ""}`
              : views.length === 0 && o.checkingComputers?.()
              ? "Looking for paired computers in your BitLogin account…"
              : views.length === 0 && others.length
              ? `Your computers here were added as ${others.map((k) => shortNpub(k)).join(" or ")}. Sign in as that key to see them, or add them again as this one.`
              : views.length === 0
              ? "Paired computers appear automatically when you sign in. To add a new one, start BitAgents on it and confirm the link."
              : "Your computers and their sessions. What you write goes privately to that computer alone; relays see that a message reached it, never what it says.";
        // Whose computers: the account Agents seals as, so a computer whose host answers only its owner says why it is
        // silent when that isn't the key it knows.
        if (xr && me && !quiet() && o.allowed() && !o.again?.()) {
          if (settings) return "Computers · " + shortNpub(me);
          if (toolsVisible && open) return a.session(open.host,open.session)?.title || "Untitled thread";
          // The console repaints synchronously when each old row is removed.
          // Keep the tab mounted through that gap or it falls back to Travel.
          return views.length===1 ? "Threads · "+(views[0].state?.host || views[0].host.name) : "Threads · All computers";
        }
        return said && me ? `${said} Signed in as ${shortNpub(me)}.` : said;
      },
    });
    // Where this menu isn't the one in a headset's reach, every row but the one saying where Agents is goes away
    // while they are in one, and back when they aren't, with nothing to draw again.
    const away = (): boolean => quiet() || (!!o.elsewhere && o.presenting());
    const add = (...actions: UiAction[]): void => {
      next.push(...actions.map((x) => ({ section: id, careful: carefulRowId(x.id.slice(id.length + 1)), ...x, hidden: () => away() || (x.hidden?.() ?? false) })));
    };
    if (o.elsewhere) {
      next.push({ id: `${id}-elsewhere`, section: id, kind: "line", icon: "help", label: o.elsewhere, hidden: () => quiet() || !o.presenting(), act: () => {} });
    }
    // Held for less than BitPortal now asks: You's own "Allow" press, here too, so Agents is never a dead end.
    if (o.again?.() && o.allowAgain)
      return add({
        id: `${id}-allow-again`,
        icon: "key",
        tone: "primary",
        label: "Allow BitPortal at your sign-in address: one more press",
        short: "Allow",
        act: async () => {
          if (!(await o.allowAgain!())) controls.say("Not allowed yet", "Your sign-in address was closed before you allowed BitPortal. Press Allow to try again.");
        },
      });
    if (!me && o.signInRow) return add({ id: `${id}-sign-in`, icon: "you", tone: "primary", label: o.signInRow.label, short: "Sign in", act: () => o.signInRow!.press() });
    if (!me) return add(signInHere(controls, id));
    if (!o.allowed())
      return add({
        id: `${id}-allow`,
        icon: "key",
        tone: "primary",
        label: "Let BitPortal read and send private messages",
        short: "Allow",
        act: async () => controls.say(await o.allow()),
      });

    if (review?.xr) add(...review.rows());
    else if (launchRows) return add(...launchRows);
    else if (voiceRows) return add(...voiceRows);
    if (xr && toolsVisible && open && !review) {
      const reading=history.rows(id+"-history",open);
      if (reading) return add(...reading);
    } else history.clear();
    const launchButton = () => {
      if (launch && o.presenting() && !offer && !review && views.length) add({
        id:id+"-new", icon:"chat", label:"New thread", tone:xr ? "normal" : "primary", act:()=>launch.begin(me),
      });
    };
    if (xr) {
      if (!threads) add({id:id+"-threads",icon:"list",label:"Threads",act:()=>{ page="threads"; refresh(); }});
      if (threads) {
        launchButton();
        add({id:id+"-computers",icon:"panel",label:"Computers",act:()=>{ page="computers"; refresh(); }},
          {id:id+"-refresh",icon:"turn",label:"Refresh",act:()=>void a.list()});
        if (open) {
          const target = open;
          add({id:id+"-return-thread",icon:"chat",label:"Thread tools",
            detail:a.session(target.host,target.session)?.title || "Untitled thread",
            act:()=>{ if (live() && open===target) openSession(target.host,target.session); }});
        }
      } else if (toolsVisible && open) {
        const target = open;
        add({id:id+"-reload", icon:"turn", label:"Refresh thread",
          act:()=>{ if (live() && open===target) void a.open(target.host,target.session); }});
      }
    } else if (!open) launchButton();
    if (offer?.relays.includes(BITRELAY)) add({
      id: `${id}-inbox`, icon: "chat", label: "Check your BitRelay inbox", short: "Inbox",
      act: () => void window.open("https://relay.bitblocks.network/account#inbox", "_blank", "noopener,noreferrer"),
    });
    if (offer)
      add(
        {
          id: `${id}-pair`,
          icon: "check",
          tone: "primary",
          label: `Add this computer: ${offer.name}`,
          short: "Add",
          act: async () => {
            if (pairing || me !== o.pubkey()) return;
            pairing = true;
            if (offer.relays.length === 1 && offer.relays[0] === BITRELAY) {
              controls.say("Checking both BitRelay inboxes…");
              const problem = await checkInboxes(me, offer.pubkey);
              if (problem || me !== o.pubkey() || o.pairing?.()?.code !== offer.code) {
                pairing = false;
                if (me === o.pubkey() && problem) controls.say(problem);
                return;
              }
            }
            controls.say(`Asking ${offer.name}…`);
            const r = await a.ask({ pubkey: offer.pubkey, owner: me, name: offer.name, relays: offer.relays, addedAt: 0 }, "pair", { code: offer.code }, 20_000).finally(() => { pairing = false; });
            if (me !== o.pubkey() || o.pairing?.()?.code !== offer.code) return;
            if (!r.answered)
              return controls.say(r.why || "No answer: the link may have expired (10 minutes) or been used. On the computer, start BitAgents again for a new link.");
            if (!r.ok) {
              o.paired?.(false);
              refresh();
              return controls.say(`${offer.name} said no${r.why ? `: ${r.why}` : ""}.`, "Start BitAgents on it again for a new link.");
            }
            const name = typeof r.content.name === "string" && r.content.name ? r.content.name : offer.name;
            keep(offer.pubkey, name, offer.relays, `${name} is now your computer. Its sessions show here.`, true);
          },
        },
        { id: `${id}-pair-no`, icon: "close", label: "Not now", act: () => { if (!pairing) { o.paired?.(false); refresh(); } } },
      );

    if (settings && computers.length > 1) {
      for (const v of [null, ...computers]) {
        const key = v?.host.pubkey ?? "";
        add({ id: `${id}-machine-${key || "all"}`, icon: "panel",
          label: v ? (v.state?.host || v.host.name) + " · " + shortNpub(key) : "All computers",
          on: () => machine === key, act: () => { machine = key; folder = ""; more = false; page = "threads"; refresh(); } });
      }
    }
    for (const offer of a.offers())
      add(
        { id: `${id}-offer-${offer.pubkey.slice(0, 12)}`, kind: "line", icon: "help", label: `A computer says it's yours: ${offer.name} (${shortNpub(offer.pubkey)}). Add it only if you started BitAgents there.`, act: () => {} },
        { id: `${id}-offer-add-${offer.pubkey.slice(0, 12)}`, icon: "check", label: `Add ${offer.name}`, act: () => keep(offer.pubkey, offer.name, []) },
        { id: `${id}-offer-no-${offer.pubkey.slice(0, 12)}`, icon: "close", label: `Ignore ${offer.name}`, act: () => a.ignore(offer.pubkey) },
      );

    if (toolsVisible && views.length) {
      if (open && o.captureView && a.session(open.host, open.session)?.can.includes("send")) {
        const target = open;
        add({
          id: `${id}-pin`, icon: "pin", label: pin ? "Remove pinned view · " + pin.label : "Pin my view to the next message",
          short: pin ? "Remove view" : "Pin view",
          act: () => {
            if (open !== target || me !== o.pubkey() || !o.captureView) return;
            pin = pin ? null : { ...target, ...o.captureView() };
            controls.say(pin ? "Next message includes " + pin.label : "View removed.");
            controls.letters.touch();
            refresh();
          },
        });
      }
    }
    const all = views.flatMap((v) => v.state?.sessions ?? []);
    const count = (kind: Filter) => all.filter(s => kind === "all" || s.kind === kind || s.state === kind).length;
    const counts = { all:all.length, claude:count("claude"), codex:count("codex"), working:count("working"), asks:count("asks") };
    const match = query.trim().toLowerCase();
    const matches = (s: AgentSession) => (show === "all" || s.kind === show || s.state === show) &&
      (!xr || activity === "all" || s.state === activity) &&
      (!match || [s.title,s.folder,s.preview].some(text => text?.toLowerCase().includes(match)));
    const actions: UiAction[] = [];
    const tools = (...items: UiAction[]) => { if (split) actions.push(...items); else add(...items); };
    if (toolsVisible && open) {
      const target = open;
      const currentTurn = () => activeSteer(a.session(target.host,target.session),a.detail?.(target.host,target.session)?.steerTurn);
      const paired = computers.find(v=>v.host.pubkey===target.host)?.host.addedAt;
      for (const [i,line] of (a.takeBack ? wholeChat(a,target.host,target.session) : []).filter(l=>l.back).slice(-3).entries()) {
        const words = fileReceipt(line.text)?.text ?? line.text;
        tools({id:id+"-take-back-"+i,icon:"close",label:"Take back · "+words.replace(/\s+/g," ").slice(0,60),act:async()=>{
          const got = await a.takeBack!(target.host,line.session ?? target.session,line);
          const kept = got.ok && !!paired && o.presenting() && drafts.give(target,paired,words);
          if (live()) controls.say(takenBack(got,kept ? "Its words are in your draft." : "They were: " + words.slice(0,200)));
          refresh();
        }});
      }
      if (o.presenting()) {
        const computer = computers.find(v=>v.host.pubkey===target.host);
        // Who answers next, and what to know of it, right above the row that sends.
        const s = a.session(target.host,target.session), other = changing.offered(target.host,target.session), chosen = changing.chosen(target.host,target.session);
        const moving = changing.busy(target.host,target.session), back = !!s?.cameFrom && changing.trouble(target.host,target.session);
        if (s && !review && !offer) {
          const more = changing.more(target.host,target.session), usage = a.detail?.(target.host,target.session)?.usage;
          // It stopped for lack of allowance: right there is who could go on. Where the other one couldn't either, both are said.
          const both = changing.gaveBack(target.host,target.session), saying = changing.words(target.host,target.session,allowance(usage).limited);
          const spent = !!other && !chosen && !moving && (!saying.length || both) && (s.state==="idle" || s.state==="stopped") && allowance(usage).limited;
          const out = spent && !both, line = spent ? [outWords(s.kind,untilTime(backAt(usage)))] : [];
          // Their press on Send was held: that line says it all, and "Send anyway" stands beside Send.
          const wait = drafts.has(target.host+"/"+target.session) && !moving ? target.holding?.() ?? "" : "";
          // Both have run out: first the one that answers now, then the other one "either".
          const first = both ? wait ? [wait] : line : [];
          const said = [...first, ...saying, ...(both || wait ? [] : line),
            ...(!both ? [] : drafts.waiting(target.host+"/"+target.session) ? [waitsForBox] : !wait && drafts.has(target.host+"/"+target.session) ? [stillInBox] : []), ...(wait && !both ? [wait] : [])];
          for (const [i,label] of shortLines([...said,...(moreOpen===target ? more : [])]).entries())
            tools({id:id+"-answers-word-"+i,kind:"line",label,act:()=>{}});
          const stays = chosen ? changing.stays(target.host,target.session) : null;
          if (stays?.why==="in-the-way" && stays.file && computer && !drafts.has(target.host+"/"+target.session))
            tools({id:id+"-answers-rename",icon:"chat",label:ANSWERS.rename(s.kind),act:()=>{
              if (!live() || open!==target) return;
              drafts.back(target.host,target.session,computer.host.addedAt,renameText(stays.file));
              changing.choose(target.host,target.session,false);
            }});
          if (more.length) tools({id:id+"-answers-more",icon:"list",label:moreOpen===target ? ANSWERS.less : ANSWERS.more,
            act:()=>{ if (live() && open===target) { moreOpen=moreOpen===target ? null : target; refresh(); } }});
          if (other && !moving) tools({id:id+"-answers",icon:"turn",label:chosen ? stays ? ANSWERS.goOn(s.kind) : ANSWERS.next(chosen) : back ? ANSWERS.back(other) : out ? ANSWERS.let(other) : ANSWERS.answers(s.kind),
            act:()=>{ if (live() && open===target) changing.choose(target.host,target.session,!chosen); }});
        }
        if (computer && o.ask && !review && !offer)
          tools(...drafts.rows(id,target,computer.host.addedAt,live,
            ()=>open===target && page==="thread" && (o.xrAgentsVisible?.() ?? true),o.ask));
        const replies = target.paneLines().filter(l=>l.agent && l.text.includes("agent-file:"));
        for (const [handle,file] of target.files.headset(replies.reverse().map(l=>l.text).join("\n"))) {
          tools({id:id+"-download-"+handle,icon:"list",label:file.label,act:file.press});
        }
        tools({id:id+"-commands",icon:"list",label:target.showCommands ? "Hide commands" : "/ Commands",
          act:()=>{ if(open===target) { target.showCommands=!target.showCommands; refresh(); } }});
        if (!review && a.lines(target.host,target.session).length)
          tools({id:id+"-history",icon:"list",label:"Read history",act:()=>{
            if (live() && open===target) history.begin(target);
          }});
        const models = target.commandMenu()?.items.filter(item => item.name.startsWith("/model ")) ?? [];
        if (models.length) {
          add({id:id+"-models",icon:"list",label:"Model",detail:target.model || a.detail?.(target.host,target.session)?.model || "Session default",
            act:()=>{ if (open===target && live()) { modelsOpen=!modelsOpen; refresh(); } }});
          if (modelsOpen) for (const [i,item] of models.entries()) {
            const model = item.name.slice(7);
            add({id:id+"-model-"+i, label:model==="--reset" ? "Session default" : model,
              on:()=>target.model===model, act:()=>{
                if (open!==target || !live()) return;
                modelsOpen=false;
                controls.say(target.execute(item.name).said);
              }});
          }
        }
        if (target.showCommands) {
          const menu = target.commandMenu();
          for (const [i,item] of (menu?.items ?? []).entries()) tools({
            id:id+"-command-"+i,icon:"list",label:item.name+" · "+item.description,
            act:()=>{ if(open===target) controls.say(target.execute(item.name).said); }});
        }
      }
      const card=helpers(target.host,target.session,()=>open===target && o.pubkey()===me && o.allowed() && !quiet());
      for (const [i,label] of card.lines.flatMap(line=>line.match(/[\s\S]{1,70}/gu) ?? []).entries())
        tools({id:id+"-reader-line-"+i,kind:"line",label,act:()=>{}});
      for (const [i,b] of card.buttons.entries())
        tools({id:id+"-reader-action-"+i,icon:"chat",label:b.label,act:b.press});
      const stop=a.detail?.(target.host,target.session)?.stopTurn;
      const stopping=a.stopStatus?.(target.host,target.session);
      if (stopping || stop && a.stopTurn) tools({id:id+"-stop-turn",icon:"close",label:stopping || "Stop",
        act:async()=>{
          if (stopping || !stop || !live() || open!==target || me!==o.pubkey()) return;
          const words=await a.stopTurn!(target.host,target.session,stop);
          if (live() && open===target && me===o.pubkey()) controls.say(words);
        }});
      const active = target.model ? "" : currentTurn();
      if (active || target.steer) {
        const choose = (steer:boolean) => {
          if (open!==target) return;
          if (steer && (!active || active!==currentTurn())) return controls.say("That step has ended. Choose again.");
          target.steer = steer ? active : undefined;
          controls.letters.touch();
          refresh();
        };
        tools({id:id+"-queue",icon:"list",label:"After this step",on:()=>!target.steer,act:()=>choose(false)},
          {id:id+"-steer",icon:"turn",label:active ? "Right now" : "That step has ended",on:()=>!!active && target.steer===active,act:()=>choose(true)});
      }
    }
    if (xr && threads) {
      for (const [kind,label] of [["all","All"],["codex","Codex"],["claude","Claude"]] as const)
        add({id:id+"-provider-"+kind, label, on:()=>show===kind, act:()=>filter(kind,query)});
      add({id:id+"-status",icon:"turn",label:activity==="working" ? "Working" : activity==="asks" ? "Waiting on you" : "All activity",
        act:()=>{ activity = activity==="working" ? "asks" : activity==="asks" ? "all" : "working"; filter(show,query); }});
      if (o.ask) add({id:id+"-search",icon:"list",label:"Search threads",detail:query,
        act:async () => {
          const value = await o.ask!("Search threads",query);
          if (live() && page==="threads" && value !== null) filter(show,value.trim().slice(0,100));
        }});
      if (query) add({id:id+"-clear",icon:"close",label:"Clear search",act:()=>filter(show,"")});
    } else if (!xr && views.length && !split) {
      for (const [kind,label] of [["all","All"],["asks","Waiting on you"],["working","Working"]] as const)
        add({ id:id+"-show-"+kind,icon:"list",label:label+" ("+counts[kind]+")",on:()=>show===kind,act:()=>filter(kind,"") });
    }
    const prefs = reopenActive(me,views);
    const seen = getSeen(me);
    const available = views.flatMap(v => (v.state?.sessions ?? [])
      .map(s => ({ key: v.host.pubkey + "/" + s.id, host:v.host.pubkey, s, machine:v.state?.host || v.host.name, offline:!!v.trouble || v.silent })));
    const entries = available.filter(x=>matches(x.s));
    const sections = organize(entries,prefs,now());
    const folders = [...sections.pinnedFolders,...sections.folders];
    const store = (change: () => void) => {
      if (me !== o.pubkey() || (xr && !live())) return;
      if (JSON.stringify(getLibrary(me)) !== JSON.stringify(prefs)) { refresh(); return; }
      change();
      if (!saveLibrary(me,prefs)) controls.say("Couldn’t save this change. Check storage.");
      refresh();
    };
    const editGroup = async (group?: typeof prefs.groups[number], target?:Selection) => {
      const name = (await o.ask!(group ? "Rename group" : "New group name",group?.name ?? ""))?.trim().slice(0,48);
      if (!name || (target && target!==open) || (xr && !live()) || me!==o.pubkey()) return;
      if (prefs.groups.some(g=>g!==group && g.name.toLowerCase()===name.toLowerCase()))
        return controls.say("Choose a unique group name.");
      store(()=>{
        if (group) group.name=name;
        else prefs.groups.push({id:crypto.randomUUID(),name,members:target ? [target.host+"/"+target.session] : []});
      });
    };
    function category(name: string, ref: string, count: number, index: number) {
      add({ id: id + "-category-" + index, icon:"list", label: name + " (" + count + ")",
        ...(xr && folder!==ref ? {} : {on: () => folder === ref}), act: () => { folder = folder === ref ? "" : ref; refresh(); } });
    }
    const computersInfo = () => {
      for (const v of views)
        add({ id: id + "-computer-" + v.host.pubkey, kind: "line", icon: "panel", label: computerWords(v, now()), on: () => !!v.state && !v.trouble && !v.silent, act: () => {} });
    };
    if (settings && (!split || !all.length)) computersInfo();
    if (threads) for (const {s,host} of available) {
      const notice=s.notice;
      if (notice) add({id:id+"-notice-"+notice.id,icon:"chat",label:(notice.kind==="asks" ? "Needs you" : "Finished")+" · "+s.title,
        act:()=>{
          if (me!==o.pubkey() || a.session(host,s.id)?.notice?.id!==notice.id) return;
          openSession(host,s.id);
          a.noticeSeen?.(host,s.id,notice.id);
        }});
    }
    const group = folders.find(x => x.id === folder);
    const inArchive = folder === "archived" && sections.archived.length > 0;
    if (!group && !inArchive && folder !== "stars" && folder !== "recent") folder = "";
    const browsing = (!xr || activity==="all") && !match && show !== "asks" && show !== "working";
    if (!threads || !browsing || deleting!==group?.group?.id) deleting="";
    const chosen = !browsing ? entries : inArchive ? sections.archived :
      group?.entries ?? (folder === "stars" ? sections.starred : sections.recent);
    const pinned = browsing && !folder ? sections.pinned : [];
    // A thread waiting on them is never below the fold of the short list.
    const first = browsing && !folder ? sections.needs.filter(x => chosen.includes(x) && !pinned.includes(x)) : [];
    const unpinned = [...first, ...chosen.filter(x => !pinned.includes(x) && !first.includes(x))];
    const limitRecent = xr && browsing && !folder && unpinned.length > 5;
    const list = [...pinned, ...(limitRecent && !more ? unpinned.slice(0,5) : unpinned)];
    if (xr && threads && !list.length)
      add({id:id+"-empty",kind:"line",label:browsing && !folder ? "No recent threads" : "No matching threads",act:()=>{}});
    if (threads && browsing && views.length) {
      if (pinned.length) add({id:id+"-top",kind:"line",icon:"pin",label:"Pinned",act:()=>{}});
      for (const f of sections.pinnedFolders) category("Pinned · " + f.name, f.id, f.entries.length, folders.indexOf(f));
      if (folder || !pinned.length) category(group?.name || (inArchive ? "Archived" : folder === "stars" ? "Starred" : "Recent"), folder || "recent", chosen.length, -1);
      if (group) add({id:id+"-pin-group",icon:"pin",label:prefs.pins.includes(folder) ? "Unpin group" : "Pin group",
        act: () => store(() => toggleRef(prefs.pins,group.id)) });
    }
    // Even a filtered-out selection keeps its conversation actions, including Wake and older history.
    const rows = threads ? list : toolsVisible && open ?
      available.filter(x=>x.host===open?.host && x.s.id===open.session) : [];
    for (const entry of rows) {
        const {s,host} = entry;
        const v = views.find(x => x.host.pubkey === host)!;
        const key = host;
        if (threads && pinned.length && entry === list[pinned.length]) category("Recent", "recent", chosen.length, -1);
        const isOpen = open?.host === host && open.session === s.id;
        const archived = sections.archived.includes(entry) ? "Archived" : "";
        const suffix = (archived ? " · Archived" : "") + (unread(entry,seen) ? " · ● New" : "") + (prefs.stars.includes(entry.key) ? " · ★" : "") +
          (views.length > 1 ? " · " + entry.machine : "");
        const title = s.title || "A session with no name";
        const info = sessionWords(s, false).slice(title.length + 2);
        if (xr && threads) {
          const meta = [archived, drafts.has(entry.key) ? "Draft" : "", prefs.stars.includes(entry.key) ? "★" : "", unread(entry,seen) ? "● New" : "",
            s.kind==="codex" ? "Codex" : "Claude", entry.offline ? "Offline" : rowWords(s),
            views.length > 1 ? entry.machine : ""].filter(Boolean).join(" · ");
          const preview = previewOf(s);
          add({id:id+"-s-"+host+"-"+s.id, icon:isOpen ? "check" : "chat",
            label:s.title || "Untitled thread", tone:s.state==="asks" ? "warn" : "normal",
            detail:meta + (preview ? " · " + (preview.length > 72 ? preview.slice(0,71)+"…" : preview) : ""),
            act:()=>{ if (live() && a.session(host,s.id)) openSession(host,s.id); }});
          continue;
        }
        if (!xr) add({ id: id + "-s-" + host + "-" + s.id, icon: "chat", tone: s.state === "asks" ? "warn" : "normal",
          label: split ? title : sessionWords(s, isOpen) + suffix,
          ...(split ? {on: () => isOpen, detail: info + suffix} : {}), act: () => openSession(host, s.id) });
        if (s.remote) add({
          id: `${id}-continue-${key}-${s.id}`,
          icon: "chat",
          label: `Continue in Claude at claude.ai · ${s.title || "this conversation"}`,
          short: "Claude",
          act: () => {
            if (o.pubkey() !== me || a.session(v.host.pubkey, s.id)?.remote !== s.remote)
              return controls.say("This conversation changed. Ask your computers again.");
            // Open only on a press. No text, pairing data, world address or referrer travels with it.
            window.open(s.remote, "_blank", "noopener,noreferrer");
          },
        });
        // What it waits on the visitor for, by its record: each choice, or the plan, a row of its own. Answering from
        // here is the hosts' phase 3: for now a press says where to answer.
        const waits = isOpen && !review ? a.asks(v.host.pubkey, s.id) : null;
        const elsewhere = () => controls.say("Answer it on the computer. Answering from here comes later.");
        if (waits?.kind === "question")
          waits.questions.forEach((q, i) =>
            q.options.forEach((opt, j) => add({ id: `${id}-ask-${key}-${s.id}-${i}-${j}`, icon: "help", label: `${opt}: ${q.question.length > 300 ? q.question.slice(0, 299) + "…" : q.question}`, short: opt, act: elsewhere })),
          );
        if (waits?.kind === "plan") add({ id: `${id}-ask-${key}-${s.id}-plan`, icon: "help", label: "Approve its plan", short: "Approve", act: elsewhere });
        // More of its record, before what is shown (the host's `older`): a page at a time, as he scrolls back in the app.
        if (isOpen && olderIn(a, v.host.pubkey, s.id)) tools({ id: `${id}-earlier-${s.id.slice(0, 8)}`, icon: "list", label: "Show earlier", short: "Earlier", act: () => void a.showEarlier(v.host.pubkey, olderIn(a, v.host.pubkey, s.id) || s.id) });
        // Of the newest message that is too long for its page. Any other has it where it is read (agents-xr-history.ts).
        const long = isOpen && !review ? open?.paneLines().filter(l => l.showMore).at(-1) : undefined;
        if (long) tools({ id: `${id}-rest-${s.id.slice(0, 8)}`, icon: "list", label: long.more === "Show the rest" ? "Show the rest of the long message" : long.more!, short: "Rest", act: long.showMore! });
        if (isOpen && s.can.includes("wake")) tools({ id: `${id}-wake-${s.id.slice(0, 8)}`, icon: "turn", label: split ? "Wake" : `Wake ${s.title || "it"}: it reads its messages`, short: "Wake", act: async () => controls.say((await a.wake(v.host.pubkey, s.id)).said || "Sent.") });
    }
    if (toolsVisible && open) {
      const target = open;
      const ref = target.host + "/" + target.session;
      if (o.presenting() && !review && !offer) {
        const current = () => open===target && o.pubkey()===me && !quiet() && o.allowed() && o.presenting();
        if (voice && !pin) add(...voice.choices(target,id+"-voice-open-"));
        const menu = target.commandMenu();
        for (const name of ["/usage", "/usage refresh"]) {
          if (menu?.items.some(item=>item.name===name)) add({
            id:id+"-"+name.slice(1).replace(" ","-"),icon:"list",label:name==="/usage" ? "Subscription usage" : "Refresh usage",
            act:()=>{if(current()) controls.say(target.execute(name).said);},
          });
        }
        const computer=computers.find(v=>v.host.pubkey===target.host);
        if (computer?.resources) add({id:id+"-hardware",icon:"list",label:"Computer details",act:()=>{
          if (!current()) return;
          const v=a.computers().find(v=>v.host.pubkey===target.host && v.host.addedAt===computer.host.addedAt);
          if (v?.resources) controls.say(machineLine(v.host.name,v.resources),v.resources.running.jobs+" jobs running");
        }});
        add({id:id+"-copy-session-id", icon:"list", label:"Copy session ID",
          act:()=>copySessionId(target.session, () => current() && a.session(target.host,target.session)?.id === target.session,
            (copied, value) => controls.say(copied ? "Copied" : "Session ID · clipboard unavailable", value))});
        for (const agent of [true,false]) {
          const latest=()=>target.paneLines().reverse().find(l=>(agent ? l.agent : l.outgoing) && !!l.text);
          const line=latest();
          if (!line) continue;
          add({id:id+(agent ? "-copy-reply" : "-copy-sent"),icon:"list",
            label:agent ? "Copy last reply" : "Copy my last message",act:async()=>{
              if (!current() || latest()?.key!==line.key || latest()?.text!==line.text) return;
              try { await navigator.clipboard.writeText(line.text); if (current()) controls.say("Copied"); }
              catch { if (current()) controls.say("Clipboard unavailable here."); }
            }});
        }
        if (launch) add({id:id+"-continue-in", icon:"chat", label:"Continue in…", act:()=>launch.begin(me,target)});
      }
      const entry = available.find(x => x.key === ref);
      const archive = entry && archiveAction(prefs, entry);
      if (entry && archive) tools({id:id+"-archive",icon:"list",label:archive,
        act: () => {
          if (open !== target) return;
          const s=a.session(entry.host,entry.s.id);
          const v=a.computers().find(v=>v.host.pubkey===entry.host && v.host.owner===me);
          if (!v || !s || s.updated!==entry.s.updated || s.lastReply!==entry.s.lastReply) return refresh();
          store(() => setArchived(prefs,{key:entry.key,s,offline:!!v.trouble||v.silent},archive));
          if (archive==="Archive" && getLibrary(me).archived?.[entry.key]) readOnArchive(me,{key:entry.key,s},(h,id,event)=>a.noticeSeen?.(h,id,event)), refresh();
        }});
      tools({id:id+"-star",icon:"list",label:prefs.stars.includes(ref) ? "Remove star" : "Star thread",
        act: () => store(() => toggleRef(prefs.stars,ref)) },
        {id:id+"-pin-thread",icon:"pin",label:prefs.pins.includes(ref) ? "Unpin thread" : "Pin thread",
        act: () => store(() => toggleRef(prefs.pins,ref)) });
      for (const g of prefs.groups) add({id:id+"-add-"+g.id,icon:"list",label:(g.members.includes(ref) ? "Remove from " : "Add to ") + g.name,
        act: () => store(() => toggleRef(g.members,ref)) });
      if (o.ask) add({id:id+"-group",icon:"list",label:"New group with this thread",act:()=>editGroup(undefined,target)});
      const last = a.lines(target.host, target.session).slice().reverse().find(v => v.who === "agent" && v.text.trim());
      if (last || speech.active()) tools({
        id: `${id}-read`, icon: "chat", label: speech.active() ? "Stop reading" : "Read latest reply aloud",
        act: () => {
          if (speech.active()) return speech.stop();
          const s = a.session(target.host, target.session);
          if (s && last && open === target && me === o.pubkey()) void speech.read(last.text, last.key, s.kind, refresh, target.host + "/" + target.session);
        },
      });
    }
    if (split) pane!.update({ review:review?.view, owner:me, selected:open, session:open ? a.session(open.host,open.session) : undefined,
      filter:show, query, counts, matches:entries.length, actions, usage:open ? a.detail?.(open.host,open.session)?.usage : undefined });
    if (threads && browsing && views.length) {
      if (limitRecent) add({id:id+"-more",icon:"list",label:more ? "Show fewer" : "Show all recent",
        act:()=>{ more=!more; refresh(); }});
      if (xr && o.ask) {
        const g = group?.group;
        if (g) add({id:id+"-rename",icon:"list",label:"Rename group",act:()=>editGroup(g)},
          {id:id+"-delete",icon:"close",label:deleting===g.id ? "Confirm deletion · keep threads" : "Delete group",
            act:()=>{
              if (deleting!==g.id) { deleting=g.id; refresh(); return; }
              store(()=>{
                prefs.groups=prefs.groups.filter(x=>x!==g);
                prefs.pins=prefs.pins.filter(x=>x!==g.id);
                folder=deleting="";
              });
            }});
        if (deleting) add({id:id+"-keep",label:"Keep group",act:()=>{deleting=""; refresh();}});
        add({id:id+"-create",icon:"list",label:"New group",act:()=>editGroup()});
      }
      if (folder) category("Back to recent",folder,sections.recent.length,-2);
      if (sections.archived.length && !inArchive) category("Archived","archived",sections.archived.length,-4);
      if (sections.starred.length && folder !== "stars") category("★ Starred","stars",sections.starred.length,-3);
      for (const f of sections.folders) {
        const n = f.entries.filter(x => unread(x,seen)).length;
        const computer = !f.group && views.length > 1 ? " · " + f.entries[0]!.machine : "";
        category(f.name + computer + (n ? " · " + n + " new" : ""), f.id, f.entries.length, folders.indexOf(f));
      }
    }
    if (!settings) return;
    if (split && all.length) computersInfo();
    const trouble = !offer && o.listTrouble?.();
    if (trouble) add({ id: `${id}-sync-trouble`, kind: "line", icon: "help", label: listTroubleWords(trouble), act: () => {} });
    if (!offer && o.syncComputers) add({
      id: `${id}-sync`, icon: "turn", tone: computers.length ? "normal" : "primary",
      label: syncing || o.checkingComputers?.() ? "Checking your account…" : computers.length ? "Sync computers" : "Find my computers",
      act: async () => {
        if (syncing || me !== o.pubkey()) return;
        syncing = true;
        refresh();
        try {
          const message = await o.syncComputers!();
          if (me === o.pubkey()) controls.say(message);
        } finally { syncing = false; refresh(); }
      },
    });
    if (views.length) add({ id: `${id}-again`, icon: "turn", label: views.some(v => v.silent) ? "Try again" : "Ask your computers again", short: "Again", act: () => void a.list() });
    // The way in for someone who already has the host's code (the orchestrator, 2026-12-17: a private repository's
    // clone is too much for most, so it is shown only to whoever says they have it), until the Agents program is out.
    if (!views.length && !offer) add({
        id: `${id}-get`,
        icon: "panel",
        label: "Get BitAgents for this computer",
        short: "Get BitAgents",
        act: () => controls.say("The small program for your computer isn’t out yet.", "Once it is, you get it here, and it opens this page to add that computer."),
      });
    if (!offer) add({
      id: `${id}-ways`,
      icon: "list",
      label: ways ? "Hide other ways" : "Other ways",
      act: () => { ways = !ways; if (!ways) legacy = false; refresh(); },
    });
    if (ways && !views.length && !offer)
      add({
        id: `${id}-have-repo`,
        icon: "help",
        label: "I have the nswp-agents repo",
        short: "Repo",
        act: () =>
          controls.say(
            "On the computer, run its host:",
            "git clone git@github.com:PR0M3TH3AN/nswp-agents ~/nswp-agents && cd ~/nswp-agents && npm ci && node sessions-channel/host.mjs. It opens a page here to add it.",
          ),
      });
    // Older hosts (including existing installations) have no pairing link.
    if (ways && !offer) add({
      id: `${id}-legacy`,
      icon: "help",
      label: legacy ? "Hide adding by npub" : "Add a computer by its npub",
      act: () => { legacy = !legacy; refresh(); },
    });
    if (legacy && !offer) add({
      id: `${id}-add`,
      kind: "field",
      icon: "panel",
      label: "Add a computer: paste its npub, then its relays",
      short: "Add",
      act: async (typed) => {
        const text = typed ?? (o.ask ? await o.ask("A computer's npub, then its relays", "") : null);
        if (text === null || text === undefined) return controls.say("In a headset, add a computer at a desk, or from your phone.");
        const line = readHostLine(text);
        if ("why" in line) return controls.say(line.why);
        legacy = false;
        keep(line.pubkey, "", line.relays);
      },
    });
    for (const v of views) {
      const name = v.state?.host || v.host.name;
      add({
        id: `${id}-unlink-${v.host.pubkey.slice(0, 12)}`,
        icon: "close",
        label: `Unlink ${name}: it stops answering you`,
        short: "Unlink",
        hidden: () => !v.version,
        act: async () => {
          const r = await a.ask(v.host, "unpair", {});
          if (!r.answered || !r.ok) return controls.say(`${name} didn't let go${r.why ? `: ${r.why}` : ": it didn't answer"}. It is still on your list.`);
          forget(v.host.pubkey);
          controls.say(`Unlinked. ${name} answers nobody now, and shows a new link to add it.`);
        },
      });
      add({ id: `${id}-forget-${v.host.pubkey.slice(0, 12)}`, icon: "close", label: `Forget ${name} on synced devices`, act: () => forget(v.host.pubkey) });
    }
  };

  const keep = (pubkey: string, name: string, relays: string[], said = "Added. Asking it for its sessions.", paired = false): void => {
    const me = o.pubkey();
    if (!me) return;
    const got = addAgentHost(loadAgentHosts(), { pubkey, owner: me, name: name || "A computer", relays }, now() / 1000, loadForgotten());
    if ("why" in got) return controls.say(got.why);
    if (!storeAgentHosts(got.list)) return controls.say("This browser won't keep it: is it a private window?");
    if (paired) o.paired?.(true);
    void o.syncComputers?.();
    controls.say(said);
    a.start();
    void a.list(pubkey);
    refresh();
  };
  const forget = (pubkey: string): void => {
    const me = o.pubkey();
    if (!me) return;
    if (forgetAgentHost(me, pubkey, now() / 1000)) void o.syncComputers?.();
    if (pin?.host === pubkey) pin = null;
    if (open?.host === pubkey) releaseLetters(), a.close(), (open = null);
    a.start();
    refresh();
  };

  let drawing = false;
  a.onChange(() => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
      controls.letters.touch();
    });
  });
  refresh();
  return { refresh, staying: () => chat?.staying, mount(menu) {
    hud = menu;
    pane?.dispose();
    chat?.dispose();
    pane = agentsPane(menu,filter,a,o.follow?.sent);
    chat = workspace(menu,a,()=>{
      const hosts=a.computers();
      return hosts.length===1 ? computerWords(hosts[0]!, now()) : hosts.length+" paired computers";
    },()=>{
      if (open) { releaseLetters(); a.close(); open=null; pin=null; speech.stop(); }
      refresh();
    },o.comesBack,o.follow);
    refresh();
  } };
}
