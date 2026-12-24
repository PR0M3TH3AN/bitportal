import { expect, it, vi } from "vitest";
import { COMMENT_PACE, commentWords } from "../src/shell/comment-word.js";
import { homeMessages } from "../src/shared/messages.js";
import type { SpatialComment } from "../src/shared/spatial-comment.js";
import { comment, NOW, person, wraps } from "./helpers-comments.js";

const hands: { open(w: unknown): Promise<unknown> }[] = [];
vi.mock("nswp-sdk/three", async (real) => ({ ...(await real<object>()), createMessages: (o: { hand: (typeof hands)[number] }) => (hands.push(o.hand), {}) }));

const SITE = "https://world.example", word = (c: unknown = comment()) => ({ nswp: "comment", t: "comment", comment: c });
const id = (n: number) => n.toString(16).padStart(24, "0");
function shell(how: "kept" | "full" | "no" = "kept") {
  const laid: SpatialComment[] = [], at = { now: NOW };
  return { laid, at, say: commentWords({ lay: async (c) => (laid.push(c), how) }, () => at.now) };
}

it("keeps a comment from the site the browser says it came from, and tells the world only that", async () => {
  const s = shell();
  expect(await s.say(word({ ...comment(), session: "x", model: "y" }), SITE)).toEqual({ nswp: "comment", t: "comment-kept", id: comment().id });
  expect(s.laid).toEqual([comment()]);
  expect(await shell("full").say(word(), SITE)).toEqual({ nswp: "comment", t: "comment-refused", id: comment().id, why: "full" });
});

it("takes nothing that claims another site, or isn't a comment", async () => {
  const s = shell();
  for (const [data, from] of [[word(), "https://evil.example"], [word({ ...comment(), site: "https://bank.example" }), SITE], [word("text"), SITE], [word({ ...comment(), text: "x".repeat(501) }), SITE],
    [word({ ...comment(), marks: Array(13).fill(comment().marks[0]) }), SITE], [{ nswp: "comment" }, SITE], [null, SITE]] as const) expect(await s.say(data, from)).toBeNull();
  expect(s.laid).toEqual([]);
});

it("takes one at a time, and so many a minute", async () => {
  const s = shell(), both = await Promise.all([s.say(word(), SITE), s.say(word(comment({ id: id(1) })), SITE)]);
  expect(both.map((a) => a?.t)).toEqual(["comment-kept", "comment-refused"]);
  for (let i = 2; i <= COMMENT_PACE.kept; i++) expect((await s.say(word(comment({ id: id(i) })), SITE))?.t).toBe("comment-kept");
  expect((await s.say(word(comment({ id: id(90) })), SITE))?.t).toBe("comment-refused");
  s.at.now += 60_000;
  expect((await s.say(word(comment({ id: id(90) })), SITE))?.t).toBe("comment-kept");
  s.at.now += 60_000;
  for (let i = 0; i < COMMENT_PACE.heard; i++) await s.say({}, SITE);
  expect(await s.say(word(comment({ id: id(91) })), SITE)).toBeNull();
});

it("keeps comments out of private messages, labelled or not, and leaves the letters", async () => {
  const me = person(3), friend = person(4);
  homeMessages({ me: () => me.pubkey, relays: [], vaultFor: (async () => me.vault) as never, known: () => false, say() {}, presenting: () => false });
  const open = hands.at(-1)!.open, before = me.asked.open;
  expect(await open((await wraps(me, me.pubkey, comment()))[0])).toBeNull();
  expect(me.asked.open).toBe(before);
  expect(await open((await wraps(me, me.pubkey, comment(), { tags: [] }))[0])).toBeNull();
  expect(await open((await wraps(me, me.pubkey, comment(), { to: friend.pubkey, tags: [] }))[0])).toMatchObject({ from: me.pubkey, to: [friend.pubkey] });
});
