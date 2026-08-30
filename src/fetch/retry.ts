export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
): Promise<{ result: T; retriesUsed: number }> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return { result: await fn(), retriesUsed: attempt };
    } catch (error) {
      lastError = error;
      if (attempt >= maxRetries) break;
      const delay = Math.min(1_000 * 2 ** attempt, 30_000) + Math.random() * 1_000;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastError;
}
