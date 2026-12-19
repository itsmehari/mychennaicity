import type { Metadata } from "next";
import { redirect } from "next/navigation";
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
import { CHENNAI_GEO_META } from "@/lib/seo/chennai-geo-meta";
import { buildJobsHubJsonLd } from "@/lib/seo/jobs-hub-jsonld";
import { fullSiteTitle } from "@/lib/seo/site-titles";
import { PageAdSlot } from "@/components/ads/page-ad-slot";
import { ChennaiJobsHubStage } from "@/components/jobs/chennai-jobs-hub-stage";
import { ChennaiJobsHubFaq } from "@/components/jobs/chennai-jobs-hub-faq";
import {
  buildChennaiJobsHubCards,
  countFresherJobs,
  countWalkInJobs,
  hubQueryIsFiltered,
} from "@/lib/jobs/chennai-jobs-hub-helpers";
import { loadActiveFeaturedEnglishSlugs } from "@/lib/jobs/featured-jobs";

const hubTitleSegment = "Jobs in Chennai";

const ALL_JOBS_LIMIT = 200;

type HubProps = {
  searchParams: Promise<{ area?: string; type?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const hubUrl = `${base}${CHENNAI_JOBS_HUB_PATH}`;
  let total = 0;
  try {
    total = await countOpenJobPostingsForChennaiHub();
  } catch {
    total = 0;
  }
  const hasLive = total > 0;
  const description = hasLive
    ? `${total} open jobs in Chennai. Find a role, or see people who are available. Apply only on the employer’s own page or form.`
    : "Jobs in Chennai: a community job notice board for local hiring, walk-ins, internships and office roles. Employers get one free post every 30 days — always read the ad and apply on the employer’s site.";

  return {
    title: hubTitleSegment,
    description,
    alternates: {
      canonical: hubUrl,
      types: {
        "application/rss+xml": `${hubUrl}/feed.xml`,
      },
    },
    openGraph: {
      title: fullSiteTitle(hubTitleSegment),
      description: hasLive
        ? `${total} open roles in Chennai — double-check every detail on the company’s site before you apply.`
        : "A Chennai-focused job board — confirm on the employer’s site before you apply.",
      url: hubUrl,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSiteTitle(hubTitleSegment),
      description: hasLive
        ? `${total} jobs in Chennai — confirm on the employer’s site before you apply.`
        : "Chennai job listings — confirm on the employer’s site.",
      images: ["/twitter-image"],
    },
    other: { ...CHENNAI_GEO_META },
  };
}

export const dynamic = "force-dynamic";

export default async function ChennaiJobsHubPage({ searchParams }: HubProps) {
  const params = await searchParams;
  if (hubQueryIsFiltered(params.area, params.type)) {
    const query = new URLSearchParams();
    if (params.area) query.set("area", params.area);
    if (params.type) query.set("type", params.type);
    redirect(`${CHENNAI_JOBS_OPENINGS_PATH}?${query.toString()}`);
  }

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

  const hubLd = buildJobsHubJsonLd(dbJobs);
  let featuredEnglishSlugs: Set<string> | undefined;
  try {
    featuredEnglishSlugs = await loadActiveFeaturedEnglishSlugs();
  } catch {
    featuredEnglishSlugs = undefined;
  }
  const hubCards = buildChennaiJobsHubCards(dbJobs, featuredEnglishSlugs);

  return (
    <div className={interiorMainClassName}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubLd) }}
      />
      <PageBreadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Jobs in Chennai" }]}
      />

      <ChennaiJobsHubStage
        cards={hubCards}
        totalJobs={total}
        fresherCount={countFresherJobs(hubCards)}
        walkInCount={countWalkInJobs(hubCards)}
        seekingCount={seekingTotal}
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

      <ChennaiJobsHubFaq />

      <PageAdSlot shape="rectangle" placement="jobs_hub_mid" className="mt-14" />

      <InteriorCrossNav />
    </div>
  );
}
