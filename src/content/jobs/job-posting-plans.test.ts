import { describe, expect, it } from "vitest";
import {
  JOB_POSTING_BOOST_FEE_INR,
  JOB_POSTING_PACK_FEE_INR,
  JOB_POSTING_PLANS_FAQS,
  JOB_POSTING_PLANS_FAQS_TA,
  JOB_POSTING_PLANS_PATH,
  JOB_POSTING_PLANS_TA_PATH,
  jobBoostFollowUpMessage,
  quoteJobPostingPlan,
} from "./job-posting-plans";
import { featuredBoostUntilDate } from "./featured-job-campaigns";

describe("job posting plans", () => {
  it("keeps the published rupee amounts and paths", () => {
    expect(JOB_POSTING_PLANS_PATH).toBe("/job-posting-plans-in-chennai");
    expect(JOB_POSTING_PLANS_TA_PATH).toBe("/job-posting-plans-in-chennai-tamil");
    expect(JOB_POSTING_PACK_FEE_INR).toBe(299);
    expect(JOB_POSTING_BOOST_FEE_INR).toBe(49);
    expect(JOB_POSTING_PLANS_FAQS.length).toBeGreaterThan(3);
    expect(JOB_POSTING_PLANS_FAQS_TA.length).toBe(JOB_POSTING_PLANS_FAQS.length);
    expect(JOB_POSTING_PLANS_FAQS_TA.some((item) => item.answer.includes("₹299"))).toBe(
      true,
    );
    expect(JOB_POSTING_PLANS_FAQS_TA.some((item) => item.answer.includes("₹49"))).toBe(
      true,
    );
  });

  it("quotes the free post, the pack, and boosts", () => {
    expect(quoteJobPostingPlan(1, 0).total).toBe(0);
    expect(quoteJobPostingPlan(1, 1).total).toBe(49);
    expect(quoteJobPostingPlan(4, 0).total).toBe(299);
    expect(quoteJobPostingPlan(4, 2).total).toBe(397);
    expect(quoteJobPostingPlan(11, 0).needsDesk).toBe(true);
    expect(quoteJobPostingPlan(11, 0).largePack).toBe(true);
    expect(quoteJobPostingPlan(11, 0).total).toBe(0);
    expect(quoteJobPostingPlan(26, 0).largePack).toBe(false);
    expect(quoteJobPostingPlan(26, 0).needsDesk).toBe(true);
  });

  it("keeps a 30-day boost inclusive and writes the follow-up line", () => {
    expect(featuredBoostUntilDate("2026-12-19", 30)).toBe("2027-01-17");
    expect(
      jobBoostFollowUpMessage({
        title: "Office assistant",
        publicUrl: "https://mychennaicity.in/chennai-jobs/office-assistant",
      }),
    ).toContain("Boost this role for ₹49");
  });
});
