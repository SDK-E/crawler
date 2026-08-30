import { getUserAgent } from "@sdk-e/crawler/fetch/user-agent.ts";
import { getProxy, parseProxy } from "@sdk-e/crawler/fetch/proxy.ts";
import { withRetry } from "@sdk-e/crawler/fetch/retry.ts";
import { rateLimit } from "@sdk-e/crawler/fetch/rate-limiter.ts";

export interface FetchOptions {
  url: string;
  userAgents?: string[];
  proxies?: string[];
  maxRetries?: number;
  rateLimitMs?: number;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  requestInit?: RequestInit;
  timeoutMs?: number;
}

function combineSignals(a: AbortSignal, b: AbortSignal): AbortSignal {
  const controller = new AbortController();
  if (a.aborted) return controller.signal;
  const abort = () => controller.abort();
  a.addEventListener("abort", abort, { once: true });
  b.addEventListener("abort", abort, { once: true });
  return controller.signal;
}

function buildInit(opts: Omit<FetchOptions, "url">): RequestInit {
  const { userAgents, headers = {}, signal, requestInit, timeoutMs } = opts;
  const proxyUrl = getProxy(opts.proxies);
  const controller = new AbortController();
  const initSignal = signal ?? (requestInit?.signal as AbortSignal | undefined);
  const timeoutId = timeoutMs ? setTimeout(() => controller.abort(), timeoutMs) : undefined;
  const mergedSignal = initSignal
    ? combineSignals(initSignal, controller.signal)
    : controller.signal;

  const init: RequestInit = {
    ...requestInit,
    headers: {
      "User-Agent": getUserAgent(userAgents),
      ...headers,
      ...(requestInit?.headers as Record<string, string> | undefined),
    },
    signal: mergedSignal,
  };

  if (proxyUrl) {
    const p = parseProxy(proxyUrl);
    if (p && (p.username || p.password)) {
      init.headers = {
        ...init.headers,
        "Proxy-Authorization": "Basic " + btoa(`${p.username}:${p.password}`),
      };
    }
  }

  return {
    ...init,
    get signal() {
      if (timeoutId) clearTimeout(timeoutId);
      return init.signal;
    },
  };
}

export async function fetchWithOptions(
  opts: FetchOptions,
): Promise<{ response: Response; fetchError?: string; retriesUsed: number }> {
  const { url, maxRetries = 3, rateLimitMs = 1000 } = opts;

  const u = new URL(url);
  await rateLimit(u.hostname, rateLimitMs);
  const init = buildInit(opts);

  try {
    const { result, retriesUsed } = await withRetry(async () => {
      const response = await fetch(url, init);
      if (response.status === 429) {
        const retryAfter = response.headers.get("Retry-After");
        const delay = retryAfter ? Number(retryAfter) * 1000 : Math.min(1_000 * 2 ** 0, 30_000);
        await new Promise((r) => setTimeout(r, delay));
        throw new Error(`Rate limited (429), retrying after ${delay}ms`);
      }
      return response;
    }, maxRetries);
    return { response: result, retriesUsed };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      response: new Response("", { status: 599 }),
      fetchError: message,
      retriesUsed: maxRetries,
    };
  }
}
