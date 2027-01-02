import type { Agents } from "../shared/agents.js";
import { readRoster } from "../shared/agent-roster.js";

// A single choice for every computer on the signed roster. No implicit grants
// to agents that can already take work from the board.
export function sessionAccess(agents:Agents, owner:()=>string|null, dialog:HTMLDialogElement) {
  const root=document.createElement("section");
  const label=document.createElement("h3");
  label.textContent="Trusted agents";
  const description=document.createElement("p");
  description.textContent="Trust all sessions using the selected agent identity to start chats in enabled projects on your computers, read replies, send follow-ups and stop those chats. It can edit its own working copies within each computer’s limits. You still answer approval requests.";
  const check=document.createElement("button");
  check.type="button";
  check.textContent="Check session access";
  const rows=document.createElement("div");
  rows.setAttribute("role","status");
  root.append(label,description,check,rows);
  let version=0;
  check.onclick=async()=>{
    const me=owner(), id=++version;
    if (!me) return;
    const current=()=>owner()===me && id===version && root.isConnected && dialog.open;
    rows.textContent="Checking your computers…";
    try {
      const event=await readRoster(me);
      if (!current()) return;
      const people=event?.tags.filter(t=>t[0]==="p" && t[2]==="agent") ?? [];
      const computers=event?.tags.filter(t=>t[0]==="p" && t[2]==="runner") ?? [];
      if (!people.length || !computers.length) { rows.textContent="Choose your agents and computers on the roster first."; return; }
      const paired=agents.computers();
      const targets=computers.map(t=>paired.find(v=>v.host.pubkey===t[1])?.host);
      const choose=document.createElement("select");
      choose.setAttribute("aria-label","Agent for session access");
      for (const t of people) choose.add(new Option((t[3]||"Agent")+" · "+t[1].slice(0,12),t[1]));
      const status=document.createElement("p"), actions=document.createElement("div");
      rows.replaceChildren(choose,status,actions);
      let revision=0;
      const refresh=async()=>{
        const agent=choose.value, n=++revision;
        const valid=()=>current() && revision===n;
        actions.replaceChildren();
        status.textContent="Checking access…";
        const result=await Promise.all(targets.map(async host=>{
          if (!host) return;
          try {
            const r=await agents.ask(host,"session-access",{op:"check",agent});
            if (r.ok && typeof r.content.revision==="string" && typeof r.content.enabled==="boolean")
              return {host,revision:r.content.revision,enabled:r.content.enabled};
          } catch { /* shown as unconfirmed */ }
        }));
        if (!valid()) return;
        const names=listNames(result.map((v,i)=>[targets[i]?.name ?? "Unpaired computer",v?.enabled]));
        status.textContent=names;
        for (const enabled of [true,false]) {
          const changes = result.filter(v=>v && v.enabled!==enabled);
          if (!changes.length) continue;
          const b=document.createElement("button");
          b.type="button";
          b.textContent=enabled?"Trust on responding computers":"Remove access on responding computers";
          b.title=changes.map(v=>v?.host.name).join(", ");
          b.onclick=async()=>{
            if (!valid()) return;
            choose.disabled=true;
            actions.replaceChildren();
            status.textContent="Waiting for your computers…";
            try {
              const latest=await readRoster(me);
              if (!valid()) return;
              if (!event || latest?.id!==event.id) { status.textContent="Roster changed. Check access again."; return; }
              await Promise.allSettled(changes.map(v=>v && agents.ask(v.host,"session-access",
                {op:enabled?"allow":"remove",agent,revision:v.revision,roster:event.id},20000)));
              if (valid()) await refresh();
            } catch { if (valid()) status.textContent="Could not confirm access. Check again."; }
            finally { choose.disabled=false; }
          };
          actions.append(b);
        }
      };
      choose.onchange=()=>void refresh();
      await refresh();
    } catch { if (current()) rows.textContent="Could not check your roster. Try again."; }
  };
  return root;
}

export function listNames(rows:[string,boolean|undefined][]) {
  return rows.map(([name,value])=>name+" · "+(value===true?"trusted":value===false?"off":"unconfirmed, check again when online")).join(" / ");
}
