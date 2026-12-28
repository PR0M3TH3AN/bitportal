import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { finalizeEvent, type NostrEvent } from "@nswp/core";
import { commentsInbox, troubleWords } from "../src/shared/comments-inbox.js";
import { openingPace } from "../src/shared/opening-pace.js";
import type { AgentsSocket } from "../src/shared/agents.js";
import { COMMENTS_LABEL, type SpatialComment } from "../src/shared/spatial-comment.js";
import { comment, FAKED, line, NOW, person, quiet, wraps } from "./helpers-comments.js";

beforeEach(() => { vi.useFakeTimers(FAKED); });
afterEach(() => { vi.useRealTimers(); });
const me = person(3), other = person(4), RELAY = "wss://inbox.example";

/** A relay in this test's own memory. Nothing here can reach a real one. */
function relay(o: { auth?: boolean; deny?: boolean; shut?: string; deaf?: boolean } = {}) {
  const made: { ws: AgentsSocket; said: unknown[][]; sub: string }[] = [], events: NostrEvent[] = [];
  const say = (at: (typeof made)[number], words: unknown[]) => at.ws.onmessage?.({ data: JSON.stringify(words) });
  const serve = (at: (typeof made)[number]) => { for (const e of events) say(at, ["EVENT", at.sub, e]); say(at, ["EOSE", at.sub]); };
  const socket = (url: string): AgentsSocket => {
    expect(url).toBe(RELAY);
    const at = { said: [] as unknown[][], sub: "", ws: null as unknown as AgentsSocket };
    at.ws = { readyState: 1, onopen: null, onmessage: null, onclose: null, onerror: null, close() {}, send(data) {
      const m = JSON.parse(data) as unknown[];
      at.said.push(m);
      if (o.deaf) return;
      if (o.shut && m[0] === "REQ") return say(at, ["CLOSED", m[1], o.shut]);
      if (m[0] === "REQ") (at.sub = m[1] as string), o.auth && !at.said.some((s) => s[0] === "AUTH") ? (say(at, ["AUTH", "challenge"]), say(at, ["CLOSED", at.sub, "auth-required: sign in"])) : serve(at);
      if (m[0] === "AUTH") say(at, ["OK", (m[1] as NostrEvent).id, !o.deny, o.deny ? "restricted: not you" : ""]);
    } };
    made.push(at);
    queueMicrotask(() => at.ws.onopen?.());
    return at.ws;
  };
  return { made, events, socket, o, send: (e: NostrEvent) => { events.push(e); for (const at of made) say(at, ["EVENT", at.sub, e]); } };
}
function inbox(r: ReturnType<typeof relay>, o: { paced?: () => Promise<void>; known?: string[]; full?: () => unknown; who?: { me: string | null }; relays?: () => Promise<string[]>; vault?: () => Promise<typeof me.vault | null> } = {}) {
  const came: { c: SpatialComment; at: number; wraps: string[] }[] = [], who = o.who ?? { me: me.pubkey };
  const box = commentsInbox({
    me: () => who.me, vault: o.vault ?? (async () => me.vault), relays: o.relays ?? (async () => [RELAY]), socket: r.socket, paced: o.paced ?? (async () => {}),
    known: (w) => o.known?.includes(w) ?? false, came: (_me, c, at, w) => (came.push({ c, at, wraps: w }), o.full?.()),
  });
  return { box, came, who };
}
const settle = () => quiet(() => vi.advanceTimersByTimeAsync(1));
/** Unpacking is done elsewhere in the browser, in its own time. */
const until = async (is: () => boolean) => { while (!is()) await settle(); };

it("shows one made while Agents was closed, moved back two days, and one made while it is open", async () => {
  const r = relay(), early = comment({ marks: Array.from({ length: 12 }, (_, i) => ({ mode: "tip" as const, pointsMm: line(384, i * 91_003) })) });
  const parts = await wraps(me, me.pubkey, early, { back: 2 * 86_400 });
  r.events.push(...parts.reverse());
  const { box, came } = inbox(r);
  box.look();
  await settle();
  expect(r.made[0]!.said[0]).toEqual(["REQ", expect.any(String), { kinds: [1059], "#p": [me.pubkey], "#L": [COMMENTS_LABEL], since: NOW / 1000 - 9 * 86_400 }]);
  await until(() => came.length > 0);
  expect(came[0]).toMatchObject({ c: { id: early.id, text: early.text }, at: NOW / 1000 });
  expect(came[0]!.wraps.sort()).toEqual(parts.map((p) => p.id).sort());
  const [later] = await wraps(me, me.pubkey, comment({ id: "b2".repeat(12), text: "Another" }));
  r.send(later!);
  r.send(later!);
  await until(() => came.length > 1);
  expect(came.map((x) => x.c.text)).toEqual([early.text, "Another"]);
  box.stop();
});

it("takes nothing somebody else sealed, nothing to anybody else, and nothing without the label or past its end", async () => {
  const r = relay(), { box, came } = inbox(r), start = me.asked.open;
  const [forged] = await wraps(other, me.pubkey, comment());
  const [letter] = await wraps(me, me.pubkey, comment(), { to: other.pubkey });
  const [bare] = await wraps(me, me.pubkey, comment(), { tags: [] });
  const [ended] = await wraps(me, me.pubkey, comment(), { tags: [["L", COMMENTS_LABEL], ["expiration", String(NOW / 1000 - 1)]] });
  const [theirs] = await wraps(me, other.pubkey, comment());
  const [good] = await wraps(me, me.pubkey, comment());
  const [last] = await wraps(me, me.pubkey, comment({ id: "e5".repeat(12) }));
  // The newest is opened first, so the good one stands before the others here.
  r.events.push(last!, forged!, letter!, bare!, ended!, theirs!, { ...good!, content: `${good!.content}x` });
  box.look();
  await until(() => came.length > 0 && me.asked.open - start >= 5);
  await settle();
  expect(came.map((x) => x.c.id)).toEqual(["e5".repeat(12)]);
  // Two openings for the good one, one for the stranger's, two for their own letter, none for the rest.
  expect(me.asked.open - start).toBe(5);
  box.stop();
});

it("opens nothing again that it knows, and signs in where the relay asks", async () => {
  const r = relay({ auth: true }), [known] = await wraps(me, me.pubkey, comment()), [fresh] = await wraps(me, me.pubkey, comment({ id: "c3".repeat(12) }));
  me.vault.relayAuth = async (url, challenge) => finalizeEvent({ kind: 22242, created_at: NOW / 1000, tags: [["relay", url], ["challenge", challenge]], content: "" }, me.secret);
  r.events.push(known!, fresh!);
  const { box, came } = inbox(r, { known: [known!.id] });
  box.look();
  await until(() => came.length > 0);
  expect(r.made[0]!.said.map((s) => s[0])).toEqual(["REQ", "AUTH", "REQ"]);
  expect(came.map((x) => x.c.id)).toEqual(["c3".repeat(12)]);
  box.stop();
});

it("signs in through sign where the sign-in address has no way of its own for it", async () => {
  const r = relay({ auth: true }), [fresh] = await wraps(me, me.pubkey, comment({ id: "d4".repeat(12) }));
  me.vault.relayAuth = undefined;
  r.events.push(fresh!);
  const { box, came } = inbox(r);
  box.look();
  await until(() => came.length > 0);
  const auth = r.made[0]!.said.find((s) => s[0] === "AUTH")![1] as NostrEvent;
  expect([auth.kind, auth.pubkey, auth.tags]).toEqual([22242, me.pubkey, [["relay", RELAY], ["challenge", "challenge"]]]);
  expect(came.map((x) => x.c.id)).toEqual(["d4".repeat(12)]);
  box.stop();
});

it("says why nothing comes, after a second try, and stops saying it once it does", async () => {
  const after = async (ms: number) => { await vi.advanceTimersByTimeAsync(ms); await settle(); };
  const [fresh] = await wraps(me, me.pubkey, comment({ id: "e5".repeat(12) }));
  // The relay doesn't take the sign-in.
  const r = relay({ auth: true, deny: true }), { box, came } = inbox(r);
  r.events.push(fresh!);
  box.look();
  await settle();
  expect([r.made.length, box.trouble()]).toEqual([1, null]);
  await after(3_100);
  expect([r.made.length, box.trouble()]).toEqual([2, { why: "sign", relay: RELAY }]);
  expect(troubleWords(box.trouble())).toBe("Comments from worlds may be missing: signing in to inbox.example didn’t work. Trying again…");
  r.o.deny = false;
  await after(10_100);
  await until(() => came.length > 0);
  expect(box.trouble()).toBeNull();
  box.stop();
  // The signer signs nothing, as with a sign-in address that has no way for it.
  const s = relay({ auth: true }), none = inbox(s, { vault: async () => ({ ...me.vault, relayAuth: undefined, sign: async () => { throw Error("no"); } }) as unknown as typeof me.vault });
  none.box.look();
  await settle();
  await after(3_100);
  expect(none.box.trouble()).toEqual({ why: "sign", relay: RELAY });
  none.box.stop();
  expect(none.box.trouble()).toBeNull();
  // It says no, or nothing at all.
  for (const [how, why] of [[{ shut: "rate-limited: slow down" }, "refused"], [{ deaf: true }, "silent"]] as const) {
    const q = inbox(relay(how));
    q.box.look();
    await settle();
    await after(45_000);
    expect(q.box.trouble()?.why).toBe(why);
    q.box.stop();
  }
  // Nobody tells where their messages reach them. No list at all is no trouble: nothing can wait there.
  const lost = inbox(relay(), { relays: async () => { throw Error("no relay answered"); } }), without = inbox(relay(), { relays: async () => [] });
  for (const { box } of [lost, without]) { box.look(); await settle(); box.look(); await settle(); }
  expect([lost.box.trouble(), without.box.trouble()]).toEqual([{ why: "list" }, null]);
  lost.box.stop();
  without.box.stop();
});

it("shares the page's count of openings, and holds a flood to its own", async () => {
  const r = relay();
  for (let i = 0; i < 60; i++) r.events.push((await wraps(other, me.pubkey, comment()))[0]!);
  const paced = vi.fn(openingPace(Date.now, 1000)), { box } = inbox(r, { paced });
  box.look();
  await settle();
  await vi.advanceTimersByTimeAsync(1000);
  expect(paced).toHaveBeenCalledTimes(40);
  box.stop();
});

it("listens no longer than they look, asks anew when they are back, and stops for somebody else", async () => {
  const r = relay(), { box, came, who } = inbox(r);
  box.look();
  await settle();
  await vi.advanceTimersByTimeAsync(120_000);
  r.send((await wraps(me, me.pubkey, comment()))[0]!);
  await settle();
  expect(came).toEqual([]);
  box.look();
  await until(() => came.length > 0);
  expect(r.made).toHaveLength(2);
  expect(came).toHaveLength(1);
  who.me = null;
  box.look();
  r.send((await wraps(me, me.pubkey, comment({ id: "d4".repeat(12) })))[0]!);
  await settle();
  expect(came).toHaveLength(1);
});

it("asks again for one there was no room for", async () => {
  const r = relay();
  let answer = "full";
  r.events.push((await wraps(me, me.pubkey, comment()))[0]!);
  const { box, came } = inbox(r, { full: () => answer });
  box.look();
  await until(() => came.length > 0);
  await vi.advanceTimersByTimeAsync(120_000);
  answer = "kept";
  box.look();
  await until(() => came.length > 1);
  await vi.advanceTimersByTimeAsync(120_000);
  box.look();
  await settle();
  expect(came).toHaveLength(2);
  box.stop();
});
