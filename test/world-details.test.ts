import { describe, expect, it } from "vitest";
import { parseWorldEvent, playsOf, RUNS_ON, type NostrEvent } from "@nswp/core";
import bundle from "../src/starter/starter-set.json";
import { descriptionHeading, hasFeature, topKeywords, worldDetails } from "../src/shared/world-details.js";

// Where a world runs is the kit's reading now (`playsOf`, under its `worldDetails`): the Library shows it as is.
const runsOnOf = (w: { modes: string[]; inputs: string[]; perf: string | undefined }) => RUNS_ON.filter((r) => playsOf(w as Parameters<typeof playsOf>[0])[r]);

const events = (bundle as unknown as { worlds: NostrEvent[] }).worlds;
const details = events.map((e) => {
  const w = parseWorldEvent(e);
  if (!w.ok) throw new Error(JSON.stringify(w.errors));
  return worldDetails({ id: `37300:${e.pubkey}:${w.value.d}`, world: w.value, by: e.pubkey });
});
const grove = details.find((d) => d.title === "The Grove")!;

describe("a world's details", () => {
  it("are read from the announcement alone, with nothing of the page in them", () => {
    expect(grove.host).toBe("grove.bitblocks.network");
    expect(grove.runsOn).toEqual(["desktop", "mobile", "vr"]);
    expect(grove.input).toContain("keyboard and mouse");
    expect(grove.comfort).toEqual(["teleport movement", "low intensity", "seated works"]);
    expect(grove.rooms).toBe(true);
    expect(grove.price).toEqual({ free: true });
    expect(grove.previews[0]?.type).toBe("pano");
    expect(grove.previews.some((p) => p.type === "pano-soft")).toBe(false);
    // The Grove announces no pictures, clips or logo beyond its previews.
    expect(grove.media).toEqual([]);
    expect(grove.logo).toBeNull();
    expect(JSON.parse(JSON.stringify(grove))).toEqual(grove);
  });

  it("say where a world runs from its mode, input and perf", () => {
    expect(runsOnOf({ modes: ["immersive-vr"], inputs: [], perf: undefined })).toEqual(["vr"]);
    expect(runsOnOf({ modes: ["inline-3d"], inputs: [], perf: "desktop" })).toEqual(["desktop"]);
    expect(runsOnOf({ modes: [], inputs: [], perf: undefined })).toEqual(["desktop", "mobile"]);
  });

  it("show a world made for a standalone headset at a desk and in VR, not on a phone (perf is the weakest device it targets)", () => {
    expect(runsOnOf({ modes: ["inline-3d", "immersive-vr"], inputs: [], perf: "standalone" })).toEqual(["desktop", "vr"]);
  });

  it("speak in the world's own voice only when its site vouches for it", () => {
    expect(descriptionHeading(grove)).toBe("What the announcement says");
    expect(descriptionHeading({ ...grove, verified: true })).toBe("As The Grove describes itself");
  });

  it("know the Library's features, and the keywords most worlds carry", () => {
    expect(hasFeature(grove, "gentle")).toBe(true);
    expect(hasFeature(grove, "paid")).toBe(false);
    expect(hasFeature({ ...grove, price: { free: false, listings: ["30078:x:y"] } }, "paid")).toBe(true);
    const top = topKeywords(details);
    expect(top.length).toBeGreaterThan(8);
    const uses = (k: string) => details.filter((d) => d.keywords.includes(k)).length;
    expect(uses(top[0]!)).toBeGreaterThanOrEqual(uses(top[1]!));
  });
});
