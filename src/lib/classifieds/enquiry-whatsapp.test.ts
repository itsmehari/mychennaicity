import { describe, expect, it } from "vitest";
import {
  classifiedEnquiryWhatsAppHref,
  classifiedEnquiryWhatsAppText,
} from "./enquiry-whatsapp";

const input = {
  title: "2 BHK for rent — Saligramam",
  slug: "flat-rent-2bhk-saligramam-november-2026",
  category: "property",
};

describe("classifiedEnquiryWhatsAppText", () => {
  it("names the site, the ad, and leaves family and visit lines for property", () => {
    const text = classifiedEnquiryWhatsAppText(input);
    expect(text).toContain("MyChennaiCity");
    expect(text).toContain("2 BHK for rent — Saligramam");
    expect(text).toContain(
      "https://mychennaicity.in/chennai-classifieds/flat-rent-2bhk-saligramam-november-2026",
    );
    expect(text).toContain("Number of family members:");
    expect(text).toContain("Preferred time for a site visit:");
  });

  it("asks only whether a non-property ad is still available", () => {
    const text = classifiedEnquiryWhatsAppText({
      ...input,
      category: "vehicles",
    });
    expect(text).toContain("still available");
    expect(text).not.toContain("family members");
  });
});

describe("classifiedEnquiryWhatsAppHref", () => {
  it("builds a wa.me link with the prefill", () => {
    const href = classifiedEnquiryWhatsAppHref({
      ...input,
      phone: "94445 07009",
    });
    expect(href?.startsWith("https://wa.me/919444507009?text=")).toBe(true);
    const text = decodeURIComponent(href!.split("text=")[1] ?? "");
    expect(text).toContain("MyChennaiCity");
    expect(text).toContain("Saligramam");
  });

  it("returns null when the phone is not a mobile", () => {
    expect(
      classifiedEnquiryWhatsAppHref({ ...input, phone: "123" }),
    ).toBeNull();
  });
});
