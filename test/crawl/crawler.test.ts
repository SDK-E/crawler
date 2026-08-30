import { describe, it, expect, beforeEach, afterEach } from "vitest";
import nock from "nock";
import { Crawler } from "@sdk-e/crawler/crawl/crawler.ts";

describe("Crawler.crawl", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("merges config with crawl options", async () => {
    nock("https://example.com").get("/").reply(200, "<h1>Hello</h1>", {
      "Content-Type": "text/html",
    });

    const crawler = new Crawler({ rateLimitMs: 10, maxRetries: 1 });
    const result = await crawler.crawl({ url: "https://example.com", respectRobots: false });

    expect(result.status).toBe(200);
    expect(result.content).toContain("Hello");
  });
});

describe("Crawler.crawlMany", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("yields results in order", async () => {
    nock("https://a.com").get("/").reply(200, "A", { "Content-Type": "text/html" });
    nock("https://b.com").get("/").reply(200, "B", { "Content-Type": "text/html" });

    const crawler = new Crawler({ rateLimitMs: 10 });
    const urls = ["https://a.com", "https://b.com"];
    const results: string[] = [];
    const iterator = crawler.crawlMany(urls, { respectRobots: false });
    for await (const r of iterator) {
      results.push(r.content);
    }

    expect(results).toEqual(["A", "B"]);
  });
});

describe("Crawler.crawlRecursive", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("respects maxDepth", async () => {
    nock("https://example.com")
      .get("/")
      .reply(200, '<a href="/page">Page</a>', { "Content-Type": "text/html" });
    nock("https://example.com").get("/page").reply(200, "Page", { "Content-Type": "text/html" });

    const crawler = new Crawler({ rateLimitMs: 10 });
    const results: { depth: number }[] = [];
    const options = { maxDepth: 1, respectRobots: false } as const;
    const iterator = crawler.crawlRecursive("https://example.com", options);
    for await (const r of iterator) {
      results.push({ depth: r.depth });
    }

    expect(results.every((r) => r.depth <= 1)).toBe(true);
  });
});
