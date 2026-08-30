import { describe, it, expect } from "vitest";
import { extractLinks, hasNoIndex, sameOrigin } from "@sdk-e/crawler/crawl/link-extractor.ts";

describe("extractLinks", () => {
  it("extracts absolute and relative links", () => {
    const html = `<a href="/page">Internal</a><a href="https://other.com">External</a>`;
    const links = extractLinks(html, "https://example.com");
    expect(links).toContain("https://example.com/page");
    expect(links.some((l) => l.startsWith("https://other.com"))).toBe(true);
  });

  it("returns empty array for no links", () => {
    expect(extractLinks("<p>No links</p>", "https://example.com")).toEqual([]);
  });

  it("handles malformed href", () => {
    const html = '<a href=":bad">Bad</a>';
    const links = extractLinks(html, "https://example.com");
    expect(links).toEqual(["https://example.com/:bad"]);
  });

  it("returns multiple identical links", () => {
    const html = '<a href="/page">1</a><a href="/page">2</a>';
    const links = extractLinks(html, "https://example.com");
    expect(links).toHaveLength(2);
  });

  it("filters nofollow links when respectNofollow is true", () => {
    const html = '<a href="/page">Follow</a><a href="/nofollow" rel="nofollow">NoFollow</a>';
    const links = extractLinks(html, "https://example.com", true);
    expect(links).toEqual(["https://example.com/page"]);
  });

  it("includes nofollow links when respectNofollow is false", () => {
    const html = '<a href="/page">Follow</a><a href="/nofollow" rel="nofollow">NoFollow</a>';
    const links = extractLinks(html, "https://example.com", false);
    expect(links).toHaveLength(2);
  });
});

describe("hasNoIndex", () => {
  it("returns false when no robots meta tag", () => {
    expect(hasNoIndex("<html><body>Hello</body></html>")).toBe(false);
  });

  it("returns true when noindex is present", () => {
    const html =
      '<html><head><meta name="robots" content="noindex"></head><body>Hello</body></html>';
    expect(hasNoIndex(html)).toBe(true);
  });

  it("returns false when only nofollow is present", () => {
    const html =
      '<html><head><meta name="robots" content="nofollow"></head><body>Hello</body></html>';
    expect(hasNoIndex(html)).toBe(false);
  });

  it("returns true when noindex is in a list", () => {
    const html =
      '<html><head><meta name="robots" content="nofollow, noindex"></head><body>Hello</body></html>';
    expect(hasNoIndex(html)).toBe(true);
  });
});

describe("sameOrigin", () => {
  it("returns true for same origin", () => {
    expect(sameOrigin("https://example.com/page", "https://example.com")).toBe(true);
  });

  it("returns false for different origin", () => {
    expect(sameOrigin("https://other.com/page", "https://example.com")).toBe(false);
  });

  it("returns false for invalid URL", () => {
    expect(sameOrigin("not-a-url", "https://example.com")).toBe(false);
  });

  it("handles ports", () => {
    expect(sameOrigin("https://example.com:8080/page", "https://example.com:8080")).toBe(true);
    expect(sameOrigin("https://example.com:8080/page", "https://example.com")).toBe(false);
  });
});
