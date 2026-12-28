import { describe, expect, it } from "vitest";
import { KIT_VERSION } from "@nswp/core";
import { createControls } from "nswp-sdk/ui";
import { BESIDE, exactRow, markExactRows } from "../src/shared/exact-press";

// Read as the other tests read sources: node's fs, out of the browser's types.
type Fs = { readFileSync(path: URL, encoding: string): string; readdirSync(path: URL): string[] };
const fs = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as Fs;
const read = (path: string): string => fs.readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/** The rows a source adds, by id, with "*" for what is filled in: whatever has an id and does something, and isn't a line. */
const rowsOf = (code: string): string[] =>
  [...code.matchAll(/\bid:\s*(?:`([^`]{1,60})`|"([^"]{1,60})")/g)]
    .filter((m) => {
      const row = code.slice(m.index + 4, m.index + 3000).split(/\bid:\s*[`"]/)[0]!;
      return /\bact[:(]/.test(row) && !/kind:\s*"line"/.test(row);
    })
    // A tab says its words and its rows after its own id.
    .filter((m) => !["sound", "people"].includes(m[2] ?? ""))
    .map((m) => (m[1] ?? m[2])!.replace(/\$\{[^}]*\}/g, "*"));
const oursIn = ["src/walk/main.ts", "src/walk/you.ts", "src/walk/computers.ts", "src/walk/one-button.ts"];
const ours = new Set(oursIn.flatMap((f) => rowsOf(read(f))));
const kit = new Set(fs.readdirSync(new URL("../vendor/nswp/sdk/", import.meta.url)).filter((f) => f.endsWith(".js")).flatMap((f) => rowsOf(read(`vendor/nswp/sdk/${f}`))));

/**
 * Decided: only a press on the row itself, by what it does. A new row, of ours or of a new kit's, belongs here or in
 * exact-press.ts as harmless; this fails until it is in one of them.
 */
const EXACT: Record<string, string[]> = {
  "pays, or takes money": ["bitlogin-asks-yes", "bitlogin-asks-no", "bitlogin-asks-more", "bitlogin-asks-close", "bitlogin-asks-again", "bag-buy", "your-look-hat-buy", "wallet-send", "wallet-take", "wallet-receive", "*-tip", "*-tip-*", "*-ask-*"],
  "sends, or shows others": ["feed", "following-write", "person-write", "messages-*", "messages-setup", "scores-post-*", "camera-clip", "camera-picture", "camera-selfie", "camera-save", "other-save-*", "sound-share", "juke-place", "room-mic", "room-screen", "room-invite",
    "achievements-show", "bag-shows-bought", "rate-*", "item-use", "item-second"],
  "signs or changes what is kept": ["person-follow", "following-toggle", "following-key", "bag-add", "bag-take", "bag-tint-*", "bag-keep", "door-keep", "your-look-keep", "pair-add"],
  "allows": ["identity-allow", "messages-let", "following-let", "guests-allow-*", "bag-hold", "bag-items", "bag-items-on", "bag-files-makers", "files-own-hosts", "vr-way", "room-arrive-unseen", "room-chat-show", "people-models", "people-pictures", "hall-check-*", "hall-see-*"],
  "removes": ["bag-remove", "bag-off", "bag-away", "juke-remove", "log-clear", "log-on", "look-reset", "forget-*", "unname-*", "your-look-forget"],
  "blocks or silences somebody": ["person-block", "guests-block-*", "person-mute", "person-mute-items", "person-music", "person-simple", "person-watch"],
  "changes who they are": ["identity", "identity-out", "identity-another", "identity-bring", "identity-phone", "identity-phone-create", "identity-secure", "rate-secure", "rate-sign-in", "one-button", "keep-guest", "world-secure", "world-sign-in", "world-sign-out", "switch-account", "sign-in-*", "sign-in-other", "sessions-sign-in", "signer"],
  "leaves, or takes them out of VR": ["vr", "fullscreen", "room-join", "room-everyone", "home", "main", "back", "front-page", "door-travel", "bring-*", "account", "files", "wallet", "library", "agents", "bitlogin-own-page"],
  "opens on somebody's computer": ["terminal-*", "brought-terminal", "pair-not"],
  "chosen for its neighbours, or not told apart by its id": ["**", "act:*", "achievements-*", "bag-*-*", "bag-nohold", "bag-taking", "bag-try-*", "bag-wear", "following-*", "guests-copied", "juke-add", "look-*", "panel-file", "scores-*-*", "sessions-*", "wavlake-whole",
    "your-look-*-*", "your-look-*-emoji-*", "your-look-*-type", "your-look-hat-*", "your-look-hat-none", "your-look-hat-offered-*"],
};
const decided = Object.values(EXACT).flat();

/**
 * Rows named in one of the two lists before the kit that adds them is vendored here, so that a kit can be tried with this
 * test before it is released: the row's id, and the first kit version that has it. From that version on the row must be
 * there. A line whose version is reached does nothing any more: take it out when you next touch this file.
 */
const COMING: Record<string, string> = { "bitlogin-asks-more": "0.185.0", "bitlogin-asks-close": "0.185.0", "bitlogin-asks-again": "0.185.0" };
const number = (version: string): number => version.split(".").reduce((n, part) => n * 1000 + Number(part), 0);
/** The rows still allowed to be missing from a kit of this version. */
const stillComing = (kitVersion: string, coming: Record<string, string>): string[] => Object.keys(coming).filter((id) => number(coming[id]!) > number(kitVersion));

describe("a press beside a row of the menu, in a headset", () => {
  it("every row we add, and every one the kit adds, is decided: harmless, or only by a press on itself", () => {
    expect(ours.size).toBeGreaterThan(30);
    expect(kit.size).toBeGreaterThan(150);
    expect([...ours, ...kit].filter((id) => !BESIDE.includes(id) && !decided.includes(id))).toEqual([]);
  });

  it("none is in both lists, and what is listed exact is so when it is asked", () => {
    expect(decided.filter((id) => BESIDE.includes(id))).toEqual([]);
    // As a real row is named: something in each place that is filled in.
    expect(decided.filter((id) => !exactRow(id.replace(/\*/g, "x1")))).toEqual([]);
    expect(new Set(decided).size).toBe(decided.length);
  });

  it("nothing in either list is left behind by a row that is gone, but for the few named as still coming", () => {
    const coming = stillComing(KIT_VERSION, COMING);
    expect([...BESIDE, ...decided].filter((id) => !ours.has(id) && !kit.has(id) && !coming.includes(id))).toEqual([]);
  });

  it("a row may be named before its kit is here, until the version that brings it", () => {
    const coming = { "row-soon": "0.185.0", "row-later": "0.190.0" };
    expect(stillComing("0.184.0", coming)).toEqual(["row-soon", "row-later"]);
    expect(stillComing("0.185.0", coming)).toEqual(["row-later"]);
    expect(stillComing("1.0.0", coming)).toEqual([]);
    // Short, each decided like any other row, and each with a version that can be reached.
    expect(Object.keys(COMING).length).toBeLessThanOrEqual(12);
    expect(Object.keys(COMING).filter((id) => !BESIDE.includes(id) && !decided.includes(id))).toEqual([]);
    expect(Object.values(COMING).filter((version) => !/^\d+\.\d+\.\d+$/.test(version))).toEqual([]);
  });

  it("a row nobody has named asks for an exact press, whatever its words", () => {
    const controls = markExactRows(createControls({ title: "Here" }));
    const rows = () => new Map(controls.view().sections.flatMap((s) => s.items).map((i) => [i.id, i.careful]));
    controls.add(
      { id: "bitlogin-asks-yes", section: "you", label: "Sign it", act: () => {} },
      { id: "room-tip-21", section: "room", label: "21 sats to Ada", act: () => {} },
      { id: "something-new", section: "you", label: "Look here", act: () => {} },
      { id: "door-back", section: "doors", label: "Leave these words", act: () => {} },
      { id: "agents-x", section: "you", label: "Its own mark holds", careful: false, act: () => {} },
    );
    expect(["bitlogin-asks-yes", "room-tip-21", "something-new", "door-back", "agents-x"].map((id) => rows().get(id))).toEqual([true, true, true, false, false]);
  });

  it("keeps a row's tone read afresh, as the kit's payment question has it", () => {
    const controls = markExactRows(createControls({ title: "Here" }));
    let tone: "normal" | "primary" = "normal";
    controls.add({ id: "bitlogin-asks-yes", section: "you", get tone() { return tone; }, label: "Pay", act: () => {} });
    const said = () => controls.view().sections.flatMap((s) => s.items).find((i) => i.id === "bitlogin-asks-yes")!.tone;
    expect(said()).toBe("normal");
    tone = "primary";
    expect(said()).toBe("primary");
  });

  it("holds in both places a headset draws a menu of ours, from its first row", () => {
    for (const page of ["src/walk/main.ts", "src/computers/main.ts"]) {
      const code = read(page);
      expect(code.match(/createControls\(/g)).toHaveLength(1);
      expect(code).toContain("= markExactRows(createControls(");
    }
  });
});
