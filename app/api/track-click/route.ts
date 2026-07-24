import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { query } from "@/lib/db";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const ClickSchema = z.object({
  linkName: z.enum(["GitHub", "LinkedIn", "WhatsApp"]),
  url: z.string().url(),
});

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = rateLimit(`click:${ip}`, { limit: 20, windowMs: 10 * 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = ClickSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  const { linkName, url } = parsed.data;

  try {
    await query(`INSERT INTO link_clicks (link_name, url) VALUES ($1, $2)`, [
      linkName,
      url,
    ]);
  } catch (err) {
    console.error("Failed to log link click:", err);
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CONTACT_NOTIFY_EMAIL;

  // Fire-and-forget-ish: still await so serverless doesn't kill it early,
  // but don't fail the click for the visitor if email sending has an issue.
  if (resendApiKey && notifyEmail) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio Site <onboarding@resend.dev>",
        to: notifyEmail,
        subject: `Someone clicked your ${linkName} link`,
        text: `A visitor just clicked your ${linkName} link (${url}) on your site.`,
      });
    } catch (err) {
      console.error("Failed to send click notification email:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
