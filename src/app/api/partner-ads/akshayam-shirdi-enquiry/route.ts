import { NextRequest, NextResponse } from "next/server";
import { isLayoutBannerCurrent, layoutArtworkById } from "@/lib/partner-ads";
import { rateLimitConsume } from "@/lib/rate-limit";
import { buildAkshayamShirdiEnquiryWaUrl } from "@/lib/whatsapp-server";

export const dynamic = "force-dynamic";

const BANNER_IDS = ["akshayam-shirdi-16-17", "akshayam-shirdi-18-19"] as const;

const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
} as const;

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function sameOriginClick(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    if (new URL(origin).origin !== request.nextUrl.origin) return false;
  } catch {
    return false;
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  return true;
}

/** Crawlers only GET. This must never redirect to WhatsApp or include the number. */
export function GET(request: NextRequest) {
  return NextResponse.redirect(new URL("/contact", request.nextUrl.origin), {
    status: 302,
    headers: PRIVATE_HEADERS,
  });
}

/** Banner click. The WhatsApp address is returned only while the poster is still current. */
export async function POST(request: NextRequest) {
  if (!sameOriginClick(request)) {
    return NextResponse.json({ ok: false }, { status: 403, headers: PRIVATE_HEADERS });
  }

  const stillOpen = BANNER_IDS.some((id) => {
    const banner = layoutArtworkById(id);
    return Boolean(banner && isLayoutBannerCurrent(banner));
  });
  if (!stillOpen) {
    return NextResponse.json({ ok: false }, { status: 404, headers: PRIVATE_HEADERS });
  }

  const limit = rateLimitConsume(
    `akshayam-shirdi-enquiry-wa:${clientIp(request)}`,
    20,
    60 * 60 * 1000,
  );
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false },
      {
        status: 429,
        headers: {
          ...PRIVATE_HEADERS,
          "Retry-After": String(limit.retryAfterSec),
        },
      },
    );
  }

  const target = buildAkshayamShirdiEnquiryWaUrl();
  if (!target) {
    return NextResponse.json({ ok: false }, { status: 404, headers: PRIVATE_HEADERS });
  }

  return NextResponse.json(
    { ok: true, url: target },
    { status: 200, headers: PRIVATE_HEADERS },
  );
}
