import { describe, it, expect } from "vitest";
import { fetchSitemap } from "@sdk-e/crawler/crawl/sitemap.ts";

describe("fetchSitemap", () => {
  it("returns empty array when sitemap does not exist", async () => {
    const result = await fetchSitemap("https://example.com");
    expect(result).toEqual([]);
  });

  it("returns empty array for invalid URL", async () => {
    const result = await fetchSitemap("not-a-url");
    expect(result).toEqual([]);
  });
});
