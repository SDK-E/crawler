import { createWorker } from "tesseract.js";

let workerPromise: Promise<Tesseract.Worker> | null = null;

async function getWorker() {
  if (!workerPromise) {
    workerPromise = createWorker("eng", undefined, {
      errorHandler: () => {},
    });
  }
  return workerPromise;
}

export async function imageToText(arrayBuffer: ArrayBuffer): Promise<string> {
  try {
    const w = await getWorker();
    const buffer = Buffer.from(arrayBuffer);
    const { data } = await w.recognize(buffer);
    return data.text.trim();
  } catch {
    return "";
  }
}

export async function terminateImageWorker(): Promise<void> {
  if (!workerPromise) return;
  const worker = await workerPromise;
  await worker.terminate();
  workerPromise = null;
}
