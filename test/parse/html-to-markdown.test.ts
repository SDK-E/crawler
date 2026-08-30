import { describe, it, expect } from "vitest";
import { htmlToMarkdown } from "@sdk-e/crawler/parse/html-to-markdown.ts";

describe("htmlToMarkdown", () => {
  it("converts basic HTML to markdown", () => {
    const html = "<h1>Title</h1><p>Hello world</p>";
    const md = htmlToMarkdown(html);
    expect(md).toContain("# Title");
    expect(md).toContain("Hello world");
  });

  it("removes script and style tags", () => {
    const html = "<p>Content</p><script>alert(1)</script><style>body{}</style>";
    const md = htmlToMarkdown(html);
    expect(md).not.toContain("alert(1)");
    expect(md).not.toContain("body{}");
  });

  it("handles empty HTML", () => {
    expect(htmlToMarkdown("")).toBe("");
  });

  it("handles nested lists", () => {
    const html = "<ul><li>A</li><li>B<ul><li>C</li></ul></li></ul>";
    const md = htmlToMarkdown(html);
    expect(md).toContain("* A");
    expect(md).toContain("* B");
  });

  it("preserves links", () => {
    const html = '<a href="https://example.com">Link</a>';
    const md = htmlToMarkdown(html);
    expect(md).toContain("[Link](https://example.com)");
  });

  it("removes nav elements", () => {
    const html = "<nav>Navigation</nav><main>Content</main>";
    const md = htmlToMarkdown(html);
    expect(md).not.toContain("Navigation");
    expect(md).toContain("Content");
  });
});
