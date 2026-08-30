type Bucket = { tokens: number; last: number };

const buckets = new Map<string, Bucket>();

export async function rateLimit(hostname: string, rateLimitMs: number): Promise<void> {
  const now = Date.now();
  const bucket = buckets.get(hostname) || { tokens: 1, last: now };
  const elapsed = now - bucket.last;
  const refill = elapsed / rateLimitMs;
  bucket.tokens = Math.min(1, bucket.tokens + refill);
  bucket.last = now;
  if (bucket.tokens < 1) {
    const wait = (1 - bucket.tokens) * rateLimitMs;
    await new Promise((r) => setTimeout(r, wait));
    bucket.tokens = 1;
  }
  bucket.tokens -= 1;
  buckets.set(hostname, bucket);
}

export function resetRateLimits(): void {
  buckets.clear();
}
