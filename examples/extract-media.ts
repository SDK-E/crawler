import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractPdfText: true,
  extractImageText: true,
  extractAs: "markdown",
});

console.log("PDF text:", result.mediaText?.slice(0, 200));
console.log("Image text:", result.mediaText?.slice(-200));
