# Examples

## Basic Single Page Crawl

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
});

console.log(result.content);
```

## Batch Crawling

```ts
import { crawlMany } from "@sdk-e/crawler";

const urls = ["https://example.com", "https://example.org", "https://httpbin.org/get"];

for await (const result of crawlMany(urls, {
  extractAs: "markdown",
  concurrency: 5,
  respectRobots: false,
})) {
  console.log(`[${result.status}] ${result.url}`);
  console.log(`  Content length: ${result.content.length}`);
}
```

## Recursive Crawling

```ts
import { crawlRecursive } from "@sdk-e/crawler";

for await (const result of crawlRecursive("https://example.com", {
  maxDepth: 2,
  maxPages: 10,
  sameOriginOnly: true,
  extractAs: "markdown",
})) {
  console.log(`[depth=${result.depth}] ${result.url}`);
  if (result.discoveredLinks) {
    console.log(`  Discovered ${result.discoveredLinks.length} links`);
  }
}
```

## Class-Based Usage

```ts
import { Crawler } from "@sdk-e/crawler";

const crawler = new Crawler({
  userAgents: ["MyBot/1.0", "MyBot/2.0"],
  rateLimitMs: 500,
  maxRetries: 2,
  defaultConcurrency: 3,
  hooks: {
    onRequest: (url) => {
      console.log("Crawling:", url);
      return {};
    },
  },
});

const result = await crawler.crawl({
  url: "https://example.com",
  extractAs: "markdown",
});
```

## PDF and Image Extraction

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractPdfText: true,
  extractImageText: true,
  extractAs: "markdown",
});

console.log("Media text:", result.mediaText);
if (result.mediaError) {
  console.error("Media errors:", result.mediaError);
}
```

## JS Rendering with Playwright

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  renderJs: true,
  renderOptions: {
    timeout: 15000,
    waitForSelector: "h1",
  },
  extractAs: "markdown",
});
```

## Proxy Rotation

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  proxies: ["https://proxy1.example.com:8080", "https://proxy2.example.com:8080"],
  userAgents: ["Bot/1.0", "Bot/2.0"],
  extractAs: "markdown",
});
```

## Robots.txt Respect

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com/private",
  respectRobots: true,
});

if (result.robotsBlocked) {
  console.log("Blocked by robots.txt");
}
```

## Environment Configuration

```bash
export CRAWLER_USER_AGENTS="Bot/1.0, Bot/2.0"
export CRAWLER_PROXIES="http://proxy1:8080, http://proxy2:8080"
export CRAWLER_RATE_LIMIT_MS="500"
export CRAWLER_RESPECT_ROBOTS="true"
export CRAWLER_MAX_RETRIES="2"
export CRAWLER_DEFAULT_CONCURRENCY="3"
```

```ts
import { loadConfig } from "@sdk-e/crawler/config";

const config = loadConfig();
console.log(config.userAgents); // ["Bot/1.0", "Bot/2.0"]
```
