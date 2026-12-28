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

  const endpoint = `https://tinyurl.com/api-create.php?url=${encodeURIComponent(parsed.toString())}`;
  const res = await fetch(endpoint);

  if (!res.ok) {
    throw new Error(`Layanan pemendek gagal merespons (${res.status}).`);
  }

  const shortUrl = (await res.text()).trim();
  if (!shortUrl.startsWith("http")) {
    throw new Error("Respons pemendek tidak valid.");
  }

  return shortUrl;
}