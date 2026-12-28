import type { Agents } from "./agents.js";

// The runner owns unread state. The device remembers only opaque events it has already announced.
export function chatNotifications(agents:Agents, account:()=>string|null) {
  const open=new Map<string,Notification>();
  const announced=new Set<string>();
  let last="";
  return () => {
    const owner=account() ?? "";
    if (last!==owner) {
      for (const n of open.values()) n.close();
      open.clear();
      announced.clear();
      last=owner;
    }
    if (!owner || typeof Notification==="undefined" || Notification.permission!=="granted") return;
    const pending=new Set<string>();
    const storage="bitportal:announced:"+owner;
    try {
      const ids=JSON.parse(localStorage.getItem(storage) ?? "[]");
      if (Array.isArray(ids)) for (const id of ids) if (/^[0-9a-f]{32}$/.test(id)) announced.add(id);
    } catch { /* Still deduplicate in this tab. */ }
    for (const v of agents.computers()) {
      if (v.host.owner!==owner || !v.state) continue;
      for (const s of v.state.sessions) {
        const event=s.notice;
        if (!event) continue;
        pending.add(event.id);
        if (announced.has(event.id) || v.silent || v.trouble || !v.heardAt ||
            Math.abs(Date.now()-v.heardAt)>300_000) continue;
        try {
          const n=new Notification("BitAgents",{tag:"bitagents-"+event.id,
            body:event.kind==="asks" ? "A chat needs you." : "A turn finished."});
          open.set(event.id,n);
          announced.add(event.id);
          localStorage.setItem(storage,JSON.stringify([...announced].slice(-4000)));
        } catch { /* The in-app alert remains available on devices without browser notifications. */ }
      }
    }
    for (const [id,n] of open) if (!pending.has(id)) {n.close();open.delete(id);}
  };
}
