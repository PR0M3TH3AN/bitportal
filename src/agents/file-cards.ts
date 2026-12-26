import { mediaType, previewFile, WEEK } from "./attachments.js";
import type { AgentLine } from "../shared/agents.js";

import type { FileReceipt } from "../shared/agents-file-receipt.js";
import { filesLabel } from "../shared/agents-file-receipt.js";
export { fileLabel, fileReceipt, filesLabel } from "../shared/agents-file-receipt.js";

export function formatSize(bytes: number) {
  return bytes < 1024 ? bytes + " B" : bytes < 1024*1024 ? Math.ceil(bytes/1024) + " KB" : (bytes/1024/1024).toFixed(1) + " MB";
}

/** The files of one message: one as it always stood, several beside each other. */
export function previewFiles(box:HTMLElement, files:File[]) {
  if (files.length === 1) return previewFile(box,files[0]!,mediaType(files[0]!));
  const rows = document.createElement("ul");
  const free = files.map(file => {
    const row = document.createElement("li");
    rows.append(row);
    return previewFile(row,file,mediaType(file));
  });
  box.append(rows);
  return () => { for (const f of free) f(); rows.remove(); };
}

// A relay acknowledgement, an accepted send on the paired host, and the
// transcript containing this exact attachment are three different milestones.
export function progress(note: AgentLine | undefined, state: string) {
  if (note?.delivery === "failed") return "Delivery failed · check the computer’s message";
  if (note?.delivery === "unknown") return "Delivery uncertain · check before retrying";
  if (note?.delivery === "queued") return "Received by computer · queued";
  if (note?.delivery) return "Received by computer · awaiting thread confirmation";
  return state;
}

type Local = { files:File[]; key:string; expires:number; state:string; timer:ReturnType<typeof setTimeout> };
export function fileCards(redraw: () => void) {
  // This tab only. No attachment data or decryption keys in browser storage.
  const kept = new Map<string,Local>();
  function forget(id:string) {
    const item = kept.get(id);
    if (item) clearTimeout(item.timer);
    kept.delete(id);
  }
  return {
    clear() { for (const id of kept.keys()) forget(id); },
    remember(id:string, key:string, files:File[], expires:number) {
      if (kept.size >= 12) forget(kept.keys().next().value!);
      const item:Local = { key, files, expires, state:"Uploaded · sending to relay…",
        timer:setTimeout(()=>{forget(id); redraw();},Math.max(0,expires-Date.now())) };
      kept.set(id,item);
      return (ok:boolean) => {
        item.state = ok ? "Sent to relay · waiting for computer" : "Send unconfirmed · check before retrying";
        redraw();
      };
    },
    /** Whether this page still has the file itself. */
    has(id:string, key:string) {
      const entry = kept.get(id);
      return entry?.key === key && entry.expires>Date.now();
    },
    render(row:HTMLElement, key:string, id:string, receipt:FileReceipt|undefined, note:AgentLine|undefined, cleanup:Set<()=>void>, queued=false) {
      const entry = kept.get(id);
      const local = entry?.key === key && entry.expires>Date.now() ? entry : undefined;
      const expires = local?.expires ?? (receipt && Math.min(...receipt.files.map(f => f.expires)));
      const mimes = local ? local.files.map(mediaType) : receipt?.files.map(f => f.mime) ?? [];
      const label = filesLabel(mimes), one = mimes.length < 2;
      const box = document.createElement("section");
      box.className = "attachment file-card";
      box.setAttribute("aria-label",one ? label+" attachment" : label);
      const caption = document.createElement("strong");
      caption.textContent = local ? label + " · " + formatSize(local.files.reduce((n,f) => n + f.size,0)) :
        one ? label + " attachment" + (mimes[0] ? " · "+mimes[0] : "") : label;
      const state = document.createElement("span");
      state.setAttribute("role","status");
      state.textContent = queued ? "Queued" : receipt ? "In conversation" : progress(note,local?.state ?? "Awaiting computer confirmation");
      box.append(caption,state);
      if (expires) {
        const time = document.createElement("small");
        time.textContent = expires <= Date.now() ? "Expired" : "Expires " + new Date(expires).toLocaleString();
        box.append(time);
        if (expires>Date.now() && expires-Date.now()<=(WEEK+120)*1000) {
          const timer = setTimeout(()=>{time.textContent="Expired";},expires-Date.now());
          cleanup.add(()=>clearTimeout(timer));
        }
      }
      if (local) cleanup.add(previewFiles(box,local.files));
      row.append(box);
    }
  };
}
