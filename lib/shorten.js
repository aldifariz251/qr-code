const urlCache = new Map();
const MAX_CACHE_SIZE = 500;

export async function shortenUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Format URL tidak valid.");
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Hanya protokol http:// atau https:// yang didukung.");
  }

  const normalizedUrl = parsed.toString();

  // 1. Cek apakah URL sudah ada di cache
  if (urlCache.has(normalizedUrl)) {
    return urlCache.get(normalizedUrl);
  }

  // 2. Jika belum ada, baru panggil TinyURL
  const endpoint = `https://tinyurl.com/api-create.php?url=${encodeURIComponent(normalizedUrl)}`;
  const res = await fetch(endpoint);

  if (!res.ok) {
    throw new Error(`Layanan pemendek gagal merespons (${res.status}).`);
  }

  const shortUrl = (await res.text()).trim();
  if (!shortUrl.startsWith("http")) {
    throw new Error("Respons pemendek tidak valid.");
  }

  // 3. Batasi ukuran cache agar memori tetap ringan (hapus data paling lama)
  if (urlCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = urlCache.keys().next().value;
    urlCache.delete(oldestKey);
  }

  urlCache.set(normalizedUrl, shortUrl);
  return shortUrl;
}