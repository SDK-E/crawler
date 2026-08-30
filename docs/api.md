# API Reference

## `crawl(options: CrawlOptions): Promise<CrawlResult>`

Fetch and extract a single URL.

```ts
const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
});
```

## `crawlMany(urls: string[], options?: Omit<CrawlOptions, "url">): AsyncGenerator<CrawlResult>`

Crawl multiple URLs concurrently.

```ts
for await (const result of crawlMany(["https://a.com", "https://b.com"], {
  concurrency: 5,
  extractAs: "markdown",
})) {
  console.log(result.status, result.url);
}
```

## `crawlRecursive(startUrl: string, options?: Omit<CrawlOptions, "url">): AsyncGenerator<CrawlResult>`

Recursively crawl from a seed URL following discovered links.

```ts
for await (const result of crawlRecursive("https://example.com", {
  maxDepth: 2,
  maxPages: 10,
})) {
  console.log(`[depth=${result.depth}] ${result.url}`);
}
```

## `Crawler`

Class-based interface with shared config defaults.

```ts
const crawler = new Crawler({
  userAgents: ["MyBot/1.0"],
  rateLimitMs: 500,
  maxRetries: 2,
});

const result = await crawler.crawl({ url: "https://example.com" });
for await (const r of crawler.crawlMany(urls, { extractAs: "markdown" })) {
}
for await (const r of crawler.crawlRecursive("https://example.com", { maxDepth: 2 })) {
}
```

## `CrawlOptions`

| Field              | Type                                             | Default      | Description                         |
| ------------------ | ------------------------------------------------ | ------------ | ----------------------------------- |
| `url`              | `string`                                         | required     | Target URL                          |
| `userAgents`       | `string[]`                                       | `[]`         | Custom user-agent pool              |
| `proxies`          | `string[]`                                       | `[]`         | Proxy URLs with optional basic auth |
| `respectRobots`    | `boolean`                                        | `true`       | Honor robots.txt                    |
| `rateLimitMs`      | `number`                                         | `1000`       | Per-hostname rate limit in ms       |
| `maxRetries`       | `number`                                         | `3`          | Max retry attempts per request      |
| `timeoutMs`        | `number`                                         | -            | Request timeout in ms               |
| `renderJs`         | `boolean`                                        | `false`      | Enable Playwright JS rendering      |
| `renderOptions`    | `{ timeout?: number; waitForSelector?: string }` | -            | Playwright options                  |
| `extractAs`        | `"markdown" \| "text" \| "html"`                 | `"markdown"` | Output format                       |
| `extractPdfText`   | `boolean`                                        | `false`      | Extract text from linked PDFs       |
| `extractImageText` | `boolean`                                        | `false`      | Extract OCR text from linked images |
| `concurrency`      | `number`                                         | `5`          | Max concurrent requests             |
| `maxDepth`         | `number`                                         | `1`          | Max crawl depth for recursive mode  |
| `maxPages`         | `number`                                         | `∞`          | Max pages to crawl                  |
| `sameOriginOnly`   | `boolean`                                        | `true`       | Restrict to same origin             |
| `discoverSitemap`  | `boolean`                                        | `false`      | Pre-fetch URLs from sitemap         |
| `respectNofollow`  | `boolean`                                        | `true`       | Skip `rel="nofollow"` links         |
| `hooks`            | `object`                                         | -            | Request/response/extract hooks      |

## `CrawlResult`

| Field             | Type                     | Description                     |
| ----------------- | ------------------------ | ------------------------------- |
| `url`             | `string`                 | Requested URL                   |
| `depth`           | `number`                 | Crawl depth (0 for single-page) |
| `status`          | `number`                 | HTTP status code                |
| `headers`         | `Record<string, string>` | Response headers                |
| `content`         | `string`                 | Extracted content               |
| `contentType`     | `string`                 | Response content type           |
| `finalUrl`        | `string`                 | Final URL after redirects       |
| `robotsBlocked`   | `boolean`                | Blocked by robots.txt           |
| `retriesUsed`     | `number`                 | Number of retries performed     |
| `fetchError`      | `string`                 | Fetch error message if any      |
| `parseError`      | `string`                 | Parse error message if any      |
| `mediaText`       | `string`                 | Extracted media text            |
| `mediaError`      | `string`                 | Media extraction errors         |
| `discoveredLinks` | `string[]`               | Links found on page             |

## `CrawlerConfig`

| Field                | Type                    | Description                 |
| -------------------- | ----------------------- | --------------------------- |
| `userAgents`         | `string[]`              | Default user-agent pool     |
| `proxies`            | `string[]`              | Default proxy URLs          |
| `respectRobots`      | `boolean`               | Default robots.txt behavior |
| `rateLimitMs`        | `number`                | Default per-host rate limit |
| `maxRetries`         | `number`                | Default max retries         |
| `defaultConcurrency` | `number`                | Default concurrency         |
| `hooks`              | `CrawlOptions["hooks"]` | Default hooks               |
