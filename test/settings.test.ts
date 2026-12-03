import { afterEach, describe, expect, it, vi } from "vitest";
import { loadSettings, saveSettings } from "../src/shared/settings.js";

function storage(initial: Record<string, string>) {
  const kept = new Map(Object.entries(initial));
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), kept };
}

describe("the old switch for worlds no list names (removed on the owner's word, 2026-12-02)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("ignores a kept showUnlisted, and the next save leaves it out", () => {
    const local = storage({ "bitportal:settings": JSON.stringify({ showUnlisted: true, ranking: false }) });
    vi.stubGlobal("window", { localStorage: local });
    const s = loadSettings("");
    expect("showUnlisted" in s).toBe(false);
    expect(s.ranking).toBe(false);
    saveSettings(s);
    expect(JSON.parse(local.kept.get("bitportal:settings")!)).not.toHaveProperty("showUnlisted");
  });
});
