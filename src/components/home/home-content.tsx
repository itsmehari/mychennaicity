import Link from "next/link";
import { Section } from "@/components/home/section";
import {
  EventsFeaturedList,
  JobsSpotlightList,
} from "@/components/home/home-spotlights";
import {
  cityPulseBullets,
  sponsors,
  trendingTags,
  zoneShortcuts,
} from "@/lib/home-mock";
import type {
  HomeDirectoryTeaser,
  HomeLiveCounts,
  HomeSpotlightEvent,
  HomeSpotlightJob,
} from "@/lib/home-feed";
import { CHENNAI_JOBS_OPENINGS_PATH } from "@/lib/routes/chennai-jobs";
import { formatIndiaLongDate } from "@/lib/presentation-dates";
import { HomeExploreChennai } from "./home-explore-chennai";

export { HomeHero } from "./home-hero";

function IconBriefcase({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <rect x={3} y={7} width={18} height={13} rx={2} />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <rect x={3} y={5} width={18} height={16} rx={2} />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  );
}

function IconSpark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2l1.8 5.5h5.7l-4.6 3.3 1.8 5.5L12 14.5 7.3 16.3l1.8-5.5L4.5 7.5h5.7L12 2z" />
    </svg>
  );
}

export function HomeTrustStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-center shadow-sm sm:text-left">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Access
        </p>
        <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
          <strong className="font-semibold text-[var(--foreground)]">
            Free to browse
          </strong>{" "}
          — no paywall on public discovery.
        </p>
      </div>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-center shadow-sm sm:text-left">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Trust
        </p>
        <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
          <Link
            href="/editorial-standards"
            className="font-semibold text-[var(--foreground)] underline-offset-4 hover:underline"
          >
            Editorial standards &amp; corrections
          </Link>
          — how we source stories and fix errors.
        </p>
      </div>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-center shadow-sm sm:text-left">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Mobile
        </p>
        <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
          Built for mobile Chennai — fast pages, clear type.
        </p>
      </div>
    </div>
  );
}

/** Two-column “Explore Chennai” editorial block (directory CTA + feature list). */
export function HomeCategoryMosaic() {
  return <HomeExploreChennai />;
}

export function HomeZoneShortcuts() {
  return (
    <Section
      eyebrow="Macro hubs"
      title="Zone shortcuts"
      subtitle="Jump straight into macro hubs — same destinations as the map below."
      action={{ href: "#areas", label: "Skip to map" }}
    >
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1 pt-0.5 [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible">
        {zoneShortcuts.map((z) => (
          <Link
            key={z.slug}
            href={`/areas/${z.slug}`}
            className="shrink-0 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,var(--accent)_4%)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {z.label}
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function HomeStatsRibbon({ counts }: { counts: HomeLiveCounts }) {
  const stats = [
    {
      value: String(counts.jobs),
      label: "Open jobs",
      Icon: IconBriefcase,
      tint: "var(--accent)",
    },
    {
      value: String(counts.events),
      label: "Upcoming events",
      Icon: IconCalendar,
      tint: "var(--accent-warm)",
    },
    {
      value: String(counts.articles),
      label: "Published stories",
      Icon: IconSpark,
      tint: "var(--accent)",
    },
  ] as const;
  return (
    <div className="grid grid-cols-1 gap-4 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:grid-cols-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center gap-4 rounded-2xl bg-[var(--background)] px-4 py-4 ring-1 ring-[var(--border)]"
        >
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[var(--accent-fg)]"
            style={{
              background: `linear-gradient(135deg, ${s.tint}, color-mix(in srgb, ${s.tint} 65%, #000))`,
            }}
            aria-hidden
          >
            <s.Icon className="opacity-95" />
          </span>
          <div className="min-w-0 text-center sm:text-left">
            <p className="text-2xl font-bold tabular-nums tracking-tight text-[var(--foreground)]">
              {s.value}
            </p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
              {s.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeJobsSpotlight({
  jobs,
  total,
}: {
  jobs: HomeSpotlightJob[];
  total: number;
}) {
  if (jobs.length === 0) return null;
  const asOf = formatIndiaLongDate();
  return (
    <Section
      eyebrow="Careers"
      title="Jobs spotlight"
      subtitle={`${total} open role${total === 1 ? "" : "s"} in Chennai (${asOf}). Read the full post on mychennaicity.in — apply on the employer’s site when listed.`}
      action={{ href: CHENNAI_JOBS_OPENINGS_PATH, label: "Browse Chennai jobs" }}
    >
      <JobsSpotlightList jobs={jobs} />
    </Section>
  );
}

export function HomeEventsFeatured({
  events,
  total,
}: {
  events: HomeSpotlightEvent[];
  total: number;
}) {
  if (events.length === 0) return null;
  const asOf = formatIndiaLongDate();
  return (
    <Section
      eyebrow="Calendar"
      title="Featured events"
      subtitle={`${total} upcoming event${total === 1 ? "" : "s"} around Chennai (${asOf}). Confirm time, venue, and tickets on each listing page.`}
      action={{ href: "/chennai-local-events", label: "All local events" }}
    >
      <EventsFeaturedList events={events} />
    </Section>
  );
}

export function HomeMarketplaceTeaser({
  listings,
  total,
}: {
  listings: HomeDirectoryTeaser[];
  total: number;
}) {
  return (
    <Section
      eyebrow="Directory"
      title={
        listings.length > 0
          ? "Places & services on mychennaicity.in"
          : "List your business"
      }
      subtitle={
        listings.length > 0
          ? `${total} listing${total === 1 ? "" : "s"} in the Chennai directory — verify details with each contact before you pay or visit.`
          : "Send name, category, and area via Contact — we verify before publishing."
      }
      action={{
        href: listings.length > 0 ? "/directory" : "/contact#directory",
        label: listings.length > 0 ? "Full directory" : "Submit a listing",
      }}
    >
      {listings.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-3">
          {listings.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="home-bento-tile flex h-full flex-col rounded-2xl border border-[var(--border)] border-t-4 border-t-[var(--accent-warm)] bg-[color-mix(in_srgb,var(--surface)_94%,var(--accent-warm)_3%)] p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <p className="text-sm font-bold text-[var(--foreground)]">
                  {l.title}
                </p>
                <p className="mt-2 text-xs font-medium text-[var(--muted)]">
                  {l.subtitle}
                </p>
                <span className="mt-4 text-xs font-semibold text-[var(--accent)]">
                  View listing →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-6 text-sm text-[var(--muted)]">
          <p>
            Directory listings are added by request. Use{" "}
            <Link
              href="/contact#directory"
              className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Contact → Directory &amp; listings
            </Link>{" "}
            with business name, area, and phone.
          </p>
        </div>
      )}
    </Section>
  );
}

export function HomeTrendingTags() {
  return (
    <Section
      eyebrow="Discover"
      title="Trending topics"
      subtitle="Topic links across Chennai local news, jobs, and events."
    >
      <div className="flex flex-wrap gap-2">
        {trendingTags.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className="rounded-full bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] shadow-sm ring-1 ring-[var(--border)] transition hover:-translate-y-0.5 hover:ring-2 hover:ring-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            #{t.label}
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function HomeCityPulse() {
  return (
    <Section
      eyebrow="Infra & civic"
      title="City pulse"
      subtitle="Infra, water, and mobility — a distinct lane from the main news river."
      action={{ href: "/chennai-local-news", label: "Chennai news" }}
    >
      <ul className="divide-y divide-[var(--border)] overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        {cityPulseBullets.map((b) => (
          <li key={b.title}>
            <Link
              href={b.href}
              className="group flex items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[color-mix(in_srgb,var(--accent)_6%,var(--background))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className="min-w-0 pr-2">{b.title}</span>
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--background)] text-[var(--accent)] ring-1 ring-[var(--border)] transition group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)] group-hover:ring-transparent"
                aria-hidden
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export { HomeSeasonalHub } from "./home-seasonal-hub";

export function HomeSponsoredRow() {
  return (
    <Section
      eyebrow="Editorial note"
      title="Sources & roadmap"
      subtitle="Nothing here is a paid sponsor yet — we label commercial partners clearly when they appear."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {sponsors.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              {...(s.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="home-bento-tile block h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                {s.external ? "External" : "Editorial"}
              </p>
              <p className="mt-2 text-base font-bold text-[var(--foreground)]">
                {s.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {s.blurb}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)]">
                Learn more →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
