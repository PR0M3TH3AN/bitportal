import { describe, expect, it, vi } from "vitest";

vi.mock("../src/shared/session.js", () => ({ holdsReserved: () => true, signInHost: () => "signin.example" }));
import { addYou, type YouOptions } from "../src/walk/you.js";

interface Row { id: string; tone?: string; hidden?: () => boolean }
/** The rows You shows, by the real you.ts, for somebody who is `who`, in a headset. */
const rows = (who: Partial<YouOptions>) => {
  const all: Row[] = [];
  const controls = { addSection: () => {}, add: (...r: Row[]) => void all.push(...r) } as unknown as YouOptions["controls"];
  const no = () => {};
  addYou({ controls, openMenu: no, door: null, goBack: no, signIn: no, signOut: no, another: no, signedInAs: () => "", presenting: () => true, phoneSignIn: no, canPhone: () => true, phoneCreate: no, canCreate: () => true, secure: no, ...who });
  const shown = all.filter((r) => !r.hidden?.());
  return { shown: shown.map((r) => r.id), bright: shown.filter((r) => r.tone === "primary").map((r) => r.id) };
};

describe("the bright rows of You, in a headset", () => {
  it("only Allow, where that is all that is left; and somebody else can still be chosen", () => {
    const left = rows({ needsAllow: () => true });
    expect(left.bright).toEqual(["identity-allow"]);
    expect(left.shown).toContain("identity-another");
    expect(rows({ needsAllow: () => true, allowWanted: () => true, signedInAs: () => "Ann" }).bright).toEqual(["identity-allow"]);
  });
  it("both ways to sign in for nobody and for a guest, whom BitLogin says needsMore of too", () => {
    expect(rows({}).bright).toEqual(["identity", "identity-phone"]);
    const guest = rows({ guest: () => "ab", needsAllow: () => true });
    expect(guest.bright).toEqual(["identity", "identity-phone", "identity-secure"]);
    expect(guest.shown).not.toContain("identity-allow");
  });
  it("none for somebody signed in with all of it", () => {
    expect(rows({ signedInAs: () => "Ann" }).bright).toEqual([]);
  });
});
