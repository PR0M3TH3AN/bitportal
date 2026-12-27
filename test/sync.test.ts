import { ARCHIVE_LIMIT, getLibrary, saveLibrary, syncArchive } from "../src/shared/agent-library.js";
import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, verifyEvent, type NostrEvent } from "@nswp/core";
import { addAgentHost, forgetAgentHost, loadAgentHosts, loadForgotten } from "../src/shared/agent-hosts.js";
import { unblockEverywhere } from "../src/shared/blocked.js";
import { addComputer, forgetComputer, loadComputers, storeComputers } from "../src/shared/computers.js";
import { loadSync, merge, noteText, NOTE_LIMIT, readNote, reconcileSaved, SECTIONS, SETTINGS_D, SETTINGS_KIND, snapshot, storeSync, SYNC_KEY, syncOnce, WANTED_KEY, type Shelf, type Snapshot, type Vault } from "../src/shared/sync.js";

/** A browser's storage. */
const browser = (start: Record<string, string> = {}) => {
  const kept = new Map(Object.entries(start));
  return { kept, getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};
/** A profile, as a throwaway key that signs and seals to itself. Nothing here is a real identity. */
const profile = (seed: number): Vault => {
  const secret = new Uint8Array(32).fill(seed);
  const pubkey = getPublicKey(secret);
  const key = getConversationKey(secret, pubkey);
  return { pubkey, sign: async (t) => finalizeEvent(t, secret), seal: async (text) => nip44Encrypt(text, key), open: async (note) => nip44Decrypt(note.content, key) };
};
/** The relays, as one shelf that keeps the newest note for each key. */
const relays = () => {
  const notes = new Map<string, NostrEvent>();
  const shelf: Shelf = {
    fetch: async (pubkey) => notes.get(pubkey) ?? null,
    put: async (event) => {
      if (!verifyEvent(event)) return false;
      notes.set(event.pubkey, event);
      return true;
    },
  };
  return { notes, shelf };
};
const on = (b: ReturnType<typeof browser>) => storeSync(b, { ...loadSync(b), on: true });
const door = (d: string, slot: number) => ({ id: `37300:${"a".repeat(64)}:${d}`, slot, savedAt: 1 });
const savedWith = (...doors: { id: string; slot: number; savedAt: number }[]) => JSON.stringify(doors.map((p) => ({ ...p, event: { id: p.id, fake: true } })));

describe("keeping settings with a profile", () => {
  it("keeps them for anyone signed in, with nothing to turn on", async () => {
    // A browser that never heard of a switch: its settings are sealed and sent the first time a round is made.
    const b = browser({ "bitportal:settings": '{"airlock":"ask"}' });
    const r = relays();
    expect(await syncOnce({ store: b, vault: profile(1), shelf: r.shelf })).toMatchObject({ sent: true });
    expect(r.notes.size).toBe(1);
  });

  it("sends what a browser has, sealed so that nothing in it can be read off the relay", async () => {
    const b = browser({ "bitportal:settings": '{"airlock":"ask"}', "bitportal:blocked": JSON.stringify([{ key: "b".repeat(64), at: 5, where: "grove.example" }]) });
    on(b);
    const r = relays();
    const me = profile(1);
    expect((await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 1000 })).sent).toBe(true);
    const note = r.notes.get(me.pubkey)!;
    expect(note.kind).toBe(SETTINGS_KIND);
    expect(note.tags).toEqual([["d", SETTINGS_D]]);
    for (const secret of ["airlock", "grove.example", "b".repeat(64), "blocked", "settings"]) expect(note.content).not.toContain(secret);
    // And only that key opens it.
    await expect(profile(2).open(note)).rejects.toThrow();
    expect(readNote(await me.open(note)).settings?.value).toBe('{"airlock":"ask"}');
  });

  it("brings a second device up to the first, and never the other way on its first sync", async () => {
    const r = relays();
    const me = profile(1);
    const first = browser({ "bitportal:settings": '{"airlock":"ask"}', "nswp:ui": '{"scale":1.25}', "bitportal:fps": "1" });
    on(first);
    await syncOnce({ store: first, vault: me, shelf: r.shelf, now: 1000 });
    // A new browser, with defaults of its own that it has never been told to keep.
    const second = browser({ "bitportal:settings": '{"airlock":"known"}' });
    on(second);
    const out = await syncOnce({ store: second, vault: me, shelf: r.shelf, now: 2000 });
    expect(out.took.sort()).toEqual(["moving", "settings", "ui"]);
    expect(second.getItem("bitportal:settings")).toBe('{"airlock":"ask"}');
    expect(second.getItem("nswp:ui")).toBe('{"scale":1.25}');
    expect(second.getItem("bitportal:fps")).toBe("1");
    expect(out.sent).toBe(false);
  });

  it("after that, keeps whichever device changed a setting last, a section at a time", async () => {
    const r = relays();
    const me = profile(1);
    const a = browser({ "bitportal:settings": '{"airlock":"ask"}', "nswp:ui": '{"scale":1}' });
    const b = browser();
    on(a);
    on(b);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 2000 });
    // Each changes a different thing.
    a.setItem("bitportal:settings", '{"airlock":"known"}');
    b.setItem("nswp:ui", '{"scale":1.5}');
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 3000 });
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 4000 });
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 5000 });
    for (const dev of [a, b]) {
      expect(dev.getItem("bitportal:settings")).toBe('{"airlock":"known"}');
      expect(dev.getItem("nswp:ui")).toBe('{"scale":1.5}');
    }
  });

  it("sends nothing when nothing changed, however often it is asked", async () => {
    const r = relays();
    const me = profile(1);
    const a = browser({ "bitportal:settings": '{"airlock":"ask"}' });
    on(a);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    const id = r.notes.get(me.pubkey)!.id;
    for (const now of [2000, 3000, 4000]) expect((await syncOnce({ store: a, vault: me, shelf: r.shelf, now })).sent).toBe(false);
    expect(r.notes.get(me.pubkey)!.id).toBe(id);
  });

  it("never sends what belongs to one device", async () => {
    const local = { "bitportal:approved": '{"x":true}', "bitportal:publisher-pins": '{"https://a.example":"p"}', "bitportal:airlock-ask": "{}", "bitportal:travel-mic": "1", "bitportal:my-worlds": "[2]", "bitportal:go-as": "name", "bitportal:jukebox": "[3]" };
    const a = browser({ ...local, "bitportal:sound": '{"music":0,"hearShared":true}' });
    on(a);
    const r = relays();
    const me = profile(1);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    const text = await me.open(r.notes.get(me.pubkey)!);
    for (const never of ["approved", "publisher", "airlock-ask", "travel-mic", "my-worlds", "go-as", "jukebox", "hearShared"]) expect(text).not.toContain(never);
    expect(SECTIONS.map((s) => s.key).filter((k) => Object.keys(local).includes(k))).toEqual([]);
    // Hearing other people's music stays as it was said on each device.
    const b = browser({ "bitportal:sound": '{"music":0.45,"hearShared":false}' });
    on(b);
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 2000 });
    expect(JSON.parse(b.getItem("bitportal:sound")!)).toEqual({ music: 0, hearShared: false });
  });

  it("leaves everything alone when the note can't be fetched or opened", async () => {
    const a = browser({ "bitportal:settings": '{"airlock":"ask"}' });
    on(a);
    const me = profile(1);
    const down: Shelf = { fetch: async () => Promise.reject(new Error("no relay")), put: async () => true };
    expect(await syncOnce({ store: a, vault: me, shelf: down, now: 1000 })).toMatchObject({ sent: false, why: "unreadable" });
    // Someone else's note under this name, or one that was tampered with: not opened, and not overwritten.
    const r = relays();
    const other = profile(2);
    const theirs = await other.sign({ kind: SETTINGS_KIND, created_at: 1, tags: [["d", SETTINGS_D]], content: await other.seal(noteText({ settings: { at: 9e15, value: '{"airlock":"known"}' } })) });
    const wrong: Shelf = { fetch: async () => ({ ...theirs, pubkey: me.pubkey }), put: r.shelf.put };
    expect((await syncOnce({ store: a, vault: me, shelf: wrong, now: 2000 })).why).toBe("unreadable");
    expect(a.getItem("bitportal:settings")).toBe('{"airlock":"ask"}');
  });

  it("starts again for another profile, and never mixes one into the other's note", async () => {
    const r = relays();
    const a = browser({ "bitportal:settings": '{"airlock":"ask"}' });
    on(a);
    await syncOnce({ store: a, vault: profile(1), shelf: r.shelf, now: 1000 });
    await syncOnce({ store: a, vault: profile(2), shelf: r.shelf, now: 2000 });
    expect(r.notes.size).toBe(2);
    expect(loadSync(a).who).toBe(profile(2).pubkey);
  });
});

describe("saved doors", () => {
  it("travel as which doors and where, not as their announcements", () => {
    const b = browser({ "bitportal:saved": savedWith(door("tour", 0), door("grove", 1)) });
    const s = snapshot(b, { on: true, who: "", at: {}, mark: {}, syncedAt: 0 }, 1000);
    expect(JSON.parse(s.saved!.value!)).toEqual([door("tour", 0), door("grove", 1)]);
    expect(s.saved!.value).not.toContain("fake");
  });

  it("arrive on another device, are fetched, and one not found yet is kept as wanted and not forgotten", async () => {
    const r = relays();
    const me = profile(1);
    const a = browser({ "bitportal:saved": savedWith(door("tour", 0), door("grove", 1), door("arcade", 2)) });
    on(a);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    const b = browser();
    on(b);
    // This device can find two of the three announcements for now.
    const known = new Map([[door("tour", 0).id, { id: "tour-event" } as unknown as NostrEvent], [door("grove", 1).id, { id: "grove-event" } as unknown as NostrEvent]]);
    const out = await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 2000, find: (id) => known.get(id) ?? null });
    expect(out.took).toContain("saved");
    expect(out.missing).toEqual([door("arcade", 2)]);
    expect(JSON.parse(b.getItem("bitportal:saved")!).map((s: { id: string }) => s.id)).toEqual([door("tour", 0).id, door("grove", 1).id]);
    expect(JSON.parse(b.getItem(WANTED_KEY)!)).toEqual([door("arcade", 2)]);
    // Asked again before the third is found: it doesn't tell the profile the door was taken down.
    expect((await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 3000 })).sent).toBe(false);
    expect(JSON.parse(readNote(await me.open(r.notes.get(me.pubkey)!)).saved!.value!)).toHaveLength(3);
    // Found: it joins the others, and nothing is wanted.
    expect(reconcileSaved(b, [door("tour", 0), door("grove", 1), door("arcade", 2)], (id) => (id === door("arcade", 2).id ? ({ id: "arcade-event" } as unknown as NostrEvent) : null))).toEqual([]);
    expect(b.getItem(WANTED_KEY)).toBeNull();
    expect(JSON.parse(b.getItem("bitportal:saved")!)).toHaveLength(3);
  });

  const all = (id: string) => ({ id: `${id}-event` }) as unknown as NostrEvent;
  const ids = (b: ReturnType<typeof browser>) => (JSON.parse(b.getItem("bitportal:saved") ?? "[]") as { id: string }[]).map((s) => s.id);
  const off = (d: string, at: number) => ({ id: door(d, 0).id, at });
  /** Two browsers in step, with two doors. */
  const two = async () => {
    const r = relays();
    const me = profile(1);
    const a = browser({ "bitportal:saved": savedWith(door("tour", 0), door("grove", 1)) });
    const b = browser();
    const round = (who: ReturnType<typeof browser>, now: number) => syncOnce({ store: who, vault: me, shelf: r.shelf, now, find: all });
    await round(a, 1000);
    await round(b, 2000);
    return { r, me, a, b, round };
  };

  it("taken off in one browser are gone in the other, and then nothing more is sent", async () => {
    const { a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(door("tour", 0)));
    a.setItem("bitportal:saved-removed", JSON.stringify([off("grove", 2)]));
    await round(a, 3000);
    await round(b, 4000);
    expect(ids(b)).toEqual([door("tour", 0).id]);
    for (const [who, at] of [[a, 5000], [b, 6000], [a, 7000]] as const) expect(await round(who, at)).toMatchObject({ took: [], sent: false });
  });
  it("left out of a list, without having been taken off, stay", async () => {
    const { a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(door("tour", 0)));
    await round(a, 3000);
    await round(b, 4000);
    expect([ids(a), ids(b)]).toEqual([[door("tour", 0).id, door("grove", 1).id], [door("tour", 0).id, door("grove", 1).id]]);
  });
  it("saved in two browsers at the same moment are both kept, each in a place of its own", async () => {
    const { a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(door("tour", 0), door("grove", 1), { ...door("arcade", 2), savedAt: 5 }));
    b.setItem("bitportal:saved", savedWith(door("tour", 0), door("grove", 1), { ...door("bazaar", 2), savedAt: 6 }));
    for (const [who, at] of [[a, 3000], [b, 4000], [a, 5000]] as const) await round(who, at);
    expect(ids(a)).toEqual(["tour", "grove", "arcade", "bazaar"].map((d) => door(d, 0).id));
    expect(ids(b)).toEqual(ids(a));
    expect(await round(b, 6000)).toMatchObject({ took: [], sent: false });
  });
  it("aren't lost, and don't come back, when a page of the version before writes its note", async () => {
    const { r, me, a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(door("tour", 0), { ...door("arcade", 2), savedAt: 5 }));
    a.setItem("bitportal:saved-removed", JSON.stringify([off("grove", 5)]));
    await round(a, 3000);
    // It never heard of the arcade, still has the grove, and knows nothing of what was taken off.
    const old = JSON.stringify({ v: 1, sections: { saved: { at: 4000, value: JSON.stringify([door("tour", 0), door("grove", 1), { ...door("bazaar", 3), savedAt: 6 }]) } } });
    r.notes.set(me.pubkey, await me.sign({ kind: SETTINGS_KIND, created_at: 4, tags: [["d", SETTINGS_D]], content: await me.seal(old) }));
    await round(a, 5000);
    await round(b, 6000);
    for (const who of [a, b]) expect(ids(who).sort()).toEqual(["arcade", "bazaar", "tour"].map((d) => door(d, 0).id));
  });
  it("saved again after being taken off, come back", async () => {
    const { a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(door("tour", 0)));
    a.setItem("bitportal:saved-removed", JSON.stringify([off("grove", 5)]));
    await round(a, 3000);
    await round(b, 4000);
    b.setItem("bitportal:saved", savedWith(door("tour", 0), { ...door("grove", 1), savedAt: 9 }));
    await round(b, 5000);
    await round(a, 6000);
    expect(ids(a)).toHaveLength(2);
  });
  it("are added together the first time a browser with doors of its own meets a profile, whatever it took off before", async () => {
    const { a, r, me } = await two();
    const c = browser({ "bitportal:saved": savedWith(door("arcade", 0)), "bitportal:saved-removed": JSON.stringify([off("grove", 9)]) });
    await syncOnce({ store: c, vault: me, shelf: r.shelf, now: 3000, find: all });
    expect(ids(c)).toHaveLength(3);
    await syncOnce({ store: c, vault: me, shelf: r.shelf, now: 4000, find: all });
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 5000, find: all });
    expect([ids(a).length, ids(c).length]).toEqual([3, 3]);
  });
  it("more than are kept: the ones saved last stay, and each browser that loses one says which, once", async () => {
    const { a, b, round } = await two();
    const many = Array.from({ length: 60 }, (_, n) => ({ ...door(`m${n}`, n), savedAt: 100 + n }));
    a.setItem("bitportal:saved", JSON.stringify(many.map((p) => ({ ...p, event: { id: p.id, tags: [["title", p.id.split(":")[2]!.toUpperCase()]] } }))));
    b.setItem("bitportal:saved", JSON.stringify([door("tour", 0), { ...door("new", 1), savedAt: 500 }].map((p) => ({ ...p, event: { id: p.id, tags: [["title", "Tour"]] } }))));
    const outs = [];
    for (const [who, at] of [[a, 3000], [b, 4000], [a, 5000], [b, 6000], [a, 7000]] as const) outs.push((await round(who, at)).leftOff);
    // A meets the two old doors of the account and doesn't have them; B loses its tour; A then its oldest.
    expect(outs).toEqual([undefined, ["Tour"], ["M0"], undefined, undefined]);
    for (const who of [a, b]) {
      expect(ids(who)).toHaveLength(60);
      expect(ids(who)).toContain(door("new", 0).id);
      expect(ids(who)).not.toContain(door("m0", 0).id);
    }
  });
  it("too many to travel stay where they are", async () => {
    const long = (n: number) => ({ id: `37300:${"b".repeat(64)}:${n}${"x".repeat(195)}`, slot: n, savedAt: 1 });
    const { a, b, round } = await two();
    a.setItem("bitportal:saved", savedWith(...Array.from({ length: 60 }, (_, n) => long(n))));
    await round(a, 3000);
    await round(b, 4000);
    expect([ids(a).length, ids(b).length]).toEqual([60, 2]);
  });
});

describe("blocked people", () => {
  const who = (n: number) => n.toString(16).padStart(64, "0");
  const block = (n: number, at: number) => ({ key: who(n), at, where: "" });
  const list = (b: ReturnType<typeof browser>) => (JSON.parse(b.getItem("bitportal:blocked") ?? "[]") as { key: string }[]).map((x) => parseInt(x.key, 16)).sort((x, y) => x - y);
  const start = async (...both: ReturnType<typeof block>[]) => {
    const r = relays();
    const me = profile(1);
    const [a, b] = [browser({ "bitportal:blocked": JSON.stringify(both) }), browser()];
    const round = (x: ReturnType<typeof browser>, now: number) => syncOnce({ store: x, vault: me, shelf: r.shelf, now });
    await round(a, 1000);
    await round(b, 2000);
    return { r, me, a, b, round };
  };
  const set = (b: ReturnType<typeof browser>, ...l: ReturnType<typeof block>[]) => b.setItem("bitportal:blocked", JSON.stringify(l));

  it("blocked in two browsers at once are blocked in both", async () => {
    const { a, b, round } = await start(block(1, 10));
    set(a, block(2, 20), block(1, 10));
    set(b, block(3, 21), block(1, 10));
    for (const [x, at] of [[a, 3000], [b, 4000], [a, 5000]] as const) await round(x, at);
    expect([list(a), list(b)]).toEqual([[1, 2, 3], [1, 2, 3]]);
    expect(await round(b, 6000)).toMatchObject({ took: [], sent: false });
  });
  it("missing from a list stay blocked; only an unblock lets them go", async () => {
    const { a, b, round } = await start(block(1, 10), block(2, 10));
    set(a);
    await round(a, 3000);
    expect(list(a)).toEqual([1, 2]);
    unblockEverywhere(who(1), a, 50);
    await round(a, 4000);
    await round(b, 5000);
    expect([list(a), list(b)]).toEqual([[2], [2]]);
    // The last of them, too.
    unblockEverywhere(who(2), b, 60);
    await round(b, 6000);
    await round(a, 7000);
    expect([list(a), list(b)]).toEqual([[], []]);
    expect(await round(b, 8000)).toMatchObject({ took: [], sent: false });
  });
  it("blocked and unblocked at the same second stay blocked", async () => {
    const { a, b, round } = await start(block(2, 5));
    a.setItem("bitportal:blocked-removed", JSON.stringify([{ id: who(1), at: 30 }]));
    set(b, block(1, 30), block(2, 5));
    await round(a, 3000);
    await round(b, 4000);
    await round(a, 5000);
    expect([list(a), list(b)]).toEqual([[1, 2], [1, 2]]);
  });
  it("aren't unblocked by what was done here before they came to this account, nor by an older version's list", async () => {
    const { r, me, a, round } = await start(block(1, 10));
    const c = browser({ "bitportal:blocked-removed": JSON.stringify([{ id: who(1), at: 99 }]) });
    await round(c, 3000);
    await round(c, 4000);
    expect(list(c)).toEqual([1]);
    const old = JSON.stringify({ v: 1, sections: { blocked: { at: 9000, value: "[]" } } });
    r.notes.set(me.pubkey, await me.sign({ kind: SETTINGS_KIND, created_at: 9, tags: [["d", SETTINGS_D]], content: await me.seal(old) }));
    await round(a, 10_000);
    await round(c, 11_000);
    expect([list(a), list(c)]).toEqual([[1], [1]]);
  });
  it("too many to travel: none is let go in any browser, and the newest travel", async () => {
    const many = Array.from({ length: 300 }, (_, n) => ({ ...block(n + 1, n + 1), where: "a-world-with-a-name.example" }));
    const { r, me, a, b, round } = await start(...many);
    expect(readNote(await me.open(r.notes.get(me.pubkey)!)).blocked!.value!.length).toBeLessThanOrEqual(16_000);
    expect(list(a)).toHaveLength(300);
    expect(list(b).length).toBeGreaterThan(100);
    expect(list(b)).toContain(300);
    await round(a, 3000);
    expect(list(a)).toHaveLength(300);
    expect(await round(a, 4000)).toMatchObject({ took: [], sent: false });
    expect(await round(b, 5000)).toMatchObject({ took: [], sent: false });
  });
});

describe("the note", () => {
  it("drops what it doesn't know, and what is out of bounds", () => {
    const text = JSON.stringify({ v: 1, sections: { settings: { at: 5, value: "{}" }, approved: { at: 5, value: "{}" }, ui: { at: "soon", value: "{}" }, look: { at: 5, value: "x".repeat(20000) }, room: { at: 5, value: 7 } } });
    expect(Object.keys(readNote(text))).toEqual(["settings"]);
    for (const bad of ["", "not json", "[]", '{"v":2,"sections":{}}']) expect(readNote(bad)).toEqual({});
  });

  it("stays small enough to seal, leaving out the least needed first", () => {
    const big: Snapshot = Object.fromEntries(SECTIONS.map((s) => [s.name, { at: 1, value: "x".repeat(15000) }]));
    const text = noteText(big);
    expect(text.length).toBeLessThanOrEqual(NOTE_LIMIT);
    const kept = Object.keys(readNote(text));
    expect(kept).toContain("settings");
    expect(kept).not.toContain("room");
  });
});

describe("what is on a visitor's bar, kept with their profile", () => {
  it("travels as the kit keeps it, and is one of the things that may", () => {
    expect(SECTIONS.find((s) => s.name === "bar")?.key).toBe("nswp:ui:pins");
    // And still nothing that is said per device, or that a world of theirs is let reach a computer by.
    const keys = SECTIONS.map((s) => s.key);
    for (const never of ["bitportal:approved", "bitportal:publisher-pins", "bitportal:airlock-ask", "bitportal:travel-mic", "bitportal:go-as", "bitportal:my-worlds", "bitportal:signed-in"]) expect(keys).not.toContain(never);
  });
});

describe("their computers, kept with their profile (NSWP docs/backlog/your-computers-in-every-world.md)", () => {
  const pc = (owner: string, n: number, name = `Box ${n}`) => ({ pubkey: getPublicKey(new Uint8Array(32).fill(100 + n)), owner, name, relays: [], addedAt: n });
  it("added on one device, there on another; only this key's go, and another account's stay where they are", async () => {
    const r = relays();
    const me = profile(1);
    const other = profile(2);
    const a = browser({ "bitportal:computers": JSON.stringify([pc(me.pubkey, 1), pc(other.pubkey, 2)]) });
    on(a);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    const text = await me.open(r.notes.get(me.pubkey)!);
    expect(text).toContain(pc(me.pubkey, 1).pubkey);
    expect(text).not.toContain(pc(other.pubkey, 2).pubkey);
    // Another device of theirs, which had another account's computer of its own.
    const b = browser({ "bitportal:computers": JSON.stringify([pc(other.pubkey, 3)]) });
    on(b);
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 2000 });
    const there = JSON.parse(b.getItem("bitportal:computers")!) as { pubkey: string; owner: string }[];
    expect(there.map((c) => c.pubkey).sort()).toEqual([pc(other.pubkey, 3).pubkey, pc(me.pubkey, 1).pubkey].sort());
  });
  it("forgotten on one device, forgotten on the others", async () => {
    const r = relays();
    const me = profile(1);
    const a = browser({ "bitportal:computers": JSON.stringify([pc(me.pubkey, 1)]) });
    const b = browser({});
    on(a);
    on(b);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 1000 });
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 2000 });
    expect(JSON.parse(b.getItem("bitportal:computers")!)).toHaveLength(1);
    // Left out of a list says nothing; forgotten does.
    a.setItem("bitportal:computers", "[]");
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 3000 });
    expect(loadComputers(a)).toHaveLength(1);
    forgetComputer(pc(me.pubkey, 1).pubkey, me.pubkey, 50, a);
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 4000 });
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 5000 });
    expect([loadComputers(a), loadComputers(b)]).toEqual([[], []]);
    expect(await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 6000 })).toMatchObject({ took: [], sent: false });
    // Added again, by a clock that is behind: it is back in both.
    storeComputers(addComputer([], pc(me.pubkey, 1), JSON.parse(b.getItem("bitportal:computers-removed")!))!, b);
    await syncOnce({ store: b, vault: me, shelf: r.shelf, now: 7000 });
    await syncOnce({ store: a, vault: me, shelf: r.shelf, now: 8000 });
    expect(loadComputers(a)).toHaveLength(1);
  });
  it("added in two browsers at once, both there; another account's stay, forgotten or not", async () => {
    const r = relays();
    const me = profile(1);
    const other = profile(2);
    const a = browser({ "bitportal:computers": JSON.stringify([pc(me.pubkey, 1)]) });
    const b = browser({ "bitportal:computers": JSON.stringify([pc(other.pubkey, 3), pc(me.pubkey, 2)]), "bitportal:computers-removed": JSON.stringify([{ id: pc(other.pubkey, 4).pubkey, owner: other.pubkey, at: 9 }]) });
    for (const [store, now] of [[a, 1000], [b, 2000], [a, 3000]] as const) await syncOnce({ store, vault: me, shelf: r.shelf, now });
    expect(loadComputers(a)).toEqual([pc(me.pubkey, 1), pc(me.pubkey, 2)]);
    expect(loadComputers(b)).toEqual([pc(other.pubkey, 3), pc(me.pubkey, 1), pc(me.pubkey, 2)]);
    forgetComputer(pc(me.pubkey, 2).pubkey, me.pubkey, 50, a);
    for (const [store, now] of [[a, 4000], [b, 5000]] as const) await syncOnce({ store, vault: me, shelf: r.shelf, now });
    expect(loadComputers(b)).toEqual([pc(other.pubkey, 3), pc(me.pubkey, 1)]);
    expect((JSON.parse(b.getItem("bitportal:computers-removed")!) as { owner: string }[]).map((f) => f.owner)).toEqual([other.pubkey, me.pubkey]);
    const text = await me.open(r.notes.get(me.pubkey)!);
    expect(text).not.toContain(other.pubkey);
    expect(text).not.toContain(pc(other.pubkey, 4).pubkey);
  });
  it("nothing that doesn't check out comes in from a note", () => {
    const s = SECTIONS.find((x) => x.name === "computers")!;
    const me = getPublicKey(new Uint8Array(32).fill(1));
    expect(JSON.parse(s.unpack!(JSON.stringify([{ pubkey: "not a key", owner: me, name: "x" }, pc(me, 4)]), null, me)!)).toEqual([pc(me, 4)]);
  });
});

describe("phones and multiple runners", () => {
  const key = "bitportal:agent-hosts";
  const vault = profile(6);
  const host = (name: string) => ({ pubkey: profile(name.charCodeAt(0)).pubkey, owner: vault.pubkey, name, relays: ["wss://relay.bitblocks.network"], addedAt: 1 });
  it("restores the first computer on an empty phone and merges independent additions without reviving a forgotten computer", async () => {
    const { shelf, notes } = relays();
    const laptop = browser({ [key]: JSON.stringify([host("a")]) });
    const phone = browser();
    let now = 10000;
    const sync = (store: typeof phone) => syncOnce({ store, vault, shelf, now: now += 1000 });
    expect((await sync(laptop)).sent).toBe(true);
    expect(notes.get(vault.pubkey)?.content).not.toContain("relay.bitblocks.network");
    expect((await sync(phone)).took).toContain("agent-hosts");
    expect(phone.getItem(key)).toEqual(laptop.getItem(key));
    expect(forgetAgentHost(vault.pubkey, host("a").pubkey, 12, laptop)).toBe(true);
    laptop.setItem(key, JSON.stringify([host("b")]));
    phone.setItem(key, JSON.stringify([host("a"), host("c")]));
    await sync(laptop);
    await sync(phone);
    await sync(laptop);
    expect(JSON.parse(laptop.getItem(key)!)).toEqual([host("b"), host("c")]);
    expect(phone.getItem(key)).toEqual(laptop.getItem(key));
  });
  const names = (store: ReturnType<typeof browser>) => (JSON.parse(store.getItem(key) ?? "[]") as { name: string }[]).map((h) => h.name).sort();
  it("a device that never heard of a computer can't take it off by saving its own list", async () => {
    const { shelf } = relays();
    const old = browser({ [key]: JSON.stringify([host("a")]) }), desk = browser();
    let now = 10000;
    const sync = (store: typeof old, on = shelf) => syncOnce({ store, vault, shelf: on, now: now += 1000 });
    await sync(old);
    await sync(desk);
    desk.setItem(key, JSON.stringify([...JSON.parse(desk.getItem(key)!), host("d")]));
    await sync(desk);
    // Its relay has nothing for it, so it sends the list it has as the newest: without the new computer.
    expect((await sync(old, { ...shelf, fetch: async () => null })).sent).toBe(true);
    await sync(desk);
    expect(names(desk)).toEqual(["a", "d"]);
    await sync(old);
    expect(names(old)).toEqual(["a", "d"]);
  });
  it("Forget on one device holds on both, against an old copy too, until it is added again", async () => {
    const { shelf } = relays();
    const desk = browser({ [key]: JSON.stringify([host("a"), host("d")]) }), phone = browser(), drawer = browser();
    let now = 1_000_000;
    const sync = (store: typeof desk) => syncOnce({ store, vault, shelf, now: now += 1000 });
    for (const store of [desk, phone, drawer]) await sync(store);
    forgetAgentHost(vault.pubkey, host("d").pubkey, now / 1000, phone);
    for (const store of [phone, desk, phone]) await sync(store);
    expect([names(phone), names(desk)]).toEqual([["a"], ["a"]]);
    // One that slept through it wakes and changes something of its own.
    drawer.setItem(key, JSON.stringify([...JSON.parse(drawer.getItem(key)!), host("e")]));
    for (const store of [drawer, desk, phone]) await sync(store);
    for (const store of [drawer, desk, phone]) expect(names(store)).toEqual(["a", "e"]);
    // Added again on a device whose clock is behind the one that forgot it.
    const got = addAgentHost(loadAgentHosts(desk), host("d"), 5, loadForgotten(desk));
    if ("why" in got) throw Error(got.why);
    desk.setItem(key, JSON.stringify(got.list));
    for (const store of [desk, drawer, phone]) await sync(store);
    for (const store of [drawer, desk, phone]) expect(names(store)).toEqual(["a", "d", "e"]);
  });
  it("of two copies of one computer the later wins, and nothing is sent again once all agree", async () => {
    const { shelf } = relays();
    const desk = browser({ [key]: JSON.stringify([host("a")]) }), phone = browser();
    let now = 1_000_000;
    const sync = (store: typeof desk) => syncOnce({ store, vault, shelf, now: now += 1000 });
    await sync(desk);
    await sync(phone);
    const rename = (store: typeof desk, name: string, at: number) => {
      const got = addAgentHost(loadAgentHosts(store), { ...host("a"), name }, at);
      if ("why" in got) throw Error(got.why);
      store.setItem(key, JSON.stringify(got.list));
    };
    rename(phone, "later", 900);
    rename(desk, "earlier", 800);
    await sync(phone);
    await sync(desk);
    expect([names(desk), names(phone)]).toEqual([["later"], ["later"]]);
    for (const store of [desk, phone, desk]) expect(await sync(store)).toMatchObject({ took: [], sent: false });
  });
  it("never loses an edit while fetching or calls a refused write synced", async () => {
    const { shelf } = relays();
    const laptop = browser();
    const list = JSON.stringify([host("a")]);
    const refusal = { fetch: async () => { laptop.setItem(key, list); return null; }, put: async () => false };
    expect((await syncOnce({ store: laptop, vault, shelf: refusal })).why).toBe("unsent");
    await syncOnce({ store: laptop, vault, shelf });
    const phone = browser();
    await syncOnce({ store: phone, vault, shelf });
    expect(phone.getItem(key)).toEqual(list);
  });
});

it("does not restore an earlier account’s computers when BitLogin changes during a fetch", async () => {
  const { shelf } = relays();
  const vault = profile(6);
  const key = "bitportal:agent-hosts";
  const host = { pubkey: profile(7).pubkey, owner: vault.pubkey, name: "Laptop", relays: ["wss://relay.bitblocks.network"], addedAt: 1 };
  await syncOnce({ store: browser({ [key]:JSON.stringify([host]) }), vault, shelf });
  const phone = browser();
  let current = true;
  const result = await syncOnce({ store:phone, vault, current:() => current,
    shelf:{ ...shelf, fetch:async who => { const note = await shelf.fetch(who); current = false; return note; } } });
  expect(result.why).toBe("account_changed");
  expect(phone.getItem(key)).toBeNull();
  expect(phone.getItem(SYNC_KEY)).toBeNull();
});

it("syncs only the signed-in account's groups, pins, stars and archive and merges both devices' read positions", async () => {
  const vault = profile(8), other = profile(9);
  const { shelf, notes } = relays();
  const id = "abcd1122-1111-4111-8111-000000000001";
  const a = "a".repeat(64)+"/"+id, b = "b".repeat(64)+"/"+id;
  const mine = {stars:[a],pins:[id],groups:[{id,name:"Cathedral work",members:[a,b]}],archived:{[b]:[123,456]}};
  const key = "bitportal:agent-library", seen = "bitportal:agent-seen";
  const desk = browser({[key]:JSON.stringify({[vault.pubkey]:mine,[other.pubkey]:{stars:[b]}})});
  const phone = browser();
  let now = 10000;
  const sync = (store:typeof desk) => syncOnce({store,vault,shelf,now:now+=1000});
  await sync(desk);
  await sync(phone);
  expect(notes.get(vault.pubkey)?.content).not.toContain("Cathedral work");
  expect(notes.get(vault.pubkey)?.content).not.toContain(b);
  expect(JSON.parse(phone.getItem(key)!)).toEqual({[vault.pubkey]:mine});
  desk.setItem(seen,JSON.stringify({[vault.pubkey]:{[a]:10}}));
  phone.setItem(seen,JSON.stringify({[vault.pubkey]:{[b]:20}}));
  await sync(desk);
  await sync(phone);
  await sync(desk);
  expect(JSON.parse(desk.getItem(seen)!)).toEqual({[vault.pubkey]:{[a]:10,[b]:20}});
  expect(phone.getItem(seen)).toEqual(desk.getItem(seen));
  const restored = { stars:mine.stars, pins:mine.pins, groups:mine.groups };
  phone.setItem(key,JSON.stringify({[vault.pubkey]:restored}));
  await sync(phone);
  await sync(desk);
  expect(JSON.parse(desk.getItem(key)!)[vault.pubkey]).toEqual(restored);
});

it("keeps a thousand archived sessions on their own sealed shelf and leaves shortcuts usable",async()=>{
  const vault=profile(12), desk=browser(), phone=browser(), {shelf,notes}=relays(), owner=vault.pubkey;
  const key=(n:number)=>"a".repeat(64)+"/abcd1122-1111-4111-8111-"+String(n).padStart(12,"0");
  const data=getLibrary(owner);
  try {
    vi.stubGlobal("localStorage",desk);
    data.archived={};
    expect(ARCHIVE_LIMIT).toBeGreaterThanOrEqual(1000);
    for (let i=0;i<ARCHIVE_LIMIT;i++) data.archived[key(i)]=[1800000000+i,1800000000000+i];
    expect(saveLibrary(owner,data)).toBe(true);
    data.archived[key(ARCHIVE_LIMIT)]=[1,2];
    expect(saveLibrary(owner,data)).toBe(false);
    const full=getLibrary(owner);
    full.pins.push(key(1)); full.stars.push(key(2));
    full.groups.push({id:key(3).slice(65),name:"Shed",members:[key(4)]});
    expect(saveLibrary(owner,full)).toBe(true);
    expect(getLibrary(owner)).toEqual(full);
    expect(desk.getItem("bitportal:agent-library")).not.toContain("archived");
    await syncArchive(desk,vault,shelf,()=>true);
    expect(notes.get(owner)?.content).not.toContain(key(1).slice(65));
    expect(await syncArchive(phone,vault,shelf,()=>false)).toBe(false);
    expect(await syncArchive(phone,vault,shelf,()=>true)).toBe(true);
    vi.stubGlobal("localStorage",phone);
    expect(getLibrary(owner).archived).toEqual(full.archived);
    expect(saveLibrary(owner,{stars:[],pins:[],groups:[]})).toBe(true);
    await syncArchive(phone,vault,shelf,()=>true);
    await syncArchive(desk,vault,shelf,()=>true);
    vi.stubGlobal("localStorage",desk);
    expect(getLibrary(owner).archived).toBeUndefined();
    expect(getLibrary(owner).stars).toEqual([key(2)]);
  } finally {vi.unstubAllGlobals();}
});
