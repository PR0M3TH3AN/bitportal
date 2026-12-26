import type { UiAction } from "nswp-sdk/ui";
import type { Selection } from "./agents-pane.js";
import type { Agents, HostView } from "./agents.js";
import { AGENTS_MOST_TEXT } from "./agents-format.js";
import { slash } from "./agent-commands.js";

interface Draft {
  host: string;
  session: string;
  paired: number;
  remote?: string;
  text: string;
  sending: boolean;
}

// Private, per-visit drafts. Never put these in the synced library or in a host request
// until the author presses Send. Keep the kit's Write shortcut for immediate replies.
export function xrDrafts(a: Agents, refresh: () => void, say: (message:string) => void) {
  const drafts = new Map<string,Draft>();
  /** Words that come back to them: into this thread's draft, under what is there. False where there is no room for them. */
  function give(target: Selection, paired: number, words: string): boolean {
    const {host,session,remote} = target, key = host+"/"+session, was = drafts.get(key);
    const text = [was?.text.trimEnd(),words].filter(Boolean).join("\n\n");
    if (was?.sending || (!was && drafts.size>=24) || text.length>AGENTS_MOST_TEXT) return false;
    drafts.set(key,{host,session,remote,paired,text,sending:false});
    return true;
  }
  function retain(views: HostView[]) {
    for (const [key,d] of drafts) {
      const computer = views.find(v => v.host.pubkey === d.host);
      const session = a.session(d.host,d.session);
      if (!computer || computer.host.addedAt !== d.paired || !session?.can.includes("send") ||
          session.remote !== d.remote) drafts.delete(key);
    }
  }
  function rows(id: string, target: Selection, paired: number, current: () => boolean,
                ask: (title:string,value:string,limit:number) => Promise<string|null>): UiAction[] {
    const {host,session,remote} = target;
    const key = host+"/"+session;
    const draft = drafts.get(key);
    const s = a.session(host,session);
    if (!s?.can.includes("send") || s.remote !== remote || a.detail?.(host,session)?.interaction) return [];
    const live = () => current() && drafts.get(key) === draft &&
      a.computers().some(v=>v.host.pubkey===host && v.host.addedAt===paired) &&
      a.session(host,session)?.remote===remote && a.session(host,session)?.can.includes("send") &&
      !a.detail?.(host,session)?.interaction;
    if (draft?.sending) return [{id:id+"-sending",kind:"line",label:"Sending…",act:()=>{}}];
    const actions: UiAction[] = [{
      id:id+"-draft",icon:"chat",label:draft ? "Edit draft" : "Draft message",
      detail:draft ? draft.text.slice(0,96) + (draft.text.length>96 ? "…" : "") : undefined,
      act:async()=>{
        if (!live()) return;
        if (!draft && drafts.size>=24) return say("Send or discard a draft to make room.");
        const text = await ask("Draft · "+(s.title || "Untitled thread")+" · Done saves",draft?.text || "",AGENTS_MOST_TEXT);
        if (!live() || text===null) return;
        if (text.trim()) drafts.set(key,{host,session,remote,paired,text,sending:false});
        else drafts.delete(key);
        refresh();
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
    actions.push({id:id+"-discard",icon:"close",label:"Discard draft",act:()=>{
      if (live() && !draft.sending) { drafts.delete(key); refresh(); }
    }}, {id:id+"-send",icon:"chat",tone:"primary",
      label:slash(draft.text) ? "Run command" : steer ? "Steer with draft" : "Send draft",
      act:async()=>{
        if (!live() || draft.sending || steer!==target.steer || model!==target.model) return;
        draft.sending=true;
        refresh();
        try {
          const result = await target.conversation.send(draft.text);
          if (live()) say(result.said || (result.ok ? "Sent" : "Check delivery before retrying."));
          if (result.ok && drafts.get(key)===draft) drafts.delete(key);
        } catch {
          if (live()) say("Delivery unconfirmed. Check the conversation before retrying.");
        } finally {
          draft.sending=false;
          refresh();
        }
      }});
    actions.push({id:id+"-copy-draft",icon:"list",label:"Copy draft",act:async()=>{
      if (!live()) return;
      try { await navigator.clipboard.writeText(draft.text); if (live()) say("Copied"); }
      catch { if (live()) say("Clipboard unavailable here."); }
    }});
    return actions;
  }
  return {rows,retain,give,clear:()=>drafts.clear(),has:(key:string)=>drafts.has(key)};
}
