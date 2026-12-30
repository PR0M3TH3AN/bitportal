import { publishEvent, type NostrEvent } from "@nswp/core";
import { queryBacked, publishBacked } from "nswp-sdk/ui";
import { groupOf, localRequests, paragraphs, requestBook, startingMs, requestKind, requestTag, type Destination } from "../shared/agent-requests.js";
import { AGENTS_MOST_TEXT, type AgentSession } from "../shared/agents-format.js";
import { beginnings, startedFrom } from "../shared/agents-before-start.js";
import { noAnswer } from "../shared/agent-time.js";
import { permissions, projects, unavailable, type Permission } from "../shared/agents-launch-options.js";
import { archiveAction, getLibrary, readOnArchive, saveArchive } from "../shared/agent-library.js";
import { interactionPanel } from "../shared/agent-interaction.js";
import { relaySignIn } from "../shared/relay-sign-in.js";
import { loadSettings } from "../shared/settings.js";
import { quietVault, visitOnly, asks, needsAllow } from "../shared/session.js";
import type { Agents } from "../shared/agents.js";

const make = <K extends keyof HTMLElementTagNameMap>(tag:K, words="") => {
  const e=document.createElement(tag);
  e.textContent=words;
  return e;
};
const agent = (kind:string) => kind==="claude" ? "Claude" : "Codex";
const label = (t:Destination) => [t.project,agent(t.kind),t.machine,
  t.autonomy && t.autonomy!=="ask" ? permissions(t.kind).find(([p])=>p===t.autonomy)?.[1] : ""].filter(Boolean).join(" · ");
const same = (a:Destination,b:Destination) => a.host===b.host && a.paired===b.paired && a.folder===b.folder && a.kind===b.kind;

/** The page and the in-world panel share this view. No change in a remote row can start a session. */
export function myRequests(a:Agents, root:Document|ShadowRoot, select:(host:string,s:AgentSession)=>void, libraryChanged:()=>void = ()=>{}) {
  const dialog=root.getElementById("requests") as HTMLDialogElement;
  const trigger=root.getElementById("requests-open") as HTMLButtonElement;
  const header=make("header"), summary=make("strong"), notice=make("p"), form=make("form"), words=make("textarea");
  const line=make("div"), destination=make("span"), choices=make("select"), send=make("button","Send"), body=make("div");
  const question=interactionPanel();
  let book:ReturnType<typeof requestBook>|undefined;
  let owner="", epoch=0, previous="", active="", changing=false, syncing=false, again=false;
  let picked:Destination|undefined, timer:ReturnType<typeof setTimeout>|undefined;
  let options:Destination[]=[];
  let projectsDue=0;
  let deadline:ReturnType<typeof setTimeout>|undefined, lastPull=0;
  const preference=(kind:string)=>"bitportal:request-permission:"+owner+":"+kind;
  const selected=new Map<string,Permission>();
  const drafts=new Map<string,Destination>();
  const searches=new Map<string,{at:number; result:"waiting"|"missing"|"uncertain"|"found"}>();
  function lookForChats() {
    if (!book || !dialog.open || !current(epoch)) return;
    const b=book;
    for (const {wish:w} of b.rows.values()) {
      const t=w.target, v=t && find(t);
      if (!t || w.phase!=="linked" || !w.session || !v?.state || v.trouble || v.silent) continue;
      const old=searches.get(w.id);
      if (v.state.sessions.some(s=>s.id===w.session && !s.unavailable)) {searches.delete(w.id); continue;}
      if (old && (old.result==="waiting" || Date.now()-old.at<60_000)) continue;
      if (!a.findChat) {searches.set(w.id,{at:Date.now(),result:"missing"});continue;}
      if ([...searches.values()].filter(x=>x.result==="waiting").length>=3) break;
      const search={at:Date.now(),result:"waiting" as const};
      searches.set(w.id,search);
      void a.findChat(t.host,w.session,t.kind).catch(()=>"uncertain" as const).then(result=>{
        if (book!==b || searches.get(w.id)!==search) return;
        searches.set(w.id,{at:Date.now(),result});
        render();
      });
    }
  }
  function permission(kind:string):Permission {
    const choice=selected.get(kind);
    if (choice) return choice;
    try {
      const saved=localStorage.getItem(preference(kind));
      if (saved && permissions(kind).some(([p])=>p===saved)) return saved as Permission;
    } catch { /* Ask by default. */ }
    return "ask";
  }
  function permissionPicker(onPick?:(permission:Permission)=>void) {
    const field=make("label","What it may do"), pick=make("select");
    let kind="";
    field.append(pick);
    pick.onchange=()=>{
      if (!kind || !permissions(kind).some(([p])=>p===pick.value)) return;
      selected.set(kind,pick.value as Permission);
      onPick?.(pick.value as Permission);
      try { localStorage.setItem(preference(kind),pick.value); }
      catch { say("Couldn’t remember that choice after this visit."); }
      preview();
    };
    return {field,pick,show(t?:Destination) {
      field.hidden=!t;
      if (!t) { kind=""; return; }
      if (kind!==t.kind) {
        kind=t.kind;
        pick.replaceChildren(...permissions(kind).map(([value,text])=>new Option(text,value)));
      }
      pick.value=t.autonomy ?? permission(kind);
    }};
  }
  const access=permissionPicker();
  function say(message:string) { notice.textContent=message; }
  function act(text:string, run:()=>unknown) {
    const b=make("button",text);
    b.type="button";
    b.onclick=async()=>{
      const round=epoch;
      if (!dialog.open || !current(round) || !b.isConnected) return;
      b.disabled=true;
      try { await run(); }
      catch { if (epoch===round) say("Couldn’t confirm this change. Check your sign-in and device storage, then refresh."); }
      finally { b.disabled=false; }
    };
    return b;
  }
  const current = (at:number) => epoch===at && !!owner && !needsAllow() && asks().includes("messages") && !visitOnly(owner);
  function destinations() {
    return a.computers().filter(v=>v.host.owner===owner).flatMap(v=>projects(v).flatMap(p=>
      (["codex","claude"] as const).map(kind=>({host:v.host.pubkey,paired:v.host.addedAt,
        machine:v.state?.host || v.host.name,project:p.label,folder:p.folder,kind}))));
  }
  function target() {
    if (picked) return picked;
    const lower=words.value.toLowerCase();
    const hits=options.filter(t=>{
      const name=t.project.toLowerCase();
      const i=lower.indexOf(name);
      return i>=0 && name.length>=3 && !/[\p{L}\d_-]/u.test((lower[i-1]??"")+(lower[i+name.length]??""));
    });
    const last=Array.from(book?.rows.values()??[]).sort((x,y)=>y.wish.created-x.wish.created).find(r=>r.wish.target)?.wish.target;
    if (!hits.length) {
      if (!last) return;
      const preferred=/\bclaude\b/i.test(lower) ? "claude" : /\bcodex\b/i.test(lower) ? "codex" : last.kind;
      return options.find(t=>same({...last,kind:preferred},t));
    }
    const first=hits[0]!;
    if (hits.some(t=>t.folder!==first.folder || t.host!==first.host)) return;
    const kind=/\bclaude\b/i.test(lower) ? "claude" : /\bcodex\b/i.test(lower) ? "codex" : last?.kind ?? "codex";
    return hits.find(t=>t.kind===kind);
  }
  function chooser(list:Destination[], box:HTMLSelectElement) {
    box.replaceChildren(new Option("Choose a project, agent and computer",""),
      ...list.map((t,i)=>new Option(label(t),String(i))));
    box.setAttribute("aria-label","Project, agent and computer");
  }
  function preview() {
    const t=target();
    destination.textContent=t ? label({...t,autonomy:permission(t.kind)}) : "Choose a project now or after Send";
    destination.hidden=changing;
    choices.hidden=!changing;
    change.textContent=changing ? "Apply" : "Change";
    if (changing) choices.value=t ? String(options.findIndex(o=>same(o,t))) : "";
    access.show(changing ? t : undefined);
    send.disabled=!words.value.trim() || !book || writing;
  }
  const find=(t:Destination)=>a.computers().find(v=>v.host.owner===owner && v.host.pubkey===t.host && v.host.addedAt===t.paired);
  const ready=(t:Destination)=>{
    const v=find(t);
    return !!a.startSession && !!v && !unavailable(v,Date.now()) && projects(v).some(p=>p.folder===t.folder);
  };
  function build(account:string,round:number) {
    const vault=()=>quietVault(account);
    return requestBook({
      owner:account,store:localStorage,current:()=>current(round),vault,
      exclusive:async(key,task)=>navigator.locks ? navigator.locks.request(key,task) : task(),
      changed:()=>{ if (current(round)) render(); },
      async fetch() {
        const {relays}=loadSettings();
        const result=await queryBacked(relays,{kinds:[requestKind],authors:[account],"#t":[requestTag],limit:500},4000);
        if (!Object.values(result.relays).includes("eose") && !result.events.length) throw Error("No relay answered.");
        return result.events;
      },
      async publish(note:NostrEvent) {
        const v=await vault();
        if (!v || !current(round)) return false;
        const {relays}=loadSettings(), auth=relaySignIn(v,relays);
        const sent=await publishBacked(relays,note,{publish:(to,e,ms,o)=>publishEvent(to,e,ms,{...o,auth})});
        return Object.values(sent.relays).includes("ok");
      },
      ready:t=>current(round) && ready(t),
      async newestMain(t) {
        const before=await a.beforeStart?.(t.host,t.folder,t.kind);
        return beginnings(before).some(([value])=>value==="main");
      },
      async start(w,ticket,newest) {
        const t=w.target!;
        if (!current(round) || !ready(t)) throw Error();
        const result=await a.startSession!(t.host,{kind:t.kind,folder:t.folder,text:w.words,
          autonomy:t.autonomy ?? "ask",name:w.id,...(newest ? {from:"main" as const} : {})},ticket);
        const warning=startedFrom(result.content);
        if (current(round) && warning) say(warning);
        return result;
      },
      lookup:(t,id)=>find(t) && a.startedSession?.(t.host,id,t.kind),
    });
  }
  // A retry only publishes a saved note or looks for an existing receipt once the start was attempted.
  async function sync(remote=true) {
    const b=book, round=epoch;
    if (!b || !current(round)) return;
    if (syncing) { again=true; return; }
    syncing=true;
    clearTimeout(timer);
    try {
      if (!await b.restore()) say("Some requests could not be opened. Their saved copies are still here.");
      if (remote) {
        lastPull=Date.now();
        try { await b.pull(); }
        catch { if (current(round)) say("Couldn’t refresh from your relays. Showing requests saved here."); }
      }
      for (const row of b.rows.values()) {
        if (!current(round)) return;
        const {wish:w}=row;
        try {
          if (w.phase==="queued" && w.target && row.local && find(w.target) && !ready(w.target))
            await a.refreshCompute?.(w.target.host);
          if (w.phase==="checking" && w.target && row.local && !w.declined && find(w.target) &&
              Date.now()/1000-row.event.created_at<120) void a.list(w.target.host);
          if (row.pending || row.local && (w.phase==="queued" || w.phase==="checking")) await b.flush(w.id);
        } catch {
          if (current(round)) say("Still waiting for confirmation. Your saved requests stay on this device.");
        }
      }
    } catch { if (current(round)) say("Still waiting for confirmation. Your saved requests stay on this device."); }
    finally {
      if (book===b) {
        syncing=false;
        render();
        const pending=[...b.rows.values()].some(r=>r.pending || r.local && (r.wish.phase==="queued" ||
          r.wish.phase==="checking" && r.ticket && Date.now()/1000-r.event.created_at<120));
        if (again || !document.hidden || pending) {
          const next=lastPull+(dialog.open ? 30_000 : 300_000);
          const wait=again ? 0 : Math.min(pending ? 30_000 : Infinity,Math.max(0,next-Date.now()));
          const immediate=again;
          timer=setTimeout(()=>void sync(immediate || Date.now()>=next),wait);
        }
        again=false;
      }
    }
  }
  let writing=false;
  form.onsubmit=async e=>{
    e.preventDefault();
    const b=book, round=epoch;
    if (!b || writing || !words.value.trim() || !current(round)) return;
    writing=true;
    const original=words.value, t=target();
    say("Saving…");
    preview();
    try {
      await b.add(original,t && {...t,autonomy:permission(t.kind)});
      if (current(round)) {
        if (words.value===original) words.value="";
        picked=undefined; changing=false;
        say("");
        void sync(false);
      }
    } catch { if (current(round)) say("Couldn’t save on this device. Keep your words here and check storage and sign-in."); }
    finally { if (epoch===round) { writing=false; preview(); } }
  };
  words.placeholder="What would you like done?";
  words.setAttribute("aria-label","New request");
  words.rows=2;
  words.maxLength=AGENTS_MOST_TEXT;
  words.oninput=preview;
  choices.onchange=()=>{ picked=choices.value ? options[Number(choices.value)] : undefined; preview(); };
  const change=act("Change",()=>{
    changing=!changing;
    preview();
    if (changing) choices.focus();
  });
  line.append(destination,choices,access.field,change,send);
  form.append(words,line);
  notice.setAttribute("role","status");
  function refresh() {
    searches.clear();
    projectsDue=0;
    render();
    void a.refreshCompute?.();
    void a.list();
    return sync();
  }
  header.append(make("h2","My requests"),act("Refresh",refresh),act("Close",()=>dialog.close()));
  const projectNote=make("p"), retry=act("Try again",refresh);
  projectNote.setAttribute("role","status");
  projectNote.setAttribute("class","project-note");
  function missingProjects(clock:number, overdue:boolean) {
    const views=a.computers().filter(v=>v.host.owner===owner);
    if (!views.length) return "No computer is connected. Close My requests and add one under Computers.";
    return views.map(v=>{
      const name=v.state?.host || v.host.name;
      if (v.trouble) return name+": "+v.trouble;
      if (v.silent) return noAnswer(name,v.seenAt,clock);
      if (v.resources) return name+" answered but has no projects available. Check which folders BitAgents can use.";
      if (v.outdated || v.noCompute) return "Update BitAgents on "+name+" to list projects.";
      return overdue ? "No project list from "+name+" yet. Check that BitAgents is running." : "";
    }).filter(Boolean).join(" ");
  }
  const importer=make("details"), paste=make("textarea"), file=make("input");
  let importing=false;
  file.type="file";
  file.accept=".md,.txt,text/plain,text/markdown";
  file.setAttribute("aria-label","Choose a text file");
  paste.placeholder="Or paste your requests here";
  paste.setAttribute("aria-label","Paste your list");
  paste.rows=4;
  file.onchange=async()=>{
    const source=file.files?.[0], round=epoch;
    if (!source) return;
    const original=paste.value;
    try {
      const text=await source.text();
      if (current(round) && source===file.files?.[0] && paste.value===original) paste.value=text;
    } catch { if (current(round)) say("Couldn’t read that file. Paste the list instead."); }
  };
  const bring=act("Add to Next",async()=>{
    const b=book, round=epoch, input=paste.value;
    if (!b || importing) return;
    const items=paragraphs(input);
    if (!items.length || items.some(s=>s.length>AGENTS_MOST_TEXT)) {
      say("Use one request per paragraph, up to "+AGENTS_MOST_TEXT+" characters each.");
      return;
    }
    importing=file.disabled=paste.disabled=true;
    say("Saving your list…");
    try {
      await b.restore();
      await b.pull();
      await b.bringIn(input);
      if (!current(round)) return;
      paste.value=file.value="";
      importer.open=false;
      say("Your list is in Next. Nothing was started.");
      void sync();
    } catch {
      if (current(round)) say("Couldn’t finish. Check your connection and storage, then try the same list again.");
    } finally {
      if (epoch===round) { importing=file.disabled=paste.disabled=false; render(); }
    }
  });
  importer.append(make("summary","Bring in my list"),make("p","Choose a file or paste one request per paragraph. Nothing starts until you press Start."),
    file,paste,bring);
  dialog.append(header,summary,form,notice,projectNote,retry,importer,body);

  function render() {
    const b=book;
    if (!b || !current(epoch)) return;
    const now=destinations();
    if (JSON.stringify(now)!==JSON.stringify(options)) {
      options=now;
      chooser(options,choices);
    }
    if (dialog.open) { preview(); lookForChats(); }
    const library=dialog.open ? getLibrary(owner) : undefined;
    const clock=Date.now();
    let nextDeadline=Infinity;
    if (!dialog.open || options.length) projectsDue=0;
    else {
      projectsDue ||= clock+10_000;
      if (projectsDue>clock) nextDeadline=projectsDue;
    }
    const reason=projectsDue ? missingProjects(clock,clock>=projectsDue) : "";
    const missing=!!reason;
    projectNote.hidden=retry.hidden=!missing;
    if (projectNote.textContent!==reason) projectNote.textContent=reason;
    const rows=[...b.rows.values()];
    // Copies imported on different devices may have different creation times.
    const first=Math.min(...rows.filter(r=>r.wish.list).map(r=>r.wish.created));
    const order=(w:typeof rows[number]["wish"])=>w.list ? first+w.list.index : w.created;
    const entries=rows.sort((x,y)=>order(x.wish)-order(y.wish)).map(row=>{
      const w=row.wish,t=w.target, v=t && find(t);
      const linked=v && w.session ? a.session(t!.host,w.session) : null;
      const session=linked?.kind===t?.kind ? linked : null;
      const offline=!v || !!v.trouble || !!v.silent;
      const lookup=searches.get(w.id)?.result;
      const group=!offline && w.phase==="linked" && lookup==="missing" ? "Needs you" :
        groupOf(w,session,offline,row.local && !!options.length,clock);
      if (w.phase==="checking" && !w.declined) {
        const until=(w.started ?? w.created)+startingMs;
        if (until>clock) nextDeadline=Math.min(nextDeadline,until);
      }
      const interaction=active===w.id && !offline && t && w.session ? a.detail?.(t.host,w.session)?.interaction : undefined;
      const archive=library && w.phase==="done" && t && session ?
        archiveAction(library,{key:t.host+"/"+session.id,s:session,offline}) : undefined;
      return {row,w,t,v,session,offline,group,interaction,archive,lookup};
    });
    clearTimeout(deadline);
    if (Number.isFinite(nextDeadline)) deadline=setTimeout(render,nextDeadline-clock);
    const n=(name:string)=>entries.filter(e=>e.group===name).length;
    const count=n("Needs you"), need=count===1 ? "1 needs you" : count+" need you";
    trigger.textContent="My requests"+(count ? " · "+need : "");
    if (!dialog.open) return;
    const imported=entries.filter(e=>e.w.list);
    importer.hidden=!importing && !!imported.length && imported.length===imported[0]!.w.list!.total;
    const live=entries.find(e=>e.w.id===active);
    question.update(live?.interaction,async(id,answers)=>{
      if (!live?.t || !live.w.session || !current(epoch) || !dialog.open || active!==live.w.id ||
          !find(live.t) || !a.answer) throw Error();
      const result=await a.answer(live.t.host,live.w.session,id,answers);
      if (book===b) {
        say(result.ok ? "Answer received." : "Answer unconfirmed. Check the chat before sending anything else.");
        void a.list(live.t.host);
      }
      return result;
    });
    const signature=JSON.stringify([options,missing,active,entries.map(e=>[e.row.event.id,e.row.pending,e.group,e.lookup,e.row.local,e.session?.unavailable,
      e.session?.state,e.session?.updated,e.session?.lastReply,e.offline,e.archive,e.interaction?.id,e.w.phase==="checking" ? e.v?.state?.sessions.map(s=>s.id) : null])]);
    if (signature===previous) return;
    previous=signature;
    summary.textContent=need+" · "+n("Working")+" working · "+n("Next")+" next";
    const list=document.createDocumentFragment();
    if (!entries.length) list.append(make("p","Your requests will appear here."));
    for (const name of ["Needs you","Working","Next","Done"]) {
      if (!n(name)) continue;
      list.append(make("h3",name));
      for (const {w,t,v,row,session,offline,group,interaction,archive,lookup} of entries) {
        if (group!==name) continue;
        const card=make("article"), actions=make("div"), state=make("p");
        card.append(make("strong",w.words));
        if (t) card.append(make("small",label(t)));
        if (row.pending) card.append(make("small","Saved here. Waiting for relay confirmation."));
        card.append(state,actions);
        const update=async(change:()=>Promise<void>)=>{
          if (book!==b || !dialog.open || b.rows.get(w.id)?.event.id!==row.event.id) return;
          await change();
          void sync(false);
        };
        const away=t?.machine+" isn't answering. It goes on when it's back.";
        if (w.phase!=="choose" && w.phase!=="next") drafts.delete(w.id);
        if (w.phase==="choose" || w.phase==="next") {
          const canStart=w.phase==="next" || row.local;
          state.textContent=!canStart ? "Waiting for the sending device." :
            options.length ? "Which project should this use?" : missing ? "No project available yet." : "Waiting for your computers’ projects.";
          if (canStart) {
            const pick=make("select"), available=options;
            const level=permissionPicker(autonomy=>{
              const draft=drafts.get(w.id);
              if (draft) draft.autonomy=autonomy;
            });
            chooser(available,pick);
            const start=act("Start",()=>update(()=>{
              const t=available[Number(pick.value)];
              if (!t || !pick.value) throw Error();
              return b.choose(row,{...t,autonomy:level.pick.value as Permission});
            }));
            // An acknowledgement for another paragraph can redraw the list mid-choice.
            const saved=drafts.get(w.id), index=saved ? available.findIndex(t=>same(t,saved)) : -1;
            start.disabled=index<0;
            if (index>=0) pick.value=String(index);
            level.show(index>=0 ? saved : undefined);
            pick.onchange=()=>{
              const t=pick.value ? available[Number(pick.value)] : undefined;
              start.disabled=!t;
              if (t) drafts.set(w.id,{...t,autonomy:permission(t.kind)});
              else drafts.delete(w.id);
              level.show(t);
            };
            actions.append(pick,level.field,start);
          }
        } else if (t && w.phase==="queued") {
          state.textContent=!row.local ? "Waiting for the sending device." : offline || !v ? away :
            unavailable(v,Date.now()) || (ready(t) ? "Sending…" : "Check the original project on this computer.");
        } else if (t && w.phase==="checking") {
          state.textContent=offline ? away : group==="Working" ? "Starting…" :
            "It isn't clear whether this started. Is it one of these chats?";
          if (w.declined) card.append(make("small",w.declined));
          const candidates=v?.state?.sessions.filter(s=>s.kind===t.kind && !s.unavailable &&
            s.updated>=Math.floor((w.started ?? w.created)/1000)-120) ?? [];
          if (group==="Needs you" && candidates.length) {
            const pick=make("select");
            pick.setAttribute("aria-label","Find the chat that started");
            pick.append(new Option("Already started? Choose its chat",""),...candidates.map(s=>new Option((s.title||"Untitled")+" · "+s.id,s.id)));
            const link=act("Link this chat",()=>update(()=>b.link(row,pick.value)));
            link.disabled=true;
            pick.onchange=()=>{link.disabled=!pick.value;};
            actions.append(pick,link);
          }
        } else if (t && w.session) {
          const id=w.session;
          state.textContent=w.phase==="done" ? "Done" : offline ? away :
            lookup==="missing" ? "This chat isn't in the list any more." :
            lookup==="uncertain" ? "Couldn’t reach this chat. Try Refresh." :
            !session || session.unavailable ? "Looking for the chat." :
            session.state==="asks" ? "Waiting for your answer." : session.state==="working" ? "Working" :
            session.state==="unknown" ? "The computer can’t confirm what’s happening." :
            "It has stopped. Look at the answer.";
          if (session && !session.unavailable) {
            const open=()=>{
              const s=a.session(t.host,id);
              if (book!==b || !dialog.open || !find(t) || !s || s.kind!==t.kind || s.unavailable) throw Error();
              select(t.host,s);
            };
            if (w.phase!=="done" && session.state==="asks" && !offline) {
              if (active!==w.id) actions.append(act("Answer here",()=>{ active=w.id; open(); render(); }));
              else if (interaction) card.append(question.element);
              else {
                const asked=a.asks(t.host,id);
                const prompt=asked?.kind==="question" ? asked.questions.map(q=>q.question).join("\n") : asked?.words;
                card.append(make("p",prompt || "Checking for a question…"));
                if (prompt) card.append(make("small","This question needs its original app."));
              }
            }
            actions.append(act("Open chat",()=>{ open(); dialog.close(); }));
          }
          if (w.phase==="done") {
            actions.append(act("Not done after all",()=>update(()=>b.done(row))));
            // Finishing a request never archives a chat. This separate press only changes the library.
            if (archive && session) actions.append(act(archive==="Archive" ? "Archive chat" : archive,()=>{
              const view=find(t), latest=a.session(t.host,id);
              if (book!==b || b.rows.get(w.id)?.event.id!==row.event.id || !view || !latest ||
                  latest.kind!==t.kind || latest.updated!==session.updated || latest.lastReply!==session.lastReply ||
                  !saveArchive(owner,{key:t.host+"/"+id,s:latest,offline:!!view.trouble||view.silent},archive)) {
                say("Couldn’t change this chat. Refresh the list or check storage.");
                return;
              }
              if (archive==="Archive") readOnArchive(owner,{key:t.host+"/"+id,s:latest},(h,s,e)=>a.noticeSeen?.(h,s,e));
              say(archive==="Archive" ? "Archived. Your work stays on the computer." : "Back in your threads.");
              libraryChanged();
              render();
            }));
          }
          else if (offline || lookup==="missing" || lookup==="uncertain" || session && !session.unavailable && (session.state==="idle" || session.state==="stopped")) {
            actions.append(act("Done",()=>update(()=>b.done(row))));
          }
        }
        list.append(card);
      }
    }
    body.replaceChildren(list);
  }

  trigger.onclick=()=>{
    if (!book || !current(epoch)) return;
    say("");
    previous="";
    projectsDue=0;
    dialog.showModal();
    render();
    void a.refreshCompute?.();
    void sync();
  };
  dialog.onclose=()=>{ if (!syncing) void sync(false); active=""; question.clear(); body.replaceChildren(); previous=""; };
  const resume=()=>{ if (book && !document.hidden) void sync(); };
  window.addEventListener("online",resume);
  window.addEventListener("storage",e=>{ if (e.key?.startsWith(localRequests+owner+":")) resume(); });
  document.addEventListener("visibilitychange",resume);
  const show = (account:string|null)=>{
    const allowed=account && !needsAllow() && asks().includes("messages") && !visitOnly(account) ? account : "";
    trigger.hidden=!allowed;
    if (owner!==allowed) {
      ++epoch;
      clearTimeout(timer);
      clearTimeout(deadline);
      trigger.textContent="My requests";
      lastPull=0;
      selected.clear();
      drafts.clear();
      searches.clear();
      importer.open=false;
      file.value=paste.value="";
      importing=file.disabled=paste.disabled=false;
      access.show();
      book=undefined;
      dialog.close();
      question.clear();
      words.value=owner=active=previous="";
      summary.textContent="";
      body.replaceChildren();
      choices.replaceChildren();
      destination.textContent="";
      say("");
      options=[];
      projectsDue=0;
      projectNote.textContent="";
      picked=undefined;
      changing=writing=syncing=again=false;
      if (allowed) {
        owner=allowed;
        try {
          trigger.disabled=false;
          book=build(owner,epoch);
          void sync();
        } catch { trigger.disabled=true; }
      }
    }
    render();
  };
  return Object.assign(show,{busy:()=>writing || importing,unsaved:()=>!!words.value || !!paste.value});
}
