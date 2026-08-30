import type { CrawlOptions, CrawlResult, CrawlerConfig } from "@sdk-e/crawler/types.interface.ts";
import { crawl, crawlMany, crawlRecursive } from "@sdk-e/crawler/crawl/crawl.ts";

export class Crawler {
  private config: Required<CrawlerConfig>;

  constructor(config: CrawlerConfig = {}) {
    this.config = {
      userAgents: config.userAgents ?? [],
      proxies: config.proxies ?? [],
      respectRobots: config.respectRobots ?? true,
      rateLimitMs: config.rateLimitMs ?? 1000,
      maxRetries: config.maxRetries ?? 3,
      defaultConcurrency: config.defaultConcurrency ?? 5,
      hooks: config.hooks ?? {},
    };
  }

  async crawl(options: CrawlOptions): Promise<CrawlResult> {
    return crawl({ ...this.config, ...options });
  }

  async *crawlMany(
    urls: string[],
    options: Omit<CrawlOptions, "url"> = {},
  ): AsyncGenerator<CrawlResult> {
    yield* crawlMany(urls, { ...this.config, ...options });
  }

  async *crawlRecursive(
    startUrl: string,
    options: Omit<CrawlOptions, "url"> = {},
  ): AsyncGenerator<CrawlResult> {
    yield* crawlRecursive(startUrl, { ...this.config, ...options });
  }
}
