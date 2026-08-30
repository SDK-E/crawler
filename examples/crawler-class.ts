import { Crawler } from "@sdk-e/crawler";

const crawler = new Crawler({
  userAgents: ["MyBot/1.0"],
  rateLimitMs: 500,
  maxRetries: 2,
});

const result = await crawler.crawl({
  url: "https://example.com",
  extractAs: "text",
});

console.log("Content:", result.content.slice(0, 200));
