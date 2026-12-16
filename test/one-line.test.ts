// BitPortal's long lines as the kit's one line with More (kit 0.158.0, `controls.say(text, more)`).
import { describe, expect, it } from "vitest";
import { linesAsOne, MORE_MOST, ONE_LINE, oneLine, SAID_MOST } from "../src/shared/one-line";

describe("one line with More", () => {
  it("says a short line whole", () => {
    expect(oneLine("Kept.")).toEqual(["Kept."]);
    expect(oneLine("x".repeat(ONE_LINE))).toEqual(["x".repeat(ONE_LINE)]);
  });
  it("splits a long line after its first sentence, the rest behind More", () => {
    const words = "You are home. What was in your hand was left behind: the place you were in didn't answer, so it stayed.";
    expect(oneLine(words)).toEqual(["You are home", "What was in your hand was left behind: the place you were in didn't answer, so it stayed."]);
  });
  it("is said by the kit as the line it was: \"line. rest\", one full stop", () => {
    const words = "Your home didn't answer, so you are in your room. Its address may have moved: open You, then Home, and set it again.";
    const [line, more] = oneLine(words);
    expect(line).toBe("Your home didn't answer, so you are in your room");
    expect(`${line}. ${more}`).toBe(words);
  });
  it("keeps a long line whole where it has no sentence to split at, or a part would pass the kit's limits", () => {
    const one = `${"word ".repeat(30)}end`;
    expect(oneLine(one)).toEqual([one]);
    const long = `Short. ${"a".repeat(MORE_MOST + 1)}`;
    expect(oneLine(long)).toEqual([long]);
    const first = `${"b".repeat(SAID_MOST + 1)}. Then.`;
    expect(oneLine(first)).toEqual([first]);
  });
  it("says the room's lines as one where short, else the first with the rest behind More", () => {
    expect(linesAsOne(["Your doors are full.", "Remove one to save another."])).toEqual(["Your doors are full. Remove one to save another."]);
    expect(linesAsOne(["Saved The Grove", "It's kept on your wall"])).toEqual(["Saved The Grove. It's kept on your wall"]);
    const strangers = ["Worlds from people you don't follow are here too, where their own site vouches for them.", "A site is asked only as you walk near its door. Worlds for adults, and what this site blocks, never are."];
    expect(linesAsOne(strangers)).toEqual([strangers[0]!.slice(0, -1), strangers[1]]);
    // The kit says them as "line. rest": no full stop twice.
    const [line, rest] = linesAsOne(strangers);
    expect(`${line}. ${rest}`).toBe(strangers.join(" "));
  });
  it("leaves no long line of the room's own said whole (pinned in the source)", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const main = readFileSync(new URL("../src/walk/main.ts", import.meta.url), "utf8");
    const menu = readFileSync(new URL("../src/shell/menu.ts", import.meta.url), "utf8");
    // What to do next on the line itself; why, behind More.
    expect(main).toContain('controls.say("You weren\'t signed in. Press Sign in to try again.", `The window at ${signInHost()}');
    expect(main).toContain("controls.say(...linesAsOne(text.split(");
    expect(main).not.toContain("controls.say(text)");
    expect(menu).toContain('controls.say("You are home", "What was in your hand');
    expect(menu).not.toMatch(/controls\.say\((text|words)\)/);
  });
});
