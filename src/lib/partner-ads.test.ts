import { describe, expect, it } from "vitest";
import {
  bannerClickSlug,
  hasDedicatedPartnerAdSlot,
  isPartnerAdHost,
  isPartnerArtwork,
  isPartnerPhotoAd,
  layoutBannerForView,
  layoutImageBanners,
  parseBannerClickSlug,
  partnerAdWithLine,
  partnerAds,
  partnerBannerFrame,
  partnerPlacementLabel,
  shouldShowSiteWideAd,
  withPartnerUtm,
} from "@/lib/partner-ads";

describe("withPartnerUtm", () => {
  it("bakes source, medium, campaign, and placement content", () => {
    const href = withPartnerUtm("https://mycovai.in/", "job_detail_square");
    const url = new URL(href);
    expect(url.searchParams.get("utm_source")).toBe("mychennaicity");
    expect(url.searchParams.get("utm_medium")).toBe("referral");
    expect(url.searchParams.get("utm_campaign")).toBe("partner_ad");
    expect(url.searchParams.get("utm_content")).toBe("job_detail_square");
  });
});

describe("partnerAds", () => {
  it("returns the same partners with placement-specific UTMs", () => {
    const ads = partnerAds("home_after_areas");
    expect(ads).toHaveLength(5);
    expect(ads.map((a) => a.id)).toEqual([
      "resumedoctor",
      "mycovai",
      "colourchemist",
      "bseri",
      "agsunwin",
    ]);
    expect(ads.some(isPartnerArtwork)).toBe(false);
    for (const ad of ads) {
      expect(ad.href).toContain("utm_content=home_after_areas");
      expect(ad.href).toContain("utm_source=mychennaicity");
    }
    for (const ad of ads) {
      expect(isPartnerPhotoAd(ad)).toBe(true);
      expect(ad.lines?.length).toBeGreaterThanOrEqual(3);
      const seen = new Set<string>();
      for (const line of ad.lines ?? []) {
        expect(line.support.length).toBeLessThanOrEqual(32);
        expect(line.offer.trim().split(/\s+/).length).toBeLessThanOrEqual(3);
        expect(line.photoCta.trim().split(/\s+/).length).toBeLessThanOrEqual(3);
        expect(line.body.length).toBeGreaterThan(line.support.length);
        seen.add(`${line.offer}|${line.support}`);
      }
      expect(seen.size).toBe(ad.lines?.length);
      expect(ad.offer).toBe(ad.lines?.[0]?.offer);
    }
  });

  it("wraps to the next marketing line for the same advertiser", () => {
    const ad = partnerAds("site_band").find((item) => item.id === "resumedoctor");
    if (!ad) throw new Error("missing resumedoctor");
    const second = partnerAdWithLine(ad, 1);
    const wrapped = partnerAdWithLine(ad, ad.lines!.length);
    expect(second.offer).toBe(ad.lines?.[1]?.offer);
    expect(second.offer).not.toBe(ad.offer);
    expect(wrapped.offer).toBe(ad.offer);
  });

  it("keeps the gradient banner when a record has no photo", () => {
    const ad = partnerAds("site_band").find((item) => item.id === "resumedoctor");
    if (!ad) throw new Error("missing resumedoctor");
    expect(
      isPartnerPhotoAd({
        ...ad,
        image: undefined,
      }),
    ).toBe(false);
  });
});

describe("layout image banners", () => {
  const duringOffer = new Date("2026-12-02T12:00:00+05:30");
  const lastDay = new Date("2026-12-04T23:30:00+05:30");
  const afterClose = new Date("2026-12-05T00:30:00+05:30");

  it("picks from the shared pool and stays put for one session and page", () => {
    const pool = layoutImageBanners(duringOffer);
    expect(pool.map((banner) => banner.id)).toEqual([
      "vacancychennai",
      "resumedoctor-work",
      "resumedoctor-doors",
      "myomr",
      "bseri-aimsp",
      "agsunwin-solar",
      "print-offer",
      "akshayam-shirdi-16-17",
      "akshayam-shirdi-18-19",
    ]);
    const first = layoutBannerForView("user-a", "/chennai-jobs", duringOffer);
    expect(layoutBannerForView("user-a", "/chennai-jobs", duringOffer).id).toBe(
      first.id,
    );
    expect(pool.some((banner) => banner.id === first.id)).toBe(true);
    const seen = new Set(
      Array.from({ length: 24 }, (_, index) =>
        layoutBannerForView(`user-${index}`, "/chennai-gold-rate", duringOffer).id,
      ),
    );
    expect(seen.size).toBeGreaterThan(1);
    expect(partnerBannerFrame(1024, 1024)).toBe("square");
    expect(partnerBannerFrame(819, 1024)).toBe("vertical");
    expect(partnerBannerFrame(791, 1024)).toBe("vertical");
    expect(partnerBannerFrame(1024, 576)).toBe("landscape");
    const printOffer = pool.find((banner) => banner.id === "print-offer");
    expect(printOffer?.url).toBe("https://mychennaicity.in/contact");
    expect(printOffer?.enquiryPath).toBe("/api/partner-ads/print-enquiry");
    expect(printOffer?.url ?? "").not.toMatch(/wa\.me|\d{10}/);
    for (const id of ["akshayam-shirdi-16-17", "akshayam-shirdi-18-19"]) {
      const shirdi = pool.find((banner) => banner.id === id);
      expect(shirdi?.showThrough).toBe("2026-12-04");
      expect(shirdi?.url).toBe("https://mychennaicity.in/contact");
      expect(shirdi?.enquiryPath).toBe("/api/partner-ads/akshayam-shirdi-enquiry");
      expect(shirdi?.width).toBeLessThan(shirdi?.height ?? 0);
      expect(`${shirdi?.url ?? ""} ${shirdi?.alt ?? ""}`).not.toMatch(/wa\.me|\d{10}/);
    }
    expect(
      layoutImageBanners(lastDay).some((banner) => banner.id === "akshayam-shirdi-16-17"),
    ).toBe(true);
    expect(
      layoutImageBanners(afterClose).some((banner) =>
        banner.id.startsWith("akshayam-shirdi"),
      ),
    ).toBe(false);
    expect(
      layoutBannerForView("user-a", "/chennai-jobs", afterClose).id.startsWith(
        "akshayam-shirdi",
      ),
    ).toBe(false);
    expect(parseBannerClickSlug("akshayam-shirdi-16-17--site_band")).toEqual({
      partnerId: "akshayam-shirdi-16-17",
      placement: "site_band",
    });
    expect(parseBannerClickSlug("myomr--site_band")).toEqual({
      partnerId: "myomr",
      placement: "site_band",
    });
  });
});

describe("banner click slugs", () => {
  it("keeps a known partner and a placement id", () => {
    const slug = bannerClickSlug("resumedoctor", "site_band");
    expect(parseBannerClickSlug(slug)).toEqual({
      partnerId: "resumedoctor",
      placement: "site_band",
    });
    expect(partnerPlacementLabel("site_band")).toBe("Site-wide band");
    expect(partnerPlacementLabel("custom_slot")).toBe("custom slot");
  });

  it("rejects unknown partners and unsafe placement ids", () => {
    expect(parseBannerClickSlug("not-a-partner--site_band")).toBeNull();
    expect(parseBannerClickSlug("resumedoctor--../admin")).toBeNull();
    expect(parseBannerClickSlug("resumedoctor")).toBeNull();
  });
});

describe("isPartnerAdHost", () => {
  it("matches partner hosts with or without www", () => {
    expect(isPartnerAdHost("www.resumedoctor.in")).toBe(true);
    expect(isPartnerAdHost("mycovai.in")).toBe(true);
    expect(isPartnerAdHost("colourchemist.co.in")).toBe(true);
    expect(isPartnerAdHost("bseri.net")).toBe(true);
    expect(isPartnerAdHost("www.bseriworld.com")).toBe(true);
    expect(isPartnerAdHost("agsunwinenergysolutions.com")).toBe(true);
    expect(isPartnerAdHost("www.vacancychennai.in")).toBe(true);
    expect(isPartnerAdHost("myomr.in")).toBe(true);
    expect(isPartnerAdHost("mychennaicity.in")).toBe(false);
  });
});

describe("shouldShowSiteWideAd", () => {
  it("hides on legal, auth, admin, and contact chrome", () => {
    expect(shouldShowSiteWideAd("/privacy")).toBe(false);
    expect(shouldShowSiteWideAd("/terms")).toBe(false);
    expect(shouldShowSiteWideAd("/cookies")).toBe(false);
    expect(shouldShowSiteWideAd("/admin")).toBe(false);
    expect(shouldShowSiteWideAd("/admin/articles")).toBe(false);
    expect(shouldShowSiteWideAd("/super-admin")).toBe(false);
    expect(shouldShowSiteWideAd("/super-admin/jobs")).toBe(false);
    expect(shouldShowSiteWideAd("/api/auth/signin")).toBe(false);
    expect(shouldShowSiteWideAd("/contact")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-local-events/submit")).toBe(false);
    expect(shouldShowSiteWideAd("/search")).toBe(false);
    expect(shouldShowSiteWideAd("/whatsapp-community/partners")).toBe(false);
    expect(shouldShowSiteWideAd("/business-profile/visu-iyer-kolathur")).toBe(
      false,
    );
    expect(shouldShowSiteWideAd("/business-profile/abk-liaison-llp")).toBe(
      false,
    );
    expect(
      shouldShowSiteWideAd("/whatsapp-group-spammers-chennai-tamilnadu"),
    ).toBe(false);
    expect(
      shouldShowSiteWideAd(
        "/whatsapp-group-spammers-chennai-tamilnadu/917010095990",
      ),
    ).toBe(false);
  });

  it("hides when the page already has an inline slot", () => {
    expect(hasDedicatedPartnerAdSlot("/")).toBe(true);
    expect(shouldShowSiteWideAd("/")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-jobs")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-jobs/example-role")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-local-news")).toBe(false);
    expect(
      shouldShowSiteWideAd("/chennai-local-news/some-civic-story"),
    ).toBe(false);
    expect(
      shouldShowSiteWideAd("/chennai-local-news/topic/chennai"),
    ).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-local-events")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-local-events/example-show")).toBe(
      false,
    );
    expect(shouldShowSiteWideAd("/directory")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-classifieds")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-classifieds/example-ad")).toBe(
      false,
    );
    expect(shouldShowSiteWideAd("/elections-2026")).toBe(false);
    expect(shouldShowSiteWideAd("/areas/adyar-thiruvanmiyur")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/chennai-tech-careers")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-plus-two")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-plus-two/groups/2502")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-plus-two-tamil")).toBe(false);
    expect(shouldShowSiteWideAd("/plus-two-textbooks-pdf")).toBe(false);
    expect(shouldShowSiteWideAd("/class-11-groups-chennai")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-council-of-ministers")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-council-of-ministers/ministers/n-anand")).toBe(false);
    expect(shouldShowSiteWideAd("/guides/tn-council-of-ministers-tamil")).toBe(false);
  });

  it("shows on public pages without a dedicated slot", () => {
    expect(shouldShowSiteWideAd("/directory/restaurant/example")).toBe(false);
    expect(shouldShowSiteWideAd("/chennai-gold-rate")).toBe(true);
    expect(shouldShowSiteWideAd("/guides/chennai-auto-fare")).toBe(true);
    expect(shouldShowSiteWideAd("/chennai-jobs/looking-for-work")).toBe(false);
    expect(shouldShowSiteWideAd("/areas")).toBe(true);
  });
});
