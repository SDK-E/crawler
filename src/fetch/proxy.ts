export function parseProxy(
  proxy: string,
): { url: string; username?: string; password?: string } | null {
  try {
    const u = new URL(proxy);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return {
      url: proxy,
      username: u.username || undefined,
      password: u.password || undefined,
    };
  } catch {
    return null;
  }
}

export function getProxy(proxies: string[] = []): string | undefined {
  if (proxies.length === 0) return undefined;
  return proxies[Math.floor(Math.random() * proxies.length)];
}
