import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  renderJs: true,
  renderOptions: {
    timeout: 15000,
    waitForSelector: "h1",
  },
  extractAs: "markdown",
});

console.log("Rendered content:", result.content.slice(0, 200));
