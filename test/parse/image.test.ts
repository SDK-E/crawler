import { describe, it, expect, afterEach } from "vitest";
import { imageToText, terminateImageWorker } from "@sdk-e/crawler/parse/image.ts";

const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC",
  "base64",
);

describe("imageToText", () => {
  afterEach(() => {
    terminateImageWorker();
  });

  it("returns text for a real image", async () => {
    const result = await imageToText(
      PNG.buffer.slice(PNG.byteOffset, PNG.byteOffset + PNG.byteLength),
    );
    expect(typeof result).toBe("string");
  });

  it("returns empty string for invalid image data", async () => {
    const result = await imageToText(new ArrayBuffer(0));
    expect(result).toBe("");
  });

  it("returns empty string for corrupt image data", async () => {
    const corrupt = new Uint8Array([0, 1, 2, 3, 4, 5]).buffer;
    const result = await imageToText(corrupt);
    expect(result).toBe("");
  });
});

describe("terminateImageWorker", () => {
  it("terminates without error when no worker exists", async () => {
    await expect(terminateImageWorker()).resolves.toBeUndefined();
  });

  it("terminates worker after creation", async () => {
    await imageToText(PNG.buffer.slice(PNG.byteOffset, PNG.byteOffset + PNG.byteLength));
    await expect(terminateImageWorker()).resolves.toBeUndefined();
  });
});
