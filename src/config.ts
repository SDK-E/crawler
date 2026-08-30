import type { CrawlerConfig } from "@sdk-e/crawler/types.interface.ts";

const DEFAULTS: Required<CrawlerConfig> = {
  userAgents: [],
  proxies: [],
  respectRobots: true,
  rateLimitMs: 1000,
  maxRetries: 3,
  defaultConcurrency: 5,
  hooks: {},
};

export function loadConfig(
  env: Record<string, string | undefined> = process.env as Record<string, string | undefined>,
): CrawlerConfig {
  const out: CrawlerConfig = { ...DEFAULTS };

  const userAgents = env.CRAWLER_USER_AGENTS;
  if (userAgents)
    out.userAgents = userAgents
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const proxies = env.CRAWLER_PROXIES;
  if (proxies)
    out.proxies = proxies
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const rateLimitMs = env.CRAWLER_RATE_LIMIT_MS;
  if (rateLimitMs && !Number.isNaN(Number(rateLimitMs))) out.rateLimitMs = Number(rateLimitMs);

  const respectRobots = env.CRAWLER_RESPECT_ROBOTS;
  if (respectRobots !== undefined) out.respectRobots = respectRobots === "true";

  const maxRetries = env.CRAWLER_MAX_RETRIES;
  if (maxRetries && !Number.isNaN(Number(maxRetries))) out.maxRetries = Number(maxRetries);

  const defaultConcurrency = env.CRAWLER_DEFAULT_CONCURRENCY;
  if (defaultConcurrency && !Number.isNaN(Number(defaultConcurrency)))
    out.defaultConcurrency = Number(defaultConcurrency);

  return out;
}
