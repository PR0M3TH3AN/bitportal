import { describe, expect, it } from "vitest";
import { publicAddressProblem } from "@nswp/core";

const publicAddress = (a: string): boolean => publicAddressProblem(a) === null;

// An announcement's address fetched unasked by every visitor: only a public name: the kit's publicAddressProblem, held here to what BitPortal relies on.
describe("an address from an announcement, fetched unasked", () => {
  it("is asked where it is https, on a public name, at the default port", () => {
    for (const ok of ["https://grove.bitblocks.network/previews/a.webp", "https://w7.example.com/", "https://cdn.example.net/a.webp?x=1"]) expect(publicAddress(ok), ok).toBe(true);
  });
  it("is never asked at a private or odd address", () => {
    for (const no of [
      "http://grove.bitblocks.network/",
      "https://user:pass@grove.bitblocks.network/",
      "https://user@grove.bitblocks.network/",
      "https://grove.bitblocks.network:8443/",
      "https://192.168.1.10/pano.webp",
      "https://10.0.0.1/",
      "https://127.0.0.1/",
      "https://3232235786/",
      "https://0xc0a8010a/",
      "https://[::1]/",
      "https://[fd00::1]/",
      "https://localhost/",
      "https://router/",
      "https://printer.local/",
      "https://nas.localhost/",
      "https://db.internal/",
      "https://site.test/",
      "https://box.home.arpa/",
      "https://localhost./",
      "https://printer.local./",
      "https://grove.bitblocks.network./",
      "https://2130706433/",
      "https://0x7f.1/",
      "not an address",
    ]) expect(publicAddress(no), no).toBe(false);
  });
});

describe("the lobby's checks of strangers' sites, pass after pass", () => {
  it("stops at the first pass that asks nobody, so it can't spin, and after its most passes whatever happens", async () => {
    const { untilNoneAsked } = await import("../src/shared/verify.js");
    const left = [12, 12, 5, 0, 12];
    let passes = 0;
    expect(await untilNoneAsked(async () => { passes++; return left.shift() ?? 0; })).toBe(29);
    expect(passes).toBe(4);
    // A pass that declines every time (a check already running, every stranger failing the address bound) is one pass.
    let declined = 0;
    expect(await untilNoneAsked(async () => { declined++; return 0; })).toBe(0);
    expect(declined).toBe(1);
    // Never more than `most` passes, even if every pass asks someone.
    let always = 0;
    expect(await untilNoneAsked(async () => { always++; return 1; }, 5)).toBe(5);
    expect(always).toBe(5);
  });
});
