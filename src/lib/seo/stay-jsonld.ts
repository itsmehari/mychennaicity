import type { StayListingRow } from "@/domains/stays";
import { getSiteUrl } from "@/lib/env";
import { classifiedCoverAbsoluteUrl, classifiedImageUrls } from "@/lib/classifieds/images";
import { stayDetailPath, type StayKind } from "@/lib/routes/chennai-stays";
import { parseStayLabels, parseStayRates } from "@/lib/stays/rates";

function locality(listing: StayListingRow): string {
  const label = listing.locationLabel?.trim();
  if (!label) return "Chennai";
  return label.split(",")[0]?.trim() || "Chennai";
}

export function buildStayListingJsonLd(listing: StayListingRow) {
  const base = getSiteUrl();
  const kind = listing.kind as StayKind;
  const url = `${base}${stayDetailPath(kind, listing.slug)}`;
  const images = classifiedImageUrls(listing.imageUrls).map((src) =>
    src.startsWith("/") ? `${base}${src}` : src,
  );
  const rates = parseStayRates(listing.rates);
  const facilities = parseStayLabels(listing.facilities);
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: listing.title,
    description: listing.summary,
    url,
    image: images.length > 0 ? images : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: locality(listing),
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    amenityFeature: facilities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    makesOffer: rates.map((rate) => ({
      "@type": "Offer",
      name: rate.label,
      price: String(rate.amountInr),
      priceCurrency: "INR",
      unitText: rate.period === "night" ? "night" : "month",
    })),
  };
}

export function buildStayBreadcrumbJsonLd(listing: StayListingRow, hubLabel: string, hubPath: string) {
  const base = getSiteUrl();
  const kind = listing.kind as StayKind;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      { "@type": "ListItem", position: 2, name: hubLabel, item: `${base}${hubPath}` },
      {
        "@type": "ListItem",
        position: 3,
        name: listing.title,
        item: `${base}${stayDetailPath(kind, listing.slug)}`,
      },
    ],
  };
}

export function stayCoverAbsoluteUrl(imageUrls: string[] | null | undefined): string | null {
  return classifiedCoverAbsoluteUrl(imageUrls);
}
