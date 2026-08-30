import { describe, it, expect, beforeAll, afterAll } from "vitest";
import nock from "nock";
import { fetchSitemap } from "@sdk-e/crawler/crawl/sitemap.ts";

describe("fetchSitemap integration", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.enableNetConnect();
  });

  it("parses sitemap XML", async () => {
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url><loc>https://example.com/page1</loc></url>
        <url><loc>https://example.com/page2</loc></url>
      </urlset>`;

    nock("https://example.com")
      .get("/sitemap.xml")
      .reply(200, sitemapXml, { "Content-Type": "application/xml" });

    const result = await fetchSitemap("https://example.com");
    expect(result).toEqual(["https://example.com/page1", "https://example.com/page2"]);
  });
});
