// A window the browser held back, and one they closed themselves, are told apart for sure (src/shared/session.ts, HELD_BACK_MS).
import { afterEach, expect, it, vi } from "vitest";

const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};
const heldBackMs = async (): Promise<number> => Number(/const HELD_BACK_MS = (\d+);/.exec(await read("src/shared/session.ts"))![1]);
/** The client's own body of one call, as BitLogin built it, over a window this test holds. */
const call = async (name: "signIn" | "switchAccount") => {
  const code = await read("public/vendor/bitlogin/bitlogin-client.js");
  const at = code.indexOf(`async ${name}() {`);
  const body = code.slice(at + `async ${name}() {`.length, code.indexOf("\n    }", at));
  return (window: { open(): unknown }) =>
    new Function("window", "g", "o", "l", "G", "p", `return (async () => {${body}})();`)(window, async () => {}, "https://bitlogin.network", { signedIn: false }, () => () => {}, async () => {}) as Promise<boolean>;
};
afterEach(() => void vi.useRealTimers());

it.each(["signIn", "switchAccount"] as const)("the client's %s says no at once where no window opened, and never so soon where they closed it", async (name) => {
  vi.useFakeTimers();
  const run = await call(name);
  const blocked = Date.now();
  expect(await run({ open: () => null })).toBe(false);
  expect(Date.now() - blocked).toBe(0);
  const began = Date.now();
  let took = -1;
  void run({ open: () => ({ closed: true }) }).then(() => (took = Date.now() - began));
  await vi.advanceTimersByTimeAsync(2000);
  expect(took).toBeGreaterThan(await heldBackMs());
});
