import Link from "next/link";
import type { FeaturedJobCard } from "@/lib/jobs/featured-jobs";
import { CHENNAI_JOBS_HUB_PATH } from "@/lib/routes/chennai-jobs";

export type FeaturedJobsRailCopy = {
  eyebrow: string;
  title: string;
  lede: string;
};

export function featuredJobsRailCopy(
  placement: string,
  language: "en" | "ta",
  untilLabel: string,
): FeaturedJobsRailCopy {
  if (language === "ta") {
    const through = `${untilLabel} வரை முன்னிலை.`;
    switch (placement) {
      case "job_detail":
        return {
          eyebrow: "வேலை வாய்ப்பு",
          title: "வேறு புதிய வேலை காலியிடங்கள்",
          lede: through,
        };
      case "area_hub":
        return {
          eyebrow: "இந்த பகுதி",
          title: "அருகில் புதிய வேலை காலியிடங்கள்",
          lede: through,
        };
      case "chennai_today":
        return {
          eyebrow: "வேலை",
          title: "இன்றைய புதிய வேலை காலியிடங்கள்",
          lede: through,
        };
      default:
        return {
          eyebrow: "வேலை வாய்ப்பு",
          title: "புதிய வேலை காலியிடங்கள்",
          lede: through,
        };
    }
  }

  const through = `Pinned through ${untilLabel}. Read the listing, then apply on the employer’s WhatsApp.`;
  switch (placement) {
    case "jobs_hub":
      return {
        eyebrow: "Featured hiring",
        title: "Latest job vacancies",
        lede: through,
      };
    case "looking_for_work":
      return {
        eyebrow: "Open roles",
        title: "Latest job vacancies",
        lede:
          "Featured vacancies this week — read the listing, then apply with the employer.",
      };
    case "job_detail":
      return {
        eyebrow: "Featured hiring",
        title: "Other openings to check",
        lede: through,
      };
    case "area_hub":
      return {
        eyebrow: "Hiring",
        title: "Latest vacancies near this area",
        lede: "Open roles linked to this neighbourhood page.",
      };
    case "chennai_today":
      return {
        eyebrow: "Hiring",
        title: "Latest job vacancies today",
        lede: through,
      };
    case "events_hub":
    case "events_detail":
      return {
        eyebrow: "While you are here",
        title: "Latest job vacancies",
        lede: through,
      };
    case "classifieds_hub":
      return {
        eyebrow: "Also on the board",
        title: "Latest job vacancies",
        lede: "Classifieds are local ads. These job listings are pinned beside them through the same window.",
      };
    case "directory":
      return {
        eyebrow: "Work",
        title: "Latest job vacancies",
        lede: through,
      };
    case "gold_rate":
      return {
        eyebrow: "After the rate",
        title: "Latest job vacancies",
        lede: through,
      };
    case "article_sidebar":
      return {
        eyebrow: "Hiring",
        title: "Latest job vacancies",
        lede: `Pinned through ${untilLabel}.`,
      };
    default:
      return {
        eyebrow: "Hiring",
        title: "Latest job vacancies",
        lede: through,
      };
  }
}

function openingsLabel(count: number, language: "en" | "ta"): string {
  if (language === "ta") return `${count} காலியிடம்`;
  return count === 1 ? "1 opening" : `${count} openings`;
}

function openingsWord(count: number, language: "en" | "ta"): string {
  if (language === "ta") return "காலியிடம்";
  return count === 1 ? "opening" : "openings";
}

function titleNamesCompany(title: string, company: string): boolean {
  const token = company.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  if (token.length < 3) return false;
  return title.toLowerCase().includes(token);
}

export function FeaturedJobsRailView({
  cards,
  copy,
  language = "en",
  placement,
  variant = "section",
  className = "",
}: {
  cards: FeaturedJobCard[];
  copy: FeaturedJobsRailCopy;
  language?: "en" | "ta";
  placement: string;
  variant?: "section" | "aside" | "links";
  className?: string;
}) {
  if (cards.length === 0) return null;

  if (variant === "links") {
    return (
      <ul className={`mt-3 space-y-2 ${className}`.trim()} data-featured-jobs={placement}>
        {cards.map((card) => (
          <li key={card.slug}>
            <Link
              href={card.href}
              className="block rounded-xl border border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_6%,var(--surface))] px-3 py-2.5 no-underline"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                Featured · {openingsLabel(card.openings, language)}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--foreground)]">
                {card.title}
              </span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">
                {card.location}
                {card.pay ? ` · ${card.pay}` : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  const compact = variant === "aside";
  const desk =
    placement === "jobs_hub" ||
    placement === "looking_for_work" ||
    placement === "job_detail";
  const viewLabel = language === "ta" ? "வேலையைப் படிக்க" : "View listing";
  const allJobsLabel = language === "ta" ? "சென்னை வேலைகள்" : "All Chennai jobs";

  if (desk && !compact) {
    return (
      <section
        data-featured-jobs={placement}
        aria-labelledby={`featured-jobs-${placement}`}
        className={`overflow-hidden rounded-[28px] bg-[#f4f1ea] shadow-[0_20px_50px_rgba(14,19,36,0.08)] ${className}`.trim()}
      >
        <div className="flex items-end justify-between gap-4 bg-[#0e1324] px-5 py-5 text-white sm:px-6 sm:py-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9eb6ff] uppercase">
              {copy.eyebrow}
            </p>
            <h2
              id={`featured-jobs-${placement}`}
              className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-[1.85rem]"
            >
              {copy.title}
            </h2>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-3xl leading-none font-semibold tabular-nums text-white">
              {cards.length}
            </span>
            <span className="mt-1 block text-[11px] tracking-wide text-white/60 uppercase">
              {language === "ta" ? "பட்டியல்" : cards.length === 1 ? "listing" : "listings"}
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-2 border-b border-[#e4dece] px-5 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <p className="min-w-0 text-sm leading-snug text-[#5c5648]">{copy.lede}</p>
          {placement === "jobs_hub" ? null : (
            <Link
              href={CHENNAI_JOBS_HUB_PATH}
              className="shrink-0 text-sm font-semibold text-[#0e1324] no-underline underline-offset-4 hover:underline"
            >
              {allJobsLabel} →
            </Link>
          )}
        </div>
        <ul className="divide-y divide-[#e4dece]">
          {cards.map((card) => (
            <li key={card.slug}>
              <Link
                href={card.href}
                className="group grid grid-cols-1 gap-3 px-5 py-4 no-underline transition-colors hover:bg-white lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] lg:items-center lg:gap-6 lg:px-6 lg:py-5"
              >
                <span className="min-w-0">
                  <span className="block text-2xl leading-none font-semibold tabular-nums text-[#0e1324]">
                    {card.openings}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium tracking-wide text-[#6f6858] uppercase">
                    {openingsWord(card.openings, language)}
                  </span>
                  {card.pay ? (
                    <span className="mt-2 block text-[13px] leading-snug font-semibold break-words text-[#146c43]">
                      {card.pay}
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0">
                  {titleNamesCompany(card.title, card.company) ? null : (
                    <span className="block text-[11px] font-medium tracking-wide break-words text-[#6f6858] uppercase">
                      {card.company}
                    </span>
                  )}
                  <span className="block text-base leading-snug font-semibold break-words text-[#16161d] group-hover:underline">
                    {card.title}
                  </span>
                  <span className="mt-1 block text-sm leading-snug break-words text-[#5c5648]">
                    {card.location}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0e1324] lg:justify-end">
                  <span className="lg:sr-only">{viewLabel}</span>
                  <span
                    aria-hidden
                    className="grid size-9 place-items-center rounded-full border border-[#d9d1c0] bg-white text-[#0e1324] transition group-hover:border-[#0e1324] group-hover:bg-[#0e1324] group-hover:text-white"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      data-featured-jobs={placement}
      aria-labelledby={`featured-jobs-${placement}`}
      className={className}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
        {copy.eyebrow}
      </p>
      <h2
        id={`featured-jobs-${placement}`}
        className={
          compact
            ? "mt-1 text-base font-bold text-[var(--foreground)]"
            : "mt-1 text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl"
        }
      >
        {copy.title}
      </h2>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        {copy.lede}
      </p>
      <ul className={compact ? "mt-3 space-y-2" : "mt-4 grid gap-3 sm:grid-cols-2"}>
        {cards.map((card) => (
          <li key={card.slug}>
            <Link
              href={card.href}
              className="flex h-full flex-col rounded-2xl border border-[color-mix(in_srgb,var(--accent)_32%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_5%,var(--surface))] p-4 no-underline shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                Featured · {openingsLabel(card.openings, language)}
              </span>
              <span className="mt-1 text-base font-semibold text-[var(--foreground)]">
                {card.title}
              </span>
              <span className="mt-1 text-xs text-[var(--muted)]">
                {card.company} · {card.location}
                {card.pay ? ` · ${card.pay}` : ""}
              </span>
              {compact ? null : (
                <span className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
                  {card.context}
                </span>
              )}
              <span className="mt-3 text-xs font-semibold text-[var(--accent)]">
                {language === "ta" ? "வேலையைப் படிக்க →" : "View listing →"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
