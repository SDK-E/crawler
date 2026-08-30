import type { CrawlOptions } from "@sdk-e/crawler/types/crawl-options.interface.ts";
import { getUserAgent } from "@sdk-e/crawler/fetch/user-agent.ts";
import { getProxy, parseProxy } from "@sdk-e/crawler/fetch/proxy.ts";

export async function renderPage(
  url: string,
  opts: CrawlOptions["renderOptions"] = {},
  userAgents?: string[],
  proxies?: string[],
): Promise<{ html: string; fetchError?: string }> {
  let browser: unknown;
  try {
    const { chromium } = await import("playwright");
    browser = await chromium.launch();
    const contextOptions: Record<string, unknown> = {
      userAgent: getUserAgent(userAgents),
    };
    const proxyUrl = getProxy(proxies);
    if (proxyUrl) {
      contextOptions.proxy = parseProxy(proxyUrl);
    }
    const context = await (
      browser as {
        newContext: (opts: Record<string, unknown>) => Promise<{
          newPage: () => Promise<{
            goto: (url: string, opts: Record<string, unknown>) => Promise<void>;
            waitForSelector: (selector: string, opts: Record<string, number>) => Promise<void>;
            content: () => Promise<string>;
          }>;
        }>;
      }
    ).newContext(contextOptions);
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: opts.timeout ?? 30_000 });
    if (opts.waitForSelector) {
      try {
        await page.waitForSelector(opts.waitForSelector, { timeout: 5_000 });
      } catch {}
    }
    const html = await page.content();
    return { html };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { html: "", fetchError: message };
  } finally {
    if (browser) await (browser as { close: () => Promise<void> }).close();
  }
}
