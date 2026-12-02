"use client";

import Link from "next/link";
import { useState } from "react";
import { StayInquiry } from "@/components/stays/stay-inquiry";
import { StayOwnerStrip } from "@/components/stays/stay-owner-strip";
import { StayPhotoGallery } from "@/components/stays/stay-photo-gallery";
import type { StayFacilityGroup } from "@/lib/stays/present";
import type { StayRate } from "@/lib/stays/rates";
import { formatInr, stayFromPriceLabel, stayRatePeriodLabel } from "@/lib/stays/rates";

export type StayListingExperienceProps = {
  slug: string;
  title: string;
  kindLabel: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  photos: { src: string; alt: string }[];
  rates: StayRate[];
  facilityGroups: StayFacilityGroup[];
  nearby: string[];
  locationLabel: string | null;
  mapsUrl: string | null;
  mapEmbedUrl: string | null;
  gated: boolean;
  hubPath: string;
  redFlagsHref: string | null;
};

export function StayListingExperience(props: StayListingExperienceProps) {
  const [selected, setSelected] = useState(0);
  const from = stayFromPriceLabel(props.rates);
  const active = props.rates[selected] ?? null;

  return (
    <article className="pb-24 lg:pb-0">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {props.kindLabel}
            {props.locationLabel ? ` · ${props.locationLabel}` : ""}
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            {props.title}
          </h1>
          {from ? <p className="mt-3 text-lg font-semibold text-[var(--foreground)]">{from}</p> : null}
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--muted)]">{props.summary}</p>
          {props.highlights.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">
              {props.highlights.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--foreground)]"
                >
                  {badge}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-6">
            <StayPhotoGallery photos={props.photos} />
          </div>
        </div>
        <div className="mt-8 lg:sticky lg:top-24 lg:mt-0">
          <StayInquiry
            slug={props.slug}
            title={props.title}
            rates={props.rates}
            selectedIndex={selected}
            gated={props.gated}
          />
        </div>
      </div>

      {props.rates.length > 0 ? (
        <section className="mt-12" aria-labelledby="stay-rent">
          <h2 id="stay-rent" className="text-2xl font-semibold tracking-tight">
            {props.rates[0]?.period === "night" ? "Choose a nightly price" : "Choose a sharing rent"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            These are the rents the owner sent. The total on the inquiry card follows the option you select.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {props.rates.map((rate, index) => {
              const on = index === selected;
              return (
                <li key={rate.label}>
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-pressed={on}
                    className={
                      on
                        ? "h-full w-full rounded-2xl border-2 border-[var(--accent)] bg-[var(--surface)] px-4 py-4 text-left"
                        : "h-full w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-4 text-left"
                    }
                  >
                    <p className="text-sm font-medium text-[var(--muted)]">{rate.label}</p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">{formatInr(rate.amountInr)}</p>
                    <p className="text-sm text-[var(--muted)]">{stayRatePeriodLabel(rate.period)}</p>
                  </button>
                </li>
              );
            })}
          </ul>
          {active ? (
            <p className="mt-3 text-sm text-[var(--foreground)]">
              Selected: {active.label}, {formatInr(active.amountInr)} {stayRatePeriodLabel(active.period)}.
            </p>
          ) : null}
        </section>
      ) : null}

      {props.facilityGroups.length > 0 ? (
        <section className="mt-12" aria-labelledby="stay-facilities">
          <h2 id="stay-facilities" className="text-2xl font-semibold tracking-tight">
            Facilities the owner listed
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {props.facilityGroups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {props.nearby.length > 0 || props.mapEmbedUrl ? (
        <section className="mt-12" aria-labelledby="stay-nearby">
          <h2 id="stay-nearby" className="text-2xl font-semibold tracking-tight">
            Nearby, as the owner named them
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {props.nearby.map((place) => (
              <li
                key={place}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium"
              >
                {place}
              </li>
            ))}
          </ul>
          {props.mapEmbedUrl ? (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)]">
              <iframe
                title={`Map of ${props.locationLabel ?? "the area"}`}
                src={props.mapEmbedUrl}
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          ) : null}
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            The map shows the area
            {props.locationLabel ? `, ${props.locationLabel}` : ""}. It is not a pin on the building door.
            {props.mapsUrl ? (
              <>
                {" "}
                <a href={props.mapsUrl} className="font-semibold text-[var(--accent)] underline" target="_blank" rel="noopener noreferrer">
                  Open the area in Google Maps
                </a>
              </>
            ) : null}
          </p>
        </section>
      ) : null}

      <section className="mt-12 max-w-3xl" aria-labelledby="stay-about">
        <h2 id="stay-about" className="text-2xl font-semibold tracking-tight">
          About this listing
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--foreground)]">
          {props.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="stay-faq">
        <h2 id="stay-faq" className="text-2xl font-semibold tracking-tight">
          Before you pay
        </h2>
        <div className="mt-4 space-y-3">
          <details className="rounded-2xl border border-[var(--border)] px-4 py-3" open>
            <summary className="cursor-pointer font-semibold">What is included in the rent?</summary>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              The sharing rents and the facility list above are what the owner sent. Food, deposit, Wi-Fi, power backup, and house rules appear on a listing only after the owner sends them.
            </p>
          </details>
          <details className="rounded-2xl border border-[var(--border)] px-4 py-3">
            <summary className="cursor-pointer font-semibold">How do I contact the owner?</summary>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Share your name and mobile on the contact card. Call and WhatsApp to the owner appear after that. The number stays off the public page.
            </p>
          </details>
          <details className="rounded-2xl border border-[var(--border)] px-4 py-3">
            <summary className="cursor-pointer font-semibold">Are there resident reviews?</summary>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              This page does not show star ratings. A review is added only when a resident writes one that the desk can stand behind.
            </p>
          </details>
          {props.redFlagsHref ? (
            <p className="text-sm">
              <Link href={props.redFlagsHref} className="font-semibold text-[var(--accent)] underline">
                Questions to ask before you pay for a PG or hostel
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <p className="mt-8 text-sm">
        <Link href={props.hubPath} className="font-semibold text-[var(--accent)] underline">
          More {props.kindLabel === "PG" ? "PG" : props.kindLabel.toLowerCase()} listings in Chennai
        </Link>
      </p>

      <div className="mt-10">
        <StayOwnerStrip />
      </div>
    </article>
  );
}
