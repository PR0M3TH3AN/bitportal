import { describe, expect, it } from "vitest";
import { finalizeEvent, getPublicKey } from "@nswp/core";
// @ts-expect-error: a build script, plain JavaScript with no types of its own
import { blockedFile, idsOf, operatorsOf, BLOCKED_PATH } from "../scripts/blocked-lists.mjs";
import { INSTANCE } from "../src/shared/instance.js";

const OP_SK = new Uint8Array(32).fill(7);
const OP = getPublicKey(OP_SK);
const MAKER_SK = new Uint8Array(32).fill(8);
const MAKER = getPublicKey(MAKER_SK);
const OTHER_SK = new Uint8Array(32).fill(9);
const OTHER = getPublicKey(OTHER_SK);
const T = 1_800_000_000;
const at = (pk: string, d: string) => `37300:${pk}:${d}`;
const list = (scope: string, tags: string[][], created_at = T, sk = OP_SK) => finalizeEvent({ kind: 30078, created_at, content: "", tags: [["d", `bitportal:governance:${scope}:v1`], ...tags] }, sk);
const world = (d: string, url: string, sk = MAKER_SK) => finalizeEvent({ kind: 37300, created_at: T, content: "", tags: [["d", d], ["url", url], ["r", url], ["title", d], ["alt", `A world: ${d}`]] }, sk);

describe("the block lists as a file, from what relays said", () => {
  const addressDeny = list("address-deny", [["a", at(MAKER, "bad")], ["a", at(OP, "mine")]]);
  const olderCopy = list("address-deny", [["a", at(MAKER, "old")]], T - 100);
  const userDeny = list("user-deny", [["p", OTHER]]);
  const notTheOperators = list("address-deny", [["a", at(MAKER, "good")]], T + 50, OTHER_SK);
  const file = blockedFile({
    lists: [olderCopy, addressDeny, userDeny, notTheOperators],
    announcements: [world("bad", "https://bad.example/"), world("good", "https://good.example/")],
    operators: [OP],
    now: T + 60,
  });

  it("holds the newest of each of the operators' two lists, as signed, and nothing else", () => {
    expect(file.v).toBe(1);
    expect(file.updated).toBe(T + 60);
    expect(file.signedEvents.map((e: { id: string }) => e.id).sort()).toEqual([addressDeny.id, userDeny.id].sort());
  });

  it("names the blocked worlds and makers, never an operator's own world", () => {
    expect(file.worlds).toEqual([at(MAKER, "bad")]);
    expect(file.makers).toEqual([OTHER]);
  });

  it("carries each blocked world's own announcement, and the address it names", () => {
    expect(file.worldEvents).toHaveLength(1);
    expect(file.origins).toEqual({ "https://bad.example": at(MAKER, "bad") });
  });

  it("takes no announcement a world's maker didn't sign", () => {
    const forged = { ...world("bad", "https://elsewhere.example/"), sig: "0".repeat(128) };
    expect(blockedFile({ lists: [addressDeny], announcements: [forged], operators: [OP], now: T }).worldEvents).toEqual([]);
  });

  it("says what it says by its events' ids", () => {
    expect(idsOf(file)).toEqual([...file.signedEvents, ...file.worldEvents].map((e: { id: string }) => e.id).sort());
    expect(idsOf(null)).toEqual([]);
  });
});

describe("the file's place and readers", () => {
  it("is for this copy's own operators, as instance.ts names them", () => {
    expect(operatorsOf()).toEqual([...INSTANCE.operators]);
  });

  it("is at /lists/blocked.json, readable from any origin and asked for each time", async () => {
    expect(BLOCKED_PATH).toBe("/lists/blocked.json");
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
    expect(build).toContain('{ source: "/lists/(.*)", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }');
    // The site's "asked for each time" rule leaves only fonts, previews and chunks out: /lists/ is under it.
    expect(build).toContain('{ source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] }');
  });
});
