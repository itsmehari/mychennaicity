import Link from "next/link";
import Image from "next/image";
import { AdvertisePanel } from "@/components/ads/advertise-panel";
import { FeaturedJobsRail } from "@/components/jobs/featured-jobs-rail";
import { BusinessWhatsAppCta } from "@/components/community/business-whatsapp-cta";
import { JoinWhatsAppCommunityCard } from "@/components/community/join-whatsapp-community";
import {
  EventAudienceBlock,
  EventDesktopSidebar,
  EventDetailsTable,
  EventHostingCta,
  EventLocationCard,
  EventPostCta,
  EventSummaryCard,
} from "@/components/events/event-detail-parts";
import { EventMobileActions } from "@/components/events/event-mobile-actions";
import { EventDescription } from "@/components/events/event-description";
import { EventReaderViews } from "@/components/events/event-reader-views";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import { eventListingCitation } from "@/content/aeo/jobs-events-passages";
import { artistForEventSlug, musicArtistPath } from "@/content/music";
import type { PublicEventRow } from "@/domains/events";
import {
  formatEventDate,
  formatEventTime,
  getEventCategoryLabel,
  splitDescriptionIntro,
} from "@/lib/events/event-detail-helpers";
import {
  getEventExtraPosters,
  getEventPosterImage,
  type EventPosterSpec,
} from "@/lib/events/event-poster-image";

export function formatEventWhen(
  startsAt: Date,
  endsAt: Date | null,
  allDay: boolean,
) {
  const opts: Intl.DateTimeFormatOptions = allDay
    ? { dateStyle: "medium", timeZone: "Asia/Kolkata" }
    : { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" };
  const a = startsAt.toLocaleString("en-IN", opts);
  if (!endsAt || +endsAt === +startsAt) return a;
  const b = endsAt.toLocaleString("en-IN", opts);
  return `${a} – ${b}`;
}

function EventHeroMeta({ ev }: { ev: PublicEventRow }) {
  const date = formatEventDate(ev.startsAt, ev.endsAt, ev.allDay);
  const time = formatEventTime(ev.startsAt, ev.endsAt, ev.allDay);
  const category = getEventCategoryLabel(ev.presentationKey);

  return (
    <div className="mcc-event-meta mt-4">
      {date ? (
        <span>
          <span className="mcc-event-meta-highlight">{date}</span>
        </span>
      ) : null}
      {time ? (
        <>
          <span className="mcc-event-meta-sep hidden sm:inline" aria-hidden>
            ·
          </span>
          <span>{time}</span>
        </>
      ) : null}
      {ev.venueName?.trim() ? (
        <>
          <span className="mcc-event-meta-sep" aria-hidden>
            ·
          </span>
          <span className="mcc-event-meta-highlight">{ev.venueName.trim()}</span>
        </>
      ) : null}
      {ev.localityLabel?.trim() ? (
        <>
          <span className="mcc-event-meta-sep" aria-hidden>
            ·
          </span>
          <span>{ev.localityLabel.trim()}</span>
        </>
      ) : null}
      {category ? (
        <>
          <span className="mcc-event-meta-sep hidden md:inline" aria-hidden>
            ·
          </span>
          <span className="hidden md:inline">{category}</span>
        </>
      ) : null}
    </div>
  );
}

function EventPosterFigure({
  poster,
  priority = true,
}: {
  poster: EventPosterSpec;
  priority?: boolean;
}) {
  return (
    <figure className="mcc-event-poster">
      <Image
        src={poster.src}
        alt={poster.alt}
        width={960}
        height={1200}
        className="mcc-event-poster__img w-full"
        sizes="(max-width: 1024px) 100vw, 480px"
        priority={priority}
      />
      <figcaption className="sr-only">{poster.alt}</figcaption>
    </figure>
  );
}

function EventHero({
  ev,
  uniqueReaderViews,
  poster,
}: {
  ev: PublicEventRow;
  uniqueReaderViews: number;
  poster: EventPosterSpec | null;
}) {
  return (
    <header className={`mcc-event-hero${poster ? " mcc-event-hero--with-poster" : ""}`}>
      <div className="mcc-event-hero__main">
        <p className="mcc-event-kicker type-eyebrow">Event · Chennai</p>
        <h1 className="mcc-event-title type-display mt-2 text-[var(--foreground)]">
          {ev.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]" data-speakable="event-listing-answer">
          {eventListingCitation({
            title: ev.title,
            place: [ev.venueName?.trim(), ev.localityLabel?.trim()].filter(Boolean).join(", ") || "Chennai",
            whenLabel: [
              formatEventDate(ev.startsAt, ev.endsAt, ev.allDay),
              formatEventTime(ev.startsAt, ev.endsAt, ev.allDay),
            ]
              .filter(Boolean)
              .join(", "),
          })}
        </p>
        <EventHeroMeta ev={ev} />
        <EventReaderViews
          slug={ev.slug}
          initialCount={uniqueReaderViews}
          className="mt-3"
        />
        {ev.venueAddress ? (
          <p className="mcc-event-meta mt-2 text-[var(--muted)] lg:hidden">
            {ev.venueAddress}
          </p>
        ) : null}
      </div>
      {poster ? (
        <div className="mcc-event-hero__poster">
          <EventPosterFigure poster={poster} />
        </div>
      ) : null}
    </header>
  );
}

export function EventDetailStandard({
  ev,
  uniqueReaderViews = 0,
}: {
  ev: PublicEventRow;
  uniqueReaderViews?: number;
}) {
  const desc = ev.description ?? "";
  const { intro, rest } = splitDescriptionIntro(desc);
  const poster = getEventPosterImage(ev.slug);
  const extraPosters = getEventExtraPosters(ev.slug);
  const linkedArtist = artistForEventSlug(ev.slug);

  return (
    <div className={`mcc-event-page ${interiorMainClassName}`}>
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Chennai local events", href: "/chennai-local-events" },
          { label: ev.title },
        ]}
      />

      <EventHero ev={ev} uniqueReaderViews={uniqueReaderViews} poster={poster} />

      <div className="lg:hidden">
        <EventSummaryCard ev={ev} />
        <EventLocationCard ev={ev} />
      </div>

      <div className="mcc-event-layout">
        <div className="mcc-event-main min-w-0">
          <div className="hidden lg:block">
            <EventLocationCard ev={ev} />
          </div>
          {desc.trim() ? (
            <>
              {intro ? (
                <div className="mcc-event-content-intro mcc-event-content mt-8">
                  <EventDescription content={intro} />
                </div>
              ) : null}
              <EventHostingCta className="mt-8" />
              {rest ? (
                <div className="mcc-event-content mt-8">
                  <EventDescription content={rest} />
                </div>
              ) : null}
              {extraPosters.length ? (
                <div className="mt-8 max-w-md">
                  {extraPosters.map((item) => (
                    <EventPosterFigure
                      key={item.src}
                      poster={item}
                      priority={false}
                    />
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <>
              <p className="mcc-event-content mt-8 text-base leading-relaxed text-[var(--muted)]">
                No detailed description on file — confirm timings with the
                organiser.
              </p>
              <EventHostingCta className="mt-8" />
            </>
          )}

          {linkedArtist ? (
            <p className="mt-8 text-sm leading-relaxed text-[var(--muted)]">
              Season sheet:{" "}
              <Link
                href={musicArtistPath(linkedArtist.slug)}
                className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
              >
                {linkedArtist.name}
              </Link>
              .
            </p>
          ) : null}

          <EventDetailsTable ev={ev} />
          <EventAudienceBlock ev={ev} />

          <FeaturedJobsRail placement="events_detail" className="mt-10" />

          <div className="mt-10 space-y-6">
            <AdvertisePanel variant="events" layout="strip" />
            <JoinWhatsAppCommunityCard layout="card" />
            <BusinessWhatsAppCta variant="events" />
          </div>

          <EventPostCta className="mt-10" />

          <p className="mcc-event-meta mt-8 text-[var(--muted)]">
            More listings:{" "}
            <Link
              href="/chennai-local-events"
              className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Chennai local events calendar
            </Link>
            .
          </p>
          <InteriorCrossNav />
        </div>

        <EventDesktopSidebar ev={ev} />
      </div>

      <EventMobileActions ev={ev} />
    </div>
  );
}
