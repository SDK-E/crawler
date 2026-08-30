import { describe, it, expect, vi, beforeEach } from "vitest";

const mockPage = {
  goto: vi.fn(),
  waitForSelector: vi.fn(),
  content: vi.fn(),
};

const mockContext = {
  newPage: vi.fn().mockResolvedValue(mockPage),
};

const mockBrowser = {
  newContext: vi.fn().mockResolvedValue(mockContext),
  close: vi.fn(),
};

function mockPlaywright(launchMock: ReturnType<typeof vi.fn>) {
  vi.doMock("playwright", () => ({
    chromium: { launch: launchMock },
  }));
}

async function getRenderPage() {
  const mod = await import("@sdk-e/crawler/render/renderer.ts");
  return mod.renderPage;
}

describe("renderPage when Playwright is not installed", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("returns fetchError", async () => {
    mockPlaywright(() => Promise.reject(new Error("Playwright not installed")));

    const renderPage = await getRenderPage();
    const result = await renderPage("https://example.com");
    expect(result.fetchError).toBeDefined();
    expect(result.html).toBe("");
  });
});

describe("renderPage when Playwright is installed", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    mockPage.goto.mockClear();
    mockPage.waitForSelector.mockClear();
    mockPage.content.mockClear();
    mockContext.newPage.mockClear();
    mockBrowser.newContext.mockClear();
    mockBrowser.close.mockClear();
    mockPlaywright(vi.fn().mockResolvedValue(mockBrowser));
  });

  it("renders page successfully", async () => {
    mockPage.content.mockResolvedValue("<html><body>Hello</body></html>");

    const renderPage = await getRenderPage();
    const result = await renderPage("https://example.com");

    expect(result.html).toBe("<html><body>Hello</body></html>");
    expect(result.fetchError).toBeUndefined();
  });

  it("waits for selector when provided", async () => {
    mockPage.content.mockResolvedValue("<html><body><h1>Hello</h1></body></html>");

    const renderPage = await getRenderPage();
    await renderPage("https://example.com", { waitForSelector: "h1" });

    expect(mockPage.waitForSelector).toHaveBeenCalledWith("h1", { timeout: 5000 });
  });

  it("handles navigation errors", async () => {
    mockPage.goto.mockRejectedValue(new Error("Navigation failed"));

    const renderPage = await getRenderPage();
    const result = await renderPage("https://example.com");

    expect(result.fetchError).toBeDefined();
    expect(result.html).toBe("");
  });
});
