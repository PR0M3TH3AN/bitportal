import {validAnswers, type AgentInteraction} from "./agents-format.js";
import type {HostAnswer} from "./agents.js";

type Submit = (id:string, answers:(string|number)[]|null)=>Promise<HostAnswer>;

// Also used inside the in-world menu's shadow tree. No links, markdown or
// request-provided markup, even for something that looks like a command.
export function interactionPanel() {
  const element=document.createElement("section");
  element.hidden=true;
  element.className="agent-interaction";
  element.setAttribute("aria-label","Waiting for you");
  const root=element.attachShadow({mode:"open"});
  const style=new CSSStyleSheet();
  style.replaceSync(`
    :host {display:block;box-sizing:border-box;min-width:0;max-height:44dvh;overflow:auto;
      overscroll-behavior:contain;border:1px solid #426555;border-radius:14px;
      background:#101a24;color:#e9f3f2;font:inherit;text-align:left}
    :host([hidden]){display:none}
    main {padding:14px;overflow-wrap:anywhere}
    strong {display:block;color:#3df2a0;font-size:.9em}
    h3,p {margin:6px 0 10px;font-size:1em;white-space:pre-wrap;unicode-bidi:isolate}
    fieldset {margin:0;padding:0;min-width:0;border:0}
    button,textarea {box-sizing:border-box;font:inherit;color:inherit;min-height:44px;
      border:1px solid #394e5d;border-radius:9px;padding:9px 12px;background:#172530}
    fieldset button,textarea {display:block;width:100%;text-align:left;white-space:pre-wrap;
      overflow-wrap:anywhere;margin:5px 0}
    button {cursor:pointer}
    button[aria-pressed=true],button:hover:enabled {border-color:#3df2a0;background:#14352f}
    button:disabled{opacity:.52;cursor:default}
    :focus-visible{outline:2px solid #3df2a0;outline-offset:1px}
    footer{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:10px;flex-wrap:wrap}
    footer button:last-child {background:#3df2a0;color:#021a10;font-weight:600}
    small{margin-right:auto;color:#a6b7c2}
    fieldset small {display:block;margin:0 0 10px}
    .permission p {font: .94em/1.45 "Ubuntu Sans Mono V",monospace}
  `);
  root.adoptedStyleSheets=[style];
  let last="", generation=0, timer:ReturnType<typeof setTimeout>|undefined;
  function clear(){
    generation++;
    clearTimeout(timer);
    last="";
    root.replaceChildren();
    element.hidden=true;
  }
  function update(request:AgentInteraction|undefined, submit:Submit){
    if (!request || request.expires*1000<=Date.now()) return clear();
    const signature=JSON.stringify(request);
    if (signature===last) return;
    clear();
    last=signature;
    element.hidden=false;
    const current=generation;
    const valid=()=>current===generation && element.isConnected && !element.hidden &&
      !document.hidden && request.expires*1000>Date.now();
    timer=setTimeout(clear,request.expires*1000-Date.now());
    const answers:(string|number)[]=Array(request.questions.length).fill("");
    const main=document.createElement("main");
    main.className=request.kind;
    const heading=document.createElement("strong");
    heading.textContent=request.kind==="permission" ? "Permission required" : "Waiting for your answer";
    const title=document.createElement("h3");
    title.textContent=request.title;
    const footer=document.createElement("footer");
    const notice=document.createElement("small");
    notice.setAttribute("role","status");
    notice.textContent="Until "+new Date(request.expires*1000).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
    footer.append(notice);
    const send=document.createElement("button");
    send.type="button";
    send.disabled=true;
    send.textContent=request.kind==="permission" ? "Confirm decision" : "Send answer";
    let busy=false;
    const respond=async (values:(string|number)[]|null)=>{
      if (busy || !valid() || !validAnswers(request,values)) return;
      busy=true;
      main.querySelectorAll("button,textarea").forEach(b=>b.setAttribute("disabled",""));
      notice.textContent="Waiting for confirmation…";
      const result=await submit(request.id,values).catch(()=>undefined);
      if (generation!==current) return;
      notice.textContent=result?.ok ? "Answer received by your computer." :
        result?.why || "No confirmation. Refresh the thread to check.";
    };
    main.append(heading,title);
    request.questions.forEach((q,i)=>{
      const group=document.createElement("fieldset");
      const label=document.createElement("p");
      label.id="prompt-"+i;
      label.textContent=q.text;
      group.setAttribute("aria-labelledby",label.id);
      group.append(label);
      if (request.kind==="permission") {
        // Always so: a rule Codex suggests beside a command is never sent back (nswp-agents D429).
        const reach=document.createElement("small");
        reach.id="reach-"+i;
        reach.textContent="This allows this one command, nothing later.";
        group.setAttribute("aria-describedby",reach.id);
        group.append(reach);
      }
      const input=document.createElement("textarea");
      const select=(value:string|number)=>{
        answers[i]=value;
        group.querySelectorAll("button").forEach((b,n)=>b.setAttribute("aria-pressed",String(value===n)));
        send.disabled=!validAnswers(request,answers);
      };
      q.options.forEach((option,n)=>{
        const choice=document.createElement("button");
        choice.type="button";
        choice.textContent=option;
        choice.setAttribute("aria-pressed","false");
        choice.onclick=()=>{input.value="";select(n);};
        group.append(choice);
      });
      if (q.free) {
        input.placeholder=q.options.length ? "Or write your own response" : "Your answer";
        input.setAttribute("aria-label",input.placeholder);
        input.maxLength=1000;
        input.rows=2;
        input.oninput=()=>select(input.value);
        group.append(input);
      }
      main.append(group);
    });
    if(request.kind==="question"){
      const skip=document.createElement("button");
      skip.type="button";
      skip.textContent="Skip";
      skip.onclick=()=>void respond(null);
      footer.append(skip);
    }
    send.onclick=()=>void respond([...answers]);
    footer.append(send);
    main.append(footer);
    root.append(main);
    element.scrollTop=0;
  }
  return {element,update,clear};
}
