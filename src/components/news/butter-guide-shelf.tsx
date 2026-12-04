import Link from "next/link";
import { ButterPdfGate } from "@/components/news/butter-pdf-gate";
import {
  BUTTER_GUIDE_AEO_ID,
  BUTTER_PRICES_CHECKED_ON,
  butterGuideCopy,
  butterGuideLocale,
} from "@/content/guides/homemade-butter-chennai";
import { getSiteUrl } from "@/lib/env";

export function ButterGuideShelf({
  slug,
  title,
  summary,
}: {
  slug: string;
  title: string;
  summary: string;
}) {
  const locale = butterGuideLocale(slug);
  const copy = butterGuideCopy(locale);
  const pageUrl = `${getSiteUrl()}/chennai-local-news/${slug}`;
  const shareText = `${title} — ${summary} ${pageUrl}`;
  const whatsAppHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} — prices checked 4 December 2026`)}&url=${encodeURIComponent(pageUrl)}`;

  return (
    <section
      id={BUTTER_GUIDE_AEO_ID}
      className="swm-aeo butter-guide scroll-mt-28"
      aria-labelledby="butter-guide-heading"
    >
      <p className="swm-aeo__eyebrow">{copy.eyebrow}</p>
      <h2 id="butter-guide-heading" className="swm-aeo__title">
        {copy.title}
      </h2>
      <p className="butter-guide__date">
        <time dateTime={BUTTER_PRICES_CHECKED_ON}>{copy.priceLabel}</time>
      </p>
      <p className="swm-aeo__dek">{copy.priceNote}</p>

      <div className="swm-aeo__answer-block">
        <p className="swm-aeo__answer-label">{copy.answerLabel}</p>
        <p className="swm-aeo__answer" data-speakable="butter-aeo-answer">
          {copy.answer}
        </p>
      </div>

      <p className="swm-aeo__context">{copy.need}</p>
      <h3 className="swm-aeo__subhead">{copy.stepsTitle}</h3>
      <ol className="butter-guide__steps">
        {copy.steps.map((step, i) => (
          <li key={step.name} id={`butter-step-${i + 1}`}>
            <strong>{step.name}.</strong> {step.text}
          </li>
        ))}
      </ol>

      <p className="butter-guide__share">
        <a href={whatsAppHref} target="_blank" rel="noopener noreferrer">
          {copy.shareWhatsApp}
        </a>
        <a href={xHref} target="_blank" rel="noopener noreferrer">
          {copy.shareX}
        </a>
        <Link href={copy.twinHref}>{copy.twinLabel}</Link>
      </p>

      <ButterPdfGate locale={locale} copy={copy} />
    </section>
  );
}
