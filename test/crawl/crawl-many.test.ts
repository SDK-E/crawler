import { describe, it, expect, beforeEach, afterEach } from "vitest";
import nock from "nock";
import { crawlMany } from "@sdk-e/crawler/crawl/crawl.ts";

describe("crawlMany", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("yields results for all URLs", async () => {
    nock("https://a.com").get("/").reply(200, "A", { "Content-Type": "text/html" });
    nock("https://b.com").get("/").reply(200, "B", { "Content-Type": "text/html" });

    const urls = ["https://a.com", "https://b.com"];
    const results: string[] = [];
    const iterator = crawlMany(urls, { respectRobots: false });
    for await (const r of iterator) {
      results.push(r.content);
    }

    expect(results).toEqual(["A", "B"]);
  });

  it("handles mixed successes and failures", async () => {
    nock("https://a.com").get("/").reply(200, "A", { "Content-Type": "text/html" });
    nock("https://b.com").get("/").replyWithError("Network error");

    const urls = ["https://a.com", "https://b.com"];
    const results: { status: number; fetchError?: string }[] = [];
    const iterator = crawlMany(urls, { respectRobots: false });
    for await (const r of iterator) {
      results.push({ status: r.status, fetchError: r.fetchError });
    }

    expect(results[0].status).toBe(200);
    expect(results[1].fetchError).toBeDefined();
  });
});
