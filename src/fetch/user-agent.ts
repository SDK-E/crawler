const DEFAULT_USER_AGENTS = [
  "Mozilla/5.0 (compatible; SDK-E-Crawler/1.0)",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
];

export function getUserAgent(pool: string[] = []): string {
  const agents = pool.length > 0 ? pool : DEFAULT_USER_AGENTS;
  return agents[Math.floor(Math.random() * agents.length)]!;
}
