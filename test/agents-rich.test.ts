import { expect, it } from "vitest";
import { plainReply, linkTarget } from "../src/agents/markdown.js";
import { phrases } from "../src/agents/read-aloud.js";
import { mesh } from "../src/agents/preview.js";

it("speaks prose around fenced, indented and inline code without addressing links", () => {
  const text = ["# **Done**", "", "See [the result](https://docs.test/a_(b)) and `secret()` below.",
    "", "~~~js","alert('secret');","~~~", "", "    print('secret')","",
    "- [x] Built.", "- _Ready_ for **VR**.", "", "> Test it.", "","https://a.test/path", "", "www.foo.test/foo"].join("\n");
  expect(phrases(text)).toEqual(["Done", "See the result and below.", "Built.", "Ready for V R.", "Test it."]);
  expect(plainReply(text)).toContain("alert('secret')");
  expect(plainReply(text)).not.toContain("https://docs.test");
});
it("does not narrate unfinished fences, markup, command lines, coordinates or file payloads", () => {
  expect(phrases("**Stone** &amp; _glass_.")).toEqual(["Stone and glass."]);
  expect(phrases('<svg viewBox="0 0 2 2"><text>secret</text></svg>')).toEqual([]);
  expect(phrases("Start.\n\n```ts\nconst key = 's';")).toEqual(["Start."]);
  expect(phrases("<script>say('x')</script>\n\n`curl https://x.y`")).toEqual([]);
  expect(phrases("git push origin main\n\n$ echo hello\n\nhttps://example.com?q=1")).toEqual([]);
  expect(phrases('  {"type":"forge-review","raw":2}\n{"bitagentsFile":{}}')).toEqual([]);
});
it("speaks table cells and leaves formatting out", () => {
  expect(phrases("| Item | State |\n| --- | --- |\n| **Arch** | _Ready_ |")).toEqual(["Item, State", "Arch, Ready"]);
});
it("restricts links to explicit secure destinations without credentials", () => {
  for (const target of ["javascript:alert(1)", "file:///a", "data:image/svg+xml,x", "//evil", "https://good.test@bad.test/", "http://insecure.test"]) {
    expect(linkTarget(target)).toBeUndefined();
  }
  expect(linkTarget("https://good.test/a")?.hostname).toBe("good.test");
});
it("reads bounded OBJ geometry with no material or file loading", () => {
  const tri = "mtllib somewhere\nv 0 0 0\nv 1 0 0\nv 0 1 0\n";
  expect(mesh(tri + "f -3/1 -2/1 -1/1").edges).toEqual([[0,1],[1,2],[2,0]]);
  for (const invalid of ["f 0 1 2", "f 1 2 9", "v NaN 0 1\nf 1 2 3", "f 1 2 3\n".repeat(2001)]) {
    expect(() => mesh(tri + invalid)).toThrow();
  }
});
