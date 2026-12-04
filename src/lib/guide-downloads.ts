import { normalizeIndianMobile } from "@/lib/classifieds/phone-gate";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type GuideDownloadContact = {
  email: string | null;
  phoneE164: string | null;
};

export function parseGuideDownloadContact(
  emailRaw: unknown,
  phoneRaw: unknown,
): GuideDownloadContact | null {
  const emailText = typeof emailRaw === "string" ? emailRaw.trim().toLowerCase() : "";
  const phoneText = typeof phoneRaw === "string" ? phoneRaw.trim() : "";

  const email =
    emailText.length > 0 && emailText.length <= 120 && EMAIL.test(emailText)
      ? emailText
      : null;
  if (emailText.length > 0 && !email) return null;

  let phoneE164: string | null = null;
  if (phoneText.length > 0) {
    const local = normalizeIndianMobile(phoneText);
    if (!local) return null;
    phoneE164 = `91${local}`;
  }

  if (!email && !phoneE164) return null;
  return { email, phoneE164 };
}
