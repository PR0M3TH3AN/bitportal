/**
 * Whether an event is good (the kit's `verifyEvent`), remembering each object already found good, so the same event
 * isn't hashed again each time a catalog or a list is worked out anew. The kit remembers good signatures, but it
 * still hashes the event every time to know it is the one signed: in Cyberspace that was 2.6 ms in a search's frame at
 * a Quest's speed (the performance session, 2026-12-16). The same object is the same event, because an event found
 * good is frozen, with its tags: nothing can change it after it was checked (a change throws, in a module, and changes
 * nothing). Nothing here, in the kit or in BitFeed changes an event in place. A copy, however alike, is checked in full,
 * and so is a different body under a known id: the kit hashes it, and it fails.
 */
import { verifyEvent, type NostrEvent } from "@nswp/core";

const good = new WeakSet<object>();

export function verifiedEvent(e: unknown): e is NostrEvent {
  if (typeof e === "object" && e !== null && good.has(e)) return true;
  const ok = verifyEvent(e);
  if (ok) {
    const event = e as NostrEvent;
    for (const tag of event.tags) Object.freeze(tag);
    Object.freeze(event.tags);
    Object.freeze(event);
    good.add(event);
  }
  return ok;
}
