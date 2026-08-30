import { JSDOM } from "jsdom";

function hasNofollow(anchor: Element): boolean {
  const rel = anchor.getAttribute("rel") || "";
  return rel.split(/\s+/).includes("nofollow");
}

export function extractLinks(html: string, baseUrl: string, respectNofollow = false): string[] {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const links: string[] = [];
  const anchors = doc.querySelectorAll("a[href]");
  for (const a of anchors) {
    if (respectNofollow && hasNofollow(a)) continue;
    const href = a.getAttribute("href");
    if (!href) continue;
    try {
      const abs = new URL(href, baseUrl).href;
      links.push(abs);
    } catch {
      continue;
    }
  }
  return links;
}

export function hasNoIndex(html: string): boolean {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const meta = doc.querySelector('meta[name="robots"][content]');
  if (!meta) return false;
  const content = meta.getAttribute("content") || "";
  return content.split(/\s+/).includes("noindex");
}

export function sameOrigin(url: string, origin: string): boolean {
  try {
    return new URL(url).origin === new URL(origin).origin;
  } catch {
    return false;
  }
}
