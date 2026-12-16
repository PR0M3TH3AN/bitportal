import { describe, expect, it } from "vitest";
import { permissionsFor } from "../src/shared/session.js";
import { BITRELAY, buildReport, isReason, REASONS, REPORT_KIND, reportRelays, targetIn, worldAddress, type ReportTarget } from "../src/shared/report.js";

const PK = "a".repeat(64);
const target: ReportTarget = { origin: "https://grove.example", pubkey: PK, coordinate: `37300:${PK}:grove`, eventId: "b".repeat(64), title: "The Grove" };

describe("reporting a world (NIP-56)", () => {
  it("takes only an https address, as its origin", () => {
    expect(worldAddress("https://grove.example/some/page?x=1")).toBe("https://grove.example");
    expect(worldAddress("http://grove.example")).toBeNull();
    expect(worldAddress("javascript:alert(1)")).toBeNull();
    expect(worldAddress("https://user:pw@grove.example")).toBeNull();
    expect(worldAddress(null)).toBeNull();
  });
  it("finds the publisher its own manifest lists for the world at that address", () => {
    const manifest = { schema: "x", listing: "allow", relays: [], publishers: { [PK]: { worlds: ["grove"] }, ["c".repeat(64)]: { worlds: ["other"] } }, worlds: { other: { entry: { url: "https://other.example/" } }, grove: { entry: { url: "https://grove.example/" } } } } as never;
    expect(targetIn(manifest, "https://grove.example")).toEqual({ pubkey: PK, d: "grove" });
    expect(targetIn(manifest, "https://nowhere.example")).toBeNull();
  });
  it("is kind 1984, the type on the publisher and on the announcement, with its words as content", () => {
    const e = buildReport(target, "spam", "  It sends me elsewhere.  ", 1_700_000_000_000);
    expect(e.kind).toBe(REPORT_KIND);
    expect(e.created_at).toBe(1_700_000_000);
    expect(e.tags).toEqual([["p", PK, "spam"], ["e", "b".repeat(64), "spam"], ["a", `37300:${PK}:grove`], ["r", "https://grove.example/"]]);
    expect(e.content).toBe("It sends me elsewhere.");
  });
  it("names the publisher alone where no announcement was found, and keeps its words short", () => {
    const e = buildReport({ ...target, eventId: null }, "other", "x".repeat(5000));
    expect(e.tags.map((t) => t[0])).toEqual(["p", "a", "r"]);
    expect(e.content.length).toBe(1000);
  });
  it("offers NIP-56's types and no others", () => {
    expect(REASONS.map((r) => r.type)).toEqual(["nudity", "malware", "profanity", "illegal", "spam", "impersonation", "other"]);
    expect(isReason("spam")).toBe(true);
    expect(isReason("bad")).toBe(false);
  });
  it("goes to BitRelay first, then public relays and the visitor's own wss ones", () => {
    const r = reportRelays(["wss://mine.example", "ws://insecure.example", BITRELAY]);
    expect(r[0]).toBe(BITRELAY);
    expect(r).toContain("wss://mine.example");
    expect(r).not.toContain("ws://insecure.example");
    expect(new Set(r).size).toBe(r.length);
  });
  it("is asked of the sign-in address only once a visitor reports: not at sign-in", () => {
    expect(permissionsFor(false).sign).not.toContain(1984);
    expect(permissionsFor(false, ["report"]).sign).toContain(1984);
  });
});
