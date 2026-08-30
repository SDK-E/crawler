import { describe, it, expect, beforeEach, afterEach } from "vitest";
import nock from "nock";
import { crawl } from "@sdk-e/crawler/crawl/crawl.ts";

describe("hooks onRequest", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("calls onRequest hook", async () => {
    nock("https://example.com").get("/").reply(200, "<h1>Hello</h1>", {
      "Content-Type": "text/html",
    });

    let requestUrl: string | undefined;
    const result = await crawl({
      url: "https://example.com/",
      respectRobots: false,
      hooks: {
        onRequest: (url) => {
          requestUrl = url;
          return {};
        },
      },
    });

    expect(requestUrl).toBe("https://example.com/");
    expect(result.status).toBe(200);
  });
});

describe("hooks onResponse", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("calls onResponse hook", async () => {
    nock("https://example.com").get("/").reply(200, "<h1>Hello</h1>", {
      "Content-Type": "text/html",
    });

    let responseStatus: number | undefined;
    const result = await crawl({
      url: "https://example.com/",
      respectRobots: false,
      hooks: {
        onResponse: (_url, response) => {
          responseStatus = response.status;
          return response;
        },
      },
    });

    expect(responseStatus).toBe(200);
    expect(result.status).toBe(200);
  });
});

describe("hooks onExtract", () => {
  beforeEach(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  it("can modify content", async () => {
    nock("https://example.com").get("/").reply(200, "<h1>Hello</h1>", {
      "Content-Type": "text/html",
    });

    const result = await crawl({
      url: "https://example.com/",
      extractAs: "markdown",
      respectRobots: false,
      hooks: {
        onExtract: (_url, _content, _contentType) => {
          return "MODIFIED";
        },
      },
    });

    expect(result.content).toBe("MODIFIED");
  });
});
