import type { Metadata } from "next";
import { JobPostingPlansPage } from "@/components/jobs/job-posting-plans-page";
import {
  JOB_POSTING_PLANS_DESCRIPTION_TA,
  JOB_POSTING_PLANS_PATH,
  JOB_POSTING_PLANS_TA_PATH,
  JOB_POSTING_PLANS_TITLE_TA,
} from "@/content/jobs/job-posting-plans";
import { getSiteUrl } from "@/lib/env";
import { CHENNAI_GEO_META } from "@/lib/seo/chennai-geo-meta";
import { fullSiteTitle } from "@/lib/seo/site-titles";

const url = `${getSiteUrl()}${JOB_POSTING_PLANS_TA_PATH}`;

export const metadata: Metadata = {
  title: JOB_POSTING_PLANS_TITLE_TA,
  description: JOB_POSTING_PLANS_DESCRIPTION_TA,
  alternates: {
    canonical: url,
    languages: {
      "en-IN": `${getSiteUrl()}${JOB_POSTING_PLANS_PATH}`,
      "ta-IN": url,
      "x-default": `${getSiteUrl()}${JOB_POSTING_PLANS_PATH}`,
    },
  },
  openGraph: {
    title: fullSiteTitle(JOB_POSTING_PLANS_TITLE_TA),
    description: JOB_POSTING_PLANS_DESCRIPTION_TA,
    url,
    locale: "ta_IN",
  },
  other: { ...CHENNAI_GEO_META },
};

export default function Page() {
  return <JobPostingPlansPage locale="ta" />;
}
