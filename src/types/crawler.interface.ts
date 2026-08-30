import type { CrawlOptions } from "@sdk-e/crawler/types/crawl-options.interface.ts";
import type { CrawlResult } from "@sdk-e/crawler/types/crawl-result.interface.ts";

export interface Crawler {
  crawl(options: CrawlOptions): Promise<CrawlResult>;
  crawlMany(urls: string[]): AsyncGenerator<CrawlResult>;
  crawlRecursive(
    startUrl: string,
    options?: Omit<CrawlOptions, "url">,
  ): AsyncGenerator<CrawlResult>;
}
