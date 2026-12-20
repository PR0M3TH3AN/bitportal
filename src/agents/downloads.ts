import { isHex64 } from "@nswp/core";
import type { Agents, HostAnswer } from "../shared/agents.js";
import { decryptPart, hashOf } from "./attachments.js";

const chunk = 2_000_000 - 28;
const failure = "Couldn’t verify download. Refresh this thread and retry.";
type Ask = (payload:Record<string,unknown>)=>Promise<HostAnswer>;
type Offer = {id:string; name:string};

export function fileOffer(href:string): Offer | undefined {
  const match = /^agent-file:([a-f0-9]{32})\/([^/?#]{1,360})$/.exec(href);
  if (!match) return;
  try {
    const name = decodeURIComponent(match[2]);
    if (/^[a-z0-9][a-z0-9 _.-]{0,110}\.(?:pdf|zip|html?|png|jpe?g|webp|gif|mp3|wav|ogg|mp4|webm|m4a|txt|md|json|obj|svg|csv)$/i.test(name))
      return {id:match[1], name};
  } catch { /* malformed display name */ }
}

// The private, authenticated result binds every part to the same snapshot.
// Only opaque handles go back to the computer, never browser-supplied paths.
export async function receiveExport(session:string, offer:Offer, ask:Ask, paired:()=>boolean,
  active:()=>boolean, progress:(label:string)=>void, request=fetch) {
  const base = {session,id:offer.id};
  let ack:Record<string,unknown> | undefined;
  let bytes:Uint8Array<ArrayBuffer> | undefined;
  let transfer = "", digest = "";
  const current = () => paired() && active();
  try {
    for (let i=0; ;i++) {
      if (!current()) throw Error();
      const answer = await ask(ack ?? base);
      if (!answer.ok) throw Error(answer.why || "Computer didn’t answer. Refresh the thread and retry.");
      const f = answer.content.file;
      if (!f || typeof f!=="object" || !("transfer" in f) || typeof f.transfer!=="string" ||
          !/^[a-f0-9]{32}$/.test(f.transfer) || !("hash" in f) || !isHex64(f.hash) ||
          !("id" in f) || f.id!==offer.id || (i && f.transfer!==transfer)) throw Error();
      transfer = f.transfer;
      ack = {...base,transfer,ack:f.hash};
      if (!current() || !("size" in f) || typeof f.size!=="number" || !Number.isSafeInteger(f.size) ||
          f.size<1 || f.size>32_000_000 || !("total" in f) || f.total!==Math.ceil(f.size/chunk) ||
          !("part" in f) || f.part!==i || !("name" in f) || f.name!==offer.name ||
          !("key" in f) || !isHex64(f.key) || !("expires" in f) || typeof f.expires!=="number" ||
          !("sha256" in f) || !isHex64(f.sha256)) throw Error();
      if (!bytes) {
        digest = f.sha256;
        bytes = new Uint8Array(f.size);
      }
      if (f.size!==bytes.length || digest!==f.sha256) throw Error();
      progress("Receiving "+(i+1)+" of "+f.total);
      const size = Math.min(chunk,bytes.length-i*chunk)+28;
      const data = await decryptPart({hash:f.hash, key:f.key, expires:f.expires,size},current,request);
      bytes.set(new Uint8Array(data),i*chunk);
      if (i+1!==f.total) continue;
      progress("Verifying");
      if (await hashOf(bytes.buffer)!==digest || !current()) throw Error();
      const last = await ask(ack);
      if (!last.ok || last.content.done!==true || !current()) throw Error();
      ack = undefined;
      // Never give active content an executable type or insert it in this origin.
      return new File([bytes],offer.name,{type:"application/octet-stream"});
    }
  } catch (e) {
    if (ack && paired()) void ask({...ack,cancel:true}).catch(()=>{});
    throw Error(e instanceof Error && /^(Blossom upload allowance|Another download|File unavailable|This file exceeds|Computer didn’t answer)/.test(e.message) ? e.message : failure);
  } finally { bytes?.fill(0); }
}

export type FileAction = {label:string; retained:boolean; press():void};
export function exportActions(agents:Agents, owner:string, host:string, session:string,
  visible:()=>boolean, render:()=>void = ()=>{}) {
  const actions = new Map<string,FileAction>();
  // The page can roll out of the latest history window while a part is in flight.
  // Keep only user-started controls, scoped to this selection and owner.
  const retained = new Map<HTMLButtonElement,string>();
  const handles = new WeakMap<HTMLButtonElement,string>();
  const computer = () => agents.computers().find(v=>v.host.pubkey===host && v.host.owner===owner)?.host;
  const paired = () => !!computer() && !!agents.session(host,session);
  const ask:Ask = async payload => {
    const h = computer();
    if (!h) throw Error();
    return agents.ask(h,"download",payload,60000);
  };
  function action(offer:Offer, changed:()=>void, shown:()=>boolean) {
    const initial = "Download "+offer.name;
    let file:File | undefined, busy=false, cancelled=false;
    const update = (label:string) => { state.label=label; changed(); };
    const state:FileAction = {label:initial,retained:false,press(){
      if (!shown() || !paired()) return;
      if (busy) { cancelled=true; update("Cancelling…"); return; }
      if (file) {
        const save = document.createElement("a");
        save.href = URL.createObjectURL(file);
        save.download = offer.name;
        save.click();
        setTimeout(()=>URL.revokeObjectURL(save.href),30000);
        return;
      }
      busy=true;
      state.retained=true;
      cancelled=false;
      update("Requesting · Cancel");
      void receiveExport(session,offer,ask,paired,()=>shown() && !cancelled,
        progress=>update(progress+" · Cancel")).then(result=>{
          file=result;
          update("Save "+offer.name);
          setTimeout(()=>{file=undefined; state.retained=false; update(initial);},120000);
        }).catch(e=>{
          state.retained=false;
          update(cancelled ? initial : e.message+" · Retry "+offer.name);
        })
        .finally(()=>{busy=false;});
    }};
    return state;
  }
  return {
    button(href:string) {
      const offer=fileOffer(href);
      if (!offer) return;
      const button=document.createElement("button");
      button.type="button";
      button.className="agent-download";
      button.setAttribute("aria-live","polite");
      handles.set(button,href);
      const state=action(offer,()=>{
        button.textContent=state.label;
        if (state.retained) retained.set(button,href);
        else retained.delete(button);
      },()=>visible() && button.isConnected);
      button.textContent=state.label;
      button.onclick=state.press;
      return button;
    },
    restore(container:HTMLElement) {
      // Called synchronously after replacing rows. Move the original control so
      // its gesture, cancellation, expiry and verified bytes remain together.
      for (const [button,href] of retained) {
        if (container.contains(button)) continue;
        const replacement=Array.from(container.querySelectorAll<HTMLButtonElement>(".agent-download"))
          .find(b=>!retained.has(b) && handles.get(b)===href);
        if (replacement) replacement.replaceWith(button);
        else container.append(button);
      }
    },
    headset(text:string) {
      const found=new Map<string,FileAction>();
      // Active transfers take priority over new links in the twelve controller slots.
      for (const [href,state] of actions) {
        if (state.retained) found.set(fileOffer(href)!.id,state);
      }
      for (const m of text.matchAll(/\]\((agent-file:[^()\n]{1,410})\)/g)) {
        const offer=fileOffer(m[1]);
        if (!offer || found.has(offer.id)) continue;
        if (found.size>=12) break;
        const cached=actions.get(m[1]) ?? action(offer,render,visible);
        actions.set(m[1],cached);
        found.set(offer.id,cached);
        if (found.size===12) break;
      }
      return found;
    }
  };
}
