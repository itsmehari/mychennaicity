import type { StayListingRow } from "@/domains/stays";
import { StayListingExperience } from "@/components/stays/stay-listing-experience";
import { classifiedImageUrls } from "@/lib/classifieds/images";
import { compulsivePath } from "@/content/compulsive/index";
import { STAY_KIND_LABEL, stayHubPath, type StayKind } from "@/lib/routes/chennai-stays";
import {
  groupStayFacilities,
  stayAreaEmbedUrl,
  stayAreaMapsUrl,
  stayHighlightBadges,
  stayPhotoAlt,
} from "@/lib/stays/present";
import { parseStayLabels, parseStayRates } from "@/lib/stays/rates";

function paragraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function StayListingDetail({ listing }: { listing: StayListingRow }) {
  const kind = listing.kind as StayKind;
  const photos = classifiedImageUrls(listing.imageUrls).map((src, index) => ({
    src,
    alt: stayPhotoAlt(listing.title, src, index),
  }));
  const facilities = parseStayLabels(listing.facilities);
  const nearby = parseStayLabels(listing.nearby);

  return (
    <StayListingExperience
      slug={listing.slug}
      title={listing.title}
      kindLabel={STAY_KIND_LABEL[kind]}
      summary={listing.summary}
      paragraphs={paragraphs(listing.body)}
      highlights={stayHighlightBadges(listing.audience, facilities)}
      photos={photos}
      rates={parseStayRates(listing.rates)}
      facilityGroups={groupStayFacilities(facilities)}
      nearby={nearby}
      locationLabel={listing.locationLabel}
      mapsUrl={stayAreaMapsUrl(listing.locationLabel)}
      mapEmbedUrl={stayAreaEmbedUrl(listing.locationLabel)}
      gated={listing.contactPhoneGated}
      hubPath={stayHubPath(kind)}
      redFlagsHref={kind === "homestay" ? null : compulsivePath("pg-red-flags")}
    />
  );
}
