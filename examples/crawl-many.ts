import { crawlMany } from "@sdk-e/crawler";

const urls = ["https://example.com", "https://example.org", "https://httpbin.org/get"];

const results = crawlMany(urls, { extractAs: "markdown" });

for await (const result of results) {
  console.log(`[${result.status}] ${result.url}`);
  console.log(`  Content length: ${result.content.length}`);
}
