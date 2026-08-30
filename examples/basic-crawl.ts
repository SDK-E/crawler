import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
});

console.log("URL:", result.url);
console.log("Status:", result.status);
console.log("Content:", result.content.slice(0, 200));
console.log("Final URL:", result.finalUrl);
