import { describe, expect, it } from "vitest";
import {
  extractEmployerPhoneForJob,
  extractEmployerPhoneFromApplyUrl,
} from "./job-call-phone";

describe("extractEmployerPhoneFromApplyUrl", () => {
  it("reads tel links", () => {
    expect(extractEmployerPhoneFromApplyUrl("tel:+918610103740")).toBe("8610103740");
  });

  it("reads wa.me links", () => {
    expect(
      extractEmployerPhoneFromApplyUrl(
        "https://wa.me/918870905988?text=hi",
      ),
    ).toBe("8870905988");
  });

  it("returns null for mailto", () => {
    expect(extractEmployerPhoneFromApplyUrl("mailto:a@b.com")).toBeNull();
  });

  it("reads a wa.me fragment on a mailto apply link", () => {
    expect(
      extractEmployerPhoneFromApplyUrl(
        "mailto:hr@example.com?subject=Application#wa.me/919373234398",
      ),
    ).toBe("9373234398");
  });
});

describe("extractEmployerPhoneForJob", () => {
  it("reads a tel link in the body when apply is email", () => {
    expect(
      extractEmployerPhoneForJob({
        applicationUrl: "mailto:hr@example.com?subject=Application",
        body: "Call [93732 34398](tel:+919373234398).",
      }),
    ).toBe("9373234398");
  });

  it("keeps the apply-link number when that link is already a phone", () => {
    expect(
      extractEmployerPhoneForJob({
        applicationUrl: "https://wa.me/919999999999?text=hi",
        body: "Call [93732 34398](tel:+919373234398).",
      }),
    ).toBe("9999999999");
  });

  it("ignores a bare mobile in the body", () => {
    expect(
      extractEmployerPhoneForJob({
        applicationUrl: "mailto:hr@example.com",
        body: "Call 93732 34398.",
      }),
    ).toBeNull();
  });
});
