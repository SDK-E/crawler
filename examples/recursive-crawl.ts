import { crawlRecursive } from "@sdk-e/crawler";

const options = {
  maxDepth: 2,
  maxPages: 10,
  sameOriginOnly: true,
  extractAs: "markdown",
};

for await (const result of crawlRecursive("https://example.com", options)) {
  console.log(`[depth=${result.depth}] ${result.url}`);
  if (result.discoveredLinks) {
    console.log(`  Discovered ${result.discoveredLinks.length} links`);
  }
}
