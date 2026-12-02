import type { Metadata } from "next";
import { StayHub, stayAudienceParam } from "@/components/stays/stay-hub";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import { listOpenStayListings } from "@/domains/stays";
import { getSiteUrl } from "@/lib/env";
import {
  STAY_KIND_LABEL,
  stayHubPath,
  type StayKind,
} from "@/lib/routes/chennai-stays";
import { fullSiteTitle } from "@/lib/seo/site-titles";

type Search = { audience?: string };

export async function stayHubMetadata(kind: StayKind | null): Promise<Metadata> {
  const base = getSiteUrl();
  const path = stayHubPath(kind);
  const place =
    kind === "pg" ? "PG" : kind === "hostel" ? "hostel" : kind === "homestay" ? "homestay" : "stay";
  const title = kind
    ? `${STAY_KIND_LABEL[kind]} in Chennai`
    : "PG, hostels, and homestays in Chennai";
  const description = kind
    ? `Owner-listed ${place} stays in Chennai. Rent and facilities are what the owner sent. List yours free on mychennaicity.in.`
    : "Owner-listed PGs, hostels, and homestays in Chennai. Rent and facilities are what the owner sent. List yours free on mychennaicity.in.";
  return {
    title,
    description,
    alternates: { canonical: `${base}${path}` },
    openGraph: {
      title: fullSiteTitle(title),
      description,
      url: `${base}${path}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

export async function StayHubRoute({
  kind,
  searchParams,
}: {
  kind: StayKind | null;
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const audience = stayAudienceParam(sp.audience);
  let listings: Awaited<ReturnType<typeof listOpenStayListings>> = [];
  try {
    listings = await listOpenStayListings(kind);
  } catch {
    listings = [];
  }
  const crumb = kind ? `${STAY_KIND_LABEL[kind]} in Chennai` : "Places to stay";
  return (
    <div className={interiorMainClassName}>
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          ...(kind
            ? [
                { label: "Places to stay", href: "/chennai-stays" },
                { label: crumb },
              ]
            : [{ label: crumb }]),
        ]}
      />
      <div className="mt-8">
        <StayHub kind={kind} audience={audience} listings={listings} />
      </div>
      <InteriorCrossNav />
    </div>
  );
}
