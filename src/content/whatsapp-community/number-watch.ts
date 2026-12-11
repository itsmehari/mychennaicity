/**
 * Public WhatsApp number watch list for Chennai and Tamil Nadu group owners.
 * A row is a desk flag. It is not a police complaint or a court finding.
 * Add a row only after the desk has reviewed the report.
 */

import type { FaqItem } from "@/lib/seo/faq-jsonld";
import { WHATSAPP_NUMBER_WATCH_PATH } from "@/lib/whatsapp-community";

export { WHATSAPP_NUMBER_WATCH_PATH };

export type WhatsAppNumberWatchTag = "annoyance";

export type WhatsAppNumberWatchEntry = {
  /** URL segment. Country code plus the national number, digits only. */
  digits: string;
  e164: string;
  displayNumber: string;
  /** 10-digit India number, printed so a search without +91 can match. */
  nationalNumber: string;
  profileName: string;
  tag: WhatsAppNumberWatchTag;
  tagLabel: string;
  reason: string;
  /** ISO date, Asia/Kolkata editorial day. */
  flaggedOn: string;
  source: string;
};

export const WHATSAPP_NUMBER_WATCH_LAST_UPDATED = "11 December 2026";

export const WHATSAPP_NUMBER_WATCH: WhatsAppNumberWatchEntry[] = [
  {
    digits: "917010095990",
    e164: "+917010095990",
    displayNumber: "+91 70100 95990",
    nationalNumber: "7010095990",
    profileName: "Visanka",
    tag: "annoyance",
    tagLabel: "Annoyance",
    reason: "Fake community spreader. WhatsApp spam into groups.",
    flaggedOn: "2026-12-11",
    source: "MyChennaiCity desk",
  },
];

export function whatsappNumberWatchPath(digits: string): string {
  return `${WHATSAPP_NUMBER_WATCH_PATH}/${digits.replace(/\D/g, "")}`;
}

export function findWhatsAppNumberWatch(
  digits: string,
): WhatsAppNumberWatchEntry | null {
  const normalized = digits.replace(/\D/g, "");
  return WHATSAPP_NUMBER_WATCH.find((row) => row.digits === normalized) ?? null;
}

export function formatWatchFlaggedDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function whatsappNumberWatchFaqs(
  entry: WhatsAppNumberWatchEntry,
): FaqItem[] {
  const when = formatWatchFlaggedDate(entry.flaggedOn);
  return [
    {
      question: `Should ${entry.nationalNumber} be added to a Chennai WhatsApp group?`,
      answer: `MyChennaiCity flagged ${entry.nationalNumber} (${entry.profileName}) as an annoyance on ${when}. The desk note says: ${entry.reason} Check the number before you approve a join. This is a desk flag, not a police or court finding.`,
    },
    {
      question: "How do I report another WhatsApp number?",
      answer:
        "Send the number, the profile name, what happened, and a screenshot through https://mychennaicity.in/contact. A number is listed only after the desk reviews it.",
    },
  ];
}
