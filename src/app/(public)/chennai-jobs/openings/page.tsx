import type { Metadata } from "next";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import {
  countOpenJobPostingsForChennaiHub,
  listOpenJobPostingsForChennaiHub,
} from "@/domains/jobs";
import { countOpenJobSeekerPostsForChennaiHub } from "@/domains/job-seekers";
import { getSiteUrl } from "@/lib/env";
import {
  CHENNAI_JOBS_HUB_PATH,
  CHENNAI_JOBS_OPENINGS_PATH,
} from "@/lib/routes/chennai-jobs";
import { fullSiteTitle } from "@/lib/seo/site-titles";
import { PageAdSlot } from "@/components/ads/page-ad-slot";
import { ChennaiJobsHubTabs } from "@/components/jobs/chennai-jobs-hub-tabs";
import { FeaturedJobsRail } from "@/components/jobs/featured-jobs-rail";
import { ChennaiJobsHubListing } from "@/components/jobs/chennai-jobs-hub-listing";
import { ChennaiJobsDiscoveryGrid } from "@/components/jobs/chennai-jobs-discovery-grid";
import { ChennaiJobsSaferNote } from "@/components/jobs/chennai-jobs-safer-note";
import {
  ChennaiJobsHubEmployerCta,
  ChennaiJobsHubSafety,
} from "@/components/jobs/chennai-jobs-hub-sections";
import {
  buildChennaiJobsHubCards,
  countFresherJobs,
  countWalkInJobs,
  filtersFromHubQuery,
  hubQueryIsFiltered,
} from "@/lib/jobs/chennai-jobs-hub-helpers";
import { loadActiveFeaturedEnglishSlugs } from "@/lib/jobs/featured-jobs";

const titleSegment = "Open jobs in Chennai";
const ALL_JOBS_LIMIT = 200;

type Props = {
  searchParams: Promise<{ area?: string; type?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const base = getSiteUrl();
  const pageUrl = `${base}${CHENNAI_JOBS_OPENINGS_PATH}`;
  const filtered = hubQueryIsFiltered(params.area, params.type);
  let total = 0;
  try {
    total = await countOpenJobPostingsForChennaiHub();
  } catch {
    total = 0;
  }
  const description =
    total > 0
      ? `Search ${total} open jobs in Chennai by area, walk-in, office, and fresher roles. Apply only on the employer’s own page or form.`
      : "Search open jobs in Chennai. Walk-ins, office roles, and fresher openings appear here after a check.";

  return {
    title: titleSegment,
    description,
    robots: filtered ? { index: false, follow: true } : undefined,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: fullSiteTitle(titleSegment),
      description,
      url: pageUrl,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSiteTitle(titleSegment),
      description,
      images: ["/twitter-image"],
    },
  };
}

export const dynamic = "force-dynamic";

export default async function ChennaiJobsOpeningsPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialFilters = filtersFromHubQuery(params.area, params.type);
  let total = 0;
  let seekingTotal = 0;
  let dbJobs: Awaited<ReturnType<typeof listOpenJobPostingsForChennaiHub>> = [];

  try {
    total = await countOpenJobPostingsForChennaiHub();
    seekingTotal = await countOpenJobSeekerPostsForChennaiHub();
    dbJobs = await listOpenJobPostingsForChennaiHub(ALL_JOBS_LIMIT, 0);
  } catch {
    dbJobs = [];
    total = 0;
    seekingTotal = 0;
  }

  let featuredEnglishSlugs: Set<string> | undefined;
  try {
    featuredEnglishSlugs = await loadActiveFeaturedEnglishSlugs();
  } catch {
    featuredEnglishSlugs = undefined;
  }
  const hubCards = buildChennaiJobsHubCards(dbJobs, featuredEnglishSlugs);

  return (
    <div className={interiorMainClassName}>
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Jobs in Chennai", href: CHENNAI_JOBS_HUB_PATH },
          { label: "Open jobs" },
        ]}
      />

      <header className="mt-6 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-[#16161d] sm:text-4xl">
          Open jobs in Chennai
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5c5872] sm:text-base">
          {total > 0 ? `${total} roles are open.` : "No roles are open yet."}{" "}
          Search by area, walk-in, or fresher. You apply with the company, not with us.
        </p>
      </header>

      <ChennaiJobsHubTabs
        active="openings"
        openingsCount={total}
        seekingCount={seekingTotal}
      />

      <FeaturedJobsRail placement="jobs_hub" className="mt-8" />

      <ChennaiJobsHubListing
        cards={hubCards}
        totalOpen={total}
        fresherCount={countFresherJobs(hubCards)}
        walkInCount={countWalkInJobs(hubCards)}
        initialFilters={initialFilters}
      />

      {total > 0 ? (
        <ul className="sr-only" aria-label="All Chennai job listings">
          {hubCards.map((card) => (
            <li key={card.id}>
              <a href={card.href}>{card.title}</a>
            </li>
          ))}
        </ul>
      ) : null}

      <ChennaiJobsSaferNote />
      <ChennaiJobsDiscoveryGrid cards={hubCards} />
      <ChennaiJobsHubSafety />
      <ChennaiJobsHubEmployerCta />

      <PageAdSlot shape="rectangle" placement="jobs_hub_mid" className="mt-14" />

      <InteriorCrossNav />
    </div>
  );
}
