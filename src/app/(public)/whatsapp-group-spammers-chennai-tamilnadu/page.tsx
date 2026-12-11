import type { Metadata } from "next";
import Link from "next/link";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import {
  WHATSAPP_NUMBER_WATCH,
  WHATSAPP_NUMBER_WATCH_LAST_UPDATED,
  WHATSAPP_NUMBER_WATCH_PATH,
  formatWatchFlaggedDate,
  whatsappNumberWatchPath,
} from "@/content/whatsapp-community/number-watch";
import { getSiteUrl } from "@/lib/env";
import { fullSiteTitle } from "@/lib/seo/site-titles";
import { WHATSAPP_COMMUNITY_PAGE_PATH } from "@/lib/whatsapp-community";

const path = WHATSAPP_NUMBER_WATCH_PATH;
const titleSegment = "WhatsApp group spammers — Chennai, Tamil Nadu";
const description =
  "Check a WhatsApp number before you add them to a Chennai or Tamil Nadu group. Public desk flags for group owners, starting with numbers reported as spam.";

export const metadata: Metadata = {
  title: titleSegment,
  description,
  alternates: { canonical: `${getSiteUrl()}${path}` },
  openGraph: {
    title: fullSiteTitle(titleSegment),
    description,
    url: `${getSiteUrl()}${path}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: fullSiteTitle(titleSegment),
    description,
    images: ["/twitter-image"],
  },
  robots: { index: true, follow: true },
};

export default function WhatsAppGroupSpammersPage() {
  const pageUrl = `${getSiteUrl()}${path}`;
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: titleSegment,
    url: pageUrl,
    description,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getSiteUrl(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: titleSegment,
        item: pageUrl,
      },
    ],
  };

  return (
    <div className={interiorMainClassName}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "WhatsApp group spammers" },
        ]}
      />

      <p className="type-eyebrow text-[var(--accent)]">Group owners</p>
      <h1 className="type-display mt-2 text-3xl text-[var(--foreground)] sm:text-4xl">
        WhatsApp group spammers — Chennai, Tamil Nadu
      </h1>
      <p className="type-lede mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        A public list for people who run a WhatsApp group in Chennai or
        elsewhere in Tamil Nadu. Check a number here before you add someone.
        Last updated{" "}
        <strong className="text-[var(--foreground)]">
          {WHATSAPP_NUMBER_WATCH_LAST_UPDATED}
        </strong>
        .
      </p>

      <aside
        className="mt-8 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-relaxed text-[var(--muted)]"
        aria-label="Disclaimer"
      >
        <p className="font-semibold text-[var(--foreground)]">Disclaimer</p>
        <p className="mt-2">
          This is a desk flag for group admins. It is not a police complaint
          or a court finding. The name is the one given with the report and
          can be changed on WhatsApp. Use the list to decide whether to add
          someone. Do not call or message a listed number to harass them.
        </p>
      </aside>

      <section className="mt-10" aria-labelledby="watch-table-heading">
        <h2
          id="watch-table-heading"
          className="type-display text-xl text-[var(--foreground)] sm:text-2xl"
        >
          Flagged numbers ({WHATSAPP_NUMBER_WATCH.length})
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-xs uppercase tracking-wide text-[var(--muted)]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Number
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tag
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Flagged
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Why
                </th>
              </tr>
            </thead>
            <tbody>
              {WHATSAPP_NUMBER_WATCH.map((row) => (
                <tr
                  key={row.digits}
                  className="border-b border-[var(--border)] last:border-b-0"
                >
                  <td className="px-4 py-3 align-top">
                    <Link
                      href={whatsappNumberWatchPath(row.digits)}
                      className="font-mono text-[13px] font-semibold text-[var(--accent)] hover:underline"
                    >
                      {row.nationalNumber}
                    </Link>
                    <span className="mt-1 block font-mono text-[11px] text-[var(--muted)]">
                      {row.displayNumber}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top text-[var(--foreground)]">
                    {row.profileName}
                  </td>
                  <td className="px-4 py-3 align-top text-[var(--foreground)]">
                    {row.tagLabel}
                  </td>
                  <td className="px-4 py-3 align-top whitespace-nowrap text-[var(--muted)]">
                    {formatWatchFlaggedDate(row.flaggedOn)}
                  </td>
                  <td className="max-w-xs px-4 py-3 align-top text-[var(--muted)]">
                    {row.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="type-display text-xl text-[var(--foreground)]">
          Report a number
        </h2>
        <p className="mt-3">
          If you admin a group and the same person is pushing into other
          chats, send the number, the profile name, what happened, and a
          screenshot through the{" "}
          <Link
            href="/contact"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            contact page
          </Link>
          . Nothing is listed until the desk reviews it. The{" "}
          <Link
            href={WHATSAPP_COMMUNITY_PAGE_PATH}
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            my chennai city
          </Link>{" "}
          group keeps its own join check.
        </p>
      </section>

      <section className="mt-12 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="type-display text-xl text-[var(--foreground)]">
          Fine print
        </h2>
        <p className="mt-3">
          A wrong number, or a named dispute, is taken off this list the same
          day. Write through the contact page. The page is editorially
          reviewed. Cross-check before you act on it.
        </p>
      </section>

      <InteriorCrossNav />
    </div>
  );
}
