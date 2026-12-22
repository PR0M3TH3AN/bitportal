import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The check of the bytes is the kit's own, tried there: here only whether they are asked for.
let good = true;
vi.mock("@nswp/core", async (real) => ({ ...(await real<Record<string, unknown>>()), checkPreviewBytes: () => ({ ok: good }) }));

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]);
const of = (from: "mirror" | "storage") =>
  ({ show: "now", from, url: from === "mirror" ? "/previews/a.jpg" : "https://pictures.example/a.jpg", preview: { type: "pano", url: "https://pictures.example/a.jpg", sha256: "a".repeat(64) } }) as never;
const cut = () => Promise.reject(new TypeError("Failed to fetch"));
const fine = () => Promise.resolve(new Response(JPEG));

describe("a door's picture whose loading was cut off", () => {
  let asked: ReturnType<typeof vi.fn>;
  let load: typeof import("../src/shared/preview.js").loadPreview;
  beforeEach(async () => {
    good = true;
    vi.resetModules();
    vi.useFakeTimers();
    asked = vi.fn();
    vi.stubGlobal("fetch", asked);
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:picture");
    ({ loadPreview: load } = await import("../src/shared/preview.js"));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("is asked for again, and shown", async () => {
    asked.mockImplementationOnce(cut).mockImplementation(fine);
    const got = load(of("mirror"));
    await vi.advanceTimersByTimeAsync(3900);
    expect(asked).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(200);
    expect(await got).toBe("blob:picture");
    expect(asked).toHaveBeenCalledTimes(2);
  });
  it("is given up after two more tries", async () => {
    asked.mockImplementation(cut);
    const got = load(of("mirror"));
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await got).toBeNull();
    expect(asked).toHaveBeenCalledTimes(3);
  });
  it("is asked of nobody else's server twice", async () => {
    asked.mockImplementation(cut);
    const got = load(of("storage"));
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await got).toBeNull();
    expect(asked).toHaveBeenCalledTimes(1);
  });
  it("isn't asked for again where the file came and was refused, or isn't there", async () => {
    good = false;
    asked.mockImplementation(fine);
    const got = load(of("mirror"));
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await got).toBeNull();
    expect(asked).toHaveBeenCalledTimes(1);
  });
});
