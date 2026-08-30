import { crawl } from "@sdk-e/crawler";

const result = await crawl({
  url: "https://example.com",
  extractAs: "markdown",
  hooks: {
    onRequest: (url, init) => {
      console.log("Requesting:", url);
      return init;
    },
    onResponse: (url, response) => {
      console.log("Response:", response.status, url);
      return response;
    },
    onExtract: (url, content, contentType) => {
      console.log("Extracted:", contentType, url);
      return content;
    },
  },
});

console.log("Content:", result.content.slice(0, 200));
