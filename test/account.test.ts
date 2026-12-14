import { describe, expect, it } from "vitest";
import { wayBack } from "../src/account/back.js";

describe("the way back from signing in", () => {
  it("is the room for someone who came from the room", () => {
    expect(wayBack("?back=walk")).toMatchObject({ href: "/walk/#back", label: "Back to your room" });
  });
  it("says they left a headset, so the room offers the way back into one", () => {
    expect(wayBack("?back=walk&xr=1").href).toBe("/walk/#back&xr=1");
  });
  it("is the way they came, for someone in the middle of something else", () => {
    expect(wayBack("?back=history")).toMatchObject({ href: null, label: "Back to where you were" });
  });
  it("is the lobby otherwise, and never an address a link supplies", () => {
    expect(wayBack("").href).toBe("/doors/");
    for (const sly of ["?back=https://evil.example/", "?back=//evil.example", "?back=/go/%23to=https://evil.example", "?back=javascript:alert(1)", "?next=https://evil.example/"]) expect(wayBack(sly).href).toBe("/doors/");
  });
  it("lets a guest carry on as a guest", () => {
    expect(wayBack("").guest).toBe("Carry on as a guest");
    expect(wayBack("?back=walk").guest).toContain("as a guest");
  });
});

// An outside review the owner shared, 2026-12-11: the card promised a new figure every visit and nothing kept, but a
// guest is the same guest in every world (guestNote, src/shared/guest.ts). The card says what is true.
describe("the guest card on /account/", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  const page = readFileSync(new URL("../src/account/index.html", import.meta.url), "utf8");
  const card = page.slice(page.indexOf('<section id="guest"'), page.indexOf("</section>", page.indexOf('<section id="guest"')));
  it("says a guest is the same guest in every world, and promises nothing it doesn't do", () => {
    expect(card).toContain('<h2 id="guest-title">Go as a guest</h2>');
    expect(card).toContain("You're the same guest in every world, with what you carry, in this browser.");
    expect(card).not.toMatch(/anonymous|different figure|nothing about you is kept/i);
    expect(page).not.toMatch(/Stay anonymous/);
  });
});
