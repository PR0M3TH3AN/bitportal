import { verifyEvent, type NostrEvent } from "@nswp/core";
import { AGENTS_MOST_TEXT, isSessionId, type AgentSession } from "./agents-format.js";
import type { Vault } from "./sync.js";
import type { HostAnswer } from "./agents.js";
import { permissions, type Permission } from "./agents-launch-options.js";

export const requestKind = 30078, requestTag = "bitportal-requests";
const directory = "bitportal/requests/";
export const localRequests = "bitportal:my-requests:";
export interface Destination {
  autonomy?: Permission; host: string; paired: number; machine: string; project: string; folder: string; kind: "claude" | "codex";
}
export interface Wish {
  id: string; words: string; created: number; target?: Destination;
  list?: { index: number; total: number };
  started?: number;
  phase: "next" | "choose" | "queued" | "checking" | "linked" | "done";
  session?: string;
  finished?: true;
  verifiedVersion?: string;
  declined?: string;
}
interface Saved {
  event: NostrEvent;
  pending: boolean;
  // Only this device's explicit Send can arm a start. Never take this flag from a relay.
  local: boolean;
  ticket?: string;
}
export interface Row extends Saved { wish: Wish }
const hex = (x: unknown): x is string => typeof x === "string" && /^[0-9a-f]{64}$/.test(x);
const text = (x: unknown, n: number) => typeof x === "string" && x.length <= n && !!x.trim();
function valid(w: Wish) {
  if (!w || !isSessionId(w.id) || !text(w.words, AGENTS_MOST_TEXT) ||
      !Number.isSafeInteger(w.created) || w.created < 0 ||
      !["next","choose","queued","checking","linked","done"].includes(w.phase)) return false;
  if (w.finished !== undefined && (w.finished !== true || !w.session) ||
      w.verifiedVersion !== undefined && (!w.finished || !text(w.verifiedVersion,100)) ||
      w.declined !== undefined && (w.phase!=="checking" || !text(w.declined,300))) return false;
  if (w.started !== undefined && (!Number.isSafeInteger(w.started) || w.started < 0)) return false;
  if (w.list !== undefined && (!w.list || !Number.isSafeInteger(w.list.index) || w.list.index < 0 ||
      !Number.isSafeInteger(w.list.total) || w.list.total <= w.list.index)) return false;
  if (w.phase === "next" && !w.list) return false;
  const t = w.target;
  if (t && !(hex(t.host) && Number.isSafeInteger(t.paired) && t.paired >= 0 &&
      text(t.project,512) && text(t.machine,512) && text(t.folder,4096) && ["claude","codex"].includes(t.kind) &&
      (t.autonomy === undefined || permissions(t.kind).some(([p])=>p===t.autonomy)))) return false;
  return (w.phase === "choose" || w.phase === "next" ? !t : !!t) &&
    (w.phase === "linked" || w.phase === "done" ? isSessionId(w.session) : w.session === undefined);
}
export function signedRequest(e: NostrEvent, who: string) {
  try {
    return e.kind === requestKind && e.pubkey === who && e.tags.length === 2 &&
      e.tags[0]?.[0] === "d" && e.tags[0][1]?.startsWith(directory) && isSessionId(e.tags[0][1].slice(directory.length)) &&
      e.tags[1]?.[0] === "t" && e.tags[1][1] === requestTag && e.content.length <= 100000 && verifyEvent(e);
  } catch { return false; }
}
const newer = (a:NostrEvent,b:NostrEvent) => a.created_at > b.created_at || (a.created_at === b.created_at && a.id < b.id);
export const startingMs = 45_000;
export function groupOf(w:Wish, s?:AgentSession | null, offline=false, canChoose=true, now=Date.now()) {
  if (w.phase === "done") return "Done";
  if (w.phase === "queued" || w.phase === "next") return "Next";
  if (w.phase === "choose") return canChoose ? "Needs you" : "Next";
  if (offline) return "Working";
  if (w.phase === "checking")
    return w.declined || now >= (w.started ?? w.created) + startingMs ? "Needs you" : "Working";
  return s && !s.unavailable && ["asks","idle","stopped"].includes(s.state) ? "Needs you" : "Working";
}

export function paragraphs(input:string) {
  return input.replace(/\r\n?/g,"\n").replace(/^\n+|\n+$/g,"").split(/\n[ \t]*\n+/).filter(s=>s.trim());
}
// One initial list per account. Its public addresses depend only on position, never the private text.
async function listId(owner:string,index:number) {
  const bytes=new TextEncoder().encode("bitportal/requests/initial/"+owner+"/"+index);
  const hash=new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  hash[6]=(hash[6]! & 15) | 128;
  hash[8]=(hash[8]! & 63) | 128;
  const h=Array.from(hash.slice(0,16),x=>x.toString(16).padStart(2,"0")).join("");
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join("-");
}

export interface RequestIO {
  owner: string;
  current(): boolean;
  store: Pick<Storage,"key"|"length"|"getItem"|"setItem">;
  vault(): Promise<Vault | null>;
  fetch(): Promise<NostrEvent[]>;
  publish(note:NostrEvent): Promise<boolean>;
  exclusive<T>(key:string, work:()=>Promise<T>): Promise<T>;
  ready(target:Destination): boolean;
  newestMain?(target:Destination): Promise<boolean>;
  start(w:Wish, ticket:(id:string)=>void, newest:boolean): Promise<HostAnswer>;
  lookup(target:Destination, ticket:string): string | undefined;
  changed(): void;
  now?: () => number;
}

/** One signed, self-encrypted replaceable note per request. Only user-visible transitions write a new note. */
export function requestBook(io:RequestIO) {
  const prefix = localRequests + io.owner + ":";
  const now = io.now ?? Date.now;
  const rows = new Map<string, Row>();
  function current() {
    if (!io.current()) throw Error("Account changed.");
  }
  const stored = (id:string): Saved | undefined => {
    const raw = io.store.getItem(prefix + id);
    return raw ? JSON.parse(raw) : undefined;
  };
  function keep(wish:Wish, saved:Saved) {
    current();
    io.store.setItem(prefix + wish.id, JSON.stringify(saved));
    rows.set(wish.id, {...saved,wish});
    io.changed();
  }
  async function vault() {
    const v = await io.vault();
    current();
    if (!v || v.pubkey !== io.owner) throw Error("Sign in again to keep this request.");
    return v;
  }
  async function decode(event:NostrEvent) {
    if (!signedRequest(event,io.owner) || event.created_at > now()/1000 + 120) return;
    const w:Wish = JSON.parse(await (await vault()).open(event));
    current();
    if (valid(w) && event.tags[0]![1] === directory+w.id) return w;
  }
  async function save(w:Wish, before?:Row, stillReady?:()=>boolean) {
    current();
    if (!valid(w)) throw Error("Check this request.");
    const v = await vault();
    const content = await v.seal(JSON.stringify(w));
    current();
    const event = await v.sign({kind:requestKind,created_at:Math.max(Math.floor(now()/1000),(before?.event.created_at ?? 0)+1),
      tags:[["d",directory+w.id],["t",requestTag]],content});
    if (!signedRequest(event,io.owner) || event.content !== content || event.tags[0]![1] !== directory+w.id ||
        stored(w.id)?.event.id !== before?.event.id) throw Error("Request changed. Refresh the list.");
    if (stillReady && !stillReady()) return false;
    keep(w,{event,pending:true,local:true});
    return true;
  }
  // Open the local copy first, even when every relay is offline.
  async function restore() {
    const keys:string[]=[];
    for (let i=0;i<io.store.length;i++) {
      const k=io.store.key(i);
      if (k?.startsWith(prefix) && isSessionId(k.slice(prefix.length))) keys.push(k.slice(prefix.length));
    }
    let trouble=false;
    for (const id of keys) {
      current();
      try {
        const s=stored(id);
        if (!s) continue;
        const known=rows.get(id);
        const wish=known?.event.id===s.event.id ? known.wish : await decode(s.event);
        current();
        if (wish?.id===id && stored(id)?.event.id===s.event.id) rows.set(id,{...s,wish});
        else trouble=true;
      } catch { current(); trouble=true; }
    }
    io.changed();
    return !trouble;
  }
  async function pull() {
    for (const event of await io.fetch()) {
      current();
      if (!signedRequest(event,io.owner)) continue;
      const id=event.tags[0]![1]!.slice(directory.length);
      await io.exclusive(prefix+id,async()=>{
        const old=stored(id);
        if (old?.event.id===event.id) {
          if (old.pending && rows.get(id)?.event.id===event.id) keep(rows.get(id)!.wish,{...old,pending:false});
          return;
        }
        const prior=rows.get(id)?.wish;
        // A second import must never replace a start, even if the importing device's clock is ahead.
        if (old && prior?.phase!=="next" && !newer(event,old.event)) return;
        const w=await decode(event);
        if (!w) return;
        if (prior) {
          if (prior.words!==w.words || prior.session && prior.session!==w.session) return;
          if (prior.list || w.list) {
            if (prior.list?.index!==w.list?.index || prior.list?.total!==w.list?.total) return;
            if (w.phase==="next" && (prior.phase!=="next" || old && !newer(event,old.event) && !old.pending)) return;
          } else if (prior.created!==w.created) return;
        }
        keep(w,{event,local:false,pending:false});
      });
    }
  }
  const update = (row:Row, change:(w:Wish)=>Wish) => io.exclusive(prefix+row.wish.id,async()=>{
    if (stored(row.wish.id)?.event.id!==row.event.id) throw Error("Request changed. Refresh the list.");
    await save(change(row.wish),row);
  });
  async function flush(id:string) {
    await io.exclusive(prefix+id,async()=>{
      current();
      const row=rows.get(id);
      if (!row || stored(id)?.event.id!==row.event.id) return;
      const publish = async () => {
        const old=rows.get(id)!;
        if (!old.pending) return true;
        if (!await io.publish(old.event)) return false;
        current();
        if (stored(id)?.event.id!==old.event.id) return false;
        const {wish,...saved}=old;
        keep(wish,{...saved,pending:false});
        return true;
      };
      const {wish:w}=row, t=w.target;
      if (t && row.local && w.phase==="checking" && row.ticket) {
        const session=io.lookup(t,row.ticket);
        if (isSessionId(session)) await save({...w,phase:"linked",session},row);
      }
      if (!await publish()) return;
      if (!t || !row.local || w.phase!=="queued" || !io.ready(t)) return;
      const newest=await io.newestMain?.(t) ?? false;
      current();
      if (!io.ready(t)) return;
      // Persist the no-retry boundary before invoking the runner, including across crashes and tabs.
      const checking:Wish={...w,phase:"checking",started:now()};
      if (!await save(checking,row,()=>io.ready(t))) return;
      const held=rows.get(id)!;
      const result=await io.start(checking,ticket=>{
        if (!hex(ticket) || stored(id)?.event.id!==held.event.id) throw Error("Start changed.");
        keep(checking,{event:held.event,pending:true,local:true,ticket});
      },newest);
      current();
      const session=result.content.session;
      if (result.answered && result.ok && isSessionId(session) &&
          (result.content.kind===undefined || result.content.kind===t.kind)) {
        await save({...checking,phase:"linked",session},held);
      } else if (result.answered && !result.ok) {
        await save({...checking,declined:(result.why.trim() || "Start declined. Check the computer.").slice(0,300)},held);
      }
      await publish();
    });
  }
  return {rows, restore, pull, flush,
    async add(words:string,target?:Destination) {
      const id=crypto.randomUUID();
      await save({id,words,created:now(),phase:target?"queued":"choose",target});
      return id;
    },
    async bringIn(input:string) {
      const items=paragraphs(input);
      if (!items.length || items.some(s=>!text(s,AGENTS_MOST_TEXT))) throw Error("Check the paragraphs.");
      const prior=[...rows.values()].filter(r=>r.wish.list);
      if (prior.some(({wish:w})=>w.list!.total!==items.length || items[w.list!.index]!==w.words))
        throw Error("Use the same list to finish importing.");
      const first=prior[0]?.wish;
      const base=first ? first.created-first.list!.index : now();
      for (const [index,words] of items.entries()) {
        const id=await listId(io.owner,index);
        await io.exclusive(prefix+id,async()=>{
          current();
          const old=stored(id);
          if (old) {
            const w=await decode(old.event);
            if (w?.words!==words || w.list?.index!==index || w.list.total!==items.length) throw Error("List changed.");
            return;
          }
          await save({id,words,created:base+index,phase:"next",list:{index,total:items.length}});
        });
      }
    },
    async choose(row:Row,target:Destination) {
      // Another device may have already started this imported row while the picker was open.
      // Refresh before taking the per-row lock. The update checks the original signed revision.
      if (row.wish.phase==="next") await pull();
      else if (row.wish.phase!=="choose" || !row.local) throw Error("Choose on the device that sent it.");
      return update(row,w=>({...w,phase:"queued",target}));
    },
    link(row:Row,session:string) {
      if (row.wish.phase!=="checking" || !isSessionId(session)) throw Error("Check the session.");
      return update(row,w=>({...w,phase:"linked",session,declined:undefined}));
    },
    // A completed turn alone cannot certify either result. Only an owner's explicit checks set these.
    finished(row:Row,version?:string) {
      if (row.wish.phase!=="linked" || (version!==undefined && !row.wish.finished)) throw Error("Check the result first.");
      return update(row,w=>({...w,finished:true,verifiedVersion:version}));
    },
    done(row:Row) {
      if (row.wish.phase!=="linked" && row.wish.phase!=="done") throw Error("Check the chat first.");
      return update(row,w=>w.phase==="done" ? {...w,phase:"linked",finished:undefined,verifiedVersion:undefined} : {...w,phase:"done"});
    },
  };
}
