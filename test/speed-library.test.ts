import { expect, it, vi } from "vitest";
import { isSessionId, plainWords } from "../src/shared/agent-fields.js";
import { library } from "../src/shared/agent-library.js";

// A runtime edge here would put the full host protocol back on the first visit.
vi.mock("../src/shared/agents-format.js", () => { throw Error("Library loaded host message formats"); });

it("keeps the original session and name checks in startup without loading the host protocol", () => {
  let seed = 981;
  const random = (n: number) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 8) % n;
  const alphabet = ["a", " ", "\u0000", "\r\n", "\u0080", "\u200b", "\u202e", "\u2069", "\ufeff", "漢", "🙂", "\t"];
  for (let i = 0; i < 320; i++) {
    const uuid = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx".replace(/x/g, () => random(16).toString(16));
    const id = [uuid, uuid.toUpperCase(), uuid.slice(1), null, " " + uuid, uuid + "\n", uuid, uuid][i % 8];
    const good = typeof id === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id);
    const raw = i % 13 === 0 ? null : Array.from({ length: [0, 48, 49, 150, random(280)][i % 5]! }, () => alphabet[random(alphabet.length)]).join("");
    // Previous library behavior, including truncation by UTF-16 code units.
    // eslint-disable-next-line no-control-regex
    const flat = (raw ?? "").replace(/[\x00-\x08\x0b-\x1f\x7f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/\s+/g, " ").trim();
    const name = flat.length > 48 ? flat.slice(0, 47) + "…" : flat;
    expect(isSessionId(id)).toBe(good);
    expect(plainWords(raw, 48)).toBe(name);
    expect(library({ groups: [{ id, name: raw }] }).groups).toEqual(good && name ? [{ id, name, members: [] }] : []);
  }
});
