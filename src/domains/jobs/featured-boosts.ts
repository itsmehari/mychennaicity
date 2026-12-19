import { and, desc, eq, isNull } from "drizzle-orm";
import {
  featuredBoostUntilDate,
  isFeaturedJobCampaignActive,
  istCalendarDate,
  type FeaturedJobCampaign,
} from "@/content/jobs/featured-job-campaigns";
import {
  JOB_POSTING_BOOST_DAYS,
  JOB_POSTING_BOOST_FEE_INR,
} from "@/content/jobs/job-posting-plans";
import { getDb } from "@/db/client";
import {
  employers,
  jobBoostFollowUps,
  jobFeaturedBoosts,
  jobPostings,
} from "@/db/schema/tables";
import { chennaiZones } from "@/lib/chennai-zones";
import { jobEnglishSlug } from "@/lib/jobs/job-language";

export type JobFeaturedBoostRow = {
  id: string;
  jobPostingId: string;
  englishSlug: string;
  fromDate: string;
  untilDate: string;
  areaHubSlugs: string[];
  contextEn: string;
  contextTa: string;
  feeInr: number;
  endedAt: Date | null;
  createdAt: Date;
};

const ZONE_SLUGS = new Set(chennaiZones.map((zone) => zone.slug));

export function paidBoostToCampaign(row: JobFeaturedBoostRow): FeaturedJobCampaign {
  return {
    id: `paid-boost-${row.id}`,
    englishSlug: row.englishSlug,
    from: row.fromDate,
    until: row.untilDate,
    areaHubSlugs: row.areaHubSlugs,
    contextEn: row.contextEn,
    contextTa: row.contextTa,
  };
}

export function isPaidBoostRowActive(
  row: Pick<JobFeaturedBoostRow, "untilDate" | "fromDate" | "endedAt">,
  now: Date = new Date(),
): boolean {
  if (row.endedAt) return false;
  return isFeaturedJobCampaignActive(row.untilDate, now, row.fromDate);
}

export function parseAreaHubSlugs(raw: FormDataEntryValue[]): string[] {
  const slugs = raw
    .map((value) => String(value).trim())
    .filter((slug) => ZONE_SLUGS.has(slug));
  return [...new Set(slugs)];
}

export function defaultBoostContext(input: {
  title: string;
  employerName: string;
  locationLabel: string | null;
}): { contextEn: string; contextTa: string } {
  const place = input.locationLabel?.trim() || "Chennai";
  const line = `${input.title} — ${input.employerName}, ${place}.`;
  return { contextEn: line, contextTa: line };
}

function asBoostRow(row: typeof jobFeaturedBoosts.$inferSelect): JobFeaturedBoostRow {
  return {
    id: row.id,
    jobPostingId: row.jobPostingId,
    englishSlug: row.englishSlug,
    fromDate: row.fromDate,
    untilDate: row.untilDate,
    areaHubSlugs: Array.isArray(row.areaHubSlugs) ? row.areaHubSlugs : [],
    contextEn: row.contextEn,
    contextTa: row.contextTa,
    feeInr: row.feeInr,
    endedAt: row.endedAt,
    createdAt: row.createdAt,
  };
}

export async function listActivePaidFeaturedCampaigns(
  now: Date = new Date(),
): Promise<FeaturedJobCampaign[]> {
  const db = getDb();
  const rows = await db
    .select()
    .from(jobFeaturedBoosts)
    .where(isNull(jobFeaturedBoosts.endedAt))
    .orderBy(desc(jobFeaturedBoosts.createdAt));
  return rows
    .map(asBoostRow)
    .filter((row) => isPaidBoostRowActive(row, now))
    .map(paidBoostToCampaign);
}

export async function getActivePaidBoostForJob(
  jobPostingId: string,
  now: Date = new Date(),
): Promise<JobFeaturedBoostRow | null> {
  const db = getDb();
  const rows = await db
    .select()
    .from(jobFeaturedBoosts)
    .where(
      and(
        eq(jobFeaturedBoosts.jobPostingId, jobPostingId),
        isNull(jobFeaturedBoosts.endedAt),
      ),
    )
    .orderBy(desc(jobFeaturedBoosts.createdAt));
  const active = rows.map(asBoostRow).find((row) => isPaidBoostRowActive(row, now));
  return active ?? null;
}

export async function getBoostFollowUpSentAt(
  jobPostingId: string,
): Promise<Date | null> {
  const db = getDb();
  const [row] = await db
    .select({ sentAt: jobBoostFollowUps.sentAt })
    .from(jobBoostFollowUps)
    .where(eq(jobBoostFollowUps.jobPostingId, jobPostingId))
    .limit(1);
  return row?.sentAt ?? null;
}

export async function startPaidFeaturedBoost(input: {
  jobPostingId: string;
  areaHubSlugs: string[];
  contextEn: string;
  contextTa: string;
  now?: Date;
}): Promise<JobFeaturedBoostRow> {
  const now = input.now ?? new Date();
  const db = getDb();
  const [job] = await db
    .select({
      id: jobPostings.id,
      slug: jobPostings.slug,
      status: jobPostings.status,
      title: jobPostings.title,
      locationLabel: jobPostings.locationLabel,
      employerName: employers.name,
    })
    .from(jobPostings)
    .innerJoin(employers, eq(jobPostings.employerId, employers.id))
    .where(eq(jobPostings.id, input.jobPostingId))
    .limit(1);
  if (!job) throw new Error("That job is no longer in the list.");
  if (job.status !== "open") {
    throw new Error("Publish the job before starting a paid boost.");
  }
  const existing = await getActivePaidBoostForJob(job.id, now);
  if (existing) {
    throw new Error("This job already has a live paid boost.");
  }
  const fromDate = istCalendarDate(now);
  const untilDate = featuredBoostUntilDate(fromDate, JOB_POSTING_BOOST_DAYS);
  const fallback = defaultBoostContext({
    title: job.title,
    employerName: job.employerName,
    locationLabel: job.locationLabel,
  });
  const contextEn = input.contextEn.trim() || fallback.contextEn;
  const contextTa = input.contextTa.trim() || fallback.contextTa;
  const [inserted] = await db
    .insert(jobFeaturedBoosts)
    .values({
      jobPostingId: job.id,
      englishSlug: jobEnglishSlug(job.slug),
      fromDate,
      untilDate,
      areaHubSlugs: input.areaHubSlugs,
      contextEn,
      contextTa,
      feeInr: JOB_POSTING_BOOST_FEE_INR,
      updatedAt: now,
    })
    .returning();
  if (!inserted) throw new Error("Could not start the boost.");
  return asBoostRow(inserted);
}

export async function endPaidFeaturedBoost(boostId: string): Promise<string> {
  const db = getDb();
  const now = new Date();
  const [row] = await db
    .update(jobFeaturedBoosts)
    .set({ endedAt: now, updatedAt: now })
    .where(and(eq(jobFeaturedBoosts.id, boostId), isNull(jobFeaturedBoosts.endedAt)))
    .returning({
      id: jobFeaturedBoosts.id,
      jobPostingId: jobFeaturedBoosts.jobPostingId,
    });
  if (!row) throw new Error("That boost is already ended.");
  return row.jobPostingId;
}

export async function markBoostFollowUpSent(jobPostingId: string): Promise<void> {
  const db = getDb();
  const now = new Date();
  await db
    .insert(jobBoostFollowUps)
    .values({ jobPostingId, sentAt: now })
    .onConflictDoUpdate({
      target: jobBoostFollowUps.jobPostingId,
      set: { sentAt: now },
    });
}

export async function clearBoostFollowUpSent(jobPostingId: string): Promise<void> {
  const db = getDb();
  await db
    .delete(jobBoostFollowUps)
    .where(eq(jobBoostFollowUps.jobPostingId, jobPostingId));
}
