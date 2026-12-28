import { describe, expect, it } from "vitest";
import { joinOnceSeen } from "../src/walk/first-picture.js";
import { oneRoom } from "../src/walk/one-room.js";

type Open = { open?: boolean };
/** A room as the kit's presence is: a join asked for over another gives the first up, and that one ends with nothing said. */
const roomOf = () => {
  const asked: [string | null, Open | undefined][] = [];
  const waiting: { name: string | null; done: () => void; fail: (e: Error) => void }[] = [];
  const room = {
    join: (name: string | null, options?: Open): Promise<void> => {
      asked.push([name, options]);
      waiting.at(-1)?.done();
      return new Promise<void>((done, fail) => void waiting.push({ name, done, fail }));
    },
  };
  return { room, asked, last: () => waiting.at(-1)! };
};
const CYBER = { name: "cyberspace", options: { open: true } };
const soon = () => new Promise((r) => setTimeout(r, 0));
/** Whether a promise is done, looked at without waiting for it. */
const watched = (p: Promise<unknown>) => {
  const seen = { over: false, error: "" };
  p.then(() => (seen.over = true), (e: Error) => ((seen.over = true), (seen.error = e.message)));
  return seen;
};

describe("Cyberspace's room is joined once", () => {
  it("takes the arrival's join straight to Cyberspace's room, and Cyberspace's own ask is the same join", async () => {
    const { room, asked, last } = roomOf();
    const rooms = oneRoom(room, () => CYBER);
    const kit = watched(room.join(null));
    const ours = watched(room.join("cyberspace", { open: true }));
    await soon();
    expect(asked).toEqual([["cyberspace", { open: true }]]);
    expect(rooms.going()).toBe("cyberspace");
    expect([kit.over, ours.over]).toEqual([false, false]);
    last().done();
    await soon();
    expect([kit.over, ours.over]).toEqual([true, true]);
    expect(rooms.going()).toBeUndefined();
  });

  it("does so where the join waits for the first picture", async () => {
    const { room, asked, last } = roomOf();
    oneRoom(room, () => CYBER);
    const picture = joinOnceSeen(room);
    const kit = watched(room.join(null));
    void room.join("cyberspace", { open: true });
    picture.drew(true);
    picture.drew(true);
    await soon();
    expect(asked).toEqual([["cyberspace", { open: true }]]);
    expect(kit.over).toBe(false);
    last().done();
    await soon();
    expect(kit.over).toBe(true);
  });

  it("leaves a join alone in the room, and one for a room of somebody's own anywhere", async () => {
    const { room, asked, last } = roomOf();
    let here: typeof CYBER | null = null;
    oneRoom(room, () => here);
    const first = room.join(null);
    last().done();
    await first;
    here = CYBER;
    const second = room.join("friends");
    last().done();
    await second;
    expect(asked).toEqual([[null, undefined], ["friends", undefined]]);
  });

  it("keeps whoever asked for a join that was given up waiting for the one that took its place", async () => {
    const { room, last } = roomOf();
    oneRoom<Open, void>(room, () => null);
    const first = watched(room.join(null));
    void room.join("cyberspace", { open: true });
    await soon();
    expect(first.over).toBe(false);
    last().done();
    await soon();
    expect(first.over).toBe(true);
  });

  it("takes a name they gave up for the open room of the place they are in", async () => {
    const { room, asked, last } = roomOf();
    let here: typeof CYBER | null = CYBER;
    oneRoom<Open, void>(room, () => here, (name) => name === "friends");
    const first = room.join("friends", {});
    last().done();
    await first;
    here = null;
    const second = room.join("friends");
    last().done();
    await second;
    void room.join("others");
    expect(asked).toEqual([["cyberspace", { open: true }], [null, undefined], ["others", undefined]]);
  });

  it("forgets a join on its way when they leave: the next one is a new one", async () => {
    const { room, asked } = roomOf();
    let left = 0;
    const whole = { ...room, leave: () => void left++ };
    const rooms = oneRoom<Open, void>(whole, () => CYBER);
    void whole.join(null);
    whole.leave();
    expect([left, rooms.going()]).toEqual([1, undefined]);
    void whole.join(null);
    expect(asked).toHaveLength(2);
    expect(rooms.going()).toBe("cyberspace");
  });

  it("tells whoever asked that it failed, and joins afresh the next time", async () => {
    const { room, asked, last } = roomOf();
    const rooms = oneRoom(room, () => CYBER);
    const kit = watched(room.join(null));
    last().fail(new Error("full"));
    await soon();
    expect(kit.error).toBe("full");
    expect(rooms.going()).toBeUndefined();
    void room.join(null);
    expect(asked).toHaveLength(2);
  });
});
