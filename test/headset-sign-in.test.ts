import { describe, expect, it } from "vitest";

/**
 * In a headset, nothing of BitLogin's can be seen. Every row of the room that brings BitLogin's panel or window takes
 * the visitor out of VR in the same press (the kit's `outOfVr`) and offers "Back into VR" once it has gone: Sign in
 * and Be someone else open BitLogin's window directly; Secure, their own pages and the careful asks show the panel
 * out of VR. Nothing says "Leave VR for a moment" in place of doing it.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("BitLogin from a headset", () => {
  it("opens the window in the press, by BitLogin's own name for it, and lets the client put its page there", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain('opened = window.open("", "bitlogin-connect", "popup,width=480,height=760");');
    expect(session).toContain('const asked = whileOpen(mode === "switch" && c.switchAccount ? c.switchAccount() : c.signIn());');
  });
  it("signs in and switches by the window, out of VR, and reads the room again", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('const signedIn = await asideFor("sign-in", () => signInWindow("ask") ?? { shown: false, done: Promise.resolve(false) });');
    // Under the page that keeps the screen, the panel first: never a window there.
    expect(room).toContain('if (renderer.xr.isPresenting && panelHere()) {\n      const signedIn = await asideFor("sign-in", () => ({ shown: true, done: signIn() }));');
    expect(room).toContain('const changed = await asideFor("sign-in", () => signInWindow("switch") ?? { shown: false, done: Promise.resolve(false) });');
    expect(room).not.toContain("Leave VR for a moment to do it.");
    expect(room).not.toContain("windowed()");
  });
  it("shows their own pages and the careful asks out of VR, as the kit's identity rows do", async () => {
    const room = await read("src/walk/main.ts");
    expect(room).toContain('account: () => ownPageHere("account", "wallet"),');
    expect(room).toContain('files: () => ownPageHere("files", "files"),');
    expect(room).toContain('wallet: () => ownPageHere("wallet", "wallet"),');
    expect(room).toContain('library: () => ownPageHere("library", "wallet"),');
    expect(room).toContain("renderer.xr.isPresenting ? asideFor(why, () => ({ shown: true, done: ask() })) : ask();");
  });
});
