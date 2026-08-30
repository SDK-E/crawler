import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";

export function htmlToText(html: string, url?: string): string {
  const dom = new JSDOM(html, { url });
  const reader = new Readability(dom.window.document).parse();
  return reader?.textContent?.trim() ?? "";
}
