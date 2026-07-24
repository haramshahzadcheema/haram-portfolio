import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db";

const ProjectSchema = z.object({
  imgId: z.string().min(1),
  imageUrl: z.string().url().optional().nullable(),
  href: z.string().url(),
  name: z.string().min(1),
  tagline: z.string().min(1),
  paragraphs: z.array(z.string()).min(1),
  stack: z.array(z.string()).min(1),
});

export async function GET() {
  const rows = await query(
    `SELECT id, img_id AS "imgId", image_url AS "imageUrl", href, name, tagline,
            paragraphs, stack, sort_order AS "sortOrder"
     FROM projects
     ORDER BY sort_order ASC, id ASC`
  );
  return NextResponse.json({ projects: rows });
}

// Protected: requires the ADMIN_API_TOKEN as a Bearer token.
// This lets you (and only you) add projects, e.g. from a small admin form or curl.
export async function POST(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const expected = process.env.ADMIN_API_TOKEN;
  if (!expected || auth !== `Bearer ${expected}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = ProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid project payload.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const p = parsed.data;

  const rows = await query(
    `INSERT INTO projects (img_id, image_url, href, name, tagline, paragraphs, stack, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7,
       COALESCE((SELECT MAX(sort_order) + 1 FROM projects), 0))
     RETURNING id`,
    [p.imgId, p.imageUrl ?? null, p.href, p.name, p.tagline, p.paragraphs, p.stack]
  );

  return NextResponse.json({ ok: true, id: rows[0].id }, { status: 201 });
}
