import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { guideDownloadLeads } from "@/db/schema/tables";
import { getDb } from "@/db/client";
import {
  BUTTER_PDF_ASSET,
  BUTTER_PDF_FILENAME,
} from "@/content/guides/homemade-butter-chennai";
import { parseGuideDownloadContact } from "@/lib/guide-downloads";
import { rateLimitConsume } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const NO_STORE = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

const PDF_PATH = path.join(
  process.cwd(),
  "private",
  "downloads",
  BUTTER_PDF_FILENAME,
);

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  const limit = rateLimitConsume(
    `butter-pdf:${clientIp(request)}`,
    8,
    60 * 60 * 1000,
  );
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many downloads from this connection. Try again later." },
      {
        status: 429,
        headers: { ...NO_STORE, "Retry-After": String(limit.retryAfterSec) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Send an email or a mobile number." },
      { status: 400, headers: NO_STORE },
    );
  }

  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  if (typeof record.company === "string" && record.company.trim()) {
    return NextResponse.json({ error: "Could not save that." }, { status: 400, headers: NO_STORE });
  }
  if (record.asset !== BUTTER_PDF_ASSET) {
    return NextResponse.json({ error: "Unknown file." }, { status: 404, headers: NO_STORE });
  }

  const contact = parseGuideDownloadContact(record.email, record.phone);
  if (!contact) {
    return NextResponse.json(
      { error: "Enter a valid email or a 10-digit Indian mobile." },
      { status: 400, headers: NO_STORE },
    );
  }

  const locale = record.locale === "ta" ? "ta" : "en";

  try {
    await getDb().insert(guideDownloadLeads).values({
      assetSlug: BUTTER_PDF_ASSET,
      email: contact.email,
      phoneE164: contact.phoneE164,
      locale,
    });
  } catch (err) {
    console.error("[butter-pdf] lead insert failed", err instanceof Error ? err.message : "error");
    return NextResponse.json(
      { error: "Could not save the download. Try again in a minute." },
      { status: 503, headers: NO_STORE },
    );
  }

  let pdf: Buffer;
  try {
    pdf = await readFile(PDF_PATH);
  } catch (err) {
    console.error("[butter-pdf] file missing", err instanceof Error ? err.message : "error");
    return NextResponse.json(
      { error: "The PDF is not on this server yet." },
      { status: 503, headers: NO_STORE },
    );
  }

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      ...NO_STORE,
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${BUTTER_PDF_FILENAME}"`,
      "Content-Length": String(pdf.length),
    },
  });
}
