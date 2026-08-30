import type { CrawlOptions } from "@sdk-e/crawler/types/crawl-options.interface.ts";

export interface CrawlerConfig {
  userAgents?: string[];
  proxies?: string[];
  respectRobots?: boolean;
  rateLimitMs?: number;
  maxRetries?: number;
  defaultConcurrency?: number;
  hooks?: CrawlOptions["hooks"];
}
