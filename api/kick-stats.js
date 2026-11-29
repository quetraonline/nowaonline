export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=300");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const slug = String(req.query.slug || "").trim().toLowerCase();
  if (!/^[a-z0-9_-]{1,50}$/.test(slug)) {
    return res.status(400).json({ error: "Geçerli bir Kick kanal adı gerekli." });
  }

  try {
    const response = await fetch("https://kick.com/api/v2/channels/" + encodeURIComponent(slug), {
      headers: {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0"
      }
    });
    if (!response.ok) {
      return res.status(response.status === 404 ? 404 : 502).json({ error: "Kick kanal bilgisi şu anda alınamadı." });
    }

    const data = await response.json();
    const rawCount = data && data.followers_count;
    const followersCount = rawCount === null || rawCount === undefined || rawCount === "" ? null : Number(rawCount);
    if (!Number.isFinite(followersCount) || followersCount < 0) {
      return res.status(502).json({ error: "Kick takipçi sayısı yanıt içinde bulunamadı." });
    }

    return res.status(200).json({ followers_count: followersCount });
  } catch (error) {
    console.error("Kick follower stats error:", error);
    return res.status(502).json({ error: "Kick takipçi verileri alınamadı." });
  }
}
