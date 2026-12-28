import { shortenUrl } from "../lib/shorten.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed. Gunakan GET." });
    return;
  }

  const rawUrl = typeof req.query?.url === "string" ? req.query.url : "";
  if (!rawUrl.trim()) {
    res.status(400).json({ error: "Parameter query 'url' wajib diisi." });
    return;
  }

  try {
    const shortUrl = await shortenUrl(rawUrl);
    res.status(200).json({ shortUrl });
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : "Gagal memperpendek URL."
    });
  }
}