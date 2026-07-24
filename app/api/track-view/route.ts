import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = rateLimit(`view:${ip}`, { limit: 30, windowMs: 10 * 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let path = "/";
  try {
    const body = await req.json();
    if (typeof body?.path === "string") path = body.path.slice(0, 500);
  } catch {
    // no body provided, default path is fine
  }

  try {
    await query(`INSERT INTO page_views (path) VALUES ($1)`, [path]);
  } catch (err) {
    console.error("Failed to log page view:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// Simple GET so you can eyeball total view count (protect with your admin token).
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const expected = process.env.ADMIN_API_TOKEN;
  if (!expected || auth !== `Bearer ${expected}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const rows = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM page_views`
  );
  return NextResponse.json({ totalViews: Number(rows[0]?.count ?? 0) });
}
