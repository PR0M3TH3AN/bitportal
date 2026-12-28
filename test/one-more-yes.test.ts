// One yes more, and what they wanted done by itself (src/shared/one-more-yes.ts, src/walk/one-button.ts).
import { beforeEach, expect, it, vi } from "vitest";

const bitlogin = { held: true, answer: "allowed" as "allowed" | "declined" | "blocked" | "open", asked: 0 };
vi.mock("../src/shared/session.js", () => ({
  signInHost: () => "bitlogin.network",
  stillOpenWords: () => "",
  held: async () => bitlogin.held,
  askFor: async () => (bitlogin.asked++, bitlogin.answer),
}));
const { oneMoreYes } = await import("../src/shared/one-more-yes.js");
const { createOneButton, WISH_MS } = await import("../src/walk/one-button.js");

type Row = { id: string; section?: string; label: unknown; act(): void };
const settle = () => new Promise((done) => setTimeout(done, 0));
const place = (vr: boolean, windows: boolean) => {
  const rows = new Map<string, Row>(), said: string[] = [], shown: string[] = [];
  const at = { me: "ada" as string | null, vr, left: 0, done: 0, late: 0, moves: 0 };
  const one = createOneButton({
    controls: { add: (...more) => more.forEach((r) => rows.set(r.id, r as unknown as Row)), remove: (id) => void rows.delete(id) },
    me: () => at.me,
    show: (tab) => shown.push(tab),
  });
  const offer = (tab: string, act: () => Promise<boolean>, held = false, show = true) =>
    one(tab, { label: held ? "Open BitLogin" : "Step out and allow", short: "Allow", act: () => (at.vr && at.left++, (at.vr = false), act()) }, show);
  const o = { me: () => at.me, presenting: () => at.vr, headset: { windows: () => windows, offer, place: () => { const m = at.moves; return () => at.moves === m; } }, say: (t: string) => void said.push(t) };
  const press = async () => { said.push(oneMoreYes(o, "people", "following", { needs: "Following needs", done: "You can see who you follow now.", tab: "Following" }, () => void at.done++, () => void at.late++)); await settle(); };
  return { rows, said, shown, at, press };
};
beforeEach(() => Object.assign(bitlogin, { held: true, answer: "allowed", asked: 0 }));

it("does it at once where BitLogin holds the yes: nobody leaves VR and nothing is asked", async () => {
  const p = place(true, false);
  await p.press();
  expect(p.at).toMatchObject({ vr: true, left: 0, done: 1 });
  expect(bitlogin.asked).toBe(0);
  expect(p.said.at(-1)).toBe("You can see who you follow now.");
});

it("leaves VR only by the button that says so, and then does what they wanted", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  expect(p.at).toMatchObject({ vr: true, left: 0, done: 0 });
  expect(bitlogin.asked).toBe(0);
  expect(p.shown).toEqual(["following"]);
  expect(p.said.at(-1)).toBe("Following needs your yes at bitlogin.network, once.");
  const row = p.rows.get("one-button")!;
  expect([row.section, row.label]).toEqual(["following", "Step out and allow"]);
  row.act();
  row.act();
  await settle();
  expect(p.at).toMatchObject({ left: 1, done: 1 });
  expect(p.rows.size).toBe(0);
});

it("steps nobody out where the browser shows windows in the headset", async () => {
  bitlogin.held = false;
  const p = place(true, true);
  await p.press();
  expect(p.at).toMatchObject({ vr: true, left: 0, done: 1 });
  expect(p.rows.size).toBe(0);
});

it("says nothing after a no, at a screen and out of a headset, and the button goes", async () => {
  Object.assign(bitlogin, { held: false, answer: "declined" });
  const desk = place(false, false);
  await desk.press();
  expect(desk.said).toEqual(["Asking bitlogin.network…"]);
  const vr = place(true, false);
  await vr.press();
  const before = vr.said.length;
  vr.rows.get("one-button")!.act();
  await settle();
  expect(vr.said).toHaveLength(before);
  expect([vr.at.done, vr.rows.size]).toEqual([0, 0]);
});

it("does nothing for somebody else who signed in meanwhile", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  p.at.me = "bob";
  p.rows.get("one-button")!.act();
  await settle();
  expect([p.at.left, p.at.done, bitlogin.asked, p.rows.size]).toEqual([0, 0, 0, 0]);
});

it("offers a button where the browser held the window back, and does what they wanted after it", async () => {
  Object.assign(bitlogin, { held: false, answer: "blocked" });
  const p = place(false, false);
  await p.press();
  expect(p.said.at(-1)).toBe("Your browser held BitLogin's window back.");
  expect(p.rows.get("one-button")!.label).toBe("Open BitLogin");
  bitlogin.answer = "allowed";
  p.rows.get("one-button")!.act();
  await settle();
  expect([p.at.done, p.rows.size]).toEqual([1, 0]);
});

it("does nothing five minutes later", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  const now = Date.now();
  vi.spyOn(Date, "now").mockReturnValue(now + WISH_MS + 1);
  p.rows.get("one-button")!.act();
  await settle();
  vi.restoreAllMocks();
  expect([p.at.left, p.at.done, p.rows.size]).toEqual([0, 0, 0]);
});

it("goes by itself after five minutes, and pulls nobody back who has gone on meanwhile", async () => {
  bitlogin.held = false;
  vi.useFakeTimers();
  const p = place(true, false);
  const pressed = p.press();
  p.at.moves++;
  await vi.advanceTimersByTimeAsync(1);
  await pressed;
  expect(p.shown).toEqual([]);
  expect(p.said.at(-1)).toBe("Following needs your yes at bitlogin.network, once. It is in the menu, under Following.");
  expect(p.rows.size).toBe(1);
  await vi.advanceTimersByTimeAsync(WISH_MS);
  vi.useRealTimers();
  expect(p.rows.size).toBe(0);
});

it("says a yes that came after five minutes, and shows what it opened, without doing what they wanted then", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  const now = Date.now();
  p.rows.get("one-button")!.act();
  vi.spyOn(Date, "now").mockReturnValue(now + WISH_MS + 1);
  await settle();
  vi.restoreAllMocks();
  expect(p.at).toMatchObject({ done: 0, late: 1 });
  expect(p.said.at(-1)).toBe("You can see who you follow now.");
  expect(p.rows.size).toBe(0);
});
