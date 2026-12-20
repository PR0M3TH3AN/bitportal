import { expect, it } from "vitest";
import { fromBrowser, labels } from "../src/agents/page-actions.js";

it("requires the top-level native notification instead of another page or synthetic event", () => {
  const valid = { isTrusted: true, data: "page-actions/1", origin: "https://menu.bitbrowser.invalid", source: null, ports: [{}] };
  expect(fromBrowser(valid as unknown as MessageEvent)).toBe(true);
  for (const change of [{origin:"null"},{source:{}},{data:"pay"},{isTrusted:false},{ports:[]},{ports:[{},{}]}])
    expect(fromBrowser({...valid,...change} as unknown as MessageEvent)).toBe(false);
});
it("exposes only bounded plain labels, never identifiers or previews", () => {
  const rows = Array.from({length:40},() => ({title:"Task\tA\n\u202e", detail:"B".repeat(80), preview:"private", id:"internal", open() { throw Error(); }}));
  const list=labels(rows).split("\n");
  expect(list).toHaveLength(24);
  expect(list[0]).toBe("Task A\t"+"B".repeat(56));
  expect(labels([])).toBe("");
});
