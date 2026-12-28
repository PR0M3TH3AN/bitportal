import type { UiAction } from "nswp-sdk/ui";
import type { Agents } from "./agents.js";
import type { Selection } from "./agents-pane.js";
import { computerMic } from "../agents/dictate.js";
import { voiceNote } from "../agents/voice-note.js";
import { upload } from "../agents/attachments.js";
import { whyNoFiles } from "./agents-format.js";
import { quietVault } from "./session.js";
import { mayShareFiles } from "./agents-allow.js";
import { slash } from "./agent-commands.js";
import { switchLabels } from "./agents-switch-words.js";

interface Options {
  agents: Agents;
  current(): Selection | null;
  owner(): string | null;
  visible(): boolean;
  edit(text: string): Promise<string|null>;
  say(text: string): void;
  refresh(): void;
}

/** Controller presentation of the same two recorders. Nothing is dispatched
 * from a transcription callback, a timer, an ordinary chat Send or a preview. */
export function xrVoice(o:Options) {
  const a=o.agents;
  let target: Selection | null=null;
  let owner:string|null=null;
  let pairedAt:number|undefined;
  let mode:"text"|"file"="text";
  let text="", note="", pending=false, generation=0;
  let file:File|undefined;
  let player:HTMLAudioElement|undefined;
  let timer:ReturnType<typeof setInterval>|undefined;
  const button=()=>document.createElement("button");
  const dictate=button(), record=button(), discard=button();
  const view=(t:Selection)=>a.computers().find(v=>v.host.pubkey===t.host && v.host.owner===o.owner() && !v.trouble);
  function live(){
    if (!target || o.current()!==target || owner!==o.owner() || !o.visible() || document.hidden) return false;
    const v=view(target);
    const s=a.session(target.host,target.session);
    return !!v && v.host.addedAt===pairedAt && !!s?.can.includes("send") && s.remote===target.remote &&
      (mode==="text" ? !!v.dictation : !whyNoFiles(s,v) && !target.steer && !target.model);
  }
  const say=(message:string)=>{
    if (!live()) return;
    note=message;
    if (mode==="file" && message.startsWith("Recording voice note")) o.refresh();
  };
  const mic=computerMic(a,()=>live() ? target!.host : undefined,dictate,say,words=>{ if(live()) text=words; },o.refresh);
  const audio=voiceNote(record,discard,clip=>{ if(live()) file=clip; },say,o.refresh);
  function stopPlayback(){
    if (!player) return;
    player.pause();
    URL.revokeObjectURL(player.src);
    player=undefined;
  }
  function reset(){
    generation++;
    clearInterval(timer);
    target=null; owner=null; file=undefined;
    text=note=""; pending=false;
    mic.cancel(); audio.cancel(); stopPlayback();
  }
  function check(){
    if (target && !live()) { reset(); o.refresh(); }
  }
  document.addEventListener("visibilitychange",check);
  window.addEventListener("pagehide",reset);
  function choices(t:Selection,prefix:string): UiAction[] {
    const v=view(t);
    // Not started on a computer that isn't answering. One that stops answering doesn't lose them what they said.
    if (!v || v.silent || !a.session(t.host,t.session)?.can.includes("send") || !audio.supported) return [];
    const before=o.owner();
    const pick=(type:typeof mode,label:string):UiAction=>({id:prefix+type,icon:"chat",label,act:()=>{
      if (target || o.current()!==t || o.owner()!==before || view(t)?.host.addedAt!==v.host.addedAt) return;
      mode=type; target=t; owner=before; pairedAt=v.host.addedAt;
      if (!live()) return reset();
      timer=setInterval(check,250);
      if (type==="text") void mic.press(); // explains the destination before recording
      else { note="Record audio to send as a file. Listen before sharing. Temporary storage lasts up to 24 hours."; o.refresh(); }
    }});
    return [
      ...(v.dictation ? [pick("text","Dictate on computer")] : []),
      ...(!whyNoFiles(a.session(t.host,t.session),v) && !t.steer && !t.model ? [pick("file","Voice note")] : []),
    ];
  }
  function rows(prefix:string) {
    if (!target) return;
    if (!live()) { reset(); return; }
    const t=target, account=owner!, token=generation;
    const current=()=>token===generation && live();
    const items:UiAction[]=[];
    const line=(label:string)=>items.push({id:prefix+items.length,icon:"chat",kind:"line",label,act:()=>{}});
    const add=(id:string,label:string,act:()=>void|Promise<void>)=>items.push({id:prefix+id,label,icon:"chat",
      act:()=>{if (current() && !pending) return act();}});
    const finish=(message:string)=>{ reset(); o.refresh(); o.say(message); };
    if (pending) { line(note); return items; }
    add("discard","Discard",()=>finish("Discarded."));
    line((mode==="text" ? "Dictation" : "Voice note")+" · "+(a.session(t.host,t.session)?.title || "Thread")+" · "+view(t)!.host.name);
    if (text) {
      line(text.replace(/[^ \n]{12}(?=[^ \n])/gu, "$&\n"));
      if (text.length<=300) add("edit","Edit text",async()=>{
        const result=await o.edit(text);
        if (current() && result?.trim() && result.length<=300) { text=result.trim(); generation++; o.refresh(); }
      });
    } else if (file) {
      line("Audio · "+Math.ceil(file.size/1024)+" KB · temporary private attachment");
      add("listen","Play voice note",async()=>{
        stopPlayback();
        player=new Audio(URL.createObjectURL(file!));
        try { await player.play(); } catch { if(current()) o.say("Playback unavailable here."); }
      });
    } else {
      line(note);
      if (mode==="text") {
        mic.paint(false);
        if (!dictate.disabled && !dictate.hidden) add("mic",dictate.textContent!,()=>mic.press());
      } else {
        const recording=record.getAttribute("aria-pressed")==="true";
        if (!audio.busy() || recording) add("audio",recording ? "Stop recording" : "Record audio",async()=>{
          await audio.press();
          if(current()) o.refresh();
        });
      }
      return items;
    }
    const clip=file, words=text, steer=t.steer, model=t.model;
    if (slash(words)) { line("Edit the text to remove the leading slash before sending."); return items; }
    // Held (agents-hold.ts): what was said stays, here or in the draft, and nothing is uploaded.
    const wait=t.holding?.() ?? "";
    if (wait) line(wait);
    const send=async()=>{
      if (clip!==file || words!==text || steer!==t.steer || model!==t.model) return;
      const held=t.holds?.(clip ? "" : words);
      if (held?.kept) return finish(held.said);
      if (held) { o.say(held.said); o.refresh(); return; }
      pending=true; stopPlayback(); note=clip ? "Waiting for BitLogin…" : "Sending…"; o.refresh();
      let body=words;
      try {
        if (clip) {
          const refused=await mayShareFiles("File sharing needs BitLogin approval. Open the BitAgents panel to approve.");
          if (refused) {
            if (current()) { pending=false; o.refresh(); o.say(refused); }
            return;
          }
          if (!current()) return;
          const vault=await quietVault(account);
          if (!current()) return;
          if (!vault) throw Error();
          note="Uploading encrypted voice note…"; o.refresh();
          body=await upload(clip,t.host,t.session,vault,current);
        }
        if (!current()) return;
        const result=await t.conversation.send(body);
        if (current()) finish(result.said || (result.ok ? "Sent. Waiting for computer." : "Check delivery before retrying."));
      } catch { if(current()) finish("Delivery unconfirmed. Check the conversation before retrying."); }
    };
    add("send",clip ? "Share voice note via BitLogin" : steer ? "Steer with transcript" : "Queue transcript",send);
    if (wait) add("send-anyway",switchLabels.anyway,()=>{ t.anyway?.(); return send(); });
    return items;
  }
  return {choices,rows,active:()=>!!target};
}
