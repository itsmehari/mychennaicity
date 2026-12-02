import Link from "next/link";
import { JOBS_SEEKER_PASSAGE } from "@/content/aeo/jobs-events-passages";
import type { ChennaiJobsHubCard } from "@/lib/jobs/chennai-jobs-hub-helpers";
import { DeskPostAnchor } from "@/components/free-posting/desk-post-context";
import {
  CHENNAI_JOBS_LOOKING_PATH,
  CHENNAI_JOBS_OPENINGS_PATH,
} from "@/lib/routes/chennai-jobs";

type Props = {
  cards: ChennaiJobsHubCard[];
  totalJobs: number;
  fresherCount: number;
  walkInCount: number;
  seekingCount: number;
};

export function ChennaiJobsHubStage({
  cards,
  totalJobs,
  fresherCount,
  walkInCount,
  seekingCount,
}: Props) {
  const preview = cards.slice(0, 6);
  const stats = [
    { value: totalJobs > 0 ? String(totalJobs) : "—", label: "Open roles" },
    { value: String(fresherCount), label: "Fresher-friendly" },
    { value: String(walkInCount), label: "Walk-ins" },
    { value: String(seekingCount), label: "People available" },
  ];

  return (
    <section className="mt-6" aria-labelledby="jobs-stage-title">
      <div className="overflow-hidden rounded-[28px] bg-[#0e1324] text-white shadow-[0_24px_60px_rgba(14,19,36,0.18)]">
        <div className="grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.9fr)] lg:items-center lg:px-10 lg:py-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b7b4ff] uppercase">
              Currently hiring
            </p>
            <h1
              id="jobs-stage-title"
              className="mt-3 max-w-xl text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-5xl"
            >
              Jobs in <span className="text-[#7aa2ff] italic">Chennai</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Walk-ins, office jobs, and fresher openings across the city.
              Reading them is free. You apply with the company.
            </p>
            <p className="sr-only" data-speakable="hub-aeo-answer">
              {JOBS_SEEKER_PASSAGE}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={CHENNAI_JOBS_OPENINGS_PATH}
                className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0e1324] transition hover:bg-[#f3f0ff]"
              >
                I want a job
              </Link>
              <Link
                href={CHENNAI_JOBS_LOOKING_PATH}
                className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/60"
              >
                I am hiring
              </Link>
              <DeskPostAnchor
                kind="job"
                className="inline-flex items-center rounded-full px-2 py-2.5 text-sm font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                Post a vacancy
              </DeskPostAnchor>
            </div>
          </div>

          <div className="rounded-[22px] bg-white p-3 text-[#16161d] shadow-[0_18px_40px_rgba(0,0,0,0.18)] sm:p-4">
            <p className="px-2 pt-1 pb-2 text-[10px] font-semibold tracking-[0.14em] text-[#8b87a8] uppercase">
              A few open roles
            </p>
            {preview.length === 0 ? (
              <p className="px-2 py-6 text-sm text-[#5c5872]">
                No jobs are open yet. A new one shows here after we look it over.
              </p>
            ) : (
              <ul className="space-y-1">
                {preview.map((card) => (
                  <li key={card.id}>
                    <Link
                      href={card.href}
                      className="flex items-center justify-between gap-3 rounded-2xl px-2.5 py-2 hover:bg-[#f7f7fb]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-[#1c1733]">
                          {card.title}
                        </span>
                        <span className="block truncate text-xs text-[#6d6886]">
                          {card.employerName}
                          {card.location ? ` · ${card.location}` : ""}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#3d348f]">
                        {card.compensation ?? "Salary not shared"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href={CHENNAI_JOBS_OPENINGS_PATH}
              className="mt-2 inline-flex px-2.5 py-2 text-sm font-semibold text-[#5b4dff] underline-offset-4 hover:underline"
            >
              See all open roles
            </Link>
          </div>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#eceaf3] bg-white px-4 py-4"
          >
            <dt className="text-xs text-[#6d6886]">{stat.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight text-[#16161d]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#5c5872]">
        A job here names the company and the area.{" "}
        <Link
          href={`${CHENNAI_JOBS_OPENINGS_PATH}#why-safer`}
          className="font-semibold text-[#5b4dff] underline-offset-4 hover:underline"
        >
          Why this is safer than a WhatsApp forward
        </Link>
        .
      </p>
    </section>
  );
}
