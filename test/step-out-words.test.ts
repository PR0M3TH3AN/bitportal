import { expect, it } from "vitest";
import { oneLine } from "../src/shared/one-line.js";

/** Where BitLogin has to ask in a window a headset can't show, what to do is on the line itself, never behind its More. */
it.each(["agents-home"])("in a headset, %s says first to step out, and the reason after", async (file) => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  const source = readFileSync(new URL(`../src/shared/${file}.ts`, import.meta.url), "utf8");
  const words = /`(Step out of the headset[^`]*)`/.exec(source)![1]!.replace("${where}", "bitlogin.network");
  const [line, more] = oneLine(words);
  expect(line).toBe("Step out of the headset and press this again");
  expect(more).toMatch(/^bitlogin\.network has to ask you once about /);
});

/** These three have a button that takes them out ("Step out and allow"): the line says what for, whole, and never to press again. */
it.each(["bag", "messages", "people"])("in a headset, %s says on one line what needs their yes", async (file) => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  const read = (name: string): string => readFileSync(new URL(`../src/shared/${name}.ts`, import.meta.url), "utf8");
  const needs = /oneMoreYes\(.*\{ needs: "([^"]+)"/.exec(read(file))![1]!;
  expect(read("one-more-yes")).toContain("`${words.needs} your yes at ${where}, once.");
  const [, more] = oneLine(`${needs} your yes at bitlogin.network, once.`);
  expect(more ?? "").toBe("");
  expect(read(file)).not.toContain("press this again");
});
