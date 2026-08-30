import PQueue from "p-queue";
import type { CrawlOptions, CrawlResult } from "@sdk-e/crawler/types.interface.ts";
import { fetchWithOptions } from "@sdk-e/crawler/fetch/fetcher.ts";
import { isAllowed } from "@sdk-e/crawler/robots/robots.ts";
import { htmlToMarkdown } from "@sdk-e/crawler/parse/html-to-markdown.ts";
import { htmlToText } from "@sdk-e/crawler/parse/html-to-text.ts";
import { pdfToText } from "@sdk-e/crawler/parse/pdf.ts";
import { imageToText } from "@sdk-e/crawler/parse/image.ts";
import { renderPage } from "@sdk-e/crawler/render/renderer.ts";
import { extractLinks, hasNoIndex, sameOrigin } from "@sdk-e/crawler/crawl/link-extractor.ts";
import { fetchSitemap } from "@sdk-e/crawler/crawl/sitemap.ts";

function applyHooks(result: CrawlResult, hooks: CrawlOptions["hooks"] = {}): void {
  if (!hooks.onExtract) return;
  const modified = hooks.onExtract(result.url, result.content, result.contentType);
  if (typeof modified === "string") result.content = modified;
}

async function extractMedia(
  url: string,
  html: string,
  options: Omit<CrawlOptions, "url">,
): Promise<{ mediaText?: string; mediaError?: string }> {
  const mediaTexts: string[] = [];
  const mediaErrors: string[] = [];
  const links = extractLinks(html, url);

  if (options.extractPdfText) {
    const pdfs = [...new Set(links.filter((l) => l.toLowerCase().endsWith(".pdf")))];
    for (const pdfUrl of pdfs.slice(0, 5)) {
      const r = await fetchWithOptions({ url: pdfUrl, ...options });
      if (r.fetchError) mediaErrors.push(r.fetchError);
      else mediaTexts.push(await pdfToText(await r.response.arrayBuffer()));
    }
  }

  if (options.extractImageText) {
    const imgs = [...new Set(links.filter((l) => /\.(png|jpe?g|webp)$/i.test(l)))];
    for (const imgUrl of imgs.slice(0, 5)) {
      const r = await fetchWithOptions({ url: imgUrl, ...options });
      if (r.fetchError) mediaErrors.push(r.fetchError);
      else mediaTexts.push(await imageToText(await r.response.arrayBuffer()));
    }
  }

  return {
    mediaText: mediaTexts.join("\n\n") || undefined,
    mediaError: mediaErrors.join("; ") || undefined,
  };
}

function buildCrawlResult(
  url: string,
  response: Response,
  fetchError?: string,
  retriesUsed = 0,
): CrawlResult {
  return {
    url,
    depth: 0,
    status: response.status,
    headers: Object.fromEntries(response.headers.entries()),
    content: "",
    contentType: response.headers.get("content-type") ?? "",
    finalUrl: response.url || url,
    robotsBlocked: false,
    retriesUsed,
    fetchError,
  };
}

async function processContent(
  result: CrawlResult,
  body: ArrayBuffer,
  options: Omit<CrawlOptions, "url">,
): Promise<void> {
  const ct = result.contentType.toLowerCase();
  const text = new TextDecoder().decode(body);
  result.rawContent = text;

  if (ct.includes("text/html")) {
    if (options.extractAs === "markdown") result.content = htmlToMarkdown(text);
    else if (options.extractAs === "text") result.content = htmlToText(text, result.url);
    else result.content = text;

    const media = await extractMedia(result.url, text, options);
    result.mediaText = media.mediaText;
    result.mediaError = media.mediaError;
  } else if (ct.includes("application/pdf")) {
    result.content = options.extractPdfText ? await pdfToText(body) : "";
  } else if (ct.includes("image/")) {
    result.content = options.extractImageText ? await imageToText(body) : "";
  } else {
    result.content = text;
  }
}

async function getPageResponse(
  url: string,
  options: Omit<CrawlOptions, "url">,
): Promise<{ response: Response; fetchError?: string; retriesUsed: number }> {
  if (options.renderJs) {
    const rendered = await renderPage(
      url,
      options.renderOptions,
      options.userAgents,
      options.proxies,
    );
    if (rendered.fetchError) {
      return {
        response: new Response("", { status: 0 }),
        fetchError: rendered.fetchError,
        retriesUsed: 0,
      };
    }
    return { response: new Response(rendered.html, { status: 200 }), retriesUsed: 0 };
  }
  return fetchWithOptions({ ...options, url });
}

export async function crawl(options: CrawlOptions): Promise<CrawlResult> {
  const robotsOk = await isAllowed(options.url, options.respectRobots, options.rateLimitMs);
  if (!robotsOk) {
    return {
      url: options.url,
      depth: 0,
      status: 0,
      headers: {},
      content: "",
      contentType: "",
      finalUrl: options.url,
      robotsBlocked: true,
      retriesUsed: 0,
    };
  }

  const requestInit = options.hooks?.onRequest?.(options.url, {}) ?? {};
  const { response, fetchError, retriesUsed } = options.renderJs
    ? await getPageResponse(options.url, options)
    : await fetchWithOptions({ ...options, requestInit });
  const finalResponse = options.hooks?.onResponse?.(options.url, response) ?? response;

  const result = buildCrawlResult(options.url, finalResponse, fetchError, retriesUsed);
  if (fetchError) return result;

  try {
    const body = await finalResponse.arrayBuffer();
    await processContent(result, body, options);
  } catch (error) {
    result.parseError = error instanceof Error ? error.message : String(error);
  }

  applyHooks(result, options.hooks);
  return result;
}

export async function* crawlMany(
  urls: string[],
  options: Omit<CrawlOptions, "url"> = {},
): AsyncGenerator<CrawlResult> {
  const queue = new PQueue({ concurrency: options.concurrency ?? 5 });
  const tasks: Promise<CrawlResult>[] = [];
  for (const url of urls) {
    const task = queue.add(async () => crawl({ ...options, url })) as Promise<CrawlResult>;
    tasks.push(task);
  }
  for (const task of tasks) {
    yield await task;
  }
}

function enqueueLinks(
  result: CrawlResult,
  item: { url: string; depth: number },
  queue: { url: string; depth: number }[],
  visited: Set<string>,
  maxDepth: number,
  respectNofollow = false,
): void {
  if (item.depth >= maxDepth) return;
  const raw = result.rawContent || "";
  if (hasNoIndex(raw)) return;
  const links = extractLinks(raw, item.url, respectNofollow);
  result.discoveredLinks = links;
  for (const link of links) {
    if (!visited.has(link)) queue.push({ url: link, depth: item.depth + 1 });
  }
}

export async function* crawlRecursive(
  startUrl: string,
  options: Omit<CrawlOptions, "url"> = {},
): AsyncGenerator<CrawlResult> {
  const maxDepth = options.maxDepth ?? Number.MAX_SAFE_INTEGER;
  const maxPages = options.maxPages ?? Number.MAX_SAFE_INTEGER;
  const sameOriginOnly = options.sameOriginOnly ?? true;
  const respectNofollow = options.respectNofollow ?? true;
  const origin = new URL(startUrl).origin;

  const visited = new Set<string>();
  const queue: { url: string; depth: number }[] = [{ url: startUrl, depth: 0 }];

  if (options.discoverSitemap) {
    const sitemapUrls = await fetchSitemap(startUrl);
    for (const s of sitemapUrls) {
      if (!visited.has(s)) queue.push({ url: s, depth: 0 });
    }
  }

  while (queue.length > 0 && visited.size < maxPages) {
    const item = queue.shift()!;
    if (visited.has(item.url)) continue;
    if (sameOriginOnly && !sameOrigin(item.url, origin)) continue;
    visited.add(item.url);
    const result = await crawl({ ...options, url: item.url });
    result.depth = item.depth;
    yield result;
    enqueueLinks(result, item, queue, visited, maxDepth, respectNofollow);
  }
}
