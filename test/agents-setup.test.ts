import { describe, expect, it } from "vitest";
import { headingOf } from "../src/agents/setup.js";

describe("the first page of Agents", () => {
  it("is headed Agents until they are in, and Computers after", () => {
    for (const id of ["agents-sign-in", "agents-allow", "agents-allow-again"]) expect(headingOf([id])).toBe("Agents");
    expect(headingOf(["agents-pair", "agents-not-now"])).toBe("Add a computer");
    expect(headingOf(["agents-add"])).toBe("Computers");
  });
});
