import type { UiAction } from "nswp-sdk/ui";
import type { AgentsTabOptions } from "./agents-controls.js";
import type { Selection } from "./agents-pane.js";
import type { Agents, HostView } from "./agents.js";
import { AGENTS_MOST_TEXT } from "./agents-format.js";
import { slash } from "./agent-commands.js";
import { backAbove, switchLabels } from "./agents-switch-words.js";
import { LOOK, STEP } from "./agent-delivery.js";

interface Draft {
  host: string;
  session: string;
  paired: number;
  remote?: string;
  text: string;
  sending: boolean;
  /** Came back from an AI that never began: its chat is theirs again a moment before the computer's list says so. */
  back?: true;
}

// Private, per-visit drafts. Never put these in the synced library or in a host request
// until the author presses Send. Keep the kit's Write shortcut for immediate replies.
export function xrDrafts(a: Agents, refresh: () => void, say: (message:string) => void) {
  const drafts = new Map<string,Draft>();
  /** Words that came back and had no room beside what is written there: in once that is sent or discarded. */
  const waits = new Map<string,Draft>();
  /** Words that come back to them: into this thread's draft, under what is there. False where there is no room for them. */
  function give(target: Selection, paired: number, words: string): boolean {
    const {host,session,remote} = target, key = host+"/"+session, was = drafts.get(key);
    const text = [was?.text.trimEnd(),words].filter(Boolean).join("\n\n");
    if (was?.sending || (!was && drafts.size>=24) || text.length>AGENTS_MOST_TEXT) return false;
    drafts.set(key,{host,session,remote,paired,text,sending:false});
    return true;
  }
  function retain(views: HostView[]) {
    for (const [key,d] of waits) if (!drafts.has(key)) waits.delete(key), drafts.set(key,d);
    for (const [key,d] of drafts) {
      const computer = views.find(v => v.host.pubkey === d.host);
      const session = a.session(d.host,d.session);
      if (computer?.host.addedAt === d.paired && d.back && session?.goesOn) continue;
      if (!computer || computer.host.addedAt !== d.paired || !session?.can.includes("send") ||
          session.remote !== d.remote) drafts.delete(key);
    }
  }
  function rows(id: string, target: Selection, paired: number, sameVisit: () => boolean,
                current: () => boolean, ask: NonNullable<AgentsTabOptions["ask"]>): UiAction[] {
    const {host,session,remote} = target;
    const key = host+"/"+session;
    const draft = drafts.get(key);
    const s = a.session(host,session);
    if (!s?.can.includes("send") || s.remote !== remote || a.detail?.(host,session)?.interaction) return [];
    const sameBox = () => sameVisit() && drafts.get(key) === draft &&
      a.computers().some(v=>v.host.pubkey===host && v.host.addedAt===paired) &&
      a.session(host,session)?.remote===remote && a.session(host,session)?.can.includes("send") &&
      !a.detail?.(host,session)?.interaction;
    const live = () => current() && sameBox();
    if (draft?.sending) return [{id:id+"-sending",kind:"line",label:"Sending…",act:()=>{}}];
    const actions: UiAction[] = [{
      id:id+"-draft",icon:"chat",label:draft ? "Edit draft" : "Draft message",
      detail:draft ? draft.text.slice(0,96) + (draft.text.length>96 ? "…" : "") : undefined,
      act:async()=>{
        if (!live()) return;
        if (!draft && drafts.size>=24) return say("Send or discard a draft to make room.");
        // A tab change can hide this row before its last words arrive. Only
        // the draft can still take them, never an action on the new tab.
        const keep = (text:string) => {
          if (!sameBox() || draft?.sending || (!draft && drafts.size>=24)) return;
          if (text.trim()) drafts.set(key,{host,session,remote,paired,text,sending:false});
          else drafts.delete(key);
          refresh();
        };
        const text = await ask("Draft · "+(s.title || "Untitled thread")+" · Done saves",draft?.text || "",AGENTS_MOST_TEXT,keep);
        if (text!==null && current()) keep(text);
      },
    }];
    if (!draft) {
      const suggestion = target.conversation.suggestion?.();
      if (suggestion && drafts.size<24) actions.push({
        id:id+"-use",icon:"chat",label:"Use suggestion",act:()=>{
          if (!live() || target.conversation.suggestion?.()!==suggestion) return;
          drafts.set(key,{host,session,remote,paired,text:suggestion,sending:false});
          refresh();
        },
      });
      return actions;
    }
    const {steer,model} = target;
    const send = async()=>{
        if (!live() || draft.sending || steer!==target.steer || model!==target.model) return;
        draft.sending=true;
        refresh();
        try {
          const result = await target.conversation.send(draft.text);
          if (live()) say(result.said || (result.ok ? "Sent" : `${STEP.unsure}. ${LOOK}`));
          if (result.ok && drafts.get(key)===draft) drafts.delete(key);
        } catch {
          if (live()) say(`${STEP.unsure}. ${LOOK}`);
        } finally {
          draft.sending=false;
          refresh();
        }
    };
    actions.push({id:id+"-discard",icon:"close",label:"Discard draft",act:()=>{
      if (live() && !draft.sending) { drafts.delete(key); refresh(); }
    }}, {id:id+"-send",icon:"chat",tone:"primary",
      label:slash(draft.text) ? "Run command" : steer ? "Send right now" : "Send draft",act:send});
    // The first press was held (agents-hold.ts): the second one is another row, never the same.
    if (target.holding?.()) actions.push({id:id+"-send-anyway",icon:"chat",label:switchLabels.anyway,act:()=>{
      if (!live() || draft.sending) return;
      target.anyway?.();
      return send();
    }});
    actions.push({id:id+"-copy-draft",icon:"list",label:"Copy draft",act:async()=>{
      if (!live()) return;
      try { await navigator.clipboard.writeText(draft.text); if (live()) say("Copied"); }
      catch { if (live()) say("Clipboard unavailable here."); }
    }});
    return actions;
  }
  /** Words that came back, because whoever they went to never began: above what they have written since, here or in the
   *  chat it went to (`to`). Too long together, they wait. Never left out for want of room among the drafts. */
  function back(host:string, session:string, paired:number, text:string, to?:string) {
    const key = host+"/"+session, gone = to ? drafts.get(host+"/"+to) : undefined;
    const made = (words:string): Draft => ({host,session,remote:a.session(host,session)?.remote,paired,text:words,sending:false,back:true});
    const here = drafts.get(key), more = gone && !gone.sending ? gone.text : "";
    const own = here && more ? backAbove(here.text,more) : here?.text || more;
    const all = text.trim() ? backAbove(text,own) : own;
    if (here?.sending && all!==here.text) { waits.set(key,made(text)); return; }
    const now = all.length<=AGENTS_MOST_TEXT ? all : own;
    if (now!==all) waits.set(key,made(text));
    if (now.length>AGENTS_MOST_TEXT) return;
    if (more) drafts.delete(host+"/"+to);
    if (now && now!==here?.text) drafts.set(key,made(now));
  }
  return {rows,retain,back,give,clear:()=>{ drafts.clear(); waits.clear(); },has:(key:string)=>drafts.has(key),sending:(key:string)=>!!drafts.get(key)?.sending,waiting:(key:string)=>waits.has(key)};
}
