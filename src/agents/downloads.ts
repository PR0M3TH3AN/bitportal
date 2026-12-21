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

// Only verified raster exports get an image surface. HTML and SVG stay
// download-only, including when the sender gives them an image extension.
export function rasterType(name:string, bytes:Uint8Array) {
  const starts = (...prefix:number[]) => prefix.every((b,i)=>bytes[i]===b);
  if (/\.png$/i.test(name) && starts(137,80,78,71,13,10,26,10)) return "image/png";
  if (/\.jpe?g$/i.test(name) && starts(255,216,255)) return "image/jpeg";
  if (/\.gif$/i.test(name) && starts(71,73,70,56) && (bytes[4]===55 || bytes[4]===57) && bytes[5]===97) return "image/gif";
  if (/\.webp$/i.test(name) && starts(82,73,70,70) && String.fromCharCode(...bytes.slice(8,12))==="WEBP") return "image/webp";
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
  const cleanups = new Set<()=>void>();
  function action(offer:Offer, changed:()=>void, shown:()=>boolean, preview?:(file?:File)=>void) {
    const initial = (preview ? "Preview " : "Download ")+offer.name;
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
          if (!shown() || !paired() || cancelled) throw Error(failure);
          file=result;
          preview?.(file);
          update("Save "+offer.name);
          const forget = () => {
            clearTimeout(timer);
            cleanups.delete(forget);
            file=undefined;
            preview?.();
            state.retained=false;
            update(initial);
          };
          const timer=setTimeout(forget,120000);
          cleanups.add(forget);
        }).catch(e=>{
          state.retained=false;
          update(cancelled ? initial : e.message+" · Retry "+offer.name);
        })
        .finally(()=>{busy=false;});
    }};
    return state;
  }
  return {
    clear() {
      for (const forget of cleanups) forget();
      retained.clear();
    },
    button(href:string) {
      const offer=fileOffer(href);
      if (!offer) return;
      const button=document.createElement("button");
      button.type="button";
      button.className="agent-download";
      button.setAttribute("aria-live","polite");
      const raster = /\.(?:png|jpe?g|webp|gif)$/i.test(offer.name);
      const box = document.createElement("span");
      box.className = "agent-export";
      if (raster) box.append(button);
      const shown = () => visible() && button.isConnected;
      let url:string|undefined;
      let current:File|undefined;
      const preview = (file?:File) => {
        current=file;
        if (url) URL.revokeObjectURL(url);
        url=undefined;
        box.replaceChildren(button);
        if (!file) return;
        const valid = () => file===current && paired() && shown();
        const unavailable = () => {
          if (valid()) box.append(" Preview unavailable.");
        };
        void file.slice(0,12).arrayBuffer().then(header=>{
          if (!valid()) return;
          const mime=rasterType(offer.name,new Uint8Array(header));
          if (!mime) return unavailable();
          const image = document.createElement("img");
          image.alt = offer.name;
          image.decoding = "async";
          image.src = url = URL.createObjectURL(file.slice(0,file.size,mime));
          const frame = document.createElement("span");
          frame.className = "agent-picture";
          const zoom = document.createElement("button");
          zoom.type = "button";
          const size = (large:boolean) => {
            zoom.setAttribute("aria-label",(large ? "Fit to chat " : "Enlarge ")+offer.name);
            zoom.setAttribute("aria-pressed",String(large));
          };
          size(false);
          zoom.onclick = () => {
            if (valid()) size(zoom.getAttribute("aria-pressed")!=="true");
          };
          zoom.append(image);
          frame.append(zoom);
          image.onerror = () => { frame.remove(); unavailable(); };
          box.prepend(frame);
        }).catch(unavailable);
      };
      handles.set(button,href);
      const state=action(offer,()=>{
        button.textContent=state.label;
        if (state.retained) retained.set(button,href);
        else retained.delete(button);
      },shown,raster ? preview : undefined);
      button.textContent=state.label;
      button.onclick=state.press;
      return raster ? box : button;
    },
    restore(container:HTMLElement) {
      // Called synchronously after replacing rows. Move the original control so
      // its gesture, cancellation, expiry and verified bytes remain together.
      for (const [button,href] of retained) {
        if (container.contains(button)) continue;
        const replacement=Array.from(container.querySelectorAll<HTMLButtonElement>(".agent-download"))
          .find(b=>!retained.has(b) && handles.get(b)===href);
        const control=(b:HTMLButtonElement) => b.closest(".agent-export") ?? b;
        if (replacement) control(replacement).replaceWith(control(button));
        else container.append(control(button));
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
