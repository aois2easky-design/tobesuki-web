/**
 * TOBESUKI - Cloudflare Workers entry point
 * Static Assets + D1 API
 */

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  },
});

function cors(response) {
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return response;
}

function validDeviceId(value) {
  return typeof value === "string" && value.length >= 16 && value.length <= 128;
}

async function backupGet(request, env) {
  const url = new URL(request.url);
  const deviceId = url.searchParams.get("device");
  if (!validDeviceId(deviceId)) return cors(json({ error: "device パラメータが不正です" }, 400));

  try {
    const row = await env.DB
      .prepare("SELECT store_ids, updated_at FROM stamp_backups WHERE device_id = ?")
      .bind(deviceId)
      .first();

    if (!row) return cors(json({ storeIds: [], updatedAt: null, found: false }));

    let storeIds = [];
    try { storeIds = JSON.parse(row.store_ids); } catch { storeIds = []; }
    return cors(json({ storeIds: Array.isArray(storeIds) ? storeIds : [], updatedAt: row.updated_at, found: true }));
  } catch (error) {
    return cors(json({ error: "復元に失敗しました", detail: String(error) }, 500));
  }
}

async function backupPost(request, env) {
  let body;
  try { body = await request.json(); }
  catch { return cors(json({ error: "JSONの形式が不正です" }, 400)); }

  const { deviceId, storeIds } = body || {};
  if (!validDeviceId(deviceId)) return cors(json({ error: "deviceId が不正です" }, 400));
  if (!Array.isArray(storeIds)) return cors(json({ error: "storeIds は配列である必要があります" }, 400));
  if (storeIds.length > 1000) return cors(json({ error: "storeIds が多すぎます" }, 400));

  const normalized = storeIds.filter((id) => typeof id === "string").slice(0, 1000);

  try {
    await env.DB.prepare(`
      INSERT INTO stamp_backups (device_id, store_ids, updated_at)
      VALUES (?, ?, datetime('now'))
      ON CONFLICT(device_id) DO UPDATE SET
        store_ids = excluded.store_ids,
        updated_at = excluded.updated_at
    `).bind(deviceId, JSON.stringify(normalized)).run();

    return cors(json({ ok: true, count: normalized.length }));
  } catch (error) {
    return cors(json({ error: "バックアップの保存に失敗しました", detail: String(error) }, 500));
  }
}

const pilotEvents = new Set(["story_view", "next_stop_tap", "route_add", "visit_intent", "qr_read", "purchase_click"]);

function isStoreId(value) {
  if (typeof value !== "string" || !/^store-\d{3}$/.test(value)) return false;
  const number = Number(value.slice(6));
  return number >= 1 && number <= 125;
}

function pilotDay(now = new Date()) {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function smallJson(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 1024) {
      await reader.cancel();
      throw new Error("Body too large");
    }
    text += decoder.decode(value, {stream:true});
  }
  return JSON.parse(text + decoder.decode());
}

async function recordPilot(request, env, url) {
  if (request.method !== "POST") return json({error:"Method Not Allowed"}, 405);
  if (request.headers.get("Origin") !== url.origin) return json({error:"Origin not allowed"}, 403);
  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return json({error:"Expected JSON"}, 415);
  }
  let body;
  try {body = await smallJson(request)} catch {return json({error:"Invalid event body"}, 400)}
  const {event, storeId, nextStoreId} = body || {};
  const next = event === "next_stop_tap";
  if (!pilotEvents.has(event) || !isStoreId(storeId) ||
    (next ? !isStoreId(nextStoreId) || nextStoreId === storeId : nextStoreId !== undefined)) {
    return json({error:"Invalid event"}, 400);
  }
  await env.DB.prepare(`
    INSERT INTO pilot_event_daily (day, store_id, event, next_store_id, total)
    VALUES (?, ?, ?, ?, 1)
    ON CONFLICT(day, store_id, event, next_store_id) DO UPDATE SET total = total + 1
  `).bind(pilotDay(), storeId, event, nextStoreId || "").run();
  return new Response(null, {status:204});
}

function previousMonday() {
  const today = new Date(pilotDay() + "T00:00:00Z");
  const sinceMonday = (today.getUTCDay() + 6) % 7;
  today.setUTCDate(today.getUTCDate() - sinceMonday - 7);
  return today.toISOString().slice(0, 10);
}

async function pilotReport(request, env, url) {
  if (request.method !== "GET") return json({error:"Method Not Allowed"}, 405);
  const token = env.PILOT_REPORT_TOKEN;
  if (!token || token.length < 32) return json({error:"Report not configured"}, 503);
  const authorization = request.headers.get("Authorization");
  if (authorization !== "Bearer " + token) return json({error:"Unauthorized"}, 401);
  const storeId = url.searchParams.get("store");
  const start = url.searchParams.get("week") ?? previousMonday();
  const monday = new Date(start + "T00:00:00Z");
  if (!isStoreId(storeId) || !/^\d{4}-\d{2}-\d{2}$/.test(start) ||
    !Number.isFinite(+monday) || monday.toISOString().slice(0, 10) !== start || monday.getUTCDay() !== 1) {
    return json({error:"Use a valid store and week starting Monday (YYYY-MM-DD)"}, 400);
  }
  monday.setUTCDate(monday.getUTCDate() + 7);
  const end = monday.toISOString().slice(0, 10);
  const {results} = await env.DB.prepare(`
    SELECT event, next_store_id AS nextStoreId, SUM(total) AS total
    FROM pilot_event_daily
    WHERE store_id = ? AND day >= ? AND day < ?
    GROUP BY event, next_store_id
    ORDER BY event, next_store_id
  `).bind(storeId, start, end).all();
  const totals = Object.fromEntries([...pilotEvents].map(event => [event, 0]));
  for (const row of results) totals[row.event] += row.total;
  return json({
    storeId, start, endExclusive:end, timezone:"Asia/Tokyo", totals,
    nextStops:results.filter(row => row.event === "next_stop_tap").map(({nextStoreId,total}) => ({nextStoreId,total})),
    note:"行動回数。ユニーク人数・実訪問・購入成立を示す数値ではありません。"
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/pilot-events" || url.pathname === "/api/pilot-report") {
      if (!env.DB) return json({error:"Pilot database unavailable"}, 503);
      try {
        return url.pathname === "/api/pilot-events"
          ? await recordPilot(request, env, url)
          : await pilotReport(request, env, url);
      } catch {
        return json({error:"Pilot database unavailable"}, 503);
      }
    }

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return cors(new Response(null, { status: 204 }));
    }

    if (url.pathname === "/api/backup-stamps") {
      if (!env.DB) return cors(json({ error: "D1 binding DB が設定されていません" }, 500));
      if (request.method === "GET") return backupGet(request, env);
      if (request.method === "POST") return backupPost(request, env);
      return cors(json({ error: "Method Not Allowed" }, 405));
    }

    // /api/* is reserved for server-side routes. Existing application APIs can be
    // added here later without changing the static frontend deployment.
    if (url.pathname.startsWith("/api/")) {
      return cors(json({ error: "API route not implemented" }, 404));
    }

    // Everything else is served by Cloudflare Workers Static Assets.
    return env.ASSETS.fetch(request);
  },
};
