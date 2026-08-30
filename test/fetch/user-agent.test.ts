import { describe, it, expect } from "vitest";
import { getUserAgent } from "@sdk-e/crawler/fetch/user-agent.ts";

describe("getUserAgent", () => {
  it("returns default agent when pool is empty", () => {
    const agent = getUserAgent();
    expect(agent).toBeTruthy();
    expect(typeof agent).toBe("string");
  });

  it("returns agent from provided pool", () => {
    const agent = getUserAgent(["Custom/1.0"]);
    expect(agent).toBe("Custom/1.0");
  });

  it("returns valid agent from pool with multiple entries", () => {
    const pool = ["Agent/1.0", "Agent/2.0", "Agent/3.0"];
    const agent = getUserAgent(pool);
    expect(pool).toContain(agent);
  });

  it("returns a default agent from the list", () => {
    const agent = getUserAgent([]);
    expect(agent).toBeTruthy();
  });
});
