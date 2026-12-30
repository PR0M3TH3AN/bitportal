import { expect, it } from "vitest";
import { markdown, threadPreview, linkTarget, plainReply, proseText } from "../src/agents/markdown.js";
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
it("reads a message brought whole in pieces, and loses nothing of it", () => {
  const part = (i: number) => `## Part ${i}\n\nWords of it. ${"More words. ".repeat(20)}\n\n\`\`\`js\nconst a = ${i};\n\nconst b = 2;\n\`\`\`\n\n`;
  const text = Array.from({ length: 500 }, (_, i) => part(i)).join("");
  expect(text.length).toBeGreaterThan(130_000);
  const tokens = markdown(text), of = (type: string) => tokens.filter((t) => t.type === type);
  expect(tokens.map((t) => t.raw).join("")).toBe(text);
  expect([of("heading").length, of("paragraph").length, of("code").length]).toEqual([500, 500, 500]);
  expect(of("code").every((t, i) => (t as { text: string }).text === `const a = ${i};\n\nconst b = 2;`)).toBe(true);
  // One line longer than a piece by itself, and one longer than any message: shown, and never read for ever.
  const line = "x".repeat(150_000);
  expect(markdown(line).map((t) => t.raw).join("")).toBe(line);
  expect(markdown("y".repeat(700_000)).map((t) => t.type)).toEqual(["code"]);
});
