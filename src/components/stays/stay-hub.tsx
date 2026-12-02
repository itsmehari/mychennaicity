import Image from "next/image";
import Link from "next/link";
import type { StayListingRow } from "@/domains/stays";
import { classifiedCoverSrc } from "@/lib/classifieds/images";
import {
  STAY_HUB_PATHS,
  STAY_KIND_LABEL,
  stayDetailPath,
  stayHubPath,
  type StayKind,
} from "@/lib/routes/chennai-stays";
import { parseStayRates, stayFromPriceLabel } from "@/lib/stays/rates";
import { StayOwnerStrip } from "@/components/stays/stay-owner-strip";

const AUDIENCES = [
  { id: "", label: "Anyone" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
] as const;

export function stayAudienceParam(raw: string | undefined): "men" | "women" | null {
  const value = raw?.trim().toLowerCase();
  if (value === "men" || value === "women") return value;
  return null;
}

export function stayMatchesAudience(
  listing: StayListingRow,
  audience: "men" | "women" | null,
): boolean {
  if (!audience) return true;
  const value = listing.audience?.trim().toLowerCase();
  if (!value || value === "all") return true;
  return value === audience;
}

function hubHref(kind: StayKind | null, audience: "men" | "women" | null): string {
  const path = stayHubPath(kind);
  if (!audience) return path;
  return `${path}?audience=${audience}`;
}

export function StayHub({
  kind,
  audience,
  listings,
}: {
  kind: StayKind | null;
  audience: "men" | "women" | null;
  listings: StayListingRow[];
}) {
  const visible = listings.filter((listing) => stayMatchesAudience(listing, audience));
  const title = kind ? `${STAY_KIND_LABEL[kind]} in Chennai` : "PG, hostels, and homestays in Chennai";
  return (
    <>
      <p className="type-eyebrow text-[var(--accent)]">Places to stay · Chennai</p>
      <h1 className="type-display mt-2 max-w-3xl text-3xl text-[var(--foreground)] sm:text-5xl">
        {title}
      </h1>
      <p className="type-lede mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
        Owner notices for a PG, a hostel, or a homestay in Chennai. The rent and the facilities
        are what the owner sent. Visit the place and confirm the amount before you pay.
      </p>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Stay type">
        {(
          [
            ["all", "All"],
            ["pg", "PG"],
            ["hostel", "Hostels"],
            ["homestay", "Homestays"],
          ] as const
        ).map(([id, label]) => {
          const active = (kind ?? "all") === id;
          const href = id === "all" ? hubHref(null, audience) : hubHref(id, audience);
          return (
            <Link
              key={id}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)]"
                  : "rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)]"
              }
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <nav className="mt-3 flex flex-wrap gap-2" aria-label="Who can stay">
        {AUDIENCES.map((item) => {
          const active = (audience ?? "") === item.id;
          return (
            <Link
              key={item.label}
              href={hubHref(kind, item.id === "" ? null : item.id)}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "rounded-full bg-[var(--foreground)] px-3 py-1.5 text-xs font-semibold text-[var(--background)]"
                  : "rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)]"
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {visible.length === 0 ? (
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          No {kind ? `${STAY_KIND_LABEL[kind]} listings are` : "Stay listings are"} open
          {audience ? ` for ${audience}` : ""} right now.
        </p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {visible.map((listing) => {
            const cover = classifiedCoverSrc(listing.imageUrls);
            const price = stayFromPriceLabel(parseStayRates(listing.rates));
            const listingKind = listing.kind as StayKind;
            return (
              <li key={listing.id}>
                <Link
                  href={stayDetailPath(listingKind, listing.slug)}
                  className="block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)]"
                >
                  {cover ? (
                    <div className="relative aspect-[4/3] bg-[var(--background)]">
                      <Image
                        src={cover}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      {STAY_KIND_LABEL[listingKind]}
                      {listing.locationLabel ? ` · ${listing.locationLabel}` : ""}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                      {listing.title}
                    </h2>
                    {price ? (
                      <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{price}</p>
                    ) : null}
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{listing.summary}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-6 text-sm text-[var(--muted)]">
        <Link href={STAY_HUB_PATHS.pg} className="underline">
          PG
        </Link>
        {" · "}
        <Link href={STAY_HUB_PATHS.hostel} className="underline">
          Hostels
        </Link>
        {" · "}
        <Link href={STAY_HUB_PATHS.homestay} className="underline">
          Homestays
        </Link>
      </p>
      <div className="mt-8">
        <StayOwnerStrip />
      </div>
    </>
  );
}
