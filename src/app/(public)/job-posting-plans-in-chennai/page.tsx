import type { Metadata } from "next";
import { JobPostingPlansPage } from "@/components/jobs/job-posting-plans-page";
import {
  JOB_POSTING_PLANS_DESCRIPTION,
  JOB_POSTING_PLANS_PATH,
  JOB_POSTING_PLANS_TA_PATH,
  JOB_POSTING_PLANS_TITLE,
} from "@/content/jobs/job-posting-plans";
import { getSiteUrl } from "@/lib/env";
import { CHENNAI_GEO_META } from "@/lib/seo/chennai-geo-meta";
import { fullSiteTitle } from "@/lib/seo/site-titles";

const url = `${getSiteUrl()}${JOB_POSTING_PLANS_PATH}`;

export const metadata: Metadata = {
  title: JOB_POSTING_PLANS_TITLE,
  description: JOB_POSTING_PLANS_DESCRIPTION,
  alternates: {
    canonical: url,
    languages: {
      "en-IN": url,
      "ta-IN": `${getSiteUrl()}${JOB_POSTING_PLANS_TA_PATH}`,
      "x-default": url,
    },
  },
  openGraph: {
    title: fullSiteTitle(JOB_POSTING_PLANS_TITLE),
    description: JOB_POSTING_PLANS_DESCRIPTION,
    url,
    locale: "en_IN",
  },
  other: { ...CHENNAI_GEO_META },
};

export default function Page() {
  return <JobPostingPlansPage locale="en" />;
}
