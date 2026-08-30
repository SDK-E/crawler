import { describe, it, expect, beforeAll, afterAll } from "vitest";
import nock from "nock";
import { crawl } from "@sdk-e/crawler/crawl/crawl.ts";

describe("crawl success", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("crawls a simple HTML page", async () => {
    nock("https://example.com")
      .get("/")
      .reply(200, "<html><body><h1>Hello World</h1></body></html>", {
        "Content-Type": "text/html",
      });

    const result = await crawl({
      url: "https://example.com",
      extractAs: "markdown",
      respectRobots: false,
    });
    expect(result.status).toBe(200);
    expect(result.contentType).toContain("text/html");
    expect(result.content).toContain("Hello World");
  });
});

describe("crawl errors", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("handles 404 responses", async () => {
    nock("https://example.com").get("/not-found").reply(404);

    const result = await crawl({ url: "https://example.com/not-found", respectRobots: false });
    expect(result.status).toBe(404);
    expect(result.fetchError).toBeUndefined();
  });

  it("handles network errors", async () => {
    nock("https://example.com").get("/error").replyWithError("Network error");

    const result = await crawl({ url: "https://example.com/error", respectRobots: false });
    expect(result.fetchError).toBeDefined();
  });
});

describe("crawl redirects", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("follows redirects", async () => {
    nock("https://example.com").get("/old").reply(302, "", { Location: "/new" });
    nock("https://example.com").get("/new").reply(200, "<h1>Redirected</h1>", {
      "Content-Type": "text/html",
    });

    const result = await crawl({ url: "https://example.com/old", respectRobots: false });
    expect(result.status).toBe(200);
    expect(result.finalUrl).toBe("https://example.com/new");
    expect(result.content).toContain("Redirected");
  });
});

describe("crawl robots", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("respects robots.txt", async () => {
    nock("https://example.com").get("/robots.txt").reply(200, "User-agent: *\nDisallow: /private");
    nock("https://example.com").get("/private").reply(200, "private");

    const result = await crawl({ url: "https://example.com/private", respectRobots: true });
    expect(result.robotsBlocked).toBe(true);
  });
});
