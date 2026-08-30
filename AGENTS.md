# AGENTS.md

Guidance for AI agents working in this repo.

## Stack

Single-package TypeScript ESM + CJS library. pnpm 11, Node >= 22. Vitest for tests. tsup for build. No runtime dependencies beyond web content tooling.

## Commands

- `pnpm verify` — full gate: format:check, lint, typecheck, test:run, build. Must exit 0 with no warnings.
- `pnpm test` — run vitest in watch mode.
- `pnpm test:run` — run vitest once.
- `pnpm build` — tsup build to dist/.
- Individual: `pnpm run lint | format | typecheck | test:run | build`.

## Rules

1. Run `pnpm verify` before declaring any task done.
2. All recoverable failures must be returned as `CrawlResult` fields — never thrown. This simplifies batch crawling.
3. Playwright is an `optionalDependency`. The renderer must lazy-load and throw a clear error if not installed.
4. Keep files under ~200 lines.
5. Conventional Commits (`feat:`, `fix:`, `chore:` …).
6. No code comments unless required.
7. `exactOptionalPropertyTypes` is false to match sibling packages.

## Layout

- `src/types.ts` — public interfaces: `CrawlOptions`, `CrawlResult`, `CrawlerConfig`, `Crawler`.
- `src/config.ts` — env-based defaults + config merging.
- `src/fetch/*` — fetcher, user-agent rotation, proxy support, retry logic.
- `src/robots/robots.ts` — robots.txt fetching and caching.
- `src/parse/*` — HTML→markdown, HTML→text, PDF→text, image OCR.
- `src/render/renderer.ts` — Playwright-based JS rendering.
- `src/crawl/*` — link extractor, sitemap parser, main crawler.
- `src/index.ts` — public API entry point.

## Defaults worth remembering

- Rate limit: 1000ms per hostname.
- Max retries: 3.
- Max depth: 1 (crawlMany), unlimited for crawlRecursive (bounded by maxPages).
- Default concurrency: 5.
