import { verifyEvent, type NostrEvent, type EventTemplate } from "@nswp/core";
import { BITRELAY } from "./agent-backlog.js";
import type { Agents } from "./agents.js";
import type { BacklogReview } from "./session.js";
import type { Proposal, ReviewRow } from "./agent-backlog-import.js";

type Review = (request: BacklogReview) => Promise<unknown>;
type Ask = NonNullable<Agents["backlog"]>;
const bytes = (data: unknown) => new TextEncoder().encode(JSON.stringify(data)).byteLength;

function requireActive(active: () => boolean) {
  if (!active()) throw Error("The account or preview changed. Check the backlog before retrying.");
}

function signedEvents(result: unknown, owner: string, kind: number, count: number) {
  const events = (result as {events?: unknown} | null)?.events;
  if (!Array.isArray(events) || events.length !== count ||
      !events.every(e => verifyEvent(e) && e.pubkey === owner && e.kind === kind))
    throw Error("BitLogin did not confirm the request. Nothing sent to the runner.");
  return events as NostrEvent[];
}

export async function previousRoster(ask: Ask, owner: string): Promise<NostrEvent | null> {
  const r = await ask({op:"reviewRoster"});
  const e = r.content.event;
  if (r.ok && e === null) return null;
  if (!r.ok || !verifyEvent(e) || e.pubkey !== owner || e.kind !== 30441 || e.content ||
      e.tags[0]?.[0] !== "d" || e.tags[0]?.[1] !== "bitblocks.backlog.roster" ||
      !e.tags.some(t=>t[0]==="p" && t[2]==="runner") || !e.tags.some(t=>t[0]==="relay"))
    throw Error("The current roster could not be confirmed. Check your computer and relay connections.");
  return e;
}

export async function currentRoster(ask: Ask, owner: string) {
  const roster = await previousRoster(ask,owner);
  if (!roster) throw Error("Set the backlog roster before importing requests.");
  return roster;
}

export async function saveRoster(owner: string, event: EventTemplate, ask: Ask, review: Review, active: () => boolean, previous: string | null) {
  requireActive(active);
  const response = await review({owner,op:"roster",event});
  requireActive(active);
  const signed = signedEvents(response,owner,30441,1)[0]!;
  if (signed.content || JSON.stringify(signed.tags) !== JSON.stringify(event.tags))
    throw Error("The signed roster differed from the reviewed roster. Nothing sent.");
  const sent = await ask({op:"roster",event:signed,previous});
  requireActive(active);
  if (!sent.ok || (await currentRoster(ask,owner)).id !== signed.id)
    throw Error("Roster save unconfirmed. Check the relays before trying again.");
}

/** A comparison can update source labels, never enlarge the original set or issue status commands. */
export function proposalBatch(rows: readonly ReviewRow[], handled: Set<Proposal>) {
  if (rows.some(r=>r.original.length && r.difference === "Conflicting copies"))
    throw Error("Resolve conflicting copies before signing.");
  const batch: Proposal[] = [];
  for (const row of rows) {
    const original = row.original[0];
    if (!original || row.existing || handled.has(original)) continue;
    const newer = row.comparison[0];
    // Only carry over an explicit completion marker, not arbitrary substituted content.
    if (newer && handled.has(newer)) continue;
    if (newer && newer.body === "Done in source. " + original.body && newer.title === original.title)
      batch.push(newer);
    else batch.push(original);
    if (batch.length === 100) break;
  }
  return batch;
}

export function proposalCommands(events: NostrEvent[], rosterId: string) {
  const commands: {op: "proposeSigned"; rosterId:string; events:NostrEvent[]}[] = [];
  for (const event of events) {
    if (bytes([event]) > 24000) throw Error("One signed request is too large. Nothing sent to your runner.");
    let last = commands.at(-1);
    if (!last || last.events.length >= 20 || bytes([...last.events,event]) > 24000) {
      last = { op:"proposeSigned", rosterId, events:[] };
      commands.push(last);
    }
    last.events.push(event);
  }
  return commands;
}

async function signProposals(owner:string, roster:NostrEvent, items:readonly Proposal[], review:Review, active:()=>boolean) {
  requireActive(active);
  if (!items.length || items.length > 100 || !verifyEvent(roster) || roster.pubkey !== owner || roster.kind !== 30441)
    throw Error("Review a current roster and 1–100 proposals.");
  const result = await review({op:"propose",owner,roster,items});
  requireActive(active);
  const events = signedEvents(result,owner,30442,items.length);
  const recipients = [owner,...roster.tags.filter(t=>t[0]==="p").map(t=>t[1]!)];
  const ids = new Set<string>();
  for (const e of events) {
    const id = e.tags[0]?.[1];
    if (!id || !/^[0-9a-f]{12}$/.test(id) || ids.has(id) ||
        JSON.stringify(e.tags)!==JSON.stringify([["d",id],["L","bitblocks.backlog"],...recipients.map(k=>["p",k]),["l","item","bitblocks.backlog"]]))
      throw Error("Unexpected readers or duplicate addresses. Nothing sent.");
    ids.add(id);
  }
  return events;
}

/** One user-reviewed batch. No implicit continuation, fallback signing or retry. */
export async function publishBatch(
  owner: string, roster: NostrEvent, items: readonly Proposal[], ask: Ask, review: Review,
  active: () => boolean, progress: (complete:number, added:number) => void,
) {
  const events = await signProposals(owner,roster,items,review,active);
  const commands = proposalCommands(events,roster.id);
  if ((await currentRoster(ask,owner)).id !== roster.id) throw Error("The roster changed. Review it again.");
  let complete = 0, added = 0;
  for (const command of commands) {
    requireActive(active);
    const r = await ask(command);
    requireActive(active);
    if (!r.ok && r.content.requiresOwner === true)
      throw Error("Stopped. The relay needs your own authenticated connection. Refresh to check partial writes, then use BitLogin’s dedicated import.");
    const a = r.content.added, s = r.content.skipped;
    if (!r.ok || typeof a !== "number" || typeof s !== "number" || !Number.isInteger(a) || !Number.isInteger(s) ||
        a < 0 || s < 0 || a + s !== command.events.length)
      throw Error(`Stopped after ${complete} confirmed requests. Some additional writes may have succeeded. Check quota and refresh before resuming.`);
    complete += a + s;
    added += a;
    progress(complete,added);
  }
  return {added,skipped:complete-added};
}

export function bitRelayOnly(roster:NostrEvent) {
  const named = roster.tags.filter(t=>t[0]==="relay" || t[0]==="decider");
  return JSON.stringify(named) === JSON.stringify([["relay",BITRELAY],["decider",BITRELAY]]);
}

async function digest(text:string) {
  const bytes = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,"0")).join("");
}

/** A file stays local until review. The paired runner sees only hashes of the lookup keys here. */
export async function preflightImport(roster:NostrEvent, items:readonly Proposal[], ask:Ask, active:()=>boolean, events?:NostrEvent[]) {
  requireActive(active);
  if (!bitRelayOnly(roster) || !items.length || items.length>100 || !verifyEvent(roster) || roster.kind !== 30441)
    throw Error("The dedicated import requires a verified BitRelay-only roster.");
  const keys = await Promise.all(items.map(p=>digest(p.area+"\n"+p.title.toLowerCase())));
  requireActive(active);
  const r = await ask({op:"preflightImport",rosterId:roster.id,keys,...(events ? {addresses:events.map(e=>e.tags[0]![1])} : {})});
  requireActive(active);
  const matches = r.content.matches;
  if (!r.ok || r.content.rosterId !== roster.id || !Array.isArray(matches) ||
      !matches.every(key=>keys.includes(key)) || new Set(matches).size !== matches.length)
    throw Error("Could not verify the roster and existing requests. Check the runner version and refresh.");
  return items.filter((_,i)=>!matches.includes(keys[i]));
}

export type SignedImport = {
  owner:string; roster:NostrEvent; items:readonly Proposal[]; events:NostrEvent[]; checkedAt:number;
};

/** One press for signatures. The following checks are reads. Publication requires a second press. */
export async function stageImport(owner:string, roster:NostrEvent, items:readonly Proposal[], ask:Ask, review:Review, active:()=>boolean):Promise<SignedImport> {
  if (!bitRelayOnly(roster)) throw Error("Check your BitRelay roster.");
  const events = await signProposals(owner,roster,items,review,active);
  if ((await preflightImport(roster,items,ask,active,events)).length !== items.length)
    throw Error("Another computer already imported some of these requests. Refresh before continuing.");
  return {owner,roster,items,events,checkedAt:Date.now()};
}

export async function confirmImport(batch:SignedImport, ask:Ask, active:()=>boolean) {
  requireActive(active);
  const {roster,items,events} = batch;
  const r = await ask({op:"confirmImport",rosterId:roster.id,ids:events.map(e=>e.id)});
  const expected = await Promise.all(items.map(i=>digest(JSON.stringify([i.area,i.title,i.priority,i.body]))));
  requireActive(active);
  if (!r.ok || r.content.rosterId !== roster.id || JSON.stringify(r.content.fingerprints)!==JSON.stringify(expected))
    throw Error("Could not confirm every saved proposal. Check BitRelay and refresh before continuing.");
}

/** Invoke directly on the user's publication press. BitLogin owns the HTTP request and its auth. */
export async function importSigned(batch:SignedImport, ask:Ask, review:Review, active:()=>boolean) {
  requireActive(active);
  const {owner,roster,events,checkedAt} = batch;
  const age = Date.now()-checkedAt;
  if (!bitRelayOnly(roster) || age<0 || age>60000 || !Number.isSafeInteger(checkedAt) || owner!==roster.pubkey)
    throw Error("The roster check expired. Start a fresh review.");
  const value = await review({op:"import",owner,roster,events});
  requireActive(active);
  const results = (value as {results?:unknown} | null)?.results;
  if (!Array.isArray(results) || results.length !== events.length || !results.every((r,i)=>r?.id===events[i]!.id))
    throw Error("Import unconfirmed. Some requests may already be saved. Check before trying again.");
  const added = results.filter(r=>r.status==="stored").length;
  const skipped = results.filter(r=>r.status==="duplicate").length;
  if (added+skipped !== events.length)
    throw Error(`Stopped. BitRelay acknowledged ${added+skipped} of ${events.length} requests. Check before trying again.`);
  await confirmImport(batch,ask,active);
  return {added,skipped};
}
