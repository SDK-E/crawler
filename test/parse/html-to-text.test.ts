import { describe, it, expect } from "vitest";
import { htmlToText } from "@sdk-e/crawler/parse/html-to-text.ts";

describe("htmlToText", () => {
  it("extracts readable text from HTML", () => {
    const html = "<article><h1>Title</h1><p>Article body text here.</p></article>";
    const text = htmlToText(html, "https://example.com");
    expect(text).toContain("Title");
    expect(text).toContain("Article body text here.");
  });

  it("returns empty string for empty HTML", () => {
    expect(htmlToText("")).toBe("");
  });

  it("strips script and style content", () => {
    const html = "<p>Keep</p><script>remove</script><style>remove</style>";
    const text = htmlToText(html, "https://example.com");
    expect(text).not.toContain("remove");
    expect(text).toContain("Keep");
  });

  it("handles plain text HTML", () => {
    const html = "<div>Plain text here</div>";
    const text = htmlToText(html, "https://example.com");
    expect(text).toContain("Plain text here");
  });
});
