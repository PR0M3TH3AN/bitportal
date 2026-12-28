/**
 * Keeping a visitor's settings with their profile, as it runs on a page:
 * who signs and seals, where the note is kept, and when a round is made.
 * What a round does, and what may be in the note, is sync.ts.
 *
 * A round is made when a page comes up, and again when the page is put away
 * if anything changed. Nothing is ever waited for: the page has already
 * started from what this browser keeps.
 */
import { DEFAULT_RELAYS, finalizeEvent, getConversationKey, getPublicKey, latestAddressable, nip44Decrypt, nip44Encrypt, publishEvent as sendTo, verifyEvent, WORLD_KIND, type NostrEvent } from "@nswp/core";
// Relays are asked and sent to with a backup behind them (NIP-66): the kit tries relays that monitors found working when none of these answers.
import { publishBacked as publishEvent, queryBacked as queryRelays } from "nswp-sdk/ui";
import bundleJson from "../starter/starter-set.json";
import { ARCHIVE_D, syncArchive } from "./agent-library.js";
import { COMPUTERS_D, keepComputers, recordShelf } from "./computers-record.js";
import { noneThere } from "./none-there.js";
import { relaySignIn, type RelaySigner } from "./relay-sign-in.js";
import { noteLeftOff } from "./saved.js";
import { asks, knownSignedIn, quietVault, readSignedIn } from "./session.js";
import { loadSettings } from "./settings.js";
import { reconcileSaved, SETTINGS_D, SETTINGS_KIND, syncOnce, WANTED_KEY, type DoorPointer, type Shelf, type SyncOutcome, type Vault } from "./sync.js";

const store = (): Storage | null => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

/**
 * The note's home: the visitor's own relays, the ones BitPortal already reads. One of these that asks who they are
 * before it takes the note is told by `signer`; a backup that asks isn't.
 */
export const relayShelf = (signer?: RelaySigner, address=SETTINGS_D): Shelf => ({
  async fetch(pubkey) {
    const { relays } = loadSettings();
    const res = await queryRelays(relays, { kinds: [SETTINGS_KIND], authors: [pubkey], "#d": [address], limit: 4 }, 4000);
    const mine = res.events.filter((e) => e.kind === SETTINGS_KIND && e.pubkey === pubkey && verifyEvent(e) && e.tags.some((t) => t[0] === "d" && t[1] === address));
    const none = noneThere(relays, res.relays, store(), Date.now());
    const note = latestAddressable(mine)[0];
    // Not found is not the same as there being no note, and must not look like it (none-there.ts).
    if (!note && !none) throw new Error("no note found, and not every relay answered");
    return note ?? null;
  },
  async put(event) {
    const { relays } = loadSettings(), auth = relaySignIn(signer, relays);
    const sent = await publishEvent(relays, event, { publish: (to, e, ms, o) => sendTo(to, e, ms, { ...o, auth }) });
    return Object.values(sent.relays).some((answer) => answer === "ok");
  },
});

// ---- for trying it without anyone signing in --------------------------------------------------------------
// `?signer=test` stands in a throwaway key, made in this tab and gone with it, and a shelf that is this tab's own
// storage. Nothing is signed in, and nothing reaches a relay: it is how the round trip is tried by a test.
const TEST_KEY = "bitportal:test-sync-key";
const TEST_SHELF = "bitportal:test-sync-shelf";
export const testing = (): boolean => new URLSearchParams(location.search).get("signer") === "test";
function testVault(): Vault {
  let hex = sessionStorage.getItem(TEST_KEY);
  if (!hex || !/^[0-9a-f]{64}$/.test(hex)) {
    hex = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("");
    sessionStorage.setItem(TEST_KEY, hex);
  }
  const secret = Uint8Array.from(hex.match(/../g)!.map((h) => Number.parseInt(h, 16)));
  const pubkey = getPublicKey(secret);
  const key = getConversationKey(secret, pubkey);
  return { pubkey, sign: async (t) => finalizeEvent(t, secret), seal: async (text) => nip44Encrypt(text, key), open: async (note) => nip44Decrypt(note.content, key) };
}
const testShelf = (d = SETTINGS_D): Shelf => ({
  async fetch(pubkey) {
    try {
      const note = JSON.parse(sessionStorage.getItem(d === SETTINGS_D ? TEST_SHELF : `${TEST_SHELF}:${d}`) ?? "null") as NostrEvent | null;
      return note && note.pubkey === pubkey && verifyEvent(note) ? note : null;
    } catch {
      return null;
    }
  },
  async put(event) {
    sessionStorage.setItem(d === SETTINGS_D ? TEST_SHELF : `${TEST_SHELF}:${d}`, JSON.stringify(event));
    return true;
  },
});
/**
 * Who signs in to a relay, only where they allowed messages here: a relay's sign-in is part of that (session.ts). Asked
 * for without it, BitLogin refuses, and tells the person that BitPortal asked for more than they allowed.
 */
const signsIn = (vault: SyncVault): RelaySigner | undefined => (asks().includes("messages") ? vault : undefined);
const shelf = (vault: SyncVault): Shelf => (testing() ? testShelf() : relayShelf(signsIn(vault)));
const computersShelf = (vault: SyncVault): Shelf => (testing() ? testShelf(COMPUTERS_D) : recordShelf(loadSettings().relays, signsIn(vault)));

/** Who the visitor is for this, and what signs and seals for them. Null for a guest, or a profile that is locked here. */
type SyncVault = Vault & RelaySigner & { close?(): void };
async function vaultNow(): Promise<SyncVault | null> {
  if (testing()) return testVault();
  const who = await readSignedIn();
  return who ? await quietVault(who.pubkey) : null;
}

/** An announcement for a saved door, from the list that ships with this page. */
const bundled = new Map<string, NostrEvent>();
for (const event of (bundleJson as unknown as { worlds: NostrEvent[] }).worlds) {
  const d = event.tags.find((t) => t[0] === "d")?.[1];
  if (d) bundled.set(`${event.kind}:${event.pubkey}:${d}`, event);
}

/** Doors heard of from the profile whose announcements aren't here yet: ask the relays for them. */
async function fetchWanted(all: DoorPointer[], missing: DoorPointer[]): Promise<void> {
  if (!missing.length || testing()) return;
  const parts = missing.map((m) => m.id.split(":")).filter((p) => p.length >= 3 && Number(p[0]) === WORLD_KIND);
  if (!parts.length) return;
  try {
    const res = await queryRelays(loadSettings().relays, { kinds: [WORLD_KIND], authors: [...new Set(parts.map((p) => p[1]!))], "#d": [...new Set(parts.map((p) => p.slice(2).join(":")))] }, 4000);
    const found = new Map<string, NostrEvent>();
    for (const e of latestAddressable(res.events.filter((x) => verifyEvent(x)))) {
      const d = e.tags.find((t) => t[0] === "d")?.[1];
      if (d) found.set(`${e.kind}:${e.pubkey}:${d}`, e);
    }
    reconcileSaved(store(), all, (id) => found.get(id) ?? bundled.get(id) ?? null);
  } catch {
    /* asked for again next time */
  }
}

/** The record of their computers, written behind the rounds: nobody waits for it. One at a time; of more, the last. */
let recording = false, nextRecord: [SyncVault, () => boolean] | null = null;
function recordBehind(vault: SyncVault, current: () => boolean): void {
  if (recording) {
    nextRecord?.[0].close?.();
    nextRecord = [vault, current];
    return;
  }
  recording = true;
  void keepComputers({ store: store(), vault, current, shelf: computersShelf(vault), relays: () => [...loadSettings().relays, ...DEFAULT_RELAYS] }).catch(() => "unsent").then(() => {
    vault.close?.();
    recording = false;
    const next = nextRecord;
    nextRecord = null;
    if (next) recordBehind(...next);
  });
}

let running: Promise<SyncOutcome> | null = null;
/**
 * One round, if someone is signed in here: their settings are kept with their
 * profile, sealed, with nothing to turn on (sync.ts). Tells the page what
 * arrived (`bitportal:synced`) so it can say so.
 */
export function runSync(afterPending = false): Promise<SyncOutcome> {
  // A press during startup must observe edits made after the first snapshot.
  if (running) return afterPending ? running.then(() => runSync()) : running;
  running = (async (): Promise<SyncOutcome> => {
    const nothing: SyncOutcome = { took: [], sent: false, wanted: null };
    const vault = await vaultNow();
    let behind = false;
    if (!vault) return { ...nothing, why: "locked" };
    try {
      const current = () => testing() || knownSignedIn()?.pubkey === vault.pubkey;
      const out = await syncOnce({ store: store(), vault, current, shelf: shelf(vault), find: (id) => bundled.get(id) ?? null });
      if (!current()) return { ...nothing, why: "account_changed" };
      const archiveShelf=testing() ? testShelf(ARCHIVE_D) : relayShelf(signsIn(vault),ARCHIVE_D);
      if (await syncArchive(store(),vault,archiveShelf,current).catch(()=>false)) out.took.push("agent-archive");
      if (!current()) return { ...nothing, why: "account_changed" };
      if (out.wanted && out.missing?.length) await fetchWanted(out.wanted, out.missing);
      else if (!out.wanted) {
        // Doors still wanted from an earlier round.
        try {
          const still = JSON.parse(store()?.getItem(WANTED_KEY) ?? "[]") as DoorPointer[];
          const here = (JSON.parse(store()?.getItem("bitportal:saved") ?? "[]") as DoorPointer[]).map((s) => ({ id: s.id, slot: s.slot, savedAt: s.savedAt }));
          if (Array.isArray(still) && still.length) await fetchWanted([...here, ...still], still);
        } catch {
          /* nothing wanted */
        }
      }
      if (out.leftOff) {
        noteLeftOff(out.leftOff.length);
        console.info(`BitPortal: doors left off, since only so many are kept: ${out.leftOff.join(", ")}`);
      }
      window.dispatchEvent(new CustomEvent("bitportal:synced", { detail: out }));
      // Only from a list that is up to date with their account.
      if (!out.why) {
        behind = true;
        recordBehind(vault, current);
      }
      return out;
    } finally {
      if (!behind) vault.close?.();
    }
  })().finally(() => {
    running = null;
  });
  return running;
}

/** Make a round as the page comes up, and another as it is put away. Call once on a page. */
export function startSync(): void {
  void runSync();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void runSync();
  });
}
