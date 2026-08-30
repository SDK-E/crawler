import { describe, it, expect } from "vitest";
import { parseProxy, getProxy } from "@sdk-e/crawler/fetch/proxy.ts";

describe("parseProxy", () => {
  it("parses http proxy", () => {
    const result = parseProxy("https://proxy.example.com:8080");
    expect(result).toEqual({ url: "https://proxy.example.com:8080" });
  });

  it("parses https proxy with auth", () => {
    const result = parseProxy("https://user:pass@proxy.example.com:8080");
    expect(result).toEqual({
      url: "https://user:pass@proxy.example.com:8080",
      username: "user",
      password: "pass",
    });
  });

  it("returns null for invalid proxy", () => {
    const result = parseProxy("not-a-url");
    expect(result).toBeNull();
  });

  it("returns null for unsupported protocol", () => {
    const result = parseProxy("ftp://proxy.example.com:8080");
    expect(result).toBeNull();
  });

  it("parses proxy without port", () => {
    const result = parseProxy("https://proxy.example.com");
    expect(result?.url).toBe("https://proxy.example.com");
  });
});

describe("getProxy", () => {
  it("returns undefined when no proxies", () => {
    expect(getProxy([])).toBeUndefined();
  });

  it("returns a proxy from the list", () => {
    const proxies = ["https://proxy1:8080", "https://proxy2:8080"];
    const result = getProxy(proxies);
    expect(proxies).toContain(result);
  });
});
