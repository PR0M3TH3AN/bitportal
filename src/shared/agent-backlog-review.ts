import { verifyEvent, type NostrEvent, type EventTemplate } from "@nswp/core";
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

/** One user-reviewed batch. No implicit continuation, fallback signing or retry. */
export async function publishBatch(
  owner: string, roster: NostrEvent, items: readonly Proposal[], ask: Ask, review: Review,
  active: () => boolean, progress: (complete:number, added:number) => void,
) {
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
  const commands = proposalCommands(events,roster.id);
  if ((await currentRoster(ask,owner)).id !== roster.id) throw Error("The roster changed. Review it again.");
  let complete = 0, added = 0;
  for (const command of commands) {
    requireActive(active);
    const r = await ask(command);
    requireActive(active);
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
