import { fetchWithOptions } from "@sdk-e/crawler/fetch/fetcher.ts";

export async function fetchSitemap(baseUrl: string): Promise<string[]> {
  let u: URL;
  try {
    u = new URL(baseUrl);
  } catch {
    return [];
  }
  const sitemapUrl = `${u.protocol}//${u.host}/sitemap.xml`;
  const { response, fetchError } = await fetchWithOptions({ url: sitemapUrl });
  if (fetchError || response.status !== 200) return [];
  const text = await response.text();
  const urls: string[] = [];
  const regex = /<loc>(.*?)<\/loc>/g;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m[1]) urls.push(m[1]);
  }
  return urls;
}
