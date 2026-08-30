import { describe, it, expect } from "vitest";

const isPlaywrightInstalled = () => {
  try {
    require.resolve("playwright");
    return true;
  } catch {
    return false;
  }
};

describe.skipIf(!isPlaywrightInstalled())("renderer with real Playwright", () => {
  it("renders a real page", async () => {
    const { renderPage } = await import("@sdk-e/crawler/render/renderer.ts");
    const result = await renderPage("https://example.com", { timeout: 15000 });
    expect(result.fetchError).toBeUndefined();
    expect(result.html.length).toBeGreaterThan(0);
  });
});
