import Link from "next/link";
import type { StayListingRow } from "@/domains/stays";
import { ClassifiedPhoneGate } from "@/components/classifieds/classified-phone-gate";
import { ClassifiedPhotoGallery } from "@/components/classifieds/classified-photo-gallery";
import { StayOwnerStrip } from "@/components/stays/stay-owner-strip";
import { classifiedImageUrls } from "@/lib/classifieds/images";
import { resolveClassifiedMediaMode } from "@/lib/classifieds/media-layout";
import { compulsivePath } from "@/content/compulsive/index";
import {
  STAY_KIND_LABEL,
  stayHubPath,
  type StayKind,
} from "@/lib/routes/chennai-stays";
import {
  formatInr,
  parseStayLabels,
  parseStayRates,
  stayRatePeriodLabel,
} from "@/lib/stays/rates";

function paragraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function StayListingDetail({ listing }: { listing: StayListingRow }) {
  const kind = listing.kind as StayKind;
  const photos = classifiedImageUrls(listing.imageUrls);
  const rates = parseStayRates(listing.rates);
  const facilities = parseStayLabels(listing.facilities);
  const nearby = parseStayLabels(listing.nearby);
  const period = rates[0]?.period ?? "month";
  const enquiry = `Hello, I saw ${listing.title} on MyChennaiCity. I would like to know about a vacant bed and a visit.`;

  return (
    <article>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        {STAY_KIND_LABEL[kind]}
        {listing.audience ? ` · ${listing.audience}` : ""}
        {listing.locationLabel ? ` · ${listing.locationLabel}` : ""}
      </p>
      <h1 className="type-display mt-2 max-w-3xl text-3xl text-[var(--foreground)] sm:text-5xl">
        {listing.title}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">{listing.summary}</p>

      {photos.length > 0 ? (
        <div className="mt-8">
          <ClassifiedPhotoGallery
            urls={photos}
            title={listing.title}
            mode={resolveClassifiedMediaMode(photos.length, false)}
          />
        </div>
      ) : null}

      {rates.length > 0 ? (
        <section className="mt-8" aria-labelledby="stay-rent">
          <h2 id="stay-rent" className="text-2xl font-semibold tracking-tight">
            {period === "night" ? "Price per night" : "Monthly rent"}
          </h2>
          <table className="mt-3 w-full max-w-xl border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left">
                <th className="py-2 pr-4 font-semibold">Sharing</th>
                <th className="py-2 font-semibold">Rent</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((rate) => (
                <tr key={rate.label} className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">{rate.label}</td>
                  <td className="py-2 font-semibold">
                    {formatInr(rate.amountInr)} {stayRatePeriodLabel(rate.period)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}

      {facilities.length > 0 ? (
        <section className="mt-8" aria-labelledby="stay-facilities">
          <h2 id="stay-facilities" className="text-2xl font-semibold tracking-tight">
            Facilities the owner listed
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {facilities.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--foreground)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="mt-8" aria-labelledby="stay-nearby">
          <h2 id="stay-nearby" className="text-2xl font-semibold tracking-tight">
            Nearby, as the owner named them
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{nearby.join(" · ")}</p>
        </section>
      ) : null}

      <div className="mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-[var(--foreground)]">
        {paragraphs(listing.body).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-8 max-w-md" aria-labelledby="stay-contact">
        <h2 id="stay-contact" className="text-2xl font-semibold tracking-tight">
          Contact
        </h2>
        <div className="mt-3">
          {listing.contactPhoneGated ? (
            <ClassifiedPhoneGate
              slug={listing.slug}
              mode="reveal"
              endpoint="/api/stays/reveal-phone"
              enquiryText={enquiry}
            />
          ) : (
            <p className="text-sm text-[var(--muted)]">The owner has not shared a public number.</p>
          )}
        </div>
      </section>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
        This listing is what the owner sent to MyChennaiCity. Rent, facilities, and nearby places
        are not checked on a visit. See the room and confirm the rent before you pay.
      </p>
      {kind !== "homestay" ? (
        <p className="mt-3 text-sm">
          <Link href={compulsivePath("pg-red-flags")} className="underline">
            Questions to ask before you pay for a PG or hostel
          </Link>
        </p>
      ) : null}
      <p className="mt-3 text-sm">
        <Link href={stayHubPath(kind)} className="underline">
          More {STAY_KIND_LABEL[kind].toLowerCase()} listings in Chennai
        </Link>
      </p>

      <div className="mt-10">
        <StayOwnerStrip />
      </div>
    </article>
  );
}
