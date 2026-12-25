import type { UiAction } from "nswp-sdk/ui";
import type { Agents, HostView } from "./agents.js";
import { isSessionId, kindWords } from "./agents-format.js";
import { firstMessage, modelName, recentRows } from "../agents/continuation.js";
import { letGoOn, otherOf, permissions, projectOf, projects, recentModels, STAYS, unavailable, type Permission, type Provider } from "./agents-launch-options.js";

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
  page: number;
  kind: Provider;
  model: string;
  custom: boolean;
  autonomy: Permission;
  prompt: string;
  /** The last messages of the chat it goes on from, word for word, and whether they go along. */
  recent: string[];
  along: boolean;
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
const readable = (s: string) => s.replace(/[^ \n]{12}(?=[^ \n])/gu, "$&\n");
const machine = (v: HostView) => (v.host.name || v.state?.host || "Computer") + " · " + v.host.pubkey.slice(-8);
const pageSize = 6;

export function xrLaunch(o: Options) {
  const a = o.agents;
  let draft: Draft | undefined;
  let revision = 0;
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
    // From a chat: the other AI, on the same computer, in the same project where it is offered, the last messages along.
    const folder = from ? projectOf(source?.folder, projects(host(owner,from.host))) : "";
    const recent = from ? recentRows(a.lines(from.host,from.session)) : [];
    draft = { owner, from, sourcePair, stage:!from ? "computer" : folder ? "compose" : "project", host:from?.host ?? "", pairedAt:sourcePair,
      folder, filter:"", page:0, kind:source ? otherOf(source.kind) : "codex", autonomy:"ask", model:"", custom:false,
      prompt:"", recent, along:recent.length > 0, note:"" };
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
      line(d.from ? letGoOn(d.kind) + " · Choose a computer" : "New thread · Choose a computer");
      for (const v of a.computers().filter(v => v.host.owner === d.owner)) {
        const {pubkey, addedAt} = v.host;
        button("computer-"+pubkey, machine(v), () => {
          if (host(d.owner,pubkey)?.host.addedAt !== addedAt) return close();
          d.host = pubkey;
          d.pairedAt = addedAt;
          d.folder = d.model = d.filter = "";
          d.page = 0;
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
    const repos = projects(v);
    const issue = unavailable(v, o.now());
    const refresh = () => {
      if (a.refreshCompute) button("refresh","Refresh projects", async () => {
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
        button("filter",d.filter ? "Clear search · " + d.filter : "Search projects", async () => {
          const query = d.filter ? "" : await o.ask("Search projects","");
          if (active() && query !== null) {
            d.filter = query.trim().toLowerCase();
            d.page = 0;
            show("project");
          }
        });
        const choices = repos.filter(([path,name]) => (name+" "+path).toLowerCase().includes(d.filter));
        const last = Math.max(0, Math.ceil(choices.length/pageSize)-1);
        d.page = Math.min(d.page,last);
        const offset = d.page*pageSize;
        line(choices.length ? "Project · page " + (d.page+1) + " of " + (last+1) : "No matching projects.");
        choices.slice(offset,offset+pageSize).forEach(([path,name], i) => button("project-"+(offset+i), name, () => {
          d.folder = path;
          show("compose");
        }));
        if (d.page) button("previous","Previous projects",() => { d.page--; show("project"); });
        if (d.page < last) button("next","Next projects",() => { d.page++; show("project"); });
      }
      return actions;
    }
    const text = firstMessage(d.prompt,d.along ? d.recent.join("\n\n") : "");
    const goes = d.recent.length === 1 ? "the last message" : `the last ${d.recent.length} messages`;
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
    const options = permissions(d.kind);
    const selected = options.findIndex(([id]) => id === d.autonomy);
    const problem = issue || (!repos.some(([folder])=>folder===d.folder) ? "Choose an available project." :
      d.model && !(d.custom ? modelName(d.model) : known.has(d.model)) ? "Choose an available model." :
      selected < 0 ? "Choose permissions." : !d.prompt.trim() ? "Write a first message." : "");
    line([machine(v), d.folder, kindWords(d.kind), d.model || "Provider default", options[selected]?.[1]].join("\n"));
    if (stage === "review") {
      button("edit","Edit details",() => show("compose"));
      line(d.from ? STAYS : "It starts in a fresh copy of the project, from its last commit.");
      line("Your message:\n" + d.prompt);
      if (d.from) line(d.along ? `With it go ${goes} of this conversation, and nothing else.` : "Nothing of this conversation goes with it.");
      if (problem) line(problem);
      else button("start",d.from ? letGoOn(d.kind) : "Start thread",async () => {
        const current = host(d.owner,d.host);
        if (!current || unavailable(current,o.now()) || !projects(current).some(([path])=>path===d.folder) ||
            (d.model && !d.custom && !recentModels(a,current,d.kind).has(d.model)) || !a.startSession)
          return show("compose","Check the computer, project and model again.");
        show("starting");
        const uncertain = "Start unconfirmed. Check your threads before retrying.";
        try {
          if (!valid(d)) return;
          const result = await a.startSession(d.host,{ kind:d.kind,folder:d.folder,autonomy:d.autonomy,
            text, ...(d.model ? {model:d.model} : {}) });
          if (!valid(d)) return;
          if (result.answered && !result.ok) return show("compose",result.why || "The computer declined to start.");
          const { session, kind } = result.content;
          if (!result.answered || !result.ok || !isSessionId(session) || (kind !== undefined && kind !== d.kind))
            return show("compose",uncertain);
          d.session = session;
          show("started");
        } catch { if (valid(d)) show("compose",uncertain); }
      },true);
      return actions;
    }
    button("computer","Change computer",() => show("computer"));
    button("project","Change project",() => show("project"));
    button("provider","Agent · "+kindWords(d.kind),() => {
      d.kind = d.kind === "codex" ? "claude" : "codex";
      d.autonomy = "ask";
      d.model = "";
      d.custom = false;
      show("compose");
    });
    button("model","Model · "+(d.model || "Provider default"),() => show("model"));
    button("permissions","Permissions · "+options[selected]?.[1],() => {
      d.autonomy = options[(selected+1)%options.length]![0] as Permission;
      show("compose");
    });
    if (d.from) {
      line(STAYS);
      if (d.recent.length) button("context",d.along ? `With ${goes} · Leave them out` : `Take ${goes} along`,() => { d.along = !d.along; show("compose"); });
    }
    button("prompt",d.prompt ? "Edit first message" : "Write first message",async () => {
      const text = await o.ask("First message",d.prompt);
      if (!active() || text === null) return;
      if (text.length > 300) return show("compose","Use up to 300 characters.");
      d.prompt = text;
      show("compose");
    });
    if (problem) line(problem);
    else button("review","Review thread",() => show("review"),true);
    if (issue) refresh();
    return actions;
  }
  return { begin, rows, active:() => !!draft };
}
