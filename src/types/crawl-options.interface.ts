export interface CrawlOptions {
  url: string;
  userAgents?: string[];
  proxies?: string[];
  respectRobots?: boolean;
  rateLimitMs?: number;
  maxRetries?: number;
  timeoutMs?: number;
  renderJs?: boolean;
  renderOptions?: { timeout?: number; waitForSelector?: string };
  extractAs?: "markdown" | "text" | "html";
  extractPdfText?: boolean;
  extractImageText?: boolean;
  concurrency?: number;
  maxDepth?: number;
  maxPages?: number;
  sameOriginOnly?: boolean;
  discoverSitemap?: boolean;
  respectNofollow?: boolean;
  hooks?: {
    onRequest?: (url: string, options: RequestInit) => RequestInit | void;
    onResponse?: (url: string, response: Response) => Response | void;
    onExtract?: (url: string, content: string, contentType: string) => string | void;
  };
}
