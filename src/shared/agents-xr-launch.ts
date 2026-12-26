import type { UiAction } from "nswp-sdk/ui";
import type { Agents, HostView } from "./agents.js";
import { beginnings, beginsFrom, efforts, lastFetched, leftBehind, startedFrom, type BeforeStart } from "./agents-before-start.js";
import { isSessionId, kindWords } from "./agents-format.js";
import { firstMessage, modelName, recentText } from "../agents/continuation.js";
import { copiesLast, matching, NO_PROJECT, notAnswering, permissions, projects, recentModels, SEARCH_FROM, usedLast, unavailable, type Permission, type Provider } from "./agents-launch-options.js";

type Source = { host: string; session: string };
type Stage = "computer" | "project" | "compose" | "model" | "review" | "starting" | "started";
interface Draft {
  stage: Stage;
  owner: string;
  from?: Source;
  sourcePair?: number;
  host: string;
  pairedAt?: number;
  folder: string;
  filter: string;
  /** The projects used last there, as they were when the computer was chosen: rows never move under the pointer. */
  first?: string[] | null;
  copies?: string[] | null;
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
  /** A computer's name, and a piece of its key only where another of theirs has the same one. */
  const machine = (v: HostView) => v.host.name + (a.computers().some(w => w.host.pubkey !== v.host.pubkey && w.host.owner === v.host.owner && w.host.name === v.host.name) ? " · " + v.host.pubkey.slice(-8) : "");
  const host = (owner: string, key: string) => a.computers().find(v => v.host.owner === owner && v.host.pubkey === key);
  const valid = (d: Draft) => {
    const current = o.current();
    return draft === d && current?.owner === d.owner &&
      (!d.host || host(d.owner,d.host)?.host.addedAt === d.pairedAt) &&
      (!d.from || (current.selected === d.from && !!a.session(d.from.host,d.from.session) &&
        host(d.owner,d.from.host)?.host.addedAt === d.sourcePair));
  };
  const reset = () => { draft = undefined; };
  const begin = (owner: string, from?: Source) => {
    const current = o.current();
    const source = from && a.session(from.host, from.session);
    const sourcePair = from && host(owner, from.host)?.host.addedAt;
    if (draft || !a.startSession || current?.owner !== owner ||
        (from && (current.selected !== from || !source || sourcePair === undefined))) return;
    draft = { owner, from, sourcePair, stage:"computer", host:"", folder:"", filter:"", page:0,
      kind:source?.kind ?? "codex", autonomy:"ask", model:"", effort:"", custom:false, prompt:"", context:"", note:"" };
    o.refresh();
  };
  function rows(prefix: string): UiAction[] | null {
    const d = draft;
    if (!d) return null;
    if (!valid(d)) { reset(); return null; }
    const actions: UiAction[] = [];
    const stage = d.stage;
    const before = revision;
    const active = () => valid(d) && d.stage === stage && revision === before;
    const line = (label: string) => actions.push({id:prefix+"line-"+actions.length, kind:"line", label:readable(label), act(){}});
    const button = (id: string, label: string, press: () => void | Promise<void>, primary = false) => {
      actions.push({id:prefix+id, label, tone:primary ? "primary" : "normal", act:() => { if (active()) return press(); }});
    };
    const show = (next: Stage, note = "") => {
      revision++;
      d.stage = next;
      d.note = note;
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
          d.begin = undefined;
          d.page = 0;
          d.first = d.copies = null;
          d.autonomy = "ask";
          d.custom = false;
          show("project");
        });
      }
      return actions;
    }
    const v = host(d.owner,d.host)!;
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
    const repos = projects(v, (d.first ??= usedLast(v)) ?? [], (d.copies ??= copiesLast(v)) ?? []);
    const issue = unavailable(v, o.now());
    const refresh = () => {
      if (a.refreshCompute) button("refresh","Refresh projects", async () => {
        d.first = d.copies = null;
        try { await a.refreshCompute!(d.host); }
        catch { if (active()) show(stage,"Couldn’t refresh projects."); }
      });
    };
    if (stage === "project") {
      button("back","Change computer",() => show("computer"));
      line(machine(v));
      if (issue) line(issue);
      refresh();
      if (!issue) {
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
        choices.slice(offset,offset+pageSize).forEach(({folder,label}, i) => button("project-"+(offset+i), label, () => {
          if (d.folder !== folder) d.begin = undefined;
          d.folder = folder;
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
        d.model = id;
        d.custom = custom;
        show("compose");
      };
      button("default","Provider default",() => choose(""));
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
    const about = [d.host, d.pairedAt, d.kind, d.folder].join("/");
    if (a.beforeStart && d.asked !== about) {
      d.asked = about;
      d.before = null;
      void a.beforeStart(d.host, d.folder, d.kind).then((said) => { if (draft === d && d.asked === about) { d.before = said; if (d.stage !== "starting") o.refresh(); } }, () => {});
    }
    const levels = d.kind === "codex" ? efforts(d.before, d.model) : [];
    if (d.before && !levels.some(([e]) => e === d.effort)) d.effort = "";
    const level = levels.find(([e]) => e === d.effort)?.[1];
    const both = beginnings(d.before, o.now() / 1000), begin = both.find(([b]) => b === d.begin) ?? both[0], main = begin?.[0] === "main";
    const options = permissions(d.kind);
    const selected = options.findIndex(([id]) => id === d.autonomy);
    const problem = issue || (!repos.some(({folder})=>folder===d.folder) ? "Choose an available project." :
      d.model && !(d.custom ? modelName(d.model) : known.has(d.model)) ? "Choose an available model." :
      selected < 0 ? "Choose permissions." : !d.prompt.trim() ? "Write a first message." : "");
    // The project by its name, with the folder only where two have that name.
    const label = repos.find((p) => p.folder === d.folder)?.label ?? d.folder;
    line([label + (label.includes(" · ") ? " · " : " on ") + machine(v), [kindWords(d.kind), d.model || "Provider default", ...(level ? ["Effort: " + level] : [])].join(" · "), options[selected]?.[1]].join("\n"));
    // Right under the summary, above "Start from": the one thing to know before Start.
    const left = leftBehind(d.before, !!begin && stage === "compose");
    if (left) line(left);
    if (main) {
      line("Starts in a new worktree from the " + begin![1].replace("Newest", "newest") + ". Fetched when you start.");
      if (lastFetched(d.before, o.now() / 1000)) line(lastFetched(d.before, o.now() / 1000));
    } else if (beginsFrom(d.before, o.now() / 1000)) line(beginsFrom(d.before, o.now() / 1000));
    if (stage === "compose" && begin) button("from","Start from · "+begin[1].split(" (")[0],() => { // the line above says the rest: a long button is clipped here
      d.begin = both.find((b) => b !== begin)![0];
      show("compose");
    });
    if (stage === "review") {
      button("edit","Edit details",() => show("compose"));
      line("New worktree. Provider rates may differ. Only this message goes to the new thread.");
      line(firstMessage(d.prompt,d.context));
      if (problem) line(problem);
      else button("start",d.from ? "Start continuation" : "Start thread",async () => {
        const current = host(d.owner,d.host);
        if (!current || unavailable(current,o.now()) || !projects(current).some(({folder})=>folder===d.folder) ||
            (d.model && !d.custom && !recentModels(a,current,d.kind).has(d.model)) || !a.startSession)
          return show("compose","Check the computer, project and model again.");
        show("starting");
        const uncertain = "Start unconfirmed. Check your threads before retrying.";
        try {
          if (!valid(d)) return;
          const result = await a.startSession(d.host,{ kind:d.kind,folder:d.folder,autonomy:d.autonomy,
            text:firstMessage(d.prompt,d.context), ...(d.model ? {model:d.model} : {}), ...(level && d.effort ? {effort:d.effort} : {}), ...(main ? {from:"main" as const} : {}) });
          if (!valid(d)) return;
          if (result.answered && !result.ok) return show("compose",result.why || "The computer declined to start.");
          const { session, kind } = result.content;
          if (!result.answered || !result.ok || !isSessionId(session) || (kind !== undefined && kind !== d.kind))
            return show("compose",uncertain);
          d.session = session;
          show("started",startedFrom(result.content));
        } catch { if (valid(d)) show("compose",uncertain); }
      },true);
      return actions;
    }
    button("computer","Change computer",() => show("computer"));
    button("project","Change project",() => show("project"));
    button("provider","Agent · "+kindWords(d.kind),() => {
      d.kind = d.kind === "codex" ? "claude" : "codex";
      d.autonomy = "ask";
      d.model = d.effort = "";
      d.custom = false;
      show("compose");
    });
    button("model","Model · "+(d.model || "Provider default"),() => show("model"));
    if (level) button("effort","Effort · "+level,() => {
      d.effort = levels[(levels.findIndex(([e]) => e === d.effort)+1)%levels.length]![0];
      show("compose");
    });
    button("permissions","Permissions · "+options[selected]?.[1],() => {
      d.autonomy = options[(selected+1)%options.length]![0] as Permission;
      show("compose");
    });
    const edit = async (field:"prompt"|"context", title:string, initial:string) => {
      const text = await o.ask(title,initial);
      if (!active() || text === null) return;
      if (text.length > 300) return show("compose","Use up to 300 characters.");
      d[field] = text;
      show("compose");
    };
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
    if (problem) line(problem);
    else button("review","Review thread",() => show("review"),true);
    if (issue) refresh();
    return actions;
  }
  return { begin, rows, active:() => !!draft };
}
