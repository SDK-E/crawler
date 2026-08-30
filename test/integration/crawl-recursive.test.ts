import { describe, it, expect, beforeAll, afterAll } from "vitest";
import nock from "nock";
import { crawlRecursive } from "@sdk-e/crawler/crawl/crawl.ts";

describe("crawlRecursive maxDepth", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("traverses links up to maxDepth", async () => {
    nock("https://example.com")
      .get("/")
      .reply(200, '<a href="/page1">Page 1</a><a href="/page2">Page 2</a>', {
        "Content-Type": "text/html",
      });
    nock("https://example.com").get("/page1").reply(200, '<a href="/page2">Page 2</a>', {
      "Content-Type": "text/html",
    });
    nock("https://example.com").get("/page2").reply(200, "Page 2", {
      "Content-Type": "text/html",
    });

    const results = await Array.fromAsync(
      crawlRecursive("https://example.com", {
        maxDepth: 1,
        respectRobots: false,
      }),
    );

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].depth).toBe(0);
  });
});

describe("crawlRecursive respectNofollow", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("skips nofollow links when true", async () => {
    nock("https://example.com")
      .get("/")
      .reply(200, '<a href="/page1">Follow</a><a href="/page2" rel="nofollow">NoFollow</a>', {
        "Content-Type": "text/html",
      });
    nock("https://example.com").get("/page1").reply(200, "Page 1", {
      "Content-Type": "text/html",
    });
    nock("https://example.com").get("/page2").reply(200, "Page 2", {
      "Content-Type": "text/html",
    });

    const results = await Array.fromAsync(
      crawlRecursive("https://example.com", {
        maxDepth: 1,
        respectRobots: false,
        respectNofollow: true,
      }),
    );

    const urls = results.map((r) => r.url);
    expect(urls).toContain("https://example.com");
    expect(urls).toContain("https://example.com/page1");
    expect(urls).not.toContain("https://example.com/page2");
  });
});

describe("crawlRecursive noindex", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("stops recursion on noindex page", async () => {
    nock("https://example.com").get("/").reply(200, '<a href="/noindex">NoIndex</a>', {
      "Content-Type": "text/html",
    });
    nock("https://example.com")
      .get("/noindex")
      .reply(
        200,
        '<html><head><meta name="robots" content="noindex"></head><body><a href="/deep">Deep</a></body></html>',
        {
          "Content-Type": "text/html",
        },
      );

    const results = await Array.fromAsync(
      crawlRecursive("https://example.com", {
        maxDepth: 2,
        respectRobots: false,
      }),
    );

    const urls = results.map((r) => r.url);
    expect(urls).toContain("https://example.com");
    expect(urls).toContain("https://example.com/noindex");
    expect(urls).not.toContain("https://example.com/deep");
  });
});
