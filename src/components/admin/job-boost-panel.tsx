import { CopyTextButton } from "@/components/admin/copy-text-button";
import { DeskActionForm } from "@/components/super-admin/desk-action-form";
import { deskGhostButton, deskSolidButton } from "@/components/super-admin/desk-ui";
import {
  JOB_POSTING_BOOST_DAYS,
  JOB_POSTING_BOOST_FEE_INR,
  jobBoostFollowUpMessage,
} from "@/content/jobs/job-posting-plans";
import {
  defaultBoostContext,
  type JobFeaturedBoostRow,
} from "@/domains/jobs/featured-boosts";
import { chennaiZones } from "@/lib/chennai-zones";
import { getSiteUrl } from "@/lib/env";
import { chennaiJobsDetailPath } from "@/lib/routes/chennai-jobs";
import {
  clearJobBoostFollowUp,
  endJobFeaturedBoost,
  markJobBoostFollowUpSent,
  startJobFeaturedBoost,
} from "@/app/admin/jobs/actions";

export function JobBoostPanel({
  jobId,
  slug,
  title,
  employerName,
  locationLabel,
  status,
  boost,
  followUpSentAt,
}: {
  jobId: string;
  slug: string;
  title: string;
  employerName: string;
  locationLabel: string | null;
  status: string;
  boost: JobFeaturedBoostRow | null;
  followUpSentAt: Date | null;
}) {
  const publicUrl = `${getSiteUrl()}${chennaiJobsDetailPath(slug)}`;
  const followUp = jobBoostFollowUpMessage({ title, publicUrl });
  const defaults = defaultBoostContext({ title, employerName, locationLabel });
  const open = status === "open";

  return (
    <section
      id="boost"
      className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div>
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
          ₹{JOB_POSTING_BOOST_FEE_INR} boost and follow-up
        </h2>
        <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          After a free post goes live, copy the follow-up and send it on WhatsApp.
          When the employer pays, start a {JOB_POSTING_BOOST_DAYS}-day featured
          boost. That writes a dated row the public rail reads. UPI checkout is
          later. WhatsApp stays the payment step.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Follow-up copy
        </p>
        <pre className="whitespace-pre-wrap rounded-lg bg-zinc-50 p-3 text-xs leading-5 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
          {followUp}
        </pre>
        <div className="flex flex-wrap items-center gap-2">
          <CopyTextButton
            text={followUp}
            label="Copy “Boost this role for ₹49”"
            className={deskGhostButton}
          />
          {followUpSentAt ? (
            <DeskActionForm action={clearJobBoostFollowUp}>
              <input type="hidden" name="jobId" value={jobId} />
              <button type="submit" className={deskGhostButton}>
                Follow-up marked sent · undo
              </button>
            </DeskActionForm>
          ) : (
            <DeskActionForm action={markJobBoostFollowUpSent}>
              <input type="hidden" name="jobId" value={jobId} />
              <button type="submit" className={deskSolidButton}>
                Mark follow-up sent
              </button>
            </DeskActionForm>
          )}
        </div>
        {followUpSentAt ? (
          <p className="text-xs text-zinc-500">
            Marked sent {followUpSentAt.toISOString().slice(0, 16).replace("T", " ")} UTC
          </p>
        ) : null}
      </div>

      {boost ? (
        <div className="space-y-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-900 dark:bg-emerald-950/40">
          <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
            Paid boost live through {boost.untilDate} IST
          </p>
          <p className="text-xs text-emerald-800 dark:text-emerald-200">
            From {boost.fromDate} · ₹{boost.feeInr} · {boost.englishSlug}
          </p>
          <DeskActionForm action={endJobFeaturedBoost}>
            <input type="hidden" name="boostId" value={boost.id} />
            <input type="hidden" name="jobId" value={jobId} />
            <button type="submit" className={deskGhostButton}>
              End boost now
            </button>
          </DeskActionForm>
        </div>
      ) : open ? (
        <DeskActionForm action={startJobFeaturedBoost} className="space-y-3">
          <input type="hidden" name="jobId" value={jobId} />
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            Start only after WhatsApp payment is confirmed. The boost runs{" "}
            {JOB_POSTING_BOOST_DAYS} inclusive IST days from today.
          </p>
          <fieldset className="space-y-1">
            <legend className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Area hubs
            </legend>
            <div className="grid gap-1 sm:grid-cols-2">
              {chennaiZones.map((zone) => (
                <label key={zone.slug} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="areaHubSlug" value={zone.slug} />
                  {zone.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm">
            English rail line
            <textarea
              name="contextEn"
              rows={2}
              defaultValue={defaults.contextEn}
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </label>
          <label className="block text-sm">
            Tamil rail line
            <textarea
              name="contextTa"
              rows={2}
              defaultValue={defaults.contextTa}
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </label>
          <button type="submit" className={deskSolidButton}>
            Start ₹{JOB_POSTING_BOOST_FEE_INR} boost
          </button>
        </DeskActionForm>
      ) : (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Publish the job before starting a paid boost.
        </p>
      )}
    </section>
  );
}
