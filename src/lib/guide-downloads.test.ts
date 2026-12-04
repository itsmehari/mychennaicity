import { describe, expect, it } from "vitest";
import { parseGuideDownloadContact } from "./guide-downloads";

describe("parseGuideDownloadContact", () => {
  it("accepts an email alone", () => {
    expect(parseGuideDownloadContact("  Ada@Example.com ", "")).toEqual({
      email: "ada@example.com",
      phoneE164: null,
    });
  });

  it("accepts an Indian mobile alone", () => {
    expect(parseGuideDownloadContact("", "98400 11223")).toEqual({
      email: null,
      phoneE164: "919840011223",
    });
  });

  it("rejects a bad email even when the phone is valid", () => {
    expect(parseGuideDownloadContact("not-an-email", "9840011223")).toBeNull();
  });

  it("rejects an empty form", () => {
    expect(parseGuideDownloadContact("  ", "")).toBeNull();
  });
});
