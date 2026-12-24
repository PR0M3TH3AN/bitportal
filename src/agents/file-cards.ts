import { mediaType, previewFile, WEEK } from "./attachments.js";
import type { AgentLine } from "../shared/agents.js";

import type { fileReceipt } from "../shared/agents-file-receipt.js";
import { fileLabel } from "../shared/agents-file-receipt.js";
export { fileLabel, fileReceipt } from "../shared/agents-file-receipt.js";

export function formatSize(bytes: number) {
  return bytes < 1024 ? bytes + " B" : bytes < 1024*1024 ? Math.ceil(bytes/1024) + " KB" : (bytes/1024/1024).toFixed(1) + " MB";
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

type Local = { file:File; key:string; expires:number; state:string; timer:ReturnType<typeof setTimeout> };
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
    remember(id:string, key:string, file:File, expires:number) {
      if (kept.size >= 12) forget(kept.keys().next().value!);
      const item:Local = { key, file, expires, state:"Uploaded · sending to relay…",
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
    render(row:HTMLElement, key:string, id:string, receipt:ReturnType<typeof fileReceipt>, note:AgentLine|undefined, cleanup:Set<()=>void>, queued=false) {
      const entry = kept.get(id);
      const local = entry?.key === key && entry.expires>Date.now() ? entry : undefined;
      const expires = local?.expires ?? receipt?.expires;
      const mime = local ? mediaType(local.file) : receipt?.mime ?? "";
      const label = fileLabel(mime);
      const box = document.createElement("section");
      box.className = "attachment file-card";
      box.setAttribute("aria-label",label+" attachment");
      const caption = document.createElement("strong");
      caption.textContent = local ? label + " · " + formatSize(local.file.size) : label + " attachment" + (mime ? " · "+mime : "");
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
      if (local) cleanup.add(previewFile(box,local.file,mime));
      row.append(box);
    }
  };
}
