# Usage Guide

## Why Crawler?

When you need to fetch web pages at scale — with politeness controls, content extraction, and link discovery — Crawler gives you a clean, configurable API without managing retries, rate limits, or robots.txt yourself.

| Without Crawler      | With Crawler                                 |
| -------------------- | -------------------------------------------- |
| Manual retry/backoff | Built-in retry with exponential backoff      |
| Parse HTML yourself  | HTML → markdown/text out of the box          |
| Ignore politeness    | robots.txt, rate limits, user-agent rotation |
| One URL at a time    | Batch + recursive crawling with concurrency  |

## Core Concepts

**crawl** — Fetch a single page, extract its content, and return a structured `CrawlResult`.

**crawlMany** — Crawl multiple URLs concurrently with configurable concurrency and rate limiting.

**crawlRecursive** — Starting from a seed URL, follow links up to `maxDepth` and `maxPages` with BFS traversal.

**Crawler class** — Reusable crawler instance with shared config defaults (`userAgents`, `proxies`, `rateLimitMs`, `maxRetries`, `hooks`).

## Extraction Modes

Crawler can extract content in three formats:

| Mode       | Description                                          |
| ---------- | ---------------------------------------------------- |
| `markdown` | Turndown + jsdom — converts HTML to clean markdown   |
| `text`     | Readability + jsdom — extracts readable article text |
| `html`     | Raw HTML body                                        |

## Media Extraction

Enable PDF or image text extraction on any crawl:

```ts
const result = await crawl({
  url: "https://example.com",
  extractPdfText: true,
  extractImageText: true,
  extractAs: "markdown",
});
```

- `extractPdfText` — Fetches linked PDFs and extracts text with `pdf-parse`
- `extractImageText` — Fetches linked images and runs OCR with `tesseract.js`

## Recursive Crawling

Recursive mode discovers links via `<a>` tags and sitemaps:

```ts
for await (const result of crawlRecursive("https://example.com", {
  maxDepth: 2,
  maxPages: 20,
  sameOriginOnly: true,
  respectNofollow: true,
})) {
  console.log(`[depth=${result.depth}] ${result.url}`);
}
```

| Option            | Default   | Description                       |
| ----------------- | --------- | --------------------------------- |
| `maxDepth`        | unlimited | Maximum link depth from start URL |
| `maxPages`        | unlimited | Maximum total pages to crawl      |
| `sameOriginOnly`  | `true`    | Stay on the same origin           |
| `respectNofollow` | `true`    | Skip `rel="nofollow"` links       |
| `discoverSitemap` | `false`   | Pre-fetch URLs from sitemap.xml   |

## Middleware Hooks

Intercept and modify requests, responses, and extracted content:

```ts
hooks: {
  onRequest: (url, init) => { /* modify fetch init */ return init; },
  onResponse: (url, response) => { /* inspect/modify response */ return response; },
  onExtract: (url, content, contentType) => { /* modify extracted content */ return content; },
}
```
