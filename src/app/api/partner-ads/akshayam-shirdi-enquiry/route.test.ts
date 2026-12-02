import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "./route";

const LINE = "919944531961";

function sitePost(ip: string) {
  return new NextRequest(
    "https://mychennaicity.in/api/partner-ads/akshayam-shirdi-enquiry",
    {
      method: "POST",
      headers: {
        origin: "https://mychennaicity.in",
        "sec-fetch-site": "same-origin",
        "x-forwarded-for": ip,
      },
    },
  );
}

describe("Akshayam Shirdi WhatsApp enquiry", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("GET never returns a WhatsApp address", async () => {
    const res = GET(
      new NextRequest(
        "https://mychennaicity.in/api/partner-ads/akshayam-shirdi-enquiry",
      ),
    );
    const location = res.headers.get("location") ?? "";
    const body = await res.text();
    expect(location).toBe("https://mychennaicity.in/contact");
    expect(`${location}\n${body}`).not.toMatch(/wa\.me|api\.whatsapp|9944531961/);
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
    expect(res.headers.get("x-robots-tag")).toContain("nofollow");
  });

  it("POST from another site does not return a WhatsApp address", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-02T12:00:00+05:30"));
    const res = await POST(
      new NextRequest(
        "https://mychennaicity.in/api/partner-ads/akshayam-shirdi-enquiry",
        {
          method: "POST",
          headers: {
            origin: "https://example.com",
            "x-forwarded-for": "203.0.113.40",
          },
        },
      ),
    );
    expect(res.status).toBe(403);
    expect(await res.text()).not.toMatch(/wa\.me|9944531961/);
  });

  it("POST from the site returns an enquiry to the printed booking line", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-04T23:30:00+05:30"));
    const res = await POST(sitePost("203.0.113.41"));
    expect(res.status).toBe(200);
    const json = (await res.json()) as { url: string };
    const parsed = new URL(json.url);
    expect(parsed.origin).toBe("https://wa.me");
    expect(parsed.pathname).toBe(`/${LINE}`);
    expect(parsed.searchParams.get("text")).toMatch(/enquiry/i);
    expect(parsed.searchParams.get("text")).toMatch(/Shirdi/i);
    expect(parsed.search).not.toMatch(/utm_/);
    expect(res.headers.get("referrer-policy")).toBe("no-referrer");
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
  });

  it("POST after the price-lock date does not return WhatsApp", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-05T00:30:00+05:30"));
    const res = await POST(sitePost("203.0.113.42"));
    expect(res.status).toBe(404);
    expect(await res.text()).not.toMatch(/wa\.me|9944531961/);
  });
});
