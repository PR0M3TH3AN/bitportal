import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, sealMessage, type NostrEvent } from "@nswp/core";
import { COMMENTS_ADDRESS, commentParts, type SpatialComment } from "../src/shared/spatial-comment.js";

export const DAY = 86_400_000, NOW = 1_800_000_000_000;
/** Made-up keys: nothing here signs for anybody, or reaches a relay. */
export function person(n: number) {
  const secret = new Uint8Array(32).fill(n), pubkey = getPublicKey(secret);
  const asked = { open: 0, sign: 0 };
  const key = (peer: string) => getConversationKey(secret, peer);
  const vault = {
    pubkey, relayAuth: undefined as undefined | ((relay: string, challenge: string) => Promise<NostrEvent>),
    sign: async (t: Parameters<typeof finalizeEvent>[0]) => (asked.sign++, finalizeEvent(t, secret)),
    seal: async (text: string) => nip44Encrypt(text, key(pubkey)),
    sealTo: async (peer: string, text: string) => nip44Encrypt(text, key(peer)),
    open: async (note: NostrEvent) => (asked.open++, nip44Decrypt(note.content, key(note.pubkey))),
  };
  return { secret, pubkey, vault, asked };
}
export const line = (n: number, y = 1600): [number, number, number][] => Array.from({ length: n }, (_, i) => [i * 137, y + Math.round(900 * Math.sin(i)), -2000 - i]);
export function comment(change: Partial<SpatialComment> = {}): SpatialComment {
  const marks = change.marks ?? [{ mode: "surface" as const, pointsMm: line(5) }];
  return {
    type: "spatial-comment", version: 1, id: "a1".repeat(12), created: NOW / 1000, site: "https://world.example", world: { name: "Bellwater", revision: "8d1f" }, frame: "world-mm-y-up",
    view: { positionMm: [0, 1600, 0], xyzw: [0, 0, 0, 1], projection: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, -1, 0, 0, -0.2, 0], scale: 1, xr: false },
    color: "#ffbb32", weight: 1, text: "Make this bank less steep.", ...change, marks, anchorMm: marks[0]!.pointsMm[0]!,
  };
}
const TAGS = [["L", "nswp.comment"], ["expiration", String(NOW / 1000 + 7 * 86_400)]];
/** Wraps as a world sends them: `by` writes to `to`, and the writer's own copy goes to `reader`. */
export async function wraps(by: ReturnType<typeof person>, reader: string, c: SpatialComment, o: { to?: string; tags?: string[][]; at?: number; back?: number } = {}): Promise<NostrEvent[]> {
  return (await commentParts(c)).map((text) => {
    const at = o.at ?? NOW / 1000, sealed = sealMessage({ secretKey: by.secret, to: o.to ?? COMMENTS_ADDRESS, text, now: at })!;
    const once = crypto.getRandomValues(new Uint8Array(32));
    return finalizeEvent({ kind: 1059, created_at: at - (o.back ?? 0), tags: [["p", reader], ...(o.tags ?? TAGS)], content: nip44Encrypt(JSON.stringify(sealed.seals[1]), getConversationKey(once, reader)) }, once);
  });
}

/** The clock and the waits are this test's; the browser's own hashing and sealing still take their real time. */
export const FAKED = { now: NOW, toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "Date"] as ("setTimeout" | "Date")[] };
let under = 0;
/** What the browser refused meanwhile, for a red that comes once in many runs: the code itself only says "not kept". */
export const refused: string[] = [];
const counted = <T>(what: string, work: Promise<T>): Promise<T> => {
  under++;
  return work.catch((e: unknown) => { refused.push(`${what}: ${String(e)}`); throw e; }).finally(() => { under--; });
};
for (const name of ["digest", "importKey", "encrypt", "decrypt"] as const) {
  const real = crypto.subtle[name].bind(crypto.subtle) as (...a: unknown[]) => Promise<unknown>;
  Object.defineProperty(crypto.subtle, name, { configurable: true, value: (...a: unknown[]) => counted(name, real(...a)) });
}
{
  // Packing and unpacking a comment is read out of a stream.
  const real = ReadableStreamDefaultReader.prototype.read;
  ReadableStreamDefaultReader.prototype.read = function (this: ReadableStreamDefaultReader) { return counted("read", real.call(this)); } as typeof real;
}
/** Until nothing is being hashed, sealed or packed any more: however busy the machine is. `step` moves the test's clock a little. */
export async function quiet(step: () => Promise<unknown>): Promise<void> {
  for (let still = 0; still < 12; still = under ? 0 : still + 1) {
    await new Promise<void>((done) => (globalThis as unknown as { setImmediate(fn: () => void): void }).setImmediate(done));
    await step();
  }
}
