import { describe, expect, it } from "vitest";
import { signInWindowFeatures } from "../src/shared/sign-in-window-size.js";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the size of BitLogin's sign-in window", () => {
  const wide = "popup,width=1140,height=760";
  const narrow = "popup,width=480,height=760";
  it("is wide in a headset's browser, and as before at a desk and on a phone", () => {
    expect(signInWindowFeatures("Mozilla/5.0 (Linux; Android 14) Chrome/150.0.0.0 Mobile VR BitBrowser/1.5 Wolvic/1.5")).toBe(wide);
    expect(signInWindowFeatures("Mozilla/5.0 (X11; Linux x86_64; Quest 3) OculusBrowser/40.0 Chrome/138.0 VR Safari/537.36")).toBe(wide);
    expect(signInWindowFeatures("Mozilla/5.0 (Linux; Android 10; Pico 4) PicoBrowser/3.3 Chrome/105.0")).toBe(wide);
    expect(signInWindowFeatures("Mozilla/5.0 (X11; Linux x86_64) Chrome/162.0.0.0 Safari/537.36 BitBrowser/2.0")).toBe(narrow);
    expect(signInWindowFeatures("Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/134.0 Mobile Safari/537.36")).toBe(narrow);
    expect(signInWindowFeatures("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile/15E148 Safari/604.1")).toBe(narrow);
  });

  it("goes by the rule BitLogin's own client has", async () => {
    const main = await read("public/vendor/bitlogin/bitlogin-client.js");
    // Its own build puts the rule in a file beside it.
    const beside = await Promise.all([...new Set([...main.matchAll(/"\.\/(bitlogin-shared-[^"]+\.js)"/g)].map((m) => m[1]!))].map((f) => read(`public/vendor/bitlogin/${f}`)));
    const client = [main, ...beside].join("\n");
    const ours = await read("src/shared/sign-in-window-size.ts");
    for (const part of [wide, narrow, String.raw`/\b(?:Wolvic|OculusBrowser|PicoBrowser)\//u`, String.raw`/\bQuest\b/u`]) {
      expect(client, part).toContain(part);
      expect(ours, part).toContain(part);
    }
  });

  it("is what the window opened in the press is asked for with", async () => {
    const session = await read("src/shared/session.ts");
    expect(session).toContain('opened = window.open("", "bitlogin-connect", signInWindowFeatures());');
    expect(session).not.toContain("width=480");
  });
});
