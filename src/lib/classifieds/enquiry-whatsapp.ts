import { CANONICAL_SITE_URL } from "@/lib/canonical-site";
import { normalizeIndianMobile } from "@/lib/classifieds/phone-gate";

/** Prefill so the poster sees the site, the ad, and what the reader wants. */
export function classifiedEnquiryWhatsAppText(input: {
  title: string;
  slug: string;
  category?: string | null;
}): string {
  const title = input.title.replace(/\s+/g, " ").trim();
  const slug = input.slug.trim();
  const url = `${CANONICAL_SITE_URL}/chennai-classifieds/${slug}`;
  const cat = input.category?.trim().toLowerCase() ?? "";

  if (cat === "property") {
    return [
      "Hello, I saw your property ad on MyChennaiCity (mychennaicity.in).",
      "",
      title,
      url,
      "",
      "I am enquiring for a family.",
      "Number of family members: ",
      "Preferred time for a site visit: ",
    ].join("\n");
  }

  return [
    "Hello, I saw your ad on MyChennaiCity (mychennaicity.in).",
    "",
    title,
    url,
    "",
    "Please let me know if it is still available.",
  ].join("\n");
}

export function classifiedEnquiryWhatsAppHref(input: {
  phone: string;
  title: string;
  slug: string;
  category?: string | null;
}): string | null {
  const local = normalizeIndianMobile(input.phone);
  if (!local) return null;
  const text = classifiedEnquiryWhatsAppText(input);
  return `https://wa.me/91${local}?text=${encodeURIComponent(text)}`;
}
