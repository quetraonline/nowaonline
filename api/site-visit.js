const ALLOWED_ORIGINS = new Set([
  "https://nowaonline.vercel.app",
  "https://nowaonlineworld.tv",
  "https://www.nowaonlineworld.tv"
]);
const ALLOWED_HOSTS = new Set([
  "nowaonline.vercel.app",
  "nowaonlineworld.tv",
  "www.nowaonlineworld.tv"
]);

const SUPABASE_URL = "https://hfmosadynxpwkscvpard.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1UDqJWj6DAKrx7tfWMs2lA_nW-Ee29S";

function headerValue(value) {
  return Array.isArray(value) ? String(value[0] || "") : String(value || "");
}
function decodeHeader(value) {
  const raw = headerValue(value).trim();
  if (!raw) return null;
  try { return decodeURIComponent(raw).slice(0, 100); }
  catch { return raw.slice(0, 100); }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const originHeader = headerValue(req.headers.origin);
  const host = headerValue(req.headers.host).split(":")[0].toLowerCase();
  const origin = originHeader || ("https://" + host);
  if (!ALLOWED_HOSTS.has(host) || !ALLOWED_ORIGINS.has(origin) || (originHeader && new URL(originHeader).host !== host)) {
    return res.status(403).json({ error: "Visitor counting is enabled only on the production website." });
  }

  const visitorId = String(req.body?.visitorId || "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitorId)) {
    return res.status(400).json({ error: "Invalid visitor id" });
  }

  const countryHeader = headerValue(req.headers["x-vercel-ip-country"]).toUpperCase();
  const country = /^[A-Z]{2}$/.test(countryHeader) ? countryHeader : null;
  const region = headerValue(req.headers["x-vercel-ip-country-region"]).slice(0, 24) || null;
  const city = decodeHeader(req.headers["x-vercel-ip-city"]);

  try {
    const response = await fetch(SUPABASE_URL + "/functions/v1/nowa-site-visitor-counter", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_PUBLISHABLE_KEY,
        "Authorization": "Bearer " + SUPABASE_PUBLISHABLE_KEY,
        "Origin": origin
      },
      body: JSON.stringify({ visitorId, country, region, city }),
      cache: "no-store"
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Visitor counter upstream failed:", response.status);
      return res.status(502).json({ error: "Visitor counter is temporarily unavailable." });
    }
    return res.status(200).json(data);
  } catch (error) {
    console.error("Visitor counter request failed:", error instanceof Error ? error.message : "Unknown error");
    return res.status(502).json({ error: "Visitor counter is temporarily unavailable." });
  }
}
