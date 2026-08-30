import { loadConfig } from "@sdk-e/crawler/config.ts";

const config = loadConfig({
  CRAWLER_USER_AGENTS: "Bot/1.0,Bot/2.0",
  CRAWLER_PROXIES: "http://proxy:8080",
  CRAWLER_RATE_LIMIT_MS: "500",
  CRAWLER_RESPECT_ROBOTS: "false",
  CRAWLER_MAX_RETRIES: "5",
  CRAWLER_DEFAULT_CONCURRENCY: "10",
});

console.log("User agents:", config.userAgents);
console.log("Proxies:", config.proxies);
console.log("Rate limit:", config.rateLimitMs);
console.log("Respect robots:", config.respectRobots);
console.log("Max retries:", config.maxRetries);
console.log("Concurrency:", config.defaultConcurrency);
