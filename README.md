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

## Documentation

- [Usage Guide](docs/usage.md) — Core concepts, extraction modes, recursive crawling, hooks
- [API Reference](docs/api.md) — Full API types and options
- [Examples](docs/examples.md) — Code examples and patterns
- [Advanced Topics](docs/advanced/index.md) — Proxy rotation, rate limiting, retries, JS rendering, robots.txt

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and guidelines.

## License

MIT — [SDK Enterprises](https://sdk.enterprises)
