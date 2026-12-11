import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  InteriorCrossNav,
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import {
  WHATSAPP_NUMBER_WATCH,
  WHATSAPP_NUMBER_WATCH_PATH,
  findWhatsAppNumberWatch,
  formatWatchFlaggedDate,
  whatsappNumberWatchFaqs,
} from "@/content/whatsapp-community/number-watch";
import { getSiteUrl } from "@/lib/env";
import { buildFaqPageJsonLdFromItems } from "@/lib/seo/faq-jsonld";
import { fullSiteTitle } from "@/lib/seo/site-titles";

type Props = { params: Promise<{ digits: string }> };

export function generateStaticParams() {
  return WHATSAPP_NUMBER_WATCH.map((row) => ({ digits: row.digits }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { digits } = await params;
  const row = findWhatsAppNumberWatch(digits);
  if (!row) return { title: { absolute: fullSiteTitle("Number not listed") } };

  const titleSegment = `${row.nationalNumber} — ${row.profileName}, WhatsApp annoyance flag`;
  const description = `${row.displayNumber} (${row.profileName}) is flagged as an annoyance for Chennai and Tamil Nadu WhatsApp group owners. ${row.reason}`;
  const url = `${getSiteUrl()}${WHATSAPP_NUMBER_WATCH_PATH}/${row.digits}`;

  return {
    title: titleSegment,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullSiteTitle(titleSegment),
      description,
      url,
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
}

export default async function WhatsAppNumberWatchDetailPage({ params }: Props) {
  const { digits } = await params;
  const row = findWhatsAppNumberWatch(digits);
  if (!row) notFound();

  const path = `${WHATSAPP_NUMBER_WATCH_PATH}/${row.digits}`;
  const pageUrl = `${getSiteUrl()}${path}`;
  const title = `${row.nationalNumber} — ${row.profileName}, WhatsApp annoyance flag`;
  const when = formatWatchFlaggedDate(row.flaggedOn);
  const faqs = whatsappNumberWatchFaqs(row);
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: pageUrl,
    description: `${row.displayNumber} flagged as ${row.tagLabel}. ${row.reason}`,
  };
  const faqLd = buildFaqPageJsonLdFromItems(faqs, {
    pageUrl,
    fragment: "number-faq",
  });
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getSiteUrl() },
      {
        "@type": "ListItem",
        position: 2,
        name: "WhatsApp group spammers — Chennai, Tamil Nadu",
        item: `${getSiteUrl()}${WHATSAPP_NUMBER_WATCH_PATH}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: row.nationalNumber,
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
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: "WhatsApp group spammers",
            href: WHATSAPP_NUMBER_WATCH_PATH,
          },
          { label: row.nationalNumber },
        ]}
      />

      <p className="type-eyebrow text-[var(--accent)]">{row.tagLabel}</p>
      <h1 className="type-display mt-2 text-3xl text-[var(--foreground)] sm:text-4xl">
        {row.nationalNumber}
      </h1>
      <p className="type-lede mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        <strong className="text-[var(--foreground)]">{row.profileName}</strong>
        {" · "}
        <span className="font-mono">{row.displayNumber}</span>
        {" · "}
        flagged {when} by the {row.source}.
      </p>

      <aside
        className="mt-8 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-relaxed text-[var(--muted)]"
        aria-label="Disclaimer"
      >
        <p className="font-semibold text-[var(--foreground)]">Disclaimer</p>
        <p className="mt-2">
          This is a desk flag so group owners in Chennai and Tamil Nadu can
          check a number before they add it. It is not a police complaint or
          a court finding. The profile name can be changed on WhatsApp. Do
          not call or message this number to harass the person.
        </p>
      </aside>

      <section className="mt-10 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="type-display text-xl text-[var(--foreground)]">
          Why this number is listed
        </h2>
        <p className="mt-3 text-[var(--foreground)]">{row.reason}</p>
        <p className="mt-3">
          Written with the country code: {row.digits}.
        </p>
      </section>

      <section
        className="mt-12 max-w-2xl"
        id="number-faq"
        aria-labelledby="number-faq-heading"
      >
        <h2
          id="number-faq-heading"
          className="type-display text-xl text-[var(--foreground)]"
        >
          Questions group owners ask
        </h2>
        <dl className="mt-6 space-y-5">
          {faqs.map((item) => (
            <div key={item.question}>
              <dt className="text-sm font-semibold text-[var(--foreground)]">
                {item.question}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="type-display text-xl text-[var(--foreground)]">
          Fine print
        </h2>
        <p className="mt-3">
          A wrong number, or a named dispute, comes off this page the same
          day. Write through the{" "}
          <Link
            href="/contact"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            contact page
          </Link>
          . See every listed number on the{" "}
          <Link
            href={WHATSAPP_NUMBER_WATCH_PATH}
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            WhatsApp group spammers page
          </Link>
          . The page is editorially reviewed. Cross-check before you act on
          it.
        </p>
      </section>

      <InteriorCrossNav />
    </div>
  );
}
