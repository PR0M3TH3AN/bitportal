import { kindWords, stateWords, type AgentSession, type ThreadDetail } from "./agents-format.js";
import { activeSteer } from "./agent-delivery.js";
import { allowance } from "./agent-usage.js";

// These are panel actions. A CLI's interactive commands are not a capability
// of a queued text message. Never convert an unknown action to a prompt.
export interface CommandContext {
  session: AgentSession;
  detail: ThreadDetail;
  model?: string;
  steering?: string;
  writable: boolean;
  attachment?: boolean;
  earlier: boolean;
  refreshUsage?: () => void;
  refresh(): void;
  previous(): void;
  delivery(turn: string): void;
  select(model: string): void;
}
export interface Command { name: string; description: string; run(): string }
export interface Commands { title: string; items: Command[] }

export function commands(c: CommandContext): Commands {
  const { session:s, detail:d } = c;
  const provider = s.kind==="claude" && s.where==="app" ? "Claude Desktop" :
    s.kind==="codex" && s.where==="desktop" ? "Codex Desktop" : kindWords(s.kind);
  const title = provider + " · " + (d.model || "Model not reported") +
    (c.model ? " · Next message " + c.model : "");
  const items: Command[] = [];
  const add = (name:string, description:string, run:Command["run"]) => items.push({name,description,run});
  const usage = allowance(d.usage).text;
  add("/status", "Thread, model and delivery", () => [title,stateWords(s.state),
    !c.writable ? "Read only" : c.steering ? "Steer" : "Queue",usage].join(" · "));
  add("/model", d.model || "Check the session model", () => title +
    (c.writable && d.models?.length ? " · Choose with /model followed by a name." : " · Change models on your computer."));
  if (c.writable && !c.steering) {
    for (const model of new Set(d.models)) {
      add("/model " + model, "Use for the next message", () => {
        c.select(model);
        return "Next message uses " + model + ". Your provider’s rates may differ.";
      });
    }
    if (c.model) add("/model --reset", "Use the session model again", () => {
      c.select("");
      return "Using the session model.";
    });
  }
  if (d.usage || (s.kind==="codex" && c.refreshUsage)) add("/usage", "Subscription limits and reset times", () => usage);
  if (s.kind === "codex" && c.refreshUsage) add("/usage refresh", "Check Codex usage on the computer", () => {
    c.refreshUsage!();
    return "Checking Codex usage…";
  });
  if (c.writable) {
    add("/queue","Wait for the current turn to finish", () => {
      c.delivery("");
      return "Queue selected for your next message.";
    });
    const turn = activeSteer(s,d.steerTurn);
    if (turn && !c.model && !c.attachment) add("/steer","Guide the active Codex turn", () => {
      c.delivery(turn);
      return "Steer selected for the current turn.";
    });
  }
  if (c.earlier) add("/earlier","Load older messages", () => { c.previous(); return "Loading earlier messages…"; });
  add("/refresh","Sync this conversation", () => { c.refresh(); return "Syncing this conversation…"; });
  add("/help","List commands for this thread", () => title + " · " + items.map(i=>i.name).join("  "));
  return { title, items };
}

// Leave filesystem paths and slashes in ordinary prose alone.
export function slash(text:string) {
  const query = text.trim();
  return /^\/(?:[\w.:-]+)?(?:\s|$)/.test(query) ? query : "";
}

export function runCommand(menu:Commands, query:string) {
  const name = query.trim();
  const item = menu.items.find(i=>i.name===(name==="/" ? "/help" : name));
  return item ? {ok:true,said:item.run()} :
    {ok:false,said:"Command unavailable here. Type / for available commands. Nothing sent."};
}

// Shared by the Agents site and BitPortal's flat menu. Re-resolve against the
// live thread on activation. Never keep a callback for a previous conversation.
export function commandPicker(draft: HTMLTextAreaElement, get:()=>Commands | undefined,
  choose:(name:string)=>void) {
  const panel = document.createElement("section");
  panel.className = "agent-commands";
  panel.setAttribute("aria-label","Available commands");
  panel.hidden = true;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "agent-slash";
  toggle.title = "Commands";
  toggle.setAttribute("aria-label","Commands");
  toggle.textContent = "/";
  let opened = false, dismissed = false, previous = "";
  toggle.setAttribute("aria-expanded","false");
  function draw() {
    const query = slash(draft.value);
    const menu = !dismissed && (opened || query) ? get() : undefined;
    panel.hidden = !menu;
    toggle.setAttribute("aria-expanded",String(!!menu));
    if (!menu) { if (previous) panel.replaceChildren(); previous=""; return; }
    const matches = menu.items.filter(i=>i.name.startsWith(query));
    const signature = JSON.stringify([menu.title,matches]);
    if (signature===previous) return;
    previous=signature;
    const heading = document.createElement("small");
    heading.textContent = menu.title + (matches.length ? "" : " · No match. Nothing will be sent.");
    panel.replaceChildren(heading);
    for (const item of matches) {
      const b = document.createElement("button");
      b.type="button";
      const name=document.createElement("b");
      name.textContent=item.name;
      b.append(name,document.createTextNode(item.description));
      b.onclick=()=>{ if (panel.contains(b)) choose(item.name); };
      panel.append(b);
    }
    panel.scrollTop=0;
  }
  function reset() { opened=dismissed=false; previous=""; panel.hidden=true; panel.replaceChildren(); toggle.setAttribute("aria-expanded","false"); }
  toggle.onclick=()=>{ opened=!!panel.hidden; dismissed=!opened; draw(); if(opened) panel.scrollIntoView({block:"nearest"}); };
  draft.addEventListener("input",()=>{ opened=dismissed=false; draw(); });
  draft.addEventListener("keydown",e=>{
    if (!panel.hidden && e.key==="Escape") { e.preventDefault(); e.stopImmediatePropagation(); dismissed=true; draw(); }
    if (!panel.hidden && e.key==="ArrowDown" && panel.querySelector("button")) {
      e.preventDefault(); panel.querySelector("button")!.focus();
    }
  });
  panel.onkeydown=e=>{
    if (e.key==="Escape") { e.preventDefault(); e.stopPropagation(); dismissed=true; draw(); draft.focus(); }
    if (e.key==="ArrowDown" || e.key==="ArrowUp") {
      e.preventDefault();
      const b=e.target as HTMLButtonElement;
      const next=e.key==="ArrowDown" ? b.nextElementSibling : b.previousElementSibling;
      (next instanceof HTMLButtonElement ? next : draft).focus();
    }
  };
  return {panel,toggle,draw,reset};
}
