import { expect, it } from "vitest";
import { threadPreview, linkTarget, plainReply, proseText } from "../src/agents/markdown.js";
it("preserves task states, numbering and line breaks in plain chat", () => {
  expect(plainReply("3. **Arch**\n4. `Door`")).toBe("3. Arch\n4. Door");
  expect(plainReply("- [x] Done\n- [ ] Pending")).toBe("☑ Done\n☐ Pending");
  expect(plainReply("One<br />Two &amp; three")).toBe("One\nTwo & three");
});
it("decodes entities once in prose and never in code", () => {
  expect(proseText("&amp;lt; &copy; &unknown;")).toBe("&lt; © &unknown;");
  expect(plainReply("`&amp;` and &lt;")).toBe("&amp; and <");
  expect(plainReply("[**Draft**](/tmp/local)")).toBe("Draft");
});
it("does not allow tracking requests or local and executable link targets", () => {
  for (const input of ["javascript:alert(1)", "file:///a", "data:image/svg+xml,x", "//evil", "https://good.test@bad.test/", "http://insecure.test"]) {
    expect(linkTarget(input)).toBeUndefined();
  }
  expect(linkTarget("https://good.test/a")?.hostname).toBe("good.test");
});

it("omits partial link paths from short thread excerpts", () => {
  expect(threadPreview("**[Download mockups](/tmp/bitpo")).toBe("Download mockups");
  expect(threadPreview("See [spec](https://example.org/a")).toBe("See spec");
  expect(threadPreview("**Hello** and `code`")).toBe("Hello and code");
});
