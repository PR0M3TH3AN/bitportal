import type { Controls, ConsolePanel, PanelKit, WorldButton, UiSectionView } from "nswp-sdk/ui";
import type { Agents } from "../shared/agents.js";
import { askingForAgentFiles, onSignedInChange, quietVault, signedOutHere, visitOnly } from "../shared/session.js";
import { projectAgents, type Target, type Region } from "./agents-surface.js";
import { keepDrafts, sameWords } from "../agents/drafts.js";
import { threads, WORDS_MOVED } from "../agents/threads.js";
import type { Follow } from "../agents/endings.js";

const width=1120, height=738, top=48;

type Options={
  agents:Agents; controls:Controls;
  account():string|null; allowed():boolean; visible():boolean;
  ask(o:{title:string;value:string;multiline:boolean;maxLength:number}):Promise<string|null>;
  capture():{text:string;label:string};
  follow?:Follow;
};

type Field={
  question:Parameters<Options["ask"]>[0];
  who:string|null;
  land?(was:string,text:string,cancel:boolean):void;
  finish?():void;
  accept(text:string):void;
};

/** The kit normally waits for the first answer before forwarding another
 * press. Keep that ordering for callers without a kit too. */
export function panelFields(fallback:Options["ask"], account:Options["account"]) {
  let pending:Promise<void>|undefined, active:AbortController|undefined;
  async function edit(kit:PanelKit|undefined, begin:()=>Field|undefined) {
    const field=begin();
    if (!field) return;
    const {question,who,land}=field;
    const stop=active=new AbortController();
    let was=question.value;
    function keep(text:string,cancel=false) {
      if (land && was!==text && account()===who) {
        land(was,text,cancel);
        was=text;
      }
    }
    try {
      if (kit?.ask) {
        const answer=await kit.ask({...question,until:stop.signal,...(land?{onText:keep}:{})});
        if (land) keep(answer?.text ?? question.value,answer===null);
        else if (answer?.by==="done" && !stop.signal.aborted && account()===who) field.accept(answer.text);
      } else {
        const answer=await fallback(question);
        if (answer===null) return;
        if (land) keep(answer);
        else if (account()===who) field.accept(answer);
      }
    } finally {
      active=undefined;
      field.finish?.();
    }
  }
  return {
    leave() { active?.abort(); },
    write(kit:PanelKit|undefined, begin:()=>Field|undefined) {
      active?.abort();
      const task=pending ? pending.then(()=>edit(kit,begin)) : edit(kit,begin);
      pending=task;
      return task.finally(()=>{if(pending===task) pending=undefined;});
    },
  };
}

export function writingRoom(record:Pick<HTMLElement,"scrollTop"|"scrollHeight">, groups:Pick<HTMLElement,"scrollTop">,
  resize:(available:number|null)=>void) {
  let saved:{record:number;groups:number}|undefined;
  return (available:number|null)=>{
    if (available!==null) saved??={record:record.scrollTop,groups:groups.scrollTop};
    resize(available);
    if (available!==null) record.scrollTop=record.scrollHeight;
    else if (saved) {
      record.scrollTop=saved.record;
      groups.scrollTop=saved.groups;
      saved=undefined;
    }
  };
}

/** A single local menu texture. Keep the normal browser layout engine and the
 * same chat controller, even if the headset's mirror window is phone-sized. */
export function agentsPanel(o:Options) {
  const host=document.createElement("div");
  host.setAttribute("aria-hidden","true");
  const shadow=host.attachShadow({mode:"closed"});
  const css=new CSSStyleSheet();
  css.replaceSync(`
    :host {position:fixed; left:-20000px; top:0; width:${width}px; height:${height-top}px;
      --glass:10,18,26; --ink:234,245,250; --accent:66,238,173;
      font:18px/1.4 system-ui,sans-serif; color:rgb(var(--ink)); pointer-events:none}
    #threads {zoom:1;grid-template-columns:294px minmax(0,1fr)}
    #threads:not(.expanded) #chat {display:grid}
    #threads.expanded {grid-template-columns:minmax(0,1fr)}
    #threads #chat footer {max-height:330px}
    #threads #chat header div {flex:1}
    #threads #chat header button {flex:none}
    #threads .glyph {width:15px;height:24px;background:var(--lit);border-radius:8px 8px 0 0}
    #threads #groups button:first-child {text-align:left}
    #threads #groups .entry {border-left:3px solid transparent}
    #threads #groups .entry:has([aria-current=true]) {border-left-color:var(--lit)}
    #threads #chat header {background:#0d171f}
    #threads #chat header button[aria-pressed=true] {color:var(--lit)}
    #threads #chat form {border-radius:12px;background:#101e29}
    #threads #send:not(:disabled) {background:var(--lit);color:rgb(var(--glass))}
    #threads :is(#groups,#record,#chat footer,dialog) {scrollbar-width:none}
    /* A row of its own, not over the messages: a press there would find theirs beneath it. */
    #threads #chat {grid-template-rows:auto auto minmax(0,1fr) auto auto}
    #threads #chat #new-messages {grid-row:4;width:60px;height:60px;margin:6px 0;box-shadow:none}
    #threads #chat footer {grid-row:5}
    #threads dialog[open] {position:fixed;left:-20000px;top:0;margin:0;max-height:650px!important;
      width:700px!important;max-width:1040px;overflow:auto}
    /* New thread as wide as the panel. With "Change" open its choices stand three or four in a row under the message. */
    #threads #new-thread-dialog[open] {margin:0;width:1000px!important;max-height:680px!important;padding:16px 20px}
    #threads #new-thread-dialog .new-thread-fields:not([hidden]) {display:flex;flex-wrap:wrap}
    #threads #new-thread-dialog .new-thread-fields > label {flex:1 1 200px}
    #threads #new-thread-dialog .new-thread-fields > .new-thread-from {flex:1 0 100%}
    #threads #new-thread-dialog #new-thread-prompt {height:88px}
    #threads #new-thread-dialog:has(> .new-thread-fields[hidden]) #new-thread-prompt {height:200px}
    #threads #new-thread-dialog .new-thread-actions {flex-wrap:nowrap;gap:20px;bottom:-17px;margin-bottom:-16px;padding-bottom:22px} /* whatever the mirror window's width */
    #threads #new-thread-dialog .new-thread-status {flex:1 1 0;order:1}
    #threads #new-thread-dialog .new-thread-actions > .new-thread-refresh {flex:none;order:1}
    #threads #new-thread-dialog .new-thread-start {flex:0 1 auto;order:2;max-width:45%}
    :host([writing]) #threads #chat > :is(header,#activity,#new-messages,footer) {display:none!important}
    :host([writing]) #threads #chat {grid-template-rows:minmax(0,1fr)}
    :host([writing]) #threads #record {grid-row:1}
    :host([writing]) #threads dialog[open], :host([writing]) #threads #new-thread-dialog[open] {max-height:var(--room)!important}
    dialog::backdrop {background:transparent}
    #threads #xr-options button {display:block;width:100%;text-align:left}
    #xr-settings {height:100%;overflow:auto;padding:20px 150px}
    #xr-settings button {display:block;width:100%;text-align:left;background:#112332;
      padding:14px;border:0;border-bottom:1px solid #31505e;color:#e9f6ff}
    #threads * {transition:none!important;animation:none!important}
  `);
  shadow.adoptedStyleSheets=[css];
  const template=document.querySelector<HTMLTemplateElement>("#agent-workspace")!;
  // Its two style sheets, each in its own place, as the second draws over the first. One that doesn't come is asked for
  // again ten seconds later while the panel is open, or when it next is.
  const styles=["/agents.css","/agents-menu.css"].map(href=>({href,link:document.createElement("link"),here:false}));
  shadow.append(...styles.map(s=>s.link));
  const askForStyles=()=>Promise.all(styles.filter(s=>!s.here).map(s=>new Promise<void>(done=>{
    const link=document.createElement("link");
    link.rel="stylesheet"; link.href=s.href;
    link.onload=()=>{s.here=true;done();}; link.onerror=()=>done();
    s.link.replaceWith(link);
    s.link=link;
  })));
  const settings=document.createElement("div");
  settings.id="xr-settings";
  shadow.append(template.content.cloneNode(true),settings);
  document.body.append(host);
  const panel=shadow.getElementById("threads")!;
  const choices=document.createElement("dialog");
  choices.id="xr-options";
  panel.append(choices);
  const status=document.createElement("small");
  shadow.getElementById("computers")!.append(status);
  const bitmap=document.createElement("canvas");
  bitmap.width=width; bitmap.height=height;
  const g=bitmap.getContext("2d")!;
  const ids=new WeakMap<HTMLElement,string>();
  let index=0, revision=0, epoch=0, dirty=true, refresh=true, ready=false, failed=false;
  let mounted=false, owner:string|null=null, managing=false, selection:unknown, previous="";
  let targets:Target[]=[], regions:Region[]=[];
  const invalidate=()=>{ dirty=true; };
  const update=()=>{ refresh=true; };
  const render=threads(o.agents,()=>{
    managing=true;
    o.controls.run("agents-computers");
    update();
  },shadow,{capture:o.capture,selection:value=>{selection=value;}},o.follow?.sent);
  // The words not sent are the same as on the Agents page and in the menu over a world: leaving the room loses none.
  const words=sameWords({render,drafts:keepDrafts({vault:quietVault,mayKeep:who=>!visitOnly(who)}),
    signedOut:signedOutHere,came:update,openToo:()=>false});
  shadow.addEventListener("input",()=>words.wrote());
  shadow.addEventListener(WORDS_MOVED,()=>void words.save());
  o.follow?.watch((host,session)=>mounted && render.watching(host,session));
  let asking=false, askAt=0;
  async function style() {
    asking=true;
    await askForStyles();
    asking=false;
    ready=styles.every(s=>s.here);
    failed=!ready;
    askAt=performance.now()+10_000;
    update();
  }
  void style();
  new MutationObserver(invalidate).observe(shadow,{childList:true,subtree:true,attributes:true,characterData:true});
  for (const name of ["input","scroll","load","toggle"]) shadow.addEventListener(name,invalidate,true);
  o.agents.onChange(update);
  function identify(el:HTMLElement) {
    let id=ids.get(el);
    if (!id) { id="local:"+ ++index; ids.set(el,id); }
    return id;
  }
  function account() {
    const me=o.account();
    return me && (o.allowed() || (mounted && me===owner && askingForAgentFiles())) &&
      o.agents.computers().some(c=>c.host.owner===me) ? me : null;
  }
  const fields=panelFields(o.ask,o.account);
  let available=height;
  const room=writingRoom(shadow.getElementById("record")!,shadow.getElementById("groups")!,h=>{
    available=h ?? height;
    host.toggleAttribute("writing",h!==null);
    host.style.height=(available-top)+"px";
    host.style.setProperty("--room",host.style.height);
    invalidate();
  });
  function hide() {
    if (!mounted && owner===account()) return;
    fields.leave();
    if (available!==height) room(null);
    const next=account(), same=owner===next;
    mounted=false; epoch++; managing=false; owner=next;
    painted=-1;
    // Clear the pixels now. Keep the original selection until the last audio chunk is staged.
    const at=epoch;
    const finish=()=>{ if (!mounted && epoch===at) words.draw(owner,false); };
    if (!same || !document.hidden || !render.afterLeave(finish)) finish();
    targets=[];regions=[];settings.replaceChildren();previous="";
    g.clearRect(0,0,width,height);
    refresh=dirty=true;
  }
  function tick() {
    if (!o.visible()) {
      if (mounted || refresh) { hide(); refresh=false; }
      return;
    }
    if (!ready && !asking && performance.now()>=askAt) void style();
    if (!mounted || refresh) {
      const me=account();
      if (me!==owner) { hide(); owner=me; }
      mounted=true; refresh=false;
      settings.hidden=!!owner && !managing;
      shadow.getElementById("visit-badge")!.hidden=!owner || !visitOnly(owner);
      words.draw(owner,settings.hidden && ready);
      dirty=true;
    }
    if (dirty) {
      revision++;
      dirty=false;
      o.controls.letters.touch();
    }
  }
  onSignedInChange(()=>{
    if (owner!==account()) hide();
    update();
  });
  document.addEventListener("visibilitychange",()=>{if(document.hidden) hide();});
  function computerRows(section:UiSectionView) {
    const key=JSON.stringify([section.note,section.items]);
    if (key===previous) return;
    previous=key;
    settings.replaceChildren();
    const title=document.createElement("h2");
    title.textContent=section.note || "Computers";
    settings.append(title);
    for (const item of section.items) {
      const row=document.createElement(item.kind==="line"?"p":"button");
      row.textContent=[item.label,item.detail].filter(Boolean).join(" · ");
      row.onclick=()=>{
        if (item.id==="agents-threads") managing=false;
        o.controls.run(item.id);
        update();
      };
      settings.append(row);
    }
  }
  function options(el:HTMLSelectElement) {
    // Within a dialog the picker must also be inside its active modal subtree.
    (el.closest("dialog") ?? panel).append(choices);
    choices.replaceChildren();
    for (const option of el.options) {
      const button=document.createElement("button");
      button.textContent=option.text; button.disabled=option.disabled;
      button.setAttribute("aria-pressed",String(option.selected));
      button.onclick=()=>{
        choices.close();
        if (!option.isConnected || option.disabled || el.disabled) return;
        el.value=option.value;
        el.dispatchEvent(new Event("change",{bubbles:true}));
      };
      choices.append(button);
    }
    const cancel=document.createElement("button");
    cancel.textContent="Cancel"; cancel.onclick=()=>choices.close();
    choices.append(cancel);
    choices.showModal();
  }
  function press(id:string,kit?:PanelKit) {
    const target=targets.find(t=>t.box.id===id)?.element;
    if (!target || !mounted || !o.visible() || owner!==account() || !target.isConnected ||
      target.matches(":disabled") || !target.getClientRects().length) return;
    const dialog=choices.open ? choices : shadow.querySelector("dialog[open]");
    if (dialog && !dialog.contains(target)) return;
    const el=render.wristField(target);
    if (el instanceof HTMLSelectElement) return options(el);
    if ((el instanceof HTMLInputElement && !["checkbox","radio","file","submit","button"].includes(el.type))
      || el instanceof HTMLTextAreaElement) {
      const at=epoch, selected=selection, who=owner;
      const current=()=>at===epoch && selected===selection && o.visible() && who===account() &&
        el.isConnected && el.getClientRects().length && !el.matches(":disabled") && !el.readOnly;
      return fields.write(kit,()=>{
        if (!current()) return;
        const box=render.boxOf(el), value=el.value;
        const title=el.id==="draft" ? "Message · "+shadow.getElementById("title")!.textContent :
          el.getAttribute("aria-label") || el.placeholder || "Type";
        let changed=false;
        return {
          who,question:{title,value,multiline:el instanceof HTMLTextAreaElement,maxLength:el.maxLength>0?el.maxLength:4000},
          // Only messages have a destination independent of the current view.
          land:box && who ? (was,text,cancel)=>{
            if (render.land(who,box,was,text,cancel)) {
              changed=true;
              words.wrote();
              invalidate();
            }
          }:undefined,
          finish(){
            if (box) render.finished(box);
            if (changed && o.account()===who) void words.save();
          },
          accept(text){
            if (!current() || el.value!==value) return;
            el.value=text;
            for (const name of ["input","change"]) el.dispatchEvent(new Event(name,{bubbles:true}));
            invalidate();
          },
        };
      });
    } else el.click();
    invalidate();
  }
  let painted=-1, palette="";
  function applyPalette() {
    const {accent,ink,glass}=o.controls.theme;
    const key=accent+ink+glass;
    if (key===palette) return;
    palette=key;
    for (const [name,hex] of Object.entries({accent,ink,glass})) {
      const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
      host.style.setProperty("--"+name,rgb.join(","));
    }
    painted=-1;
  }
  const sheet:ConsolePanel={
    width,height,get key(){return "agents/"+revision;},
    room,
    press(id,kit){o.follow?.used(); void press(id,kit);},
    scroll(x,y,delta) {
      if (!mounted || !o.visible()) return;
      const area=regions.slice().reverse().find(({box:b})=>x>=b.x && x<b.x+b.w && y>=b.y && y<b.y+b.h);
      if (area) {
        area.element.scrollTop+=delta;
        // While a headset shows the world this page draws no frames, and a scroll is only told with one.
        area.element.dispatchEvent(new Event("scroll"));
        invalidate();
      }
    },
    draw(out,section,hot) {
      applyPalette();
      if (mounted && !settings.hidden) computerRows(section);
      if (painted!==revision || dirty) {
        painted=revision;
        g.fillStyle=o.controls.theme.glass;g.fillRect(0,0,width,height);
        g.fillStyle="#0e2029";g.fillRect(0,0,width,top);
        g.font="600 18px system-ui";g.fillStyle=o.controls.theme.accent;
        g.fillText("‹  Menu",18,31);g.fillText("Close  ×",width-94,31);
        targets=[];regions=[];
        const dialog=choices.open ? choices : shadow.querySelector<HTMLDialogElement>("dialog[open]");
        const root=dialog ?? (settings.hidden?panel:settings);
        if (!mounted || !ready || root.hidden) {
          g.fillText(failed?"BitAgents didn't load. Trying again…":"Opening BitAgents…",38,130);
        } else {
          const b=root.getBoundingClientRect();
          const bounds=dialog ? {x:(width-b.width)/2,y:(available+top-b.height)/2,w:b.width,h:b.height}
            : {x:0,y:top,w:width,h:available-top};
          ({targets,regions}=projectAgents(g,root,bounds,identify));
        }
      }
      const fixed:WorldButton[]=[{id:"tab:travel",label:"Menu",careful:false,x:2,y:1,w:110,h:46},
        {id:"close",label:"Close",careful:false,x:width-110,y:1,w:108,h:46},...targets.map(t=>t.box)];
      out.drawImage(bitmap,0,0);
      const hover=fixed.find(b=>b.id===hot && !b.off);
      if (hover) {
        out.fillStyle="rgba(66,238,173,.13)";
        out.strokeStyle=o.controls.theme.accent;out.lineWidth=2;
        out.beginPath();out.roundRect(hover.x+1,hover.y+1,hover.w-2,hover.h-2,6);out.fill();out.stroke();
      }
      return {fixed,rows:[],viewport:{y:top,h:available-top},content:available-top};
    },
  };
  return {sheet,tick,hide};
}
