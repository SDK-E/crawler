export interface CrawlResult {
  url: string;
  depth: number;
  status: number;
  headers: Record<string, string>;
  content: string;
  contentType: string;
  finalUrl: string;
  robotsBlocked?: boolean;
  rateLimited?: boolean;
  retriesUsed: number;
  parseError?: string;
  fetchError?: string;
  mediaText?: string;
  mediaError?: string;
  discoveredLinks?: string[];
  rawContent?: string;
}
