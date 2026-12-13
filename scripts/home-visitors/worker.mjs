const homePaths = new Set(["/", "/index.html", "/home_CN", "/home_CN/", "/home_CN/index.html"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago" });

async function visitorHash(value) {
  const bytes = new TextEncoder().encode(value.toLowerCase());
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function statistics(db, id, today) {
  const ago = days => new Date(Date.parse(today) - days * 86400000).toISOString().slice(0, 10);
  const statements = [];
  if (id) {
    statements.push(
      db.prepare("INSERT OR IGNORE INTO visitors (id, first_day) VALUES (?, ?)").bind(id, today),
      db.prepare("INSERT OR IGNORE INTO daily (day, id) VALUES (?, ?)").bind(today, id),
      db.prepare("DELETE FROM daily WHERE day < ?").bind(ago(59))
    );
  }

  // Returning visitors may occur on many days in a window. Count them once per window.
  const period = days => db.prepare(`
    SELECT COUNT(DISTINCT CASE WHEN day >= ?1 THEN id END) AS total,
           COUNT(DISTINCT CASE WHEN day < ?1 THEN id END) AS previous
    FROM daily WHERE day BETWEEN ?2 AND ?3`
  ).bind(ago(days - 1), ago(2 * days - 1), today);
  statements.push(
    period(7), period(30),
    db.prepare("SELECT day, COUNT(*) AS total FROM daily WHERE day BETWEEN ? AND ? GROUP BY day ORDER BY day")
      .bind(ago(29), today),
    db.prepare("SELECT month, first_day, total FROM months ORDER BY month")
  );
  const [week, month, days, months] = (await db.batch(statements)).slice(-4);
  return {
    today, since: months.results[0]?.first_day ?? null,
    periods: { 7: week.results[0], 30: month.results[0] },
    days: days.results,
    months: months.results.map(({ month, total }) => ({ month, total }))
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!origin || origin !== env.SITE_ORIGIN) return new Response(null, { status: 403 });
    if (new URL(request.url).pathname !== "/") return new Response(null, { status: 404 });

    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Cache-Control": "no-store",
      "Vary": "Origin"
    };
    const reject = status => new Response(null, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return reject(405);
    if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reject(415);
    if (Number(request.headers.get("Content-Length")) > 256) return reject(413);

    const visit = await request.json().catch(() => null);
    if (!homePaths.has(visit?.path)) return reject(400);
    const visitor = visit.visitor;
    if (visitor !== null && (typeof visitor !== "string" || !uuid.test(visitor))) return reject(400);

    const agent = request.headers.get("User-Agent") || "";
    const bot = !agent || /bot|spider|crawl|slurp|headless|lighthouse|preview|facebookexternalhit/i.test(agent);
    // No storage or a known crawler means read-only. Never use IP or device fingerprints.
    const id = visitor && !bot ? await visitorHash(visitor) : null;
    const data = await statistics(env.DB, id, calendar.format(new Date()));
    return Response.json(data, { headers });
  }
};
