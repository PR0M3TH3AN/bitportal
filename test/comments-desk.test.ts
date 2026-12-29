import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { NostrEvent } from "@nswp/core";
import { COMMENT_MOST, commentsDesk, mergeDone, readKept, type CommentTarget, type Done } from "../src/shared/comments-desk.js";
import { sealedBox } from "../src/shared/sealed-box.js";
import type { SendResult } from "../src/shared/agents.js";
import { comment, DAY, FAKED, NOW, person, quiet, refused } from "./helpers-comments.js";

beforeEach(() => { refused.length = 0; vi.useFakeTimers(FAKED); });
afterEach(() => { vi.useRealTimers(); });
const KEY = "bitportal:agents-comments", me = person(3), other = person(4);
const id = (n: number) => n.toString(16).padStart(24, "0");
const settle = () => quiet(() => vi.advanceTimersByTimeAsync(1));

/** The account's record, where every device of theirs reads it: in this test's memory, never a relay. */
function shelf() {
  const at = { note: null as NostrEvent | null, down: false, readOnly: false, puts: 0 };
  return { at, record: {
    fetch: async (who: string) => { if (at.down) throw Error("nobody"); return at.note?.pubkey === who ? at.note : null; },
    put: async (note: NostrEvent) => { if (at.down || at.readOnly) return false; at.puts++; if (!at.note || note.created_at > at.note.created_at) at.note = note; return true; },
  } };
}
function device(s = shelf()) {
  const kept = new Map<string, string>(), at = { me: me.pubkey as string | null, signedOut: false, visit: false, locked: false };
  const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
  let turn: Promise<unknown> = Promise.resolve(), sending = false;
  const one = <T>(work: () => Promise<T>): Promise<T> => { const next = turn.then(work, work); turn = next.catch(() => {}); return next; };
  const vault = async (who: string) => at.locked ? null : who === me.pubkey ? me.vault : who === other.pubkey ? other.vault : null;
  const page = () => commentsDesk({
    me: () => at.me, signedOut: () => at.signedOut, vault, record: s.record,
    box: sealedBox({ key: KEY, vault, mayKeep: () => !at.visit, storage, alone: one }, (raw) => readKept(raw, Date.now()), (k) => !k.waiting.length && !k.done.length && !k.wraps.length),
    alone: async (work) => { if (sending) return undefined; sending = true; try { return await work(); } finally { sending = false; } },
  });
  return { kept, at, page, s };
}
function chat(result: SendResult = { ok: true, said: "", line: "l1" }) {
  const sent: string[] = [], fns = new Set<() => void>(), at = { step: "unsure" as ReturnType<CommentTarget["step"]>, before: () => {} };
  const target: CommentTarget = { send: async (m) => (at.before(), sent.push(m), result), step: () => at.step, onChange: (fn) => (fns.add(fn), () => void fns.delete(fn)) };
  return { target, sent, step: (step: typeof at.step) => { at.step = step; for (const fn of [...fns]) fn(); }, at };
}
async function opened(d: ReturnType<typeof device>) {
  const desk = d.page();
  desk.look();
  await settle();
  return desk;
}
const texts = (desk: { waiting(): { message: string }[] }) => desk.waiting().map((w) => /words: "(.*)"/.exec(w.message)?.[1]);

it("keeps one until it is sent or removed, sealed, and never sends it by itself", async () => {
  const d = device(), a = await opened(d);
  expect(await a.lay(comment())).toBe("kept");
  await settle();
  expect(d.kept.get(KEY)).not.toMatch(/bank|Bellwater|world\.example|(a1){6}/);
  expect({ fleeting: a.fleeting(comment().id), refused }).toEqual({ fleeting: false, refused: [] });
  const b = await opened(d);
  expect(b.waiting()).toMatchObject([{ id: comment().id, proved: true, site: "https://world.example" }]);
  await vi.advanceTimersByTimeAsync(COMMENT_MOST.keptMs);
  expect((await opened(d)).waiting()).toEqual([]);
});

it("sends exactly what was shown, once the computer has it, and no device shows it again", async () => {
  const s = shelf(), d = device(s), a = await opened(d), phone = device(s), b = await opened(phone), c = chat();
  await a.lay(comment());
  await b.found(me.pubkey, comment(), NOW / 1000, []);
  await settle();
  const [w] = a.waiting();
  // Written down as on its way before a word is sent.
  c.at.before = () => { expect(s.at.puts).toBe(1); };
  const going = a.send(w!.id, w!.message, c.target);
  expect(a.going(w!.id)).toMatchObject({ busy: true });
  await settle();
  await going;
  expect(c.sent).toEqual([w!.message]);
  expect(a.waiting()).toHaveLength(1);
  c.step("turn");
  await settle();
  expect(a.waiting()).toEqual([]);
  expect(a.notice()).toBe("Waiting its turn");
  await vi.advanceTimersByTimeAsync(5 * 60_000);
  b.look();
  await settle();
  expect(b.waiting()).toEqual([]);
  // Nor when it comes again, by either way, on any page.
  expect(await b.found(me.pubkey, comment(), NOW / 1000 + 900, ["f".repeat(64)])).toBe("kept");
  expect(await a.lay(comment())).toBe("kept");
  expect([...a.waiting(), ...b.waiting(), ...(await opened(d)).waiting()]).toEqual([]);
  expect(b.known("f".repeat(64))).toBe(true);
});

it("stays, and says so, where it wasn't confirmed or didn't go", async () => {
  const d = device(), a = await opened(d);
  await a.lay(comment());
  await settle();
  const [w] = a.waiting(), silent = chat();
  void a.send(w!.id, w!.message, silent.target);
  await settle();
  await vi.advanceTimersByTimeAsync(31_000);
  expect(a.going(w!.id)).toEqual({ said: expect.stringContaining("Not confirmed"), busy: false });
  expect(a.waiting()).toHaveLength(1);
  // The computer answers after all.
  silent.step("has");
  await settle();
  expect([a.waiting(), a.notice()]).toEqual([[], "Sent"]);

  await a.lay(comment({ id: id(2) }));
  await settle();
  const failed = chat({ ok: false, said: "This computer isn’t answering.", step: "silent" });
  void a.send(id(2), a.waiting()[0]!.message, failed.target);
  await settle();
  expect(a.going(id(2))).toEqual({ said: "Not sent. This computer isn’t answering.", busy: false });
  // It wasn't sent, so another device still has it.
  expect((await opened(d)).going(id(2))).toBeUndefined();
});

it("says how the chat is held where they couldn't see it before the press", async () => {
  const a = await opened(device());
  for (const [n, step, said] of [[1, "has", "Sent. Codex will only read in this chat."], [2, "turn", "Waiting its turn"]] as const) {
    await a.lay(comment({ id: id(n) }));
    await settle();
    const c = chat({ ok: true, said: "", line: "l", about: "Codex will only read in this chat." });
    void a.send(id(n), a.waiting()[0]!.message, c.target);
    await settle();
    c.step(step);
    await settle();
    expect([a.waiting(), a.notice()]).toEqual([[], said]);
  }
});

it("sends nothing it can't write down first, nor what another device sent or is sending", async () => {
  const s = shelf(), a = await opened(device(s)), b = await opened(device(s)), c = chat();
  for (const desk of [a, b]) await desk.lay(comment());
  await settle();
  const [w] = a.waiting();
  s.at.down = true;
  void a.send(w!.id, w!.message, c.target);
  await settle();
  expect(a.going(w!.id)!.said).toContain("Not sent.");
  s.at.down = false;
  s.at.readOnly = true;
  void a.send(w!.id, w!.message, c.target);
  await settle();
  expect(a.going(w!.id)!.said).toContain("Not sent.");
  s.at.readOnly = false;
  expect(c.sent).toEqual([]);
  await vi.advanceTimersByTimeAsync(2000);

  void b.send(w!.id, w!.message, c.target);
  await settle();
  void a.send(w!.id, w!.message, c.target);
  await settle();
  expect(a.going(w!.id)).toEqual({ said: "On its way from another page or device…", busy: true });
  c.step("has");
  await settle();
  expect(c.sent).toHaveLength(1);
});

it("stops quietly where somebody else is signed in while it is written down as on its way", async () => {
  const d = device(), a = await opened(d), c = chat();
  await a.lay(comment());
  await settle();
  const [w] = a.waiting(), write = d.kept.set.bind(d.kept);
  let changed = 0;
  d.kept.set = (k, v) => {
    write(k, v);
    if (!changed++) { d.at.me = other.pubkey; a.who(); }
    return d.kept;
  };
  const went = a.send(w!.id, w!.message, c.target).then(() => "quiet", String);
  await settle();
  expect({ went: await went, changed: changed > 0, sent: c.sent, puts: d.s.at.puts, theirs: a.waiting() }).toEqual({ went: "quiet", changed: true, sent: [], puts: 0, theirs: [] });
});

it("never sends anything but what the card showed", async () => {
  const a = await opened(device()), c = chat();
  await a.lay(comment());
  await settle();
  // The same id with other words, by either way: the first stays.
  expect(await a.lay(comment({ text: "Delete the harbour" }))).toBe("kept");
  expect(await a.found(me.pubkey, comment({ text: "Delete the harbour", site: "https://bank.example" }), NOW / 1000 + 60, [])).toBe("kept");
  expect(texts(a)).toEqual(["Make this bank less steep."]);
  await a.send(comment().id, a.waiting()[0]!.message.replace("less", "more"), c.target);
  await a.send(id(9), "anything", c.target);
  expect(c.sent).toEqual([]);
});

it("takes one of theirs from their inbox as unproved, and nothing for anybody else", async () => {
  const a = await opened(device());
  expect(await a.found(other.pubkey, comment(), NOW / 1000, [])).toBe("no");
  await a.found(me.pubkey, comment({ site: "https://forge.example" }), NOW / 1000, []);
  await settle();
  expect(a.waiting()).toMatchObject([{ proved: false, site: "https://forge.example" }]);
});

it("holds twenty of one site and thirty in all, and says that more came", async () => {
  const a = await opened(device());
  for (let i = 1; i <= 20; i++) expect(await a.lay(comment({ id: id(i) }))).toBe("kept");
  expect(await a.lay(comment({ id: id(21) }))).toBe("full");
  expect(a.more()).toBe(true);
  for (let i = 31; i <= 40; i++) expect(await a.lay(comment({ id: id(i), site: "https://two.example" }))).toBe("kept");
  expect(await a.lay(comment({ id: id(41), site: "https://two.example" }))).toBe("full");
  await settle();
  expect(a.waiting()).toHaveLength(30);
  a.remove(id(1));
  await settle();
  expect(a.more()).toBe(false);
  expect(await a.lay(comment({ id: id(21) }))).toBe("kept");
});

it("removes one everywhere, and has it back only where they press Send in the world again", async () => {
  const s = shelf(), a = await opened(device(s));
  await a.found(me.pubkey, comment(), NOW / 1000, []);
  await settle();
  a.remove(comment().id);
  await settle();
  const b = await opened(device(s));
  await b.found(me.pubkey, comment(), NOW / 1000, []);
  await settle();
  expect(b.waiting()).toEqual([]);
  await vi.advanceTimersByTimeAsync(5000);
  await b.found(me.pubkey, comment(), Date.now() / 1000, []);
  await settle();
  expect(b.waiting()).toHaveLength(1);
});

it("keeps a guest's in the page alone, and lets all go at sign-out and for somebody else", async () => {
  const d = device();
  d.at.me = null;
  const a = await opened(d);
  expect(await a.lay(comment())).toBe("kept");
  expect(d.kept.size).toBe(0);
  d.at.me = me.pubkey;
  a.look();
  await settle();
  expect(a.waiting()).toHaveLength(1);
  expect(a.fleeting(comment().id)).toBe(true);
  expect(d.kept.size).toBe(0);
  await a.lay(comment({ id: id(2) }));
  await settle();
  expect(d.kept.size).toBe(1);
  // A sign-in that is lost takes nothing with it. Nobody sees it meanwhile.
  d.at.me = null;
  a.who();
  expect(a.waiting()).toEqual([]);
  expect(d.kept.size).toBe(1);
  d.at.me = me.pubkey;
  a.look();
  await settle();
  expect(a.waiting().map((w) => w.id)).toContain(id(2));
  d.at.me = other.pubkey;
  a.look();
  await settle();
  expect(a.waiting()).toEqual([]);
  d.at.me = me.pubkey;
  a.look();
  await a.lay(comment({ id: id(3) }));
  await settle();
  // Lost first, and "Sign out" pressed after.
  d.at.me = null;
  a.who();
  d.at.signedOut = true;
  a.who();
  expect(d.kept.size).toBe(0);
});

it("keeps a guest's own once they signed in for it, sealed for them, and no other of a guest's", async () => {
  const d = device();
  d.at.me = null;
  const a = await opened(d);
  await a.lay(comment());
  await a.lay(comment({ id: id(2) }));
  a.along(comment().id);
  // Pressed, and not signed in: nothing has changed.
  a.who();
  expect([a.fleeting(comment().id), d.kept.size]).toEqual([true, 0]);
  d.at.me = me.pubkey;
  a.look();
  await settle();
  expect([a.fleeting(comment().id), a.fleeting(id(2)), a.waiting().length]).toEqual([false, true, 2]);
  expect(d.kept.get(KEY)).not.toMatch(/bank|Bellwater|world\.example/);
  expect((await opened(d)).waiting().map((w) => w.id)).toEqual([comment().id]);
  // On a visit it can't be, and says so.
  const v = device();
  Object.assign(v.at, { me: null, visit: true });
  const b = await opened(v);
  await b.lay(comment());
  b.along(comment().id);
  v.at.me = me.pubkey;
  b.look();
  await settle();
  expect([b.fleeting(comment().id), b.waiting().length, v.kept.size]).toEqual([true, 1, 0]);
});

it("puts nothing of a visit on the device, and says so", async () => {
  const d = device();
  d.at.visit = true;
  const a = await opened(d);
  await a.lay(comment());
  await settle();
  expect(d.kept.size).toBe(0);
  expect(a.waiting()).toHaveLength(1);
  expect(a.fleeting(comment().id)).toBe(true);
});

it("counts one that stands in a chat as sent", async () => {
  const s = shelf(), a = await opened(device(s));
  await a.lay(comment());
  await settle();
  a.inRecord(comment().id);
  await settle();
  expect(a.waiting()).toEqual([]);
  expect((await opened(device(s))).waiting()).toEqual([]);
});

it("keeps the last word on each, for nine days", () => {
  const t = NOW / 1000, old: Done = [id(1), "sent", t - (9 * DAY) / 1000];
  expect(mergeDone([old, [id(2), "going", t]], [[id(2), "sent", t], [id(3), "removed", t - 5], [id(3), "back", t - 4]], NOW)).toEqual([[id(3), "back", t - 4], [id(2), "sent", t]]);
});
