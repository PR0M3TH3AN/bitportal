import { describe, expect, it } from "vitest";
import { givenUp, hashAfterRefresh, isOwnRoom, keepRoomInLink, placeFromStart, roomInLink, roomPart, withoutRoom } from "../src/walk/link-room.js";

const store = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};

describe("a room named in the link", () => {
  it("is read by the kit's own rule, and is all that goes along between the two places", () => {
    expect(roomInLink("#room=friends-1")).toBe("friends-1");
    expect(roomInLink("#cyberspace&room=friends-1")).toBe("friends-1");
    for (const none of ["", "#room=", "#room=abc", "#room=a%20b%20c", "#room=%", "#bedroom=friends"]) expect(roomInLink(none), none).toBeNull();
    expect(roomPart("#cyberspace&room=friends-1")).toBe("#room=friends-1");
    expect(roomPart("#cyberspace")).toBe("");
  });

  it("is theirs before they join, once joined and on the way; an open room never is", () => {
    const at = { going: undefined, open: "cyberspace", joined: false, private: false, hash: "" };
    expect(isOwnRoom(at)).toBe(false);
    expect(isOwnRoom({ ...at, hash: "#room=friends-1" })).toBe(true);
    expect(isOwnRoom({ ...at, joined: true, private: true })).toBe(true);
    expect(isOwnRoom({ ...at, joined: true, private: false, hash: "#room=friends-1" })).toBe(false);
    expect(isOwnRoom({ ...at, going: "friends-1", joined: true })).toBe(true);
    expect([null, "cyberspace"].map((going) => isOwnRoom({ ...at, going, hash: "#room=friends-1" }))).toEqual([false, false]);
  });

  it("comes back after a refresh that lost it, and not once they have a page without one", () => {
    const kept = store();
    keepRoomInLink("#room=friends-1", kept);
    expect(hashAfterRefresh("", kept)).toBe("#room=friends-1");
    expect(hashAfterRefresh("#cyberspace", kept)).toBe("#cyberspace&room=friends-1");
    expect(hashAfterRefresh("#room=others-2", kept)).toBeNull();
    keepRoomInLink("", kept);
    expect(hashAfterRefresh("", kept)).toBeNull();
    expect(hashAfterRefresh("", null)).toBeNull();
  });

  it("keeps the places of the keys that wait for Join, and only while it waits", () => {
    let waits = true;
    let here = false;
    const said: string[] = [];
    const did: string[] = [];
    const row = (id: string) => placeFromStart({ id, hidden: () => !here, act: () => void did.push(id) }, { waits: () => waits, say: () => void said.push("Join first") });
    const [chat, mic, other] = [row("room-chat"), row("room-mic"), row("room-screen")];
    expect([chat.hidden!(), mic.hidden!(), other.hidden!()]).toEqual([false, false, true]);
    chat.act();
    expect([said, did]).toEqual([["Join first"], []]);
    here = true;
    chat.act();
    expect(did).toEqual(["room-chat"]);
    [here, waits] = [false, false];
    expect([chat.hidden!(), mic.hidden!()]).toEqual([true, true]);
  });

  it("is given up for everyone's: gone from the address, and no longer meant, until the address names it again", () => {
    expect(withoutRoom("#cyberspace&room=friends-1")).toBe("#cyberspace");
    expect(withoutRoom("#room=friends-1")).toBe("");
    let hash = "";
    const gone = givenUp(() => hash);
    expect(gone.is("friends-1")).toBe(false);
    gone.give("friends-1");
    expect([gone.is("friends-1"), gone.is("others-2")]).toEqual([true, false]);
    hash = "#room=friends-1";
    expect(gone.is("friends-1")).toBe(false);
  });

  it("has its way back to everyone in the Room tab, never on the bar, and says so when they walk in it", async () => {
    const { readFileSync } = (await import(["node", "fs"].join(":"))) as { readFileSync(path: string, as: string): string };
    const room = readFileSync("src/walk/main.ts", "utf8");
    const row = room.slice(room.indexOf('id: "room-everyone"'), room.indexOf("// -------------------------------------------------------- walking"));
    expect(row).toContain('label: "Join everyone here",');
    expect(row).toContain("hidden: () => !ownRoom(),");
    expect(row).not.toContain("hotbar: ");
    expect(room).toContain('...(row.id === "room-join" ? [everyoneRow] : [])');
    expect(row.indexOf("history.replaceState")).toBeLessThan(row.indexOf("await presence.join(null)"));
    expect(row.indexOf("await presence.setMicrophone(null)")).toBeLessThan(row.indexOf("await presence.join(null)"));
    expect(room.split("STILL_PRIVATE").length - 1).toBe(3);
  });

  it("holds in the room's page: nothing puts them in the open room over it, and the address keeps it", async () => {
    const { readFileSync } = (await import(["node", "fs"].join(":"))) as { readFileSync(path: string, as: string): string };
    const room = readFileSync("src/walk/main.ts", "utf8");
    expect(room.split("presence.join(CYBER_ROOM").length - 1).toBe(1);
    expect(room).toContain("if (!inCyberRoom() && !ownRoom() && (presence.session || !arrivesUnseenHere())) void presence.join(CYBER_ROOM, CYBER_OPEN)");
    const walks = room.match(/history\.replaceState\(history\.state, "", `\/walk\/[^`]*`\)/g) ?? [];
    expect(walks).toHaveLength(3);
    for (const walk of walks) expect(walk).toContain("${roomPart(location.hash)}");
  });
});
