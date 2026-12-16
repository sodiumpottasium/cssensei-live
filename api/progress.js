import crypto from "crypto";

const hashPin = (pin) =>
  crypto.createHash("sha256").update(String(pin)).digest("hex");

async function redisCommand(url, token, args) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(args)
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error || `Redis HTTP ${res.status}`);
  }
  return data.result;
}

export default async function handler(req, res) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return res.status(500).json({ error: "Cloud database not connected yet." });
  }

  const rawUser = req.method === "GET" ? req.query?.username : req.body?.username;
  const rawPin = req.method === "GET" ? req.query?.pin : req.body?.pin;
  const username = String(rawUser || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  const pin = String(rawPin || "").trim();

  if (username.length < 2 || pin.length < 4) {
    return res.status(400).json({ error: "Invalid username or PIN." });
  }

  const key = `csensei:user:${username}`;
  const pinHash = hashPin(pin);

  try {
    const existingRaw = await redisCommand(url, token, ["GET", key]);
    const existing = existingRaw ? JSON.parse(existingRaw) : null;

    if (req.method === "GET") {
      if (!existing) return res.status(200).json({ progress: null });
      if (existing.pinHash !== pinHash) {
        return res.status(401).json({ error: "Incorrect PIN for this username." });
      }
      return res.status(200).json({ progress: existing.progress });
    }

    if (req.method === "POST") {
      if (existing && existing.pinHash !== pinHash) {
        return res.status(401).json({ error: "Incorrect PIN for this username." });
      }
      const progress = req.body?.progress || {};
      await redisCommand(url, token, [
        "SET",
        key,
        JSON.stringify({ pinHash, progress, updatedAt: Date.now() })
      ]);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("Progress sync error:", err);
    return res.status(500).json({ error: "Failed to sync progress." });
  }
}