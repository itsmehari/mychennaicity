import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentEngagementScope } from "@/components/analytics/content-engagement-scope";
import { StayListingDetail } from "@/components/stays/stay-listing-detail";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import { getOpenStayListingBySlug } from "@/domains/stays";
import { getSiteUrl } from "@/lib/env";
import {
  STAY_KIND_LABEL,
  stayDetailPath,
  stayHubPath,
  type StayKind,
} from "@/lib/routes/chennai-stays";
import { buildStayBreadcrumbJsonLd, buildStayListingJsonLd, stayCoverAbsoluteUrl } from "@/lib/seo/stay-jsonld";
import { buildClippedTitleSegment, fullSiteTitle } from "@/lib/seo/site-titles";

type Props = { params: Promise<{ slug: string }> };

export async function stayDetailMetadata(kind: StayKind, params: Props["params"]): Promise<Metadata> {
  const { slug } = await params;
  let listing: Awaited<ReturnType<typeof getOpenStayListingBySlug>> = null;
  try {
    listing = await getOpenStayListingBySlug(slug);
  } catch {
    return { title: { absolute: fullSiteTitle("Listing not found") } };
  }
  if (!listing || listing.kind !== kind) {
    return { title: { absolute: fullSiteTitle("Listing not found") } };
  }
  const base = getSiteUrl();
  const path = stayDetailPath(kind, slug);
  const titleSegment = buildClippedTitleSegment(
    listing.title,
    ` · ${STAY_KIND_LABEL[kind]} in Chennai`,
  );
  const description = listing.summary;
  const ogImage = stayCoverAbsoluteUrl(listing.imageUrls);
  return {
    title: titleSegment,
    description,
    alternates: { canonical: `${base}${path}` },
    openGraph: {
      title: fullSiteTitle(titleSegment),
      description,
      url: `${base}${path}`,
      type: "article",
      images: ogImage ? [{ url: ogImage }] : [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSiteTitle(titleSegment),
      description,
      images: ogImage ? [ogImage] : ["/twitter-image"],
    },
  };
}

export async function StayDetailRoute({ kind, params }: { kind: StayKind; params: Props["params"] }) {
  const { slug } = await params;
  const listing = await getOpenStayListingBySlug(slug);
  if (!listing || listing.kind !== kind) notFound();
  const hubPath = stayHubPath(kind);
  const hubLabel = `${STAY_KIND_LABEL[kind]} in Chennai`;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStayListingJsonLd(listing)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildStayBreadcrumbJsonLd(listing, hubLabel, hubPath)),
        }}
      />
      <div className={interiorMainClassName}>
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Places to stay", href: "/chennai-stays" },
            { label: hubLabel, href: hubPath },
            { label: listing.title },
          ]}
        />
        <div className="mt-8">
          <ContentEngagementScope kind="stay" slug={listing.slug}>
            <StayListingDetail listing={listing} />
          </ContentEngagementScope>
        </div>
        <InteriorCrossNav />
      </div>
    </>
  );
}
