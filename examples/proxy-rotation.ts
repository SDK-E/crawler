import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  proxies: ["https://proxy1.example.com:8080", "https://proxy2.example.com:8080"],
  extractAs: "markdown",
});

console.log("Content:", result.content.slice(0, 200));
