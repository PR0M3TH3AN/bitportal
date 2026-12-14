import { describe, expect, it } from "vitest";

/**
 * Signing in without reading the room again (docs/plans/sign-in-without-reading-again.md): for someone who was nobody or
 * a guest, kept or not, wherever BitLogin's client says which (`remembered`). A client that says nothing, signing out
 * and changing account are read again, as always.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("a sign-in taken in place", () => {
  it("is for every sign-in from nobody or a guest, kept or not, where BitLogin's client says which; one that says nothing is read again", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain("remembered?: boolean;");
    expect(session).toContain('return typeof made?.state().remembered === "boolean";');
    const room = await read("src/walk/main.ts");
    expect(room).toContain("if (signedInKey || !saysRemembered()) return readAgain();");
    expect(room).toContain("The people here still see your guest name until you leave and join the room again.");
  });
  it("asks BitLogin's client again who it is, and reads the room again if it's someone else by then", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain("return state?.signedIn && isHex64(state.pubkey) ? { pubkey: state.pubkey } : null;");
    const room = await read("src/walk/main.ts");
    expect(room).toContain("const now = signedInNow();");
    expect(room).toContain("if (!who || now?.pubkey !== who.pubkey) return readAgain();");
  });
  it("lets go of an answer to an earlier sign-in once a later one, a change of account or a sign-out has begun", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("const staleTurn = (turn: number): boolean => turn !== signInTurn || leaving;");
    // Every way in takes a turn, and checks it when its answer comes.
    for (const begun of ["const signInHere = async (): Promise<void> => {\n    const turn = beginSignIn();", "const signOutHere = async (): Promise<void> => {\n    beginSignIn();", "const beSomeoneElse = async (): Promise<void> => {\n    const turn = beginSignIn();"]) expect(room).toContain(begun);
    expect(room.match(/const turn = beginSignIn\(\);/g)?.length).toBe(4);
    expect(room.match(/if \(staleTurn\(turn\)\) return;/g)?.length).toBeGreaterThanOrEqual(8);
    expect(room).toContain("return signedInHere(turn);");
  });
  it("runs the load path's signed-in steps again: the guest let go, one pass timer, things loaded afresh, the room rejoined the kit's way", async () => {
    const room = await read("src/walk/main.ts");
    const take = room.slice(room.indexOf("const takeWho = async"), room.indexOf("const signInHere = async"));
    for (const step of [
      "guestKey = null;",
      "roomIdentity = undefined;",
      "if (passTimer !== undefined) clearInterval(passTimer);",
      "homeNotes.setWho(who.pubkey);",
      "await nameMe(who.pubkey);",
      "keepPass(() => nameMe(who.pubkey));",
      "void runSync();",
      "void carried.bag.load(true)",
      "void follows.people.load(true)",
      "void refreshRatings();",
      "homeAgain(who.pubkey);",
      "refreshRoom();",
      "if (!(await rejoinRoom()))",
    ])
      expect(take).toContain(step);
    // One timer for the pass, for whoever they are now: never one more beside the guest's.
    expect(room).not.toContain("setInterval(() => void nameMe(");
    expect(room).not.toContain("setInterval(() => void nameGuest(");
    expect(room).toContain("rejoinAsSignedIn: rejoinRoom");
  });
  it("lays the frames out again only where their home changed, and never under them in a hall or at a door's card", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("if ((now?.url ?? null) === (ownHome?.url ?? null)) return;");
    expect(room).toContain("if (!doorsWaiting || cyber || atDoor) return;");
    expect(room).toContain("setInterval(doorsWhenFree, 1000);");
  });
});
