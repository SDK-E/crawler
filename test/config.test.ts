import { describe, it, expect } from "vitest";
import { loadConfig } from "@sdk-e/crawler/config.ts";

describe("loadConfig defaults", () => {
  it("returns defaults when env is empty", () => {
    const config = loadConfig({});
    expect(config.userAgents).toEqual([]);
    expect(config.proxies).toEqual([]);
    expect(config.respectRobots).toBe(true);
    expect(config.rateLimitMs).toBe(1000);
    expect(config.maxRetries).toBe(3);
    expect(config.defaultConcurrency).toBe(5);
  });
});

describe("loadConfig user agents", () => {
  it("parses user agents from env", () => {
    const config = loadConfig({ CRAWLER_USER_AGENTS: "Bot/1.0, Bot/2.0 , " });
    expect(config.userAgents).toEqual(["Bot/1.0", "Bot/2.0"]);
  });

  it("ignores empty user agents string", () => {
    const config = loadConfig({ CRAWLER_USER_AGENTS: " ".repeat(3) });
    expect(config.userAgents).toEqual([]);
  });
});

describe("loadConfig proxies", () => {
  it("parses proxies from env", () => {
    const config = loadConfig({ CRAWLER_PROXIES: "http://proxy1:8080, http://proxy2:8080" });
    expect(config.proxies).toEqual(["http://proxy1:8080", "http://proxy2:8080"]);
  });
});

describe("loadConfig numeric env vars", () => {
  it("parses numeric env vars", () => {
    const config = loadConfig({
      CRAWLER_RATE_LIMIT_MS: "500",
      CRAWLER_MAX_RETRIES: "2",
      CRAWLER_DEFAULT_CONCURRENCY: "3",
    });
    expect(config.rateLimitMs).toBe(500);
    expect(config.maxRetries).toBe(2);
    expect(config.defaultConcurrency).toBe(3);
  });

  it("ignores invalid numeric env vars", () => {
    const config = loadConfig({
      CRAWLER_RATE_LIMIT_MS: "abc",
      CRAWLER_MAX_RETRIES: "xyz",
      CRAWLER_DEFAULT_CONCURRENCY: "123abc",
    });
    expect(config.rateLimitMs).toBe(1000);
    expect(config.maxRetries).toBe(3);
    expect(config.defaultConcurrency).toBe(5);
  });
});

describe("loadConfig boolean env vars", () => {
  it("parses respectRobots as boolean", () => {
    expect(loadConfig({ CRAWLER_RESPECT_ROBOTS: "true" }).respectRobots).toBe(true);
    expect(loadConfig({ CRAWLER_RESPECT_ROBOTS: "false" }).respectRobots).toBe(false);
  });
});
