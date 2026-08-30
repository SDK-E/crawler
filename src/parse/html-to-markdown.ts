import TurndownService from "turndown";
import { JSDOM } from "jsdom";

const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });

export function htmlToMarkdown(html: string): string {
  turndown.remove(["script", "style", "nav", "footer", "header"]);
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  return turndown
    .turndown(doc.body || doc.documentElement)
    .replaceAll(/([*+-])\s{2,}/g, "$1 ")
    .trim();
}
