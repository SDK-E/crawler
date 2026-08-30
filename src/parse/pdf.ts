import pdf from "pdf-parse";

export async function pdfToText(buffer: ArrayBuffer): Promise<string> {
  try {
    const data = Buffer.from(buffer);
    const result = await pdf(data);
    return result.text.trim();
  } catch {
    return "";
  }
}
