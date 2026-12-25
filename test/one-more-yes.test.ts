// One yes more, and what they wanted done by itself (src/shared/one-more-yes.ts, src/walk/step-out.ts).
import { beforeEach, expect, it, vi } from "vitest";

const bitlogin = { held: true, answer: "allowed" as "allowed" | "declined" | "blocked" | "open", asked: 0 };
vi.mock("../src/shared/session.js", () => ({
  signInHost: () => "bitlogin.network",
  stillOpenWords: () => "",
  held: async () => bitlogin.held,
  askFor: async () => (bitlogin.asked++, bitlogin.answer),
}));
const { oneMoreYes } = await import("../src/shared/one-more-yes.js");
const { createStepOut } = await import("../src/walk/step-out.js");

type Row = { id: string; section?: string; label: unknown; act(): void };
const settle = () => new Promise((done) => setTimeout(done, 0));
const place = (vr: boolean, windows: boolean) => {
  const rows = new Map<string, Row>(), said: string[] = [], shown: string[] = [];
  const at = { me: "ada" as string | null, vr, left: 0, done: 0 };
  const offer = createStepOut({
    controls: { add: (...more) => more.forEach((r) => rows.set(r.id, r as unknown as Row)), remove: (id) => void rows.delete(id) },
    me: () => at.me,
    presenting: () => at.vr,
    show: (tab) => shown.push(tab),
    aside: (run) => (at.left++, (at.vr = false), run()),
  });
  const o = { me: () => at.me, presenting: () => at.vr, headset: { windows: () => windows, offer }, say: (t: string) => void said.push(t) };
  const press = async () => { said.push(oneMoreYes(o, "people", "following", "Following needs", () => void at.done++)); await settle(); };
  return { rows, said, shown, at, press };
};
beforeEach(() => Object.assign(bitlogin, { held: true, answer: "allowed", asked: 0 }));

it("does it at once where BitLogin holds the yes: nobody leaves VR and nothing is asked", async () => {
  const p = place(true, false);
  await p.press();
  expect(p.at).toMatchObject({ vr: true, left: 0, done: 1 });
  expect(bitlogin.asked).toBe(0);
  expect(p.said.at(-1)).toBe("Ready.");
});

it("leaves VR only by the button that says so, and then does what they wanted", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  expect(p.at).toMatchObject({ vr: true, left: 0, done: 0 });
  expect(bitlogin.asked).toBe(0);
  expect(p.shown).toEqual(["following"]);
  expect(p.said.at(-1)).toBe("Following needs your yes at bitlogin.network, once.");
  const row = p.rows.get("step-out-allow")!;
  expect([row.section, (row.label as () => string)()]).toEqual(["following", "Step out and allow"]);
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
  expect(desk.said).toEqual(["Asking bitlogin.network. If it needs your yes, its window opens."]);
  const vr = place(true, false);
  await vr.press();
  const before = vr.said.length;
  vr.rows.get("step-out-allow")!.act();
  await settle();
  expect(vr.said).toHaveLength(before);
  expect([vr.at.done, vr.rows.size]).toEqual([0, 0]);
});

it("does nothing for somebody else who signed in meanwhile", async () => {
  bitlogin.held = false;
  const p = place(true, false);
  await p.press();
  p.at.me = "bob";
  p.rows.get("step-out-allow")!.act();
  await settle();
  expect([p.at.left, p.at.done, bitlogin.asked, p.rows.size]).toEqual([0, 0, 0, 0]);
});
