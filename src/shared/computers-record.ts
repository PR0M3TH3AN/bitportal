/**
 * The computers of Agents as a record of their own on the person's relays, `bitportal/agents-computers`, beside the
 * settings' note (sync.ts) that has them too. It is written for the sign-in address: that one shows a person their
 * sessions elsewhere, and sends only to computers on this list, without reading everything else BitPortal keeps. That
 * address doesn't know which relays somebody has set here, so it lies on BitRelay always, and where they write.
 *
 * BitPortal itself goes by the settings and reads nothing back from here. The record is joined with what lies there
 * before it is written, computer by computer by date, so that a browser that is behind takes none away. It is sealed
 * to the person's own key like the settings, and ends 90 days after it was last signed: nothing else ever clears it.
 */
import { BITRELAY, latestAddressable, publishEvent, queryRelays, verifyEvent, type NostrEvent, type RelayAuth } from "@nswp/core";
import { AGENT_HOST_LIMIT, hostsOf, joinHosts, loadAgentHosts, loadForgotten, parseAgentHosts, parseForgotten, withLegacyRelays, type AgentHost, type ForgottenHost } from "./agent-hosts.js";
import { writeRelays } from "./publishing.js";
import { markOf, SETTINGS_KIND, type Shelf, type Vault } from "./sync.js";

export const COMPUTERS_D = "bitportal/agents-computers";
/** What this browser last saw there: whose, a mark of it, and when. */
export const RECORD_KEY = "bitportal:agents-computers-kept";
/** The same list is looked at again after this long, in case the relays lost it. */
const AGAIN_MS = 86_400_000;
/** How long the record lasts, and with how much left it is signed anew, in seconds. */
const LASTS_S = 90 * 86_400, RENEW_S = 60 * 86_400;

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
interface Lists { hosts: AgentHost[]; forgotten: ForgottenHost[] }

const byKey = <T extends { pubkey: string }>(list: T[]): T[] => [...list].sort((a, b) => (a.pubkey < b.pubkey ? -1 : 1));
/** The record's text, the same for the same lists: whose they are is not said, as the note is theirs. */
export function recordText({ hosts, forgotten }: Lists): string {
  return JSON.stringify({
    v: 1,
    computers: byKey(hosts).map(({ pubkey, name, relays, addedAt, changedAt }) => ({ pubkey, name, relays, addedAt, ...(changedAt === undefined ? {} : { changedAt }) })),
    forgotten: byKey(forgotten).map(({ pubkey, at }) => ({ pubkey, at })),
  });
}
/** A record's text, opened, as `owner`'s lists. Throws on one that isn't of this kind: it is not written over. */
export function readRecord(text: string, owner: string): Lists {
  const v = JSON.parse(text) as { v?: unknown; computers?: unknown; forgotten?: unknown } | null;
  if (v?.v !== 1) throw new Error("another version");
  const owned = (list: unknown): unknown[] => (Array.isArray(list) ? list.map((x: unknown) => ({ ...(x as object), owner })) : []);
  return { hosts: parseAgentHosts(owned(v.computers)), forgotten: parseForgotten(owned(v.forgotten)) };
}

/**
 * Where the record lies: BitRelay, their relays here, and those of their own list (NIP-65), at most six of these. A relay
 * that asks who they are is told, as BitRelay asks at a save: by the sign-in address's own way for it where its client
 * has one, else signed as BitAgents' own connections sign it (agents.ts). `put` is done once BitRelay has it, the one place always looked in.
 */
export function recordShelf(relays: string[], signer?: Pick<Vault, "sign"> & { relayAuth?(relay: string, challenge: string): Promise<NostrEvent> }): Shelf {
  const auth: RelayAuth = async (relay, challenge) => {
    try {
      return (await (signer?.relayAuth
        ? signer.relayAuth(relay, challenge)
        : signer?.sign({ kind: 22242, created_at: Math.floor(Date.now() / 1000), tags: [["relay", relay], ["challenge", challenge]], content: "" }))) ?? null;
    } catch {
      return null;
    }
  };
  const here = [...new Set([BITRELAY, ...relays])];
  let all: Promise<string[]> | null = null;
  const everywhere = (pubkey: string): Promise<string[]> => (all ??= queryRelays(here, { kinds: [10002], authors: [pubkey], limit: 4 }, 4000, { auth })
    .then((res) => [...new Set([...here, ...writeRelays(res.events.filter((e) => verifyEvent(e)), pubkey, []).relays])], () => here));
  return {
    async fetch(pubkey) {
      const where = await everywhere(pubkey);
      // BitRelay by itself: beside others the kit waits for it half a second only, and its sign-in may take longer.
      const [first, rest] = await Promise.all([[BITRELAY], where.filter((url) => url !== BITRELAY)].map((relays) =>
        queryRelays(relays, { kinds: [SETTINGS_KIND], authors: [pubkey], "#d": [COMPUTERS_D], limit: 4 }, 4000, { auth })));
      const note = latestAddressable([...first!.events, ...rest!.events].filter((e) => ours(e, pubkey) && verifyEvent(e)))[0];
      // None found is none there only by BitRelay's own word, as it always lies there. Another silent one holds nothing
      // up: the list here is their account's already.
      if (!note && first!.relays[BITRELAY] !== "eose") throw new Error("BitRelay didn't answer");
      return note ?? null;
    },
    async put(event) {
      const others = (await everywhere(event.pubkey)).filter((url) => url !== BITRELAY);
      // By itself for the same reason: given up on after half a second, the record would be signed anew each round.
      const [first] = await Promise.all([publishEvent([BITRELAY], event, 6000, { auth }), others.length ? publishEvent(others, event, 6000, { auth }) : null]);
      return first.relays[BITRELAY] === "ok";
    },
  };
}

/**
 * Makes the record say what this browser's list says, after a round of the settings has brought that up to date. It asks
 * a relay only where the list has changed since, or once a day. `relays`: where an old pairing without any listens.
 */
export async function keepComputers(o: { store: Store | null; vault: Vault; shelf: Shelf; relays: () => string[]; current?: () => boolean; now?: number }): Promise<"same" | "sent" | "unsent" | "none"> {
  const now = o.now ?? Date.now(), owner = o.vault.pubkey;
  const mine: Lists = {
    hosts: hostsOf(loadAgentHosts(o.store), owner).map((h) => withLegacyRelays(h, o.relays)).filter((h) => h.relays.length),
    forgotten: loadForgotten(o.store).filter((f) => f.owner === owner),
  };
  if (!mine.hosts.length && !mine.forgotten.length) return "none";
  const mark = markOf(recordText(mine));
  const kept = json(o.store?.getItem(RECORD_KEY)) as { who?: unknown; mark?: unknown; at?: unknown } | null;
  if (kept?.who === owner && kept.mark === mark && typeof kept.at === "number" && now >= kept.at && now - kept.at < AGAIN_MS) return "same";
  const remember = (): void => {
    try { o.store?.setItem(RECORD_KEY, JSON.stringify({ who: owner, mark, at: now })); } catch { /* asked again next time */ }
  };
  try {
    // One that can't be fetched, opened or read is no reason to write over it.
    const note = await o.shelf.fetch(owner);
    const was = note && ours(note, owner) ? await o.vault.open(note) : null;
    const theirs = was === null ? { hosts: [], forgotten: [] } : readRecord(was, owner);
    const forgotten = parseForgotten([...mine.forgotten, ...theirs.forgotten]);
    const hosts = joinHosts(mine.hosts, theirs.hosts, forgotten);
    const text = recordText({ hosts, forgotten });
    if (hosts.length > AGENT_HOST_LIMIT) return "unsent";
    // It says so already: the same note goes once more to every place, for one that lost it or never had it.
    const left = Number(note?.tags.find((t) => t[0] === "expiration")?.[1] ?? 0) - now / 1000;
    if (o.current && !o.current()) return "unsent";
    if (was !== null && text === recordText(theirs) && left > RENEW_S) {
      return (await o.shelf.put(note!)) ? (remember(), "same") : "unsent";
    }
    const sealed = await o.vault.seal(text), at = Math.max(Math.floor(now / 1000), (note?.created_at ?? 0) + 1);
    if (o.current && !o.current()) return "unsent";
    const signed = await o.vault.sign({ kind: SETTINGS_KIND, created_at: at, tags: [["d", COMPUTERS_D], ["expiration", String(at + LASTS_S)]], content: sealed });
    if (o.current && !o.current()) return "unsent";
    if (!(await o.shelf.put(signed))) return "unsent";
    return remember(), "sent";
  } catch {
    return "unsent";
  }
}

const ours = (note: NostrEvent, owner: string): boolean => note.kind === SETTINGS_KIND && note.pubkey === owner && note.tags.some((t) => t[0] === "d" && t[1] === COMPUTERS_D);
function json(text: string | null | undefined): unknown {
  try { return JSON.parse(text ?? "null"); } catch { return null; }
}
