import { fetchWithOptions } from "@sdk-e/crawler/fetch/fetcher.ts";

const cache = new Map<string, { allowed: boolean; expires: number }>();

export async function isAllowed(
  url: string,
  respectRobots = true,
  rateLimitMs = 1000,
): Promise<boolean> {
  if (!respectRobots) return true;
  const u = new URL(url);
  const key = `${u.protocol}//${u.host}/robots.txt`;
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && now < cached.expires) return cached.allowed;

  const { response, fetchError } = await fetchWithOptions({ url: key, rateLimitMs });
  if (fetchError || response.status !== 200) {
    cache.set(key, { allowed: true, expires: now + 60000 });
    return true;
  }

  const text = await response.text();
  const robotsParserModule = await import("robots-parser");
  const robotsParser = robotsParserModule.default as unknown as (
    url: string,
    text: string,
  ) => {
    isAllowed(url: string, ua?: string): boolean | undefined;
    isDisallowed(url: string, ua?: string): boolean | undefined;
    getMatchingLineNumber(url: string, ua?: string): number;
    getCrawlDelay(ua?: string): number | undefined;
    getSitemaps(): string[];
    getPreferredHost(): string | null;
  };
  const parser = robotsParser(key, text);
  const allowed = parser.isAllowed(url, "*") ?? true;
  cache.set(key, { allowed, expires: now + 3600000 });
  return allowed;
}

export function clearRobotsCache(): void {
  cache.clear();
}
