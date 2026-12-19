"use client";

import { useMemo, useState } from "react";
import { WhatsAppDeskButton } from "@/components/contact/whatsapp-desk-button";
import { DeskPostAnchor } from "@/components/free-posting/desk-post-context";
import {
  JOB_POSTING_BOOST_FEE_INR,
  JOB_POSTING_PACK_FEE_INR,
  jobPostingPlansBoostPrefill,
  jobPostingPlansDeskPrefill,
  jobPostingPlansLargePackPrefill,
  jobPostingPlansPackPrefill,
  quoteJobPostingPlan,
  type JobPostingPlansLocale,
} from "@/content/jobs/job-posting-plans";

export function JobPostingPlanPicker({
  locale = "en",
}: {
  locale?: JobPostingPlansLocale;
}) {
  const [vacancies, setVacancies] = useState(1);
  const [boosts, setBoosts] = useState(0);
  const quote = useMemo(
    () => quoteJobPostingPlan(vacancies, boosts, locale),
    [vacancies, boosts, locale],
  );
  const ta = locale === "ta";

  return (
    <section className="mcc-job-plans__picker" aria-labelledby="job-plans-picker">
      <div>
        <p className="mcc-job-plans__kicker">{ta ? "திட்ட உதவி" : "Plan helper"}</p>
        <h2 id="job-plans-picker">
          {ta ? "இந்த மாதம் எத்தனை காலியிடங்கள்?" : "How many vacancies this month?"}
        </h2>
        <p className="mcc-job-plans__muted">
          {ta
            ? `இந்த 30 நாள் சுழற்சியில் ஒரே நிறுவனம் அல்லது கல்வி நிறுவனத்தின் நேரடிப் பதவிகளை எண்ணுங்கள். ஒரு பதவி இலவசம். 2 முதல் 10 வரை ₹${JOB_POSTING_PACK_FEE_INR} தொகுப்பு. 11 முதல் 25 வரை மேசை கட்டணத்தை உறுதி செய்யும். பூஸ்ட் ஒரு பதிவுக்கு ₹${JOB_POSTING_BOOST_FEE_INR}.`
            : `Count live roles from the same company or institution in this 30-day cycle. One role is free. Two to ten use the ₹${JOB_POSTING_PACK_FEE_INR} pack. Eleven to twenty-five wait for the desk to confirm the fee. A boost is ₹${JOB_POSTING_BOOST_FEE_INR} per post.`}
        </p>
      </div>

      <div className="mcc-job-plans__picker-controls">
        <label>
          {ta ? "நேரடி காலியிடங்கள்" : "Live vacancies"}
          <input
            type="number"
            min={1}
            max={30}
            value={vacancies}
            onChange={(event) =>
              setVacancies(Number.parseInt(event.target.value, 10) || 1)
            }
          />
        </label>
        <label>
          {ta ? "பூஸ்ட் செய்ய வேண்டிய பதிவுகள்" : "Posts to boost"}
          <input
            type="number"
            min={0}
            max={25}
            value={boosts}
            onChange={(event) =>
              setBoosts(Number.parseInt(event.target.value, 10) || 0)
            }
          />
        </label>
      </div>

      <div className="mcc-job-plans__quote" aria-live="polite">
        <p className="mcc-job-plans__quote-total">
          {quote.needsDesk
            ? ta
              ? "மேசையைக் கேளுங்கள்"
              : "Ask the desk"
            : `₹${quote.total}`}
        </p>
        <p>{quote.summary}</p>
        <div className="mcc-job-plans__quote-actions">
          {quote.largePack ? (
            <WhatsAppDeskButton
              text={jobPostingPlansLargePackPrefill(locale)}
              source="job_plans_large_pack"
              className="mcc-supply-cta"
            >
              {ta ? "11–25 தொகுப்பைக் கேளுங்கள்" : "Ask about the 11–25 pack"}
            </WhatsAppDeskButton>
          ) : quote.needsDesk ? (
            <WhatsAppDeskButton
              text={jobPostingPlansDeskPrefill(locale)}
              source="job_plans_desk"
              className="mcc-supply-cta"
            >
              {ta ? "பெரிய ஆட்சேர்ப்பைக் கேளுங்கள்" : "Ask about a larger pack"}
            </WhatsAppDeskButton>
          ) : quote.packFee > 0 ? (
            <WhatsAppDeskButton
              text={jobPostingPlansPackPrefill(locale)}
              source="job_plans_pack"
              className="mcc-supply-cta"
            >
              {ta
                ? `₹${JOB_POSTING_PACK_FEE_INR} தொகுப்பை அனுப்புங்கள்`
                : `Send the ₹${JOB_POSTING_PACK_FEE_INR} pack`}
            </WhatsAppDeskButton>
          ) : quote.boostFee > 0 ? (
            <WhatsAppDeskButton
              text={jobPostingPlansBoostPrefill(locale)}
              source="job_plans_boost"
              className="mcc-supply-cta"
            >
              {ta ? "இந்தப் பதிவை பூஸ்ட் செய்" : "Boost this post"}
            </WhatsAppDeskButton>
          ) : (
            <DeskPostAnchor kind="job" className="mcc-supply-cta">
              {ta ? "இலவச வேலையைப் போடுங்கள்" : "Post the free job"}
            </DeskPostAnchor>
          )}
        </div>
      </div>
    </section>
  );
}
