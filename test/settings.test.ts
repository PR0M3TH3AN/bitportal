import { afterEach, describe, expect, it, vi } from "vitest";
import { DEFAULTS, loadSettings, saveSettings } from "../src/shared/settings.js";

function storage(initial: Record<string, string>) {
  const kept = new Map(Object.entries(initial));
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), kept };
}

describe("the old switch for worlds no list names (removed on the owner's word, 2026-12-02)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("ignores a kept showUnlisted, and the next save leaves it out", () => {
    const local = storage({ "bitportal:settings": JSON.stringify({ showUnlisted: true, ranking: false }) });
    vi.stubGlobal("localStorage", local);
    const s = loadSettings("");
    expect("showUnlisted" in s).toBe(false);
    expect(s.ranking).toBe(false);
    saveSettings(s);
    expect(JSON.parse(local.kept.get("bitportal:settings")!)).not.toHaveProperty("showUnlisted");
  });
});

describe("relays: only a list they chose is kept", () => {
  afterEach(() => vi.unstubAllGlobals());
  const FIRST = ["wss://nos.lol", "wss://relay.primal.net", "wss://relay.snort.social", "wss://nostr.mom"];
  const put = (kept: object) => {
    const local = storage({ "bitportal:settings": JSON.stringify(kept) });
    vi.stubGlobal("localStorage", local);
    return () => JSON.parse(local.kept.get("bitportal:settings")!) as Record<string, unknown>;
  };

  it("doesn't write the defaults down with another choice", () => {
    const kept = put({});
    saveSettings({ ...loadSettings(""), doors: "ask" });
    expect(kept()).not.toHaveProperty("relays");
    expect(kept().doors).toBe("ask");
  });
  it("keeps one they chose, through other saves, one of them included", () => {
    for (const mine of [["wss://relay.example"], [...FIRST, "wss://relay.example"], FIRST.slice(1)]) {
      const kept = put({ relays: mine });
      expect(loadSettings("").relays).toEqual(mine);
      saveSettings({ ...loadSettings(""), doorsNoted: true });
      expect(kept().relays).toEqual(mine);
    }
  });
  it("takes the first list, written down for everyone, as not chosen: it follows the defaults when they change", () => {
    const was = DEFAULTS.relays;
    try {
      DEFAULTS.relays = ["wss://relay.bitblocks.network", ...FIRST];
      const kept = put({ relays: FIRST, ranking: false });
      expect(loadSettings("").relays).toEqual(DEFAULTS.relays);
      saveSettings(loadSettings(""));
      expect(kept()).not.toHaveProperty("relays");
      expect(kept().ranking).toBe(false);
    } finally {
      DEFAULTS.relays = was;
    }
  });
});
