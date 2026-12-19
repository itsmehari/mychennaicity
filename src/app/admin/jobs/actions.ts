"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { withDeskFlag } from "@/lib/super-admin/desk-return";
import { and, eq, ne } from "drizzle-orm";
import { getDb } from "@/db/client";
import { cities, employers, jobPhoneReveals, jobPostings, jobSeekerPhoneReveals } from "@/db/schema/tables";
import { closeStaleOpenJobPostings } from "@/domains/jobs/admin";
import {
  clearBoostFollowUpSent,
  endPaidFeaturedBoost,
  markBoostFollowUpSent,
  parseAreaHubSlugs,
  startPaidFeaturedBoost,
} from "@/domains/jobs/featured-boosts";
import { CHENNAI_CITY_SLUG } from "@/domains/jobs/queries";
import { notifyJobIndexing, notifyJobIndexingBatch } from "@/lib/jobs/google-indexing";
import { revalidateListingsSurfaces } from "@/lib/revalidate-listings-surfaces";
import { requireSuperAdmin } from "@/lib/super-admin/require";

type JobStatus = "draft" | "open" | "closed";

function slugify(input: string): string {
  const slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "job";
}

function parseStatus(raw: string): JobStatus | null {
  if (raw === "draft" || raw === "open" || raw === "closed") return raw;
  return null;
}

function parseOptionalInt(raw: FormDataEntryValue | null): number | null {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  const n = Number.parseInt(s, 10);
  return Number.isFinite(n) ? n : null;
}

function parseOptionalDate(raw: FormDataEntryValue | null): Date | null {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

async function chennaiCityId(): Promise<string> {
  const db = getDb();
  const [row] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, CHENNAI_CITY_SLUG))
    .limit(1);
  if (!row) throw new Error("Chennai city row missing — seed cities first.");
  return row.id;
}

async function resolveEmployerId(formData: FormData): Promise<string> {
  const db = getDb();
  const existingId = String(formData.get("employerId") ?? "").trim();
  const newName = String(formData.get("newEmployerName") ?? "").trim();
  if (newName) {
    const newSlugRaw = String(formData.get("newEmployerSlug") ?? "").trim();
    const slug = slugify(newSlugRaw || newName);
    const websiteUrl =
      String(formData.get("newEmployerWebsite") ?? "").trim() || null;
    const [found] = await db
      .select({ id: employers.id })
      .from(employers)
      .where(eq(employers.slug, slug))
      .limit(1);
    if (found) return found.id;
    const [ins] = await db
      .insert(employers)
      .values({
        name: newName,
        slug,
        websiteUrl,
        verified: false,
      })
      .returning({ id: employers.id });
    return ins.id;
  }
  if (!existingId) {
    throw new Error("Pick an employer or enter a new employer name.");
  }
  return existingId;
}

function fieldsFromForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!title || !body) {
    throw new Error("Title and body are required.");
  }
  const salaryMin = parseOptionalInt(formData.get("salaryMin"));
  const salaryMax = parseOptionalInt(formData.get("salaryMax"));
  const salaryDisclosed = String(formData.get("salaryDisclosed") ?? "") === "on";
  const disclosed =
    salaryDisclosed && salaryMin != null && salaryMax != null;
  return {
    title,
    slug: slugify(slugRaw || title),
    body,
    locationLabel: String(formData.get("locationLabel") ?? "").trim() || null,
    salaryMin: disclosed ? salaryMin : null,
    salaryMax: disclosed ? salaryMax : null,
    salaryDisclosed: disclosed,
    remotePolicy: String(formData.get("remotePolicy") ?? "onsite").trim() || "onsite",
    openingsCount: parseOptionalInt(formData.get("openingsCount")) ?? 1,
    validThrough: parseOptionalDate(formData.get("validThrough")),
    applicationUrl: String(formData.get("applicationUrl") ?? "").trim() || null,
    employmentType:
      String(formData.get("employmentType") ?? "").trim() || null,
    salaryUnit: parseSalaryUnit(formData.get("salaryUnit")),
    schemaEligible: String(formData.get("schemaEligible") ?? "") === "on",
  };
}

function parseSalaryUnit(raw: FormDataEntryValue | null): "MONTH" | "YEAR" | null {
  const value = String(raw ?? "").trim();
  if (value === "MONTH" || value === "YEAR") return value;
  return null;
}

async function pingJobIndex(slug: string, type: "URL_UPDATED" | "URL_DELETED") {
  try {
    await Promise.race([
      notifyJobIndexing(slug, type),
      new Promise((resolve) => setTimeout(resolve, 4000)),
    ]);
  } catch (error) {
    console.error("job indexing notify", error);
  }
}

function bustJobSurfaces(slug: string) {
  revalidatePath("/super-admin/jobs");
  revalidateListingsSurfaces({ jobSlug: slug });
}

export async function setJobStatus(formData: FormData) {
  await requireSuperAdmin();
  const id = String(formData.get("id") ?? "");
  const status = parseStatus(String(formData.get("status") ?? ""));
  if (!id || !status) throw new Error("Could not update that job.");
  const db = getDb();
  const [current] = await db
    .select({ slug: jobPostings.slug, publishedAt: jobPostings.publishedAt })
    .from(jobPostings)
    .where(eq(jobPostings.id, id))
    .limit(1);
  if (!current) throw new Error("That job is no longer in the list.");
  const now = new Date();
  const updated = await db
    .update(jobPostings)
    .set({
      status,
      publishedAt:
        status === "open" ? (current.publishedAt ?? now) : current.publishedAt,
      updatedAt: now,
    })
    .where(eq(jobPostings.id, id))
    .returning({ id: jobPostings.id });
  if (!updated.length) throw new Error("That job is no longer in the list.");
  bustJobSurfaces(current.slug);
  await pingJobIndex(current.slug, status === "open" ? "URL_UPDATED" : "URL_DELETED");
  redirect(
    withDeskFlag("/super-admin/jobs", String(formData.get("returnTo") ?? ""), "notice", status),
  );
}

export async function closeStaleJobsAction(formData: FormData) {
  await requireSuperAdmin();
  const closed = await closeStaleOpenJobPostings();
  await notifyJobIndexingBatch(closed.slugs, "URL_DELETED").catch((error) => {
    console.error("job indexing notify", error);
  });
  revalidatePath("/super-admin/jobs");
  revalidateListingsSurfaces();
  redirect(
    withDeskFlag(
      "/super-admin/jobs",
      String(formData.get("returnTo") ?? ""),
      "notice",
      "closed-expired",
    ),
  );
}

export async function createJob(formData: FormData) {
  await requireSuperAdmin();
  const fields = fieldsFromForm(formData);
  const status = parseStatus(String(formData.get("status") ?? "draft")) ?? "draft";
  const employerId = await resolveEmployerId(formData);
  const cityId = await chennaiCityId();
  const db = getDb();
  const [clash] = await db
    .select({ id: jobPostings.id })
    .from(jobPostings)
    .where(and(eq(jobPostings.cityId, cityId), eq(jobPostings.slug, fields.slug)))
    .limit(1);
  const slug = clash ? `${fields.slug}-${Date.now().toString(36)}` : fields.slug;
  const now = new Date();
  const [ins] = await db
    .insert(jobPostings)
    .values({
      employerId,
      cityId,
      ...fields,
      slug,
      status,
      publishedAt: status === "open" ? now : null,
      updatedAt: now,
    })
    .returning({ id: jobPostings.id });
  bustJobSurfaces(slug);
  if (status === "open") await pingJobIndex(slug, "URL_UPDATED");
  redirect(
    status === "open"
      ? `/super-admin/jobs/${ins.id}?notice=published`
      : `/super-admin/jobs/${ins.id}`,
  );
}

export async function updateJob(formData: FormData) {
  await requireSuperAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing job id");
  const fields = fieldsFromForm(formData);
  const status = parseStatus(String(formData.get("status") ?? "draft")) ?? "draft";
  const employerId = await resolveEmployerId(formData);
  const cityId = await chennaiCityId();
  const db = getDb();
  const [current] = await db
    .select({
      slug: jobPostings.slug,
      publishedAt: jobPostings.publishedAt,
    })
    .from(jobPostings)
    .where(eq(jobPostings.id, id))
    .limit(1);
  if (!current) throw new Error("Job not found");
  const [clash] = await db
    .select({ id: jobPostings.id })
    .from(jobPostings)
    .where(
      and(
        eq(jobPostings.cityId, cityId),
        eq(jobPostings.slug, fields.slug),
        ne(jobPostings.id, id),
      ),
    )
    .limit(1);
  if (clash) {
    throw new Error(`Slug already in use: ${fields.slug}`);
  }
  const now = new Date();
  await db
    .update(jobPostings)
    .set({
      employerId,
      ...fields,
      status,
      publishedAt:
        status === "open" ? (current.publishedAt ?? now) : current.publishedAt,
      updatedAt: now,
    })
    .where(eq(jobPostings.id, id));
  bustJobSurfaces(fields.slug);
  if (current.slug !== fields.slug) {
    revalidatePath(`/chennai-jobs/${current.slug}`);
    if (current.publishedAt) await pingJobIndex(current.slug, "URL_DELETED");
  }
  await pingJobIndex(fields.slug, status === "open" ? "URL_UPDATED" : "URL_DELETED");
  const becameOpen = status === "open" && current.publishedAt == null;
  redirect(
    becameOpen
      ? `/super-admin/jobs/${id}?notice=published`
      : `/super-admin/jobs/${id}`,
  );
}

const JOB_CALLS = "/super-admin/job-call-requests";

export async function setJobCallFollowed(formData: FormData) {
  await requireSuperAdmin();
  const id = String(formData.get("id") ?? "");
  const source = String(formData.get("source") ?? "");
  const clear = String(formData.get("clear") ?? "") === "true";
  const returnTo = String(formData.get("returnTo") ?? "");
  if (!id) throw new Error("Could not update that request.");
  const db = getDb();
  if (source === "job_seeker") {
    const [row] = await db
      .update(jobSeekerPhoneReveals)
      .set({ followedUpAt: clear ? null : new Date() })
      .where(eq(jobSeekerPhoneReveals.id, id))
      .returning({ id: jobSeekerPhoneReveals.id });
    if (!row) throw new Error("That request is no longer in the list.");
  } else {
    const [row] = await db
      .update(jobPhoneReveals)
      .set({ followedUpAt: clear ? null : new Date() })
      .where(eq(jobPhoneReveals.id, id))
      .returning({ id: jobPhoneReveals.id });
    if (!row) throw new Error("That request is no longer in the list.");
  }
  redirect(withDeskFlag(JOB_CALLS, returnTo, "notice", clear ? "cleared" : "followed"));
}

function bustBoostSurfaces(jobId: string, slug?: string) {
  revalidatePath("/super-admin/jobs");
  revalidatePath(`/super-admin/jobs/${jobId}`);
  revalidateListingsSurfaces(slug ? { jobSlug: slug } : undefined);
}

export async function startJobFeaturedBoost(formData: FormData) {
  await requireSuperAdmin();
  const jobId = String(formData.get("jobId") ?? "").trim();
  if (!jobId) throw new Error("Missing job id");
  const boost = await startPaidFeaturedBoost({
    jobPostingId: jobId,
    areaHubSlugs: parseAreaHubSlugs(formData.getAll("areaHubSlug")),
    contextEn: String(formData.get("contextEn") ?? ""),
    contextTa: String(formData.get("contextTa") ?? ""),
  });
  bustBoostSurfaces(jobId, boost.englishSlug);
  redirect(`/super-admin/jobs/${jobId}?notice=boost-started`);
}

export async function endJobFeaturedBoost(formData: FormData) {
  await requireSuperAdmin();
  const boostId = String(formData.get("boostId") ?? "").trim();
  const jobId = String(formData.get("jobId") ?? "").trim();
  if (!boostId || !jobId) throw new Error("Missing boost id");
  await endPaidFeaturedBoost(boostId);
  bustBoostSurfaces(jobId);
  redirect(`/super-admin/jobs/${jobId}?notice=boost-ended`);
}

export async function markJobBoostFollowUpSent(formData: FormData) {
  await requireSuperAdmin();
  const jobId = String(formData.get("jobId") ?? "").trim();
  if (!jobId) throw new Error("Missing job id");
  await markBoostFollowUpSent(jobId);
  revalidatePath(`/super-admin/jobs/${jobId}`);
  redirect(`/super-admin/jobs/${jobId}?notice=follow-up-sent`);
}

export async function clearJobBoostFollowUp(formData: FormData) {
  await requireSuperAdmin();
  const jobId = String(formData.get("jobId") ?? "").trim();
  if (!jobId) throw new Error("Missing job id");
  await clearBoostFollowUpSent(jobId);
  revalidatePath(`/super-admin/jobs/${jobId}`);
  redirect(`/super-admin/jobs/${jobId}?notice=follow-up-cleared`);
}
