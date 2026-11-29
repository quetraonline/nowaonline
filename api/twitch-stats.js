const TWITCH_API = "https://api.twitch.tv/helix";
let cachedToken = null;
let tokenExpiresAt = 0;

async function getAppToken(clientId, clientSecret) {
  if (cachedToken && tokenExpiresAt > Date.now() + 60000) return cachedToken;
  const params = new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: "client_credentials" });
  const response = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error(data.message || "Twitch erişim anahtarı alınamadı.");
  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + Number(data.expires_in || 3600) * 1000;
  return cachedToken;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=600");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  if (!clientId || !clientSecret) return res.status(503).json({ error: "Twitch API anahtarları Vercel ortam değişkenlerinde tanımlı değil." });

  const logins = [...new Set(String(req.query.logins || "").split(",").map(value => value.trim().toLowerCase()).filter(value => /^[a-z0-9_]{1,25}$/.test(value)))].slice(0, 100);
  if (!logins.length) return res.status(400).json({ error: "En az bir Twitch kullanıcı adı gerekli." });

  try {
    const token = await getAppToken(clientId, clientSecret);
    const headers = { "Client-Id": clientId, "Authorization": "Bearer " + token };
    const usersUrl = new URL(TWITCH_API + "/users");
    logins.forEach(login => usersUrl.searchParams.append("login", login));
    const usersResponse = await fetch(usersUrl, { headers });
    const usersData = await usersResponse.json();
    if (!usersResponse.ok) throw new Error(usersData.message || "Twitch kanalları bulunamadı.");

    const followers = {};
    const users = usersData.data || [];
    for (let i = 0; i < users.length; i += 8) {
      const results = await Promise.all(users.slice(i, i + 8).map(async user => {
        const url = new URL(TWITCH_API + "/channels/followers");
        url.searchParams.set("broadcaster_id", user.id);
        const response = await fetch(url, { headers });
        const data = await response.json();
        if (!response.ok) {
          console.warn("Twitch follower count request failed:", user.login, response.status, data.message || "");
          return null;
        }
        return { login: user.login.toLowerCase(), total: Number(data.total || 0) };
      }));
      results.filter(Boolean).forEach(item => { followers[item.login] = item.total; });
    }
    return res.status(200).json({ followers, updatedAt: new Date().toISOString() });
  } catch (error) {
    console.error("Twitch follower stats error:", error);
    return res.status(502).json({ error: error.message || "Twitch takipçi verileri alınamadı." });
  }
}
