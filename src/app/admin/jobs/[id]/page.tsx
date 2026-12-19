import Link from "next/link";
import { notFound } from "next/navigation";
import { updateJob } from "@/app/admin/jobs/actions";
import { JobAdminForm } from "@/app/admin/jobs/job-form";
import { JobBoostPanel } from "@/components/admin/job-boost-panel";
import { DeskNotice } from "@/components/super-admin/desk-queue";
import { DeskPageHeader, deskGhostButton } from "@/components/super-admin/desk-ui";
import {
  getActivePaidBoostForJob,
  getAdminJobById,
  getBoostFollowUpSentAt,
  listEmployersForAdmin,
} from "@/domains/jobs";

export const dynamic = "force-dynamic";

function noticeText(code: string | undefined): string | null {
  if (code === "boost-started") return "Paid boost started. The featured rail will pick it up.";
  if (code === "boost-ended") return "Paid boost ended.";
  if (code === "follow-up-sent") return "Boost follow-up marked sent.";
  if (code === "follow-up-cleared") return "Boost follow-up mark cleared.";
  if (code === "published") {
    return "Published. Copy “Boost this role for ₹49” below and send it on WhatsApp.";
  }
  return null;
}

export default async function AdminEditJobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  let row: Awaited<ReturnType<typeof getAdminJobById>> = null;
  let employers: Awaited<ReturnType<typeof listEmployersForAdmin>> = [];
  let boost: Awaited<ReturnType<typeof getActivePaidBoostForJob>> = null;
  let followUpSentAt: Date | null = null;
  try {
    [row, employers] = await Promise.all([getAdminJobById(id), listEmployersForAdmin()]);
    if (row) {
      try {
        [boost, followUpSentAt] = await Promise.all([
          getActivePaidBoostForJob(row.job.id),
          getBoostFollowUpSentAt(row.job.id),
        ]);
      } catch {
        boost = null;
        followUpSentAt = null;
      }
    }
  } catch (err) {
    return (
      <p className="p-4 text-sm text-red-700">
        Could not load job: {err instanceof Error ? err.message : "db error"}
      </p>
    );
  }
  if (!row) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 px-4 py-6">
      <DeskPageHeader
        title="Edit job"
        lede={`Slug: ${row.job.slug} · employer: ${row.employer.name}`}
        actions={
          <Link href="/super-admin/jobs" className={deskGhostButton}>
            Back to jobs
          </Link>
        }
      />
      <DeskNotice notice={noticeText(query.notice)} error={null} />
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <JobAdminForm action={updateJob} job={row.job} employers={employers} />
      </div>
      <JobBoostPanel
        jobId={row.job.id}
        slug={row.job.slug}
        title={row.job.title}
        employerName={row.employer.name}
        locationLabel={row.job.locationLabel}
        status={row.job.status}
        boost={boost}
        followUpSentAt={followUpSentAt}
      />
    </div>
  );
}
