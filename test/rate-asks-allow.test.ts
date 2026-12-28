import { describe, expect, it } from "vitest";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("rating a place, where BitPortal isn't yet allowed at the sign-in address", () => {
  it("asks for BitPortal's permission in that press, in BitLogin's panel, and then sends: never \"your sign-in didn't answer\" for it", async () => {
    const room = await read("src/walk/main.ts");
    const at = room.indexOf("rateDoor = async (door, stars) => {");
    const body = room.slice(at, room.indexOf("const putBack = async", at));
    const ask = body.indexOf("if (!quiet && (knownByWorldOnly || needsAllow())) {");
    expect(ask).toBeGreaterThan(0);
    // Asked before the plain "didn't answer", which is left for a signer that truly said nothing.
    expect(ask).toBeLessThan(body.indexOf(`return say("Your sign-in didn't answer.`));
    expect(body).toContain("A rating is signed by BitPortal at ${signInHost()}. Allow BitPortal there, once, and it is sent.");
    // Out of VR for the panel in a headset; the panel itself at a desk (`signIn` asks the shell's panel where there is one).
    expect(body).toContain('renderer.xr.isPresenting ? await asideFor("sign-in", () => ({ shown: true, done: signIn() })) : await signIn()');
    // The rating they pressed is given after it, for the same account, with no second press.
    expect(body).toContain("const signer = signedInKey === me ? await quietSigner(me) : null;");
    expect(body).toContain("await rateDoor(door, stars);");
    // And out of VR only by a button that says so.
    expect(body).toContain('return oneButton("rate", { label: "Step out and allow", short: "Allow", act: allow });');
  });
});
