import type { UiAction } from "nswp-sdk/ui";
import type { Agents, HostView } from "./agents.js";
import { beginnings, beginsFrom, efforts, lastFetched, leftBehind, startedFrom, type BeforeStart } from "./agents-before-start.js";
import { isSessionId, kindWords } from "./agents-format.js";
import { firstMessage, modelName, recentText } from "../agents/continuation.js";
import { awake, beforehand, chosenBefore, everywhere, keepChosen, lastAgent, lastAnywhere, noChatYet, STEADY_MS, OWN_COPY, ownChoice, startLine, type Used } from "./agents-short-start.js";
import { copiesLast, matching, nameOf, NO_PROJECT, notAnswering, permissions, projects, PROJECTS_FIRST, recentModels, SEARCH_FROM, usedAt, unavailable, type Permission, type Provider } from "./agents-launch-options.js";

type Source = { host: string; session: string };
type Stage = "computer" | "project" | "compose" | "model" | "review" | "starting" | "started";
interface Draft {
  stage: Stage;
  owner: string;
  from?: Source;
  sourcePair?: number;
  host: string;
  pairedAt?: number;
  /** The computer that isn't answering, where this one steps in for it. */
  instead?: string;
  folder: string;
  filter: string;
  /** The projects used last, as they were when the list was opened: rows never move under the pointer. */
  used: Used;
  /** They chose the computer: its projects alone are listed, else those of all of them. */
  only?: true;
  /** Every choice is in sight, in the place of the one line. */
  open?: true;
  /** They have pressed something here: nothing is filled in for them any more. */
  touched?: true;
  /** The agent, or the model or effort, is one they chose here. */
  agentPicked?: true;
  modelPicked?: true;
  page: number;
  kind: Provider;
  model: string;
  effort: string;
  /** What the computer said of that project for that program, and for which it was asked. */
  asked?: string;
  before?: BeforeStart | null;
  /** What they chose to begin from; until then the first of the two. */
  begin?: string;
  custom: boolean;
  autonomy: Permission;
  prompt: string;
  /** What Start would do as it was last drawn, none after a press of theirs; and when that changed by itself. */
  stood?: string;
  movedAt?: number;
  context: string;
  note: string;
  session?: string;
}

interface Options {
  agents: Agents;
  current(): { owner: string; selected: Source | null } | null;
  ask(title: string, initial: string): Promise<string | null>;
  now(): number;
  refresh(): void;
  open(host: string, session: string): void;
}

// Menu buttons are clipped by the wrist renderer. Use wrapping, non-interactive
// lines for the complete target, permission scope and exact text before Start.
// The kit wraps at spaces only: a longer word is broken here, after a "/" or "-" where it has one.
const readable = (s: string) => s.replace(/[^ \n]{41,}/gu, (word) => word.replace(/(?=.{41})(?:.{1,39}[/-]|.{40})/gu, "$&\n"));
const pageSize = 6;

export function xrLaunch(o: Options) {
  const a = o.agents;
  let draft: Draft | undefined;
  let revision = 0;
  /** Their first message where they cancelled or it didn't start: for the next time, in this visit, like the drafts of a thread here. By the chat it continues, "" for none. */
  let words = { owner:"", by:new Map<string,string>() };
  const about = (from?: Source) => from ? from.host + "/" + from.session : "";
  const machine = (v: HostView) => nameOf(v, a.computers());
  const host = (owner: string, key: string) => a.computers().find(v => v.host.owner === owner && v.host.pubkey === key);
  const valid = (d: Draft) => {
    const current = o.current();
    return draft === d && current?.owner === d.owner &&
      (!d.host || host(d.owner,d.host)?.host.addedAt === d.pairedAt) &&
      (!d.from || (current.selected === d.from && !!a.session(d.from.host,d.from.session) &&
        host(d.owner,d.from.host)?.host.addedAt === d.sourcePair));
  };
  const reset = () => { draft = undefined; };
  const noted = (): Used => ({ at:new Map(), copies:new Map() });
  /** What they last chose there on this device, where they haven't chosen here. */
  const recall = (d: Draft) => {
    if (d.modelPicked) return;
    const {model, effort} = chosenBefore({owner:d.owner,host:d.host,folder:d.folder,kind:d.kind});
    d.model = model;
    d.effort = effort;
    d.custom = !!model;
  };
  /** A project on its computer; on another one, or with another agent, the permissions are the careful ones again. */
  const put = (d: Draft, key: string, folder: string, kind: Provider) => {
    if (d.host !== key || d.kind !== kind) d.autonomy = "ask", d.modelPicked = undefined;
    if (d.host !== key || d.folder !== folder) d.begin = undefined;
    d.host = key;
    d.pairedAt = host(d.owner,key)?.host.addedAt;
    d.folder = folder;
    d.kind = kind;
    d.instead = undefined;
    recall(d);
  };
  /** What stands there beforehand, once, and only while they have pressed nothing (agents-short-start.ts). */
  function settle(d: Draft) {
    if (d.touched || d.host || d.stage !== "computer") return;
    const from = d.from, chat = from && a.session(from.host,from.session), mine = a.computers().filter(v => v.host.owner === d.owner);
    const found = beforehand(mine,
      chat && from ? {chat:{host:from.host,folder:chat.folder ?? "",kind:chat.kind}} : {});
    if (!found) {
      if (!d.agentPicked) d.kind = lastAnywhere(mine) ?? d.kind;
      return;
    }
    revision++;
    put(d,found.host,found.folder,d.agentPicked ? d.kind : found.kind ?? d.kind);
    d.instead = found.instead;
    if (!d.agentPicked && !found.kind && noChatYet(mine)) d.open = true;
    d.stage = "compose";
  }
  const begin = (owner: string, from?: Source) => {
    const current = o.current();
    const source = from && a.session(from.host, from.session);
    const sourcePair = from && host(owner, from.host)?.host.addedAt;
    if (draft || !a.startSession || current?.owner !== owner ||
        (from && (current.selected !== from || !source || sourcePair === undefined))) return;
    if (words.owner !== owner) words = { owner, by:new Map() };
    draft = { owner, from, sourcePair, stage:"computer", host:"", folder:"", filter:"", page:0,
      kind:source?.kind ?? "codex", autonomy:"ask", model:"", effort:"", custom:false, prompt:words.by.get(about(from)) ?? "", context:"", note:"", used:noted(),
      ...(source ? {agentPicked:true as const} : {}) };
    settle(draft);
    o.refresh();
  };
  function rows(prefix: string): UiAction[] | null {
    const d = draft;
    if (!d) return null;
    if (!valid(d)) { reset(); return null; }
    settle(d);
    const actions: UiAction[] = [];
    const stage = d.stage;
    const before = revision;
    const active = () => valid(d) && d.stage === stage && revision === before;
    const line = (label: string) => actions.push({id:prefix+"line-"+actions.length, kind:"line", label:readable(label), act(){}});
    const button = (id: string, label: string, press: () => void | Promise<void>, primary = false) => {
      actions.push({id:prefix+id, label, tone:primary ? "primary" : "normal", act:() => { if (active()) { d.touched = true; if (id !== "start") d.stood = undefined; return press(); } }});
    };
    const show = (next: Stage, note = "") => {
      revision++;
      d.stage = next;
      d.note = note;
      d.stood = undefined;
      o.refresh();
    };
    const close = () => { reset(); o.refresh(); };
    button("cancel", stage === "started" || stage === "starting" ? "Close" : "Cancel", close);
    if (stage === "starting") {
      line("Starting on your computer. Closing this view won’t cancel it.");
      return actions;
    }
    if (d.note) line(d.note);
    if (stage === "computer") {
      line(d.from ? "Continue in a new thread · Choose a computer" : "New thread · Choose a computer");
      for (const v of a.computers().filter(v => v.host.owner === d.owner).sort((x, y) => Number(x.silent) - Number(y.silent))) {
        const {pubkey, addedAt} = v.host;
        button("computer-"+pubkey, machine(v) + notAnswering(v), () => {
          if (host(d.owner,pubkey)?.host.addedAt !== addedAt) return close();
          d.host = pubkey;
          d.pairedAt = addedAt;
          d.folder = d.model = d.effort = d.filter = "";
          d.instead = undefined;
          d.begin = undefined;
          d.page = 0;
          d.used = noted();
          d.only = true;
          d.modelPicked = undefined;
          d.autonomy = "ask";
          d.custom = false;
          show("project");
        });
      }
      return actions;
    }
    const mine = a.computers().filter(w => w.host.owner === d.owner);
    const v = host(d.owner,d.host) ?? mine[0]!;
    if (stage === "started") {
      const id = d.session!;
      line("Thread started on " + machine(v));
      if (a.session(d.host,id)?.kind === d.kind) button("open","Open new thread",() => {
        if (a.session(d.host,id)?.kind !== d.kind) return;
        reset();
        o.open(d.host,id);
      },true);
      else {
        line("Waiting for your thread list to sync…");
        button("sync","Refresh threads",() => a.list(d.host));
      }
      return actions;
    }
    for (const w of mine) {
      const key = w.host.pubkey, at = d.used.at.has(key) ? null : usedAt(w), under = d.used.copies.has(key) ? null : copiesLast(w);
      if (at) d.used.at.set(key,at);
      if (under) d.used.copies.set(key,under);
    }
    const repos = d.only ? projects(v, (d.used.at.get(d.host) ?? []).slice(0,PROJECTS_FIRST).map(p => p.folder), d.used.copies.get(d.host) ?? []).map(p => ({...p, host:d.host})) : everywhere(mine,d.used);
    const issue = unavailable(v, o.now());
    const refresh = () => {
      if (a.refreshCompute) button("refresh","Refresh projects", async () => {
        d.used = noted();
        try { await a.refreshCompute!(d.only || d.stage !== "project" ? d.host : undefined); }
        catch { if (active()) show(stage,"Couldn’t refresh projects."); }
      });
    };
    if (stage === "project") {
      button("back","Change computer",() => show("computer"));
      line(d.only ? machine(v) : "The projects of all your computers");
      if (issue && d.only) line(issue);
      refresh();
      if (!issue || !d.only) {
        if (d.filter || repos.length >= SEARCH_FROM) button("filter",d.filter ? "Clear search · " + d.filter : "Search projects", async () => {
          const query = d.filter ? "" : await o.ask("Search projects","");
          if (active() && query !== null) {
            d.filter = query.trim().toLowerCase();
            d.page = 0;
            show("project");
          }
        });
        const choices = matching(repos,d.filter);
        const last = Math.max(0, Math.ceil(choices.length/pageSize)-1);
        d.page = Math.min(d.page,last);
        const offset = d.page*pageSize;
        line(choices.length ? "Project · page " + (d.page+1) + " of " + (last+1) : NO_PROJECT + ".");
        choices.slice(offset,offset+pageSize).forEach(({host:key,folder,label}, i) => button("project-"+(offset+i), label, () => {
          put(d,key,folder,d.agentPicked || d.only ? d.kind : lastAgent(host(d.owner,key),folder) ?? lastAnywhere(mine) ?? d.kind);
          d.filter = "";
          if (!d.agentPicked && noChatYet(mine)) d.open = true;
          show("compose");
        }));
        if (d.page) button("previous","Previous projects",() => { d.page--; show("project"); });
        if (d.page < last) button("next","Next projects",() => { d.page++; show("project"); });
      }
      return actions;
    }
    const known = recentModels(a,v,d.kind);
    if (stage === "model") {
      const choose = (id: string, custom = false) => {
        d.modelPicked = true;
        d.model = id;
        d.custom = custom;
        show("compose");
      };
      button("default",ownChoice(d.kind),() => choose(""));
      button("custom","Other model ID…",async () => {
        const value = await o.ask("Exact model ID",d.model);
        if (!active() || value === null) return;
        if (modelName(value.trim())) choose(value.trim(),true);
        else show("model","Enter a valid model ID.");
      });
      [...known].sort().forEach((id,i) => button("model-"+i,id+" · recent",() => choose(id)));
      button("back","Back to first message",() => show("compose"));
      return actions;
    }
    const asking = [d.host, d.pairedAt, d.kind, d.folder].join("/");
    if (a.beforeStart && d.asked !== asking) {
      d.asked = asking;
      d.before = null;
      void a.beforeStart(d.host, d.folder, d.kind).then((said) => { if (draft === d && d.asked === asking) { d.before = said; if (d.stage !== "starting") o.refresh(); } }, () => {});
    }
    const levels = d.kind === "codex" ? efforts(d.before, d.model) : [];
    if ((d.before || d.kind !== "codex") && !levels.some(([e]) => e === d.effort)) d.effort = "";
    const level = levels.find(([e]) => e === d.effort)?.[1];
    const both = beginnings(d.before, o.now() / 1000), begin = both.find(([b]) => b === d.begin) ?? both[0], main = begin?.[0] === "main";
    const options = permissions(d.kind);
    const selected = options.findIndex(([id]) => id === d.autonomy);
    const problem = issue || (!repos.some(p=>p.host===d.host && p.folder===d.folder) ? "Choose an available project." :
      d.model && !(d.custom ? modelName(d.model) : known.has(d.model)) ? "Choose an available model." :
      selected < 0 ? "Choose permissions." : !d.prompt.trim() ? "Write a first message." : "");
    // The project by its name, with the folder only where two have that name.
    const project = projects(v).find((p) => p.folder === d.folder), label = project?.label ?? d.folder, whole = firstMessage(d.prompt,d.context);
    const short = stage === "compose" && !d.open;
    const target = () => host(d.owner,d.host), start = () => button("start","Start" + (project ? " in " + project.name : ""),async () => {
      if (d.movedAt !== undefined && o.now() - d.movedAt < STEADY_MS) return; // they are to see first what has changed
      const current = target();
      if (!current || unavailable(current,o.now()) || !projects(current).some(({folder})=>folder===d.folder) ||
          (d.model && !d.custom && !recentModels(a,current,d.kind).has(d.model)) || !a.startSession)
        return show("compose","Check the computer, project and model again.");
      show("starting");
      const uncertain = "Start unconfirmed. Check your threads before retrying.", key = about(d.from);
      // On their way: a form opened meanwhile doesn't hold them. Back where they don't arrive, unless newer ones are there.
      words.by.delete(key);
      const back = () => { if (words.owner === d.owner && !words.by.has(key)) words.by.set(key,d.prompt); };
      try {
        if (!valid(d)) return;
        const effort = level && d.effort ? d.effort : "";
        const result = await a.startSession(d.host,{ kind:d.kind,folder:d.folder,autonomy:d.autonomy,
          text:whole, ...(d.model ? {model:d.model} : {}), ...(effort ? {effort} : {}), ...(main ? {from:"main" as const} : {}) });
        if (!result.answered || !result.ok || !isSessionId(result.content.session)) back();
        if (!valid(d)) return;
        if (result.answered && !result.ok) return show("compose",result.why || "The computer declined to start.");
        const { session, kind } = result.content;
        if (!result.answered || !result.ok || !isSessionId(session) || (kind !== undefined && kind !== d.kind))
          return show("compose",uncertain);
        keepChosen({owner:d.owner,host:d.host,folder:d.folder,kind:d.kind},d.model,effort || d.effort);
        d.session = session;
        show("started",startedFrom(result.content));
      } catch { back(); if (valid(d)) show("compose",uncertain); }
    },true);
    const edit = async (field:"prompt"|"context", title:string, initial:string) => {
      const text = await o.ask(title,initial);
      if (!active() || text === null) return;
      if (text.length > 300) return show("compose","Use up to 300 characters.");
      d[field] = text;
      if (field === "prompt") text.trim() ? words.by.set(about(d.from),text) : words.by.delete(about(d.from));
      show("compose");
    };
    /** Their own words, and what may go along from the chat they come from. */
    const writing = () => {
      if (d.from) {
        const from = d.from;
        line("Only reviewed text carries over. Files and permissions stay in the original thread.");
        button("context",d.context ? "Edit context" : "Review last 300 characters",() => {
          const text = d.context || recentText(a.lines(from.host,from.session)).slice(-300).replace(/^[\uDC00-\uDFFF]/,"");
          return edit("context","Context to copy · up to 300 characters",text);
        });
        if (d.context) button("remove","Remove context",() => { d.context = ""; show("compose"); });
      }
      button("prompt",d.prompt ? "Edit first message" : "Write first message",() => edit("prompt","First message",d.prompt));
    };
    const away = mine.find(w => w.host.pubkey === d.instead && !awake(w));
    const said = startLine({machine:machine(v),...(away ? {instead:machine(away)} : {}),kind:d.kind,model:d.model,effort:level ? d.effort : "",before:d.before,main,folder:d.folder,may:d.autonomy,now:o.now()/1000});
    const brief = leftBehind(d.before,!!begin,machine(v),true);
    const stands = [label,said,brief].join("\n");
    if (d.stood !== undefined && d.stood !== stands) d.movedAt = o.now();
    d.stood = stands;
    if (short) {
      // The whole of what is sent, where to and with which permissions: all of it in lines that wrap, above Start.
      button("project","Project · "+label,() => { d.only = undefined; d.page = 0; show("project"); });
      writing();
      if (label.length > 24) line(label); // a long button is clipped here
      if (d.prompt.trim()) line(whole);
      line(said);
      if (brief) line(brief);
      button("change","Change",() => { d.open = true; show("compose"); });
      // Where Start stands, or why it can't.
      if (problem) line(problem);
      else line(OWN_COPY), start();
      if (issue) refresh();
      return actions;
    }
    line([label + (label.includes(" · ") ? " · " : " on ") + machine(v), [kindWords(d.kind), d.model || ownChoice(d.kind), ...(level ? ["Effort: " + level] : [])].join(" · "), options[selected]?.[1]].join("\n"));
    // Right under the summary, above "Start from": the one thing to know before Start.
    const left = leftBehind(d.before, !!begin && stage === "compose", machine(v));
    if (left) line(left);
    if (main) {
      line("Starts from the " + begin![1].replace("Newest", "newest") + ". Fetched when you start.");
      if (lastFetched(d.before, o.now() / 1000)) line(lastFetched(d.before, o.now() / 1000));
    } else if (beginsFrom(d.before, o.now() / 1000)) line(beginsFrom(d.before, o.now() / 1000));
    if (stage === "compose" && begin) button("from","Start from · "+begin[1].split(" (")[0],() => { // the line above says the rest: a long button is clipped here
      d.begin = both.find((b) => b !== begin)![0];
      show("compose");
    });
    if (stage === "review") {
      button("edit","Edit details",() => show("compose"));
      line(OWN_COPY + " Rates may differ. Only this message goes to the new thread.");
      line(whole);
      if (problem) line(problem);
      else start();
      return actions;
    }
    button("change","Done",() => { d.open = undefined; show("compose"); });
    button("computer","Change computer",() => show("computer"));
    button("project","Change project",() => show("project"));
    button("provider","Agent · "+kindWords(d.kind),() => {
      d.kind = d.kind === "codex" ? "claude" : "codex";
      d.autonomy = "ask";
      d.agentPicked = true;
      d.modelPicked = undefined;
      recall(d);
      show("compose");
    });
    button("model","Model · "+(d.model || ownChoice(d.kind)),() => show("model"));
    if (level) button("effort","Effort · "+level,() => {
      d.modelPicked = true;
      d.effort = levels[(levels.findIndex(([e]) => e === d.effort)+1)%levels.length]![0];
      show("compose");
    });
    button("permissions","Permissions · "+options[selected]?.[1],() => {
      d.autonomy = options[(selected+1)%options.length]![0] as Permission;
      show("compose");
    });
    writing();
    if (problem) line(problem);
    else button("review","Review thread",() => show("review"),true);
    if (issue) refresh();
    return actions;
  }
  return { begin, rows, active:() => !!draft };
}
