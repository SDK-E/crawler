<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="branding/crawler-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="branding/crawler-logo-light.svg">
    <img src="branding/crawler-logo-light.svg" alt="Crawler" width="140">
  </picture>
</p>

<p align="center">
  <strong>Polite web-fetch + parse toolkit for general-purpose crawling and content extraction</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@sdk-e/crawler"><img src="https://img.shields.io/npm/v/@sdk-e/crawler?style=flat-square&logo=npm" alt="npm version"></a>
  <a href="https://github.com/SDK-E/crawler/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/SDK-E/crawler/ci.yml?style=flat-square&logo=github" alt="CI Status"></a>
  <a href="https://github.com/SDK-E/crawler/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/types-TypeScript-3178c6?style=flat-square&logo=typescript" alt="TypeScript">
</p>

<p align="center">
  <img src="branding/showcase.png" alt="Crawler Showcase" width="700">
</p>

---

## Install

```bash
pnpm add @sdk-e/crawler
```

## Quick Start

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
});

console.log(result.content.slice(0, 200));
```

## Usage

### Batch Crawling

```ts
import { crawlMany } from "@sdk-e/crawler";

for await (const result of crawlMany(["https://example.com", "https://example.org"], {
  extractAs: "markdown",
  concurrency: 5,
})) {
  console.log(`[${result.status}] ${result.url}`);
}
```

### Recursive Crawling

```ts
import { crawlRecursive } from "@sdk-e/crawler";

for await (const result of crawlRecursive("https://example.com", {
  maxDepth: 2,
  maxPages: 10,
  sameOriginOnly: true,
  extractAs: "markdown",
})) {
  console.log(`[depth=${result.depth}] ${result.url}`);
}
```

### PDF / Image Extraction

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractPdfText: true,
  extractImageText: true,
  extractAs: "markdown",
});
```

### JS Rendering

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  renderJs: true,
  renderOptions: { timeout: 15000, waitForSelector: "h1" },
  extractAs: "markdown",
});
```

### Middleware Hooks

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
  hooks: {
    onRequest: (url, init) => {
      console.log("Requesting:", url);
      return init;
    },
    onResponse: (url, response) => {
      console.log("Response:", response.status, url);
      return response;
    },
    onExtract: (url, content, contentType) => {
      console.log("Extracted:", contentType, url);
      return content;
    },
  },
});
```

### Proxy + User-Agent Rotation

```ts
import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  proxies: ["https://proxy1.example.com:8080", "https://proxy2.example.com:8080"],
  userAgents: ["MyBot/1.0", "MyBot/2.0"],
  extractAs: "markdown",
});
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and guidelines.

## License

MIT — [SDK Enterprises](https://sdk.enterprises)
