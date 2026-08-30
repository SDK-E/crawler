import { describe, it, expect } from "vitest";
import { pdfToText } from "@sdk-e/crawler/parse/pdf.ts";

describe("pdfToText", () => {
  it("returns empty string for empty buffer", async () => {
    const result = await pdfToText(new ArrayBuffer(0));
    expect(result).toBe("");
  });

  it("returns empty string for non-PDF data", async () => {
    const result = await pdfToText(new ArrayBuffer(8));
    expect(result).toBe("");
  });
});
