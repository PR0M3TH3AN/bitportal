/**
 * Whether an event is good (the kit's `verifyEvent`), remembering each object already found good, so the same event
 * isn't hashed again each time a catalog or a list is worked out anew. The kit remembers good signatures, but it
 * still hashes the event every time to know it is the one signed: in Cyberspace that was 2.6 ms in a search's frame at
 * a Quest's speed (the performance session, 2026-12-16). An event object is never changed after it is read here, so
 * the same object is the same event. A copy, however alike, is checked in full.
 */
import { verifyEvent, type NostrEvent } from "@nswp/core";

const good = new WeakSet<object>();

export function verifiedEvent(e: unknown): e is NostrEvent {
  if (typeof e === "object" && e !== null && good.has(e)) return true;
  const ok = verifyEvent(e);
  if (ok) good.add(e as object);
  return ok;
}
