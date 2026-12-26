import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { joinOnceSeen, PICTURE_WITHIN_MS } from "../src/walk/first-picture.js";

const roomOf = () => {
  const joined: (string | null)[] = [];
  const own = async (name: string | null): Promise<void> => void joined.push(name);
  return { joined, own, room: { join: own } };
};
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("nobody is put in the room before they can see it", () => {
  it("joins at the second frame with the place in it, and not for the crossing's", async () => {
    const { joined, room } = roomOf();
    const picture = joinOnceSeen(room);
    const done = room.join(null);
    for (let i = 0; i < 5; i++) picture.drew(false);
    picture.drew(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(joined).toEqual([]);
    picture.drew(true);
    await done;
    expect(joined).toEqual([null]);
    expect(picture.info.by).toBe("picture");
  });
  it("joins after a few seconds where nothing is drawn, counted from when it was asked", async () => {
    const { joined, room } = roomOf();
    const picture = joinOnceSeen(room);
    await vi.advanceTimersByTimeAsync(60_000);
    void room.join(null);
    await vi.advanceTimersByTimeAsync(PICTURE_WITHIN_MS - 1);
    expect(joined).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(joined).toEqual([null]);
    expect(picture.info.by).toBe("time");
  });
  it("keeps the order of those asked for while waiting, and is the room's own join from then on", async () => {
    const { joined, own, room } = roomOf();
    const picture = joinOnceSeen(room);
    void room.join(null);
    void room.join("cyberspace");
    picture.drew(true);
    picture.drew(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(joined).toEqual([null, "cyberspace"]);
    expect(room.join).toBe(own);
  });
  it("tells whoever asked that the join failed", async () => {
    const room = { join: async (): Promise<void> => Promise.reject(new Error("full")) };
    const picture = joinOnceSeen(room);
    const asked = expect(room.join()).rejects.toThrow("full");
    picture.drew(true);
    picture.drew(true);
    await asked;
  });
});
