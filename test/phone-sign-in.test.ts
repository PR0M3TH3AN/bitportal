import { describe, expect, it } from "vitest";

/**
 * "Sign In using Phone" (the owner's words), in a headset where nothing can be typed: BitLogin's own /headset/ page
 * (its client's `signInFromPhone`, BitLogin docs/pair-a-headset.md), out of VR for a moment, then "Back into VR".
 * "Create an account using Phone" has its place, hidden until BitLogin has it.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("signing in from a phone, in a headset", () => {
  it("is BitLogin's own, through its client, and nothing of it is shown on this site", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain("if (!made?.signInFromPhone || theirs.length) return null;");
    expect(session).toContain("return { opened: p.opened, done: whileOpen(p.done).catch(() => false) };");
    expect(session).toContain('return typeof made?.signInFromPhone === "function";');
  });
  it("is offered under You only in a headset, to nobody signed in or a guest, where the sign-in address can", async () => {
    const you = await read("src/walk/you.ts");
    expect(you).toContain('{ id: "identity-phone", section: "you", icon: "you", tone: "primary", label: "Sign In using Phone", short: "Phone", hidden: () => !(o.phoneSignIn && o.canPhone?.() && o.presenting?.() && !o.signedInAs()), act: () => o.phoneSignIn?.() },');
  });
  it("is the only one: the kit's rows that this room adds have none, so a guest sees one row, and never none", async () => {
    const { readFileSync, readdirSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string; readdirSync(p: URL): string[] };
    const sdk = new URL("../vendor/nswp/sdk/", import.meta.url);
    const kit = readdirSync(sdk).filter((f) => f.endsWith(".js")).map((f) => readFileSync(new URL(f, sdk), "utf8")).join("\n");
    // What the room adds of the kit's own sign-in: `addVrWayControls`, and nothing else that signs in.
    const rows = /function vrWayActions\([\s\S]*?\n\}\n/.exec(kit)?.[0] ?? "";
    expect(rows).toContain('id: "vr-way"');
    expect(rows).not.toMatch(/signInFromPhone|sign-in-from-phone/);
    expect(await read("src/walk/main.ts")).not.toContain("signerAction(");
  });
  it("never hides \"Already have a BitLogin account?\" in a headset at a sign-in address that isn't bitlogin.network", async () => {
    const you = await read("src/walk/you.ts");
    // Shown to nobody signed in, in a headset, wherever the address needs it: not hidden where the phone can't.
    expect(you).toContain('{ id: "identity-bring", section: "you", icon: "you", tone: "primary", label: "Already have a BitLogin account?", short: "Have one", hidden: () => !(o.bring && o.bringOffered?.() && o.presenting?.() && !o.signedInAs()), act: () => o.bring?.() },');
    const room = await read("src/walk/main.ts");
    expect(room).toContain('return new URL(signInAddress()).origin !== "https://bitlogin.network";');
    // BitLogin's window, VR kept, where windows are shown in VR (kit 1461); else the phone; else said, never silent.
    expect(room).toContain('windows = (globalThis as { nswp?: { can?: (name: string) => unknown } }).nswp?.can?.("windows") === true;');
    expect(room).toContain("if (windows) return void signInHere();");
    expect(room).toContain("if (canSignInFromPhone()) return phoneSignInHere();");
    expect(room).toContain("bring: bringHere,");
  });
  it("offers making an account from the phone beside it, to a guest in a headset, where the sign-in address can", async () => {
    const you = await read("src/walk/you.ts");
    expect(you).toContain('label: "Create an account using Phone", short: "New", hidden: () => !(o.phoneCreate && o.canCreate?.() && o.presenting?.() && !o.signedInAs() && !!o.guest?.())');
    const session = await read("src/shared/session.ts");
    expect(session).toContain("if (!made?.createFromPhone || theirs.length) return null;");
    expect(session).toContain('return typeof made?.createFromPhone === "function";');
    const room = await read("src/walk/main.ts");
    // In the opening the kit runs as it leaves VR, as signing in from the phone is.
    expect(room).toContain("const said = create ? createFromPhone() : signInFromPhone();");
    expect(room).toContain("phoneCreate: () => void phoneSignInHere(true),");
    expect(room).toContain("canCreate: canCreateFromPhone,");
    expect(room).toContain('sessionStorage.setItem(PHONE_SAID, create ? "made" : "signed");');
  });
  it("reads the room again once someone is signed in, and says so where nobody was", async () => {
    const room = await read("src/walk/main.ts");
    // Out of VR in the same press, by the kit's own way and its phone words, with whether the window really opened and
    // when it has gone; the room waits on the phone in that opening, which the kit may run only after its hold.
    expect(room).toContain("return { shown: said.opened, gone: said.done.then(() => {}) };");
    expect(room).toContain('"phone",');
    expect(room).not.toContain("const said = started as ReturnType<typeof signInFromPhone>;");
    expect(room).toContain("void said.done.then((signedIn) => {");
    expect(room).toContain('if (signedIn) return void chooseAgain("after a press of theirs");');
    expect(room).toContain("Nobody was signed in from a phone");
    expect(room).toContain("phoneSignIn: () => void phoneSignInHere(),");
  });
  it("says plainly what to do where the phone signed this device in as a site, without BitPortal's set", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain("return heldForLess(made?.state());");
    const room = await read("src/walk/main.ts");
    expect(room).toContain("if (needsAllow()) {");
    expect(room).toContain('return void chooseAgain("after a press of theirs");');
    expect(room).toContain('const how = phone === "made" ? "Your phone made your account and signed you in." : phone === "signed" ? "Your phone signed you in." : `You are signed in at ${signInHost()}.`;');
    expect(room).toContain("if (needsAllow()) sayNeedsAllow();");
    // Known by the world signer already (BitLogin inside VR) or not: back in VR, You is up and the press left is named.
    expect(room).toContain("const allowLeft = (): boolean => whoKnown && !guestKey && (knownByWorldOnly || !signedInKey) && needsAllow();");
    expect(room).toContain('.then(() => askAllowAfterPhone(create ? "made" : "signed"));');
    expect(room).toContain("One press is left: Allow BitPortal, first in You");
    // Never over something they have begun: a press in the first second, or a menu already open.
    expect(room).toContain("if (!busy && !xrConsole.open) openYou();");
  });
  it("keeps the one more press in sight until it is made: first in You, on the bar, and said as the menu opens", async () => {
    const you = await read("src/walk/you.ts");
    // The first row of You, before how they look, and on the bar; never for someone signed in, nor a guest (told to secure).
    expect(you.indexOf('id: "identity-allow",')).toBeGreaterThan(0);
    expect(you.indexOf('id: "identity-allow",')).toBeLessThan(you.indexOf('{ id: "figure", section: "you"'));
    expect(you).toContain("label: () => `Allow BitPortal at ${signInHost()}: one more press`,");
    expect(you).toContain('short: "Allow",\n      hotbar: true,');
    // Or for someone the world signer knows and BitPortal's own client doesn't yet (allowWanted): never for a guest.
    expect(you).toContain("hidden: () => !(o.allowWanted?.() || (o.needsAllow?.() && !o.signedInAs() && !o.guest?.())),");
    const room = await read("src/walk/main.ts");
    expect(room).toContain('if (name === "menuOpen" && whoKnown && !signedInKey && !guestKey && needsAllow()) sayNeedsAllow();');
  });
  it("shows no guest once the phone signed in or made the account, and no Secure: Sign in here is the way on", async () => {
    const room = await read("src/walk/main.ts");
    // Read again after the phone: the guest it was is gone, since BitLogin's client then says nobody's guest.
    // Chosen again in place: an account first, the guest only where nobody's account is known.
    expect(room).toContain("const guest = who || unheard ? null : await readGuest();");
    expect(room).toContain("guestKey = who ? null : guest;");
    expect(room).toContain("    needsAllow,");
    const you = await read("src/walk/you.ts");
    expect(you).toContain(': o.needsAllow?.()\n          ? ` You are signed in at ${signInHost()}, but BitPortal hasn\'t been allowed what it asks for yet.');
  });
});
