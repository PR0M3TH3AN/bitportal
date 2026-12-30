/**
 * Something small of one account's, kept on this device where nobody else can read it: the way of the words not sent
 * (agents/drafts.ts), for a thing that several pages change. A page never writes back what it last saw: it reads what is
 * there, changes that, and writes it, one page at a time.
 */
import type { NostrEvent } from "@nswp/core";
import type { Vault } from "./sync.js";

const NOTE_KIND = 30078, DAY = 86_400_000, KEPT_MS = 9 * DAY, WAIT_MS = 15_000;
interface Stored { owner: string; at: number; lock: NostrEvent; box: string }

export interface SealedBoxOptions {
  /** Its place in the browser's storage, and the name of the lock. */
  key: string;
  vault(owner: string): Promise<Vault | null>;
  /** Not for somebody signed in for this visit only: nothing of theirs is put on the device. */
  mayKeep(owner: string): boolean;
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  /** One page at a time reads and writes. */
  alone?<T>(work: () => Promise<T>): Promise<T>;
  now?(): number;
  /** How long it stays after its last change while nobody is signed in: nine days, where nothing else is said. */
  keptMs?: number;
}
const b64 = (bytes: Uint8Array): string => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (text: string): Uint8Array<ArrayBuffer> => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const soon = <T>(work: Promise<T>): Promise<T> => new Promise((done, no) => {
  const timer = setTimeout(() => no(Error("no answer")), WAIT_MS);
  work.then(done, no).finally(() => clearTimeout(timer));
});

export function sealedBox<T>(o: SealedBoxOptions, read: (raw: unknown) => T, empty: (value: T) => boolean) {
  const storage = o.storage ?? localStorage, now = o.now ?? Date.now;
  const alone = o.alone ?? (<R>(work: () => Promise<R>): Promise<R> => (navigator.locks ? (navigator.locks.request(o.key, work) as Promise<R>) : work()));
  let mine: { owner: string; lock: NostrEvent; key: CryptoKey } | null = null, epoch = 0;

  const stored = (): Stored | null => {
    try {
      const v = JSON.parse(storage.getItem(o.key) ?? "null") as Stored | null;
      return v && typeof v.at === "number" && typeof v.box === "string" && v.lock?.kind === NOTE_KIND && v.lock.pubkey === v.owner ? v : null;
    } catch { return null; }
  };
  const unlock = async (owner: string, was: Stored | null): Promise<typeof mine> => {
    if (mine?.owner === owner && (!was || was.lock.id === mine.lock.id)) return mine;
    const at = epoch, vault = await soon(o.vault(owner));
    if (!vault || vault.pubkey !== owner) return null;
    const raw = was ? unb64(await soon(vault.open(was.lock))) : crypto.getRandomValues(new Uint8Array(32));
    // A note that is never sent anywhere: only their signer opens it, and the device's own key is in it.
    const lock = was?.lock ?? await soon(vault.sign({ kind: NOTE_KIND, created_at: Math.floor(now() / 1000), tags: [["d", o.key.replace(":", "/")]], content: await soon(vault.seal(b64(raw))) }));
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    raw.fill(0);
    const got = { owner, lock, key };
    if (at === epoch) mine = got;
    return got;
  };
  const open = async (key: CryptoKey, box: string): Promise<T> => {
    try {
      const all = unb64(box);
      return read(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, key, all.slice(12)))));
    } catch { return read(null); }
  };

  return {
    /** What is there, changed by `change` where given, or null where it can't be opened or kept just now. */
    async use(owner: string, change?: (value: T) => void): Promise<T | null> {
      const at = epoch;
      return alone(async () => {
        let was = stored();
        if (was && was.owner !== owner) {
          // Somebody else's: nobody's here any more.
          storage.removeItem(o.key);
          was = null;
        }
        if (!was && !change) return read(null);
        if (!was && !o.mayKeep(owner)) return null;
        const got = await unlock(owner, was);
        if (!got || at !== epoch) return null;
        const value = was ? await open(got.key, was.box) : read(null), before = JSON.stringify(value);
        change?.(value);
        const after = JSON.stringify(value);
        if (!change || (was && before === after)) return value;
        if (!o.mayKeep(owner) && after.length > before.length) return null;
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, got.key, new TextEncoder().encode(after)));
        if (at !== epoch) return null;
        if (empty(value)) storage.removeItem(o.key);
        else storage.setItem(o.key, JSON.stringify({ owner, at: now(), lock: got.lock, box: b64(new Uint8Array([...iv, ...sealed])) } satisfies Stored));
        return value;
      }).catch(() => null);
    },
    /** Nobody is signed in any more: the key goes from this page, and what is kept stays sealed where it is. */
    lock(): void {
      epoch++;
      mine = null;
      const was = stored();
      if (was && now() - was.at >= (o.keptMs ?? KEPT_MS)) storage.removeItem(o.key);
    },
    /** They signed out here: all of it goes at once. */
    forget(): void {
      epoch++;
      mine = null;
      storage.removeItem(o.key);
    },
  };
}
