import { describe, expect, it } from "vitest";

/**
 * BitLogin inside VR, in the portal's own room (the owner: "Yes, build it"; BitLogin's shape (a), two frames): the
 * room's own client keeps BitPortal's set and never has the VR way; a second frame, the kit's world signer on the
 * sign-in address, is a plain family site with it. The kit's tabs read that frame.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the VR way in the room", () => {
  it("is a second frame, the kit's world signer on the sign-in address, handed to the kit", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('const vrSigner = createWorldSigner({ at: { signer: new URL("signer/", signInBase).href, window: new URL("connect/", signInBase).href } });');
    expect(room).toContain("useWorldSigner(vrSigner);");
  });
  it("adds the kit's tabs and rows, keeping the room's own Create an account using Phone", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain("addVrWayControls(controls, { presenting: () => renderer.xr.isPresenting });");
    expect(room).toContain('controls.remove("create-from-phone");');
  });
  it("puts a note through BitLogin's question in VR where posts were chosen, to its page where it refused, and a no stays a no", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('if (!vrSigner.vr.includes("post")) return carefulHere("allow", () => proposeToPerson(note));');
    expect(room).toContain("if (signed || !refused) return signed;");
    expect(room).toContain("const stop = vrSigner.onRefusedWords((words) => (refused ||= words.endsWith(OWN_PAGE_WORDS)));");
    expect(room).toContain("propose: (note) => (isGuest() ? Promise.resolve(null) : proposeHere(note)),");
  });
  it("leaves a tip on BitLogin's own page, VR way or not (BitLogin docs/vr-way.md)", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('tip: (o) => carefulHere("wallet", () => tipPerson(o)),');
  });
});
