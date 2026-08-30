import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchWithOptions } from "@sdk-e/crawler/fetch/fetcher.ts";

function mockFetch(response: Response) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
}

describe("fetchWithOptions success", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns response", async () => {
    mockFetch(new Response("OK", { status: 200, headers: { "Content-Type": "text/plain" } }));

    const { response } = await fetchWithOptions({
      url: "https://example.com/",
      respectRobots: false,
    });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("OK");
  });
});

describe("fetchWithOptions failure", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns fetchError on network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));

    const { fetchError } = await fetchWithOptions({
      url: "https://example.com/",
      respectRobots: false,
    });
    expect(fetchError).toBeDefined();
  });
});

describe("fetchWithOptions headers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("uses custom user agent", async () => {
    mockFetch(new Response("OK", { status: 200 }));

    await fetchWithOptions({
      url: "https://example.com/",
      userAgents: ["Custom/1.0"],
      respectRobots: false,
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://example.com/",
      expect.objectContaining({
        headers: expect.objectContaining({
          "User-Agent": "Custom/1.0",
        }),
      }),
    );
  });

  it("adds Proxy-Authorization header for authenticated proxy", async () => {
    mockFetch(new Response("OK", { status: 200 }));

    await fetchWithOptions({
      url: "https://example.com/",
      proxies: ["https://user:pass@proxy.example.com:8080"],
      respectRobots: false,
    });

    const auth = Buffer.from("user:pass").toString("base64");
    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://example.com/",
      expect.objectContaining({
        headers: expect.objectContaining({
          "Proxy-Authorization": `Basic ${auth}`,
        }),
      }),
    );
  });
});

describe("fetchWithOptions 429", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("retries after 429 with Retry-After", async () => {
    let attempts = 0;
    const fetchMock = vi.fn().mockImplementation(() => {
      attempts++;
      if (attempts === 1) {
        return Promise.resolve(
          new Response("Rate limited", { status: 429, headers: { "Retry-After": "0" } }),
        );
      }
      return Promise.resolve(new Response("OK", { status: 200 }));
    });
    vi.stubGlobal("fetch", fetchMock);

    const { response, retriesUsed } = await fetchWithOptions({
      url: "https://example.com/",
      maxRetries: 3,
      rateLimitMs: 0,
      respectRobots: false,
    });

    expect(response.status).toBe(200);
    expect(retriesUsed).toBe(1);
    expect(attempts).toBeGreaterThanOrEqual(2);
  });
});
