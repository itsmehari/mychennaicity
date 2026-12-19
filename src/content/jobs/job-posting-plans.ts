/**
 * Employer job-posting plans. English and Tamil pages read this module
 * so the rupee amounts cannot diverge.
 */

export const JOB_POSTING_PLANS_PATH = "/job-posting-plans-in-chennai";
export const JOB_POSTING_PLANS_TA_PATH = "/job-posting-plans-in-chennai-tamil";

export const JOB_POSTING_CYCLE_DAYS = 30;
export const JOB_POSTING_FREE_POSTS = 1;
export const JOB_POSTING_PACK_MAX_VACANCIES = 10;
export const JOB_POSTING_LARGE_PACK_MIN_VACANCIES = 11;
export const JOB_POSTING_LARGE_PACK_MAX_VACANCIES = 25;
export const JOB_POSTING_PACK_FEE_INR = 299;
export const JOB_POSTING_BOOST_FEE_INR = 49;
export const JOB_POSTING_BOOST_DAYS = 30;

export const JOB_POSTING_PLANS_TITLE = "Job posting plans in Chennai";
export const JOB_POSTING_PLANS_TITLE_TA = "சென்னையில் வேலை விளம்பரத் திட்டங்கள்";

export const JOB_POSTING_PLANS_DESCRIPTION =
  "Post one Chennai job free every 30 days. Two to ten vacancies from one company or institution: ₹299 a month. Boost a post for ₹49 for 30 days — top of the list, front page, and ad banners.";

export const JOB_POSTING_PLANS_DESCRIPTION_TA =
  "ஒவ்வொரு 30 நாளுக்கும் ஒரு சென்னை வேலை இலவசம். ஒரே நிறுவனத்தில் 2 முதல் 10 காலியிடங்கள்: மாதம் ₹299. ஒரு பதிவை ₹49-க்கு 30 நாள் பூஸ்ட் — பட்டியலின் மேல், முகப்பு, விளம்பரப் பட்டைகள்.";

export type JobPostingPlanFaq = { question: string; answer: string };
export type JobPostingPlansLocale = "en" | "ta";

export const JOB_POSTING_PLANS_FAQS: JobPostingPlanFaq[] = [
  {
    question: "Is posting a job on MyChennaiCity free?",
    answer:
      "Yes, for one live job post per company or institution in each 30-day cycle. A household hiring one person can use that same free post. A second live vacancy in the same cycle needs the ₹299 pack.",
  },
  {
    question: "What does the ₹299 pack cover?",
    answer:
      "₹299 for 30 days covers up to 10 live vacancies from the same company or institution. The first post is already free. The pack is for the extra roles in that cycle.",
  },
  {
    question: "What does a ₹49 boost do?",
    answer:
      "A boosted post stays featured for 30 days. It sits at the top of the jobs list and can appear on the front page, in ad banners, and in other prominent places on mychennaicity.in. Boost is charged per post. It can sit on the free post or on a pack post.",
  },
  {
    question: "Do candidates pay to apply?",
    answer:
      "No. Candidates apply on the employer’s own call, WhatsApp, email, or form. MyChennaiCity does not collect CVs or take a fee from job seekers.",
  },
  {
    question: "How do I pay?",
    answer:
      "Send the plan on WhatsApp. The desk confirms the vacancies, the 30-day dates, and the amount before you pay. This page does not take a card payment. UPI checkout on the site will come later. WhatsApp is the payment step for now.",
  },
  {
    question: "What if we have 11 to 25 vacancies?",
    answer:
      "That is a larger pack. This page does not publish a rupee amount for 11 to 25 live vacancies. Write to the desk. The fee is confirmed in chat before anything goes live.",
  },
  {
    question: "What if we have more than 25 vacancies?",
    answer:
      "Write to the desk. A hiring drive above 25 live vacancies is confirmed in chat before anything goes live.",
  },
];

export const JOB_POSTING_PLANS_FAQS_TA: JobPostingPlanFaq[] = [
  {
    question: "MyChennaiCity-ல் வேலை போடுவது இலவசமா?",
    answer:
      "ஆம். ஒவ்வொரு நிறுவனம் அல்லது கல்வி நிறுவனத்திற்கும் 30 நாள் சுழற்சியில் ஒரு நேரடி வேலைப் பதிவு இலவசம். ஒருவரை வேலைக்கு எடுக்கும் வீடும் இதே இலவசப் பதிவைப் பயன்படுத்தலாம். அதே சுழற்சியில் இரண்டாவது காலியிடத்திற்கு ₹299 தொகுப்பு தேவை.",
  },
  {
    question: "₹299 தொகுப்பு எதை உள்ளடக்கியது?",
    answer:
      "30 நாளுக்கு ₹299, ஒரே நிறுவனம் அல்லது கல்வி நிறுவனத்தின் 10 நேரடி காலியிடங்கள் வரை. முதல் பதிவு ஏற்கனவே இலவசம். அந்தச் சுழற்சியில் கூடுதல் பதவிகளுக்கே இந்தத் தொகுப்பு.",
  },
  {
    question: "₹49 பூஸ்ட் என்ன செய்கிறது?",
    answer:
      "₹49 பூஸ்ட் செய்த பதிவு 30 நாள் சிறப்புப் பதிவாக இருக்கும். வேலைப் பட்டியலின் மேல் இருக்கும். mychennaicity.in முகப்பு, விளம்பரப் பட்டைகள், பிற முக்கிய இடங்களிலும் தெரியலாம். பூஸ்ட் ஒரு பதிவுக்கு ஒரு கட்டணம். இலவசப் பதிவிலோ தொகுப்புப் பதிவிலோ சேர்க்கலாம்.",
  },
  {
    question: "விண்ணப்பிக்க வேலை தேடுபவர் கட்டணம் செலுத்த வேண்டுமா?",
    answer:
      "இல்லை. விண்ணப்பம் நிறுவனத்தின் அழைப்பு, WhatsApp, மின்னஞ்சல் அல்லது படிவத்திலேயே. MyChennaiCity விண்ணப்பங்களைச் சேகரிக்காது. வேலை தேடுபவரிடம் கட்டணம் வாங்காது.",
  },
  {
    question: "எப்படிச் செலுத்துவது?",
    answer:
      "திட்டத்தை WhatsApp-ல் அனுப்புங்கள். காலியிடங்கள், 30 நாள் தேதிகள், தொகை ஆகியவற்றை மேசை உறுதி செய்த பிறகே செலுத்துங்கள். இந்தப் பக்கம் அட்டைக் கட்டணம் வாங்காது. தளத்தில் UPI செக்அவுட் பின்னர் வரும். இப்போது WhatsApp-தான் கட்டணப் படி.",
  },
  {
    question: "11 முதல் 25 காலியிடங்கள் இருந்தால்?",
    answer:
      "அது பெரிய தொகுப்பு. 11 முதல் 25 நேரடி காலியிடங்களுக்கு இந்தப் பக்கம் ரூபாய் தொகையை வெளியிடவில்லை. மேசைக்கு எழுதுங்கள். எதுவும் நேரலைக்கு வரும் முன் கட்டணம் அரட்டையில் உறுதி செய்யப்படும்.",
  },
  {
    question: "25-க்கு மேல் காலியிடங்கள் இருந்தால்?",
    answer:
      "மேசைக்கு எழுதுங்கள். 25-க்கு மேல் நேரடி காலியிடங்கள் உள்ள ஆட்சேர்ப்பு, எதுவும் நேரலைக்கு வரும் முன் அரட்டையில் உறுதி செய்யப்படும்.",
  },
];

export function jobPostingPlansFaqs(
  locale: JobPostingPlansLocale,
): JobPostingPlanFaq[] {
  return locale === "ta" ? JOB_POSTING_PLANS_FAQS_TA : JOB_POSTING_PLANS_FAQS;
}

export function jobPostingPlansPackPrefill(
  locale: JobPostingPlansLocale = "en",
): string {
  if (locale === "ta") {
    return [
      "[MyChennaiCity] வேலை விளம்பரத் தொகுப்பு வேண்டும்.",
      "நிறுவனம் அல்லது கல்வி நிறுவனம்:",
      "இந்த 30 நாள் சுழற்சியில் நேரடி காலியிடங்கள் (2 முதல் 10):",
      "திட்டம்: 30 நாளுக்கு ₹299",
      "ஏதேனும் பதிவை ₹49-க்கு பூஸ்ட் செய்யவா? ஆம் / இல்லை",
      "பதவிகள், சென்னை பகுதி, விண்ணப்பதாரர்கள் எங்களை எப்படி அணுக வேண்டும்:",
    ].join("\n");
  }
  return [
    "[MyChennaiCity] I want the job posting pack.",
    "Company or institution:",
    "Live vacancies this 30-day cycle (2 to 10):",
    "Plan: ₹299 for 30 days",
    "Boost any post for ₹49? yes / no",
    "Roles, Chennai area, and how candidates should reach us:",
  ].join("\n");
}

export function jobPostingPlansBoostPrefill(
  locale: JobPostingPlansLocale = "en",
): string {
  if (locale === "ta") {
    return [
      "[MyChennaiCity] ஒரு வேலைப் பதிவை பூஸ்ட் செய்ய வேண்டும்.",
      "நிறுவனம் அல்லது கல்வி நிறுவனம்:",
      "ஏற்கனவே நேரலையில் உள்ள பதவி, அல்லது புதிய பதவி:",
      "சென்னை பகுதி:",
      "பூஸ்ட்: 30 நாளுக்கு ₹49",
      "விண்ணப்பதாரர்கள் எங்களை எப்படி அணுக வேண்டும்:",
    ].join("\n");
  }
  return [
    "[MyChennaiCity] I want to boost a job post.",
    "Company or institution:",
    "Role already live, or the new role:",
    "Chennai area:",
    "Boost: ₹49 for 30 days",
    "How candidates should reach us:",
  ].join("\n");
}

export function jobPostingPlansLargePackPrefill(
  locale: JobPostingPlansLocale = "en",
): string {
  if (locale === "ta") {
    return [
      "[MyChennaiCity] 11 முதல் 25 காலியிடத் தொகுப்பு வேண்டும்.",
      "நிறுவனம் அல்லது கல்வி நிறுவனம்:",
      "இந்த 30 நாள் சுழற்சியில் நேரடி காலியிடங்கள் (11 முதல் 25):",
      "கட்டணத்தை அரட்டையில் உறுதி செய்யுங்கள்.",
      "ஏதேனும் பதிவை ₹49-க்கு பூஸ்ட் செய்யவா? ஆம் / இல்லை",
      "பதவிகள், சென்னை பகுதி, விண்ணப்பதாரர்கள் எங்களை எப்படி அணுக வேண்டும்:",
    ].join("\n");
  }
  return [
    "[MyChennaiCity] I want the 11 to 25 vacancy pack.",
    "Company or institution:",
    "Live vacancies this 30-day cycle (11 to 25):",
    "Please confirm the pack fee in chat.",
    "Boost any post for ₹49? yes / no",
    "Roles, Chennai area, and how candidates should reach us:",
  ].join("\n");
}

export function jobPostingPlansDeskPrefill(
  locale: JobPostingPlansLocale = "en",
): string {
  if (locale === "ta") {
    return [
      "[MyChennaiCity] 25-க்கு மேல் காலியிடங்கள் உள்ளன, அல்லது வேலை விளம்பரத் திட்டம் பற்றி கேள்வி.",
      "நிறுவனம் அல்லது கல்வி நிறுவனம்:",
      "நேரடி காலியிடங்கள் எத்தனை:",
      "சென்னை பகுதி:",
    ].join("\n");
  }
  return [
    "[MyChennaiCity] I have more than 25 vacancies, or a question about job posting plans.",
    "Company or institution:",
    "How many live vacancies:",
    "Chennai area:",
  ].join("\n");
}

export function jobBoostFollowUpMessage(input: {
  title: string;
  publicUrl: string;
}): string {
  return [
    "Boost this role for ₹49",
    input.title,
    input.publicUrl,
    "A featured boost keeps this post at the top of the jobs list for 30 days. It can also appear on the front page and in ad banners.",
    "Reply on WhatsApp if you want the boost. The desk confirms the dates before you pay.",
  ].join("\n");
}

export type JobPostingQuote = {
  vacancies: number;
  boosts: number;
  packFee: number;
  boostFee: number;
  total: number;
  needsDesk: boolean;
  largePack: boolean;
  summary: string;
};

export function quoteJobPostingPlan(
  vacancies: number,
  boosts: number,
  locale: JobPostingPlansLocale = "en",
): JobPostingQuote {
  const safeVacancies = Math.max(0, Math.floor(vacancies));
  const safeBoosts = Math.max(0, Math.floor(boosts));
  const largePack =
    safeVacancies >= JOB_POSTING_LARGE_PACK_MIN_VACANCIES &&
    safeVacancies <= JOB_POSTING_LARGE_PACK_MAX_VACANCIES;
  const needsDesk = safeVacancies > JOB_POSTING_PACK_MAX_VACANCIES;
  const packFee =
    safeVacancies > JOB_POSTING_FREE_POSTS && !needsDesk
      ? JOB_POSTING_PACK_FEE_INR
      : 0;
  const cappedBoosts = Math.min(safeBoosts, Math.max(safeVacancies, 0));
  const boostFee = cappedBoosts * JOB_POSTING_BOOST_FEE_INR;
  const total = needsDesk ? 0 : packFee + boostFee;

  let summary: string;
  if (locale === "ta") {
    if (safeVacancies <= 0) {
      summary = "திட்டத்தைப் பார்க்க குறைந்தது ஒரு காலியிடத்தைச் சேர்க்கவும்.";
    } else if (largePack) {
      summary =
        "11 முதல் 25 நேரடி காலியிடங்கள். பெரிய தொகுப்புக் கட்டணத்தை மேசை அரட்டையில் உறுதி செய்யும்.";
    } else if (needsDesk) {
      summary =
        "25-க்கு மேல் நேரடி காலியிடங்கள். பெரிய ஆட்சேர்ப்பை மேசை அரட்டையில் உறுதி செய்யும்.";
    } else if (packFee === 0 && boostFee === 0) {
      summary = "இந்த 30 நாள் சுழற்சிக்கு ஒரு இலவச வேலைப் பதிவு.";
    } else if (packFee === 0) {
      summary = `இலவசப் பதிவு, கூடுதலாக ${cappedBoosts} பூஸ்ட், ஒன்றுக்கு ₹${JOB_POSTING_BOOST_FEE_INR}.`;
    } else if (boostFee === 0) {
      summary = `${JOB_POSTING_PACK_MAX_VACANCIES} காலியிடங்கள் வரை ₹${JOB_POSTING_PACK_FEE_INR} தொகுப்பு.`;
    } else {
      summary = `₹${JOB_POSTING_PACK_FEE_INR} தொகுப்பு, கூடுதலாக ${cappedBoosts} பூஸ்ட்.`;
    }
  } else if (safeVacancies <= 0) {
    summary = "Add at least one vacancy to see a plan.";
  } else if (largePack) {
    summary =
      "11 to 25 live vacancies. The desk confirms the larger pack fee in chat.";
  } else if (needsDesk) {
    summary =
      "More than 25 live vacancies. The desk confirms a larger hiring drive in chat.";
  } else if (packFee === 0 && boostFee === 0) {
    summary = "One free job post for this 30-day cycle.";
  } else if (packFee === 0) {
    summary = `Free post, plus ${cappedBoosts} boost${cappedBoosts === 1 ? "" : "s"} at ₹${JOB_POSTING_BOOST_FEE_INR} each.`;
  } else if (boostFee === 0) {
    summary = `₹${JOB_POSTING_PACK_FEE_INR} pack for up to ${JOB_POSTING_PACK_MAX_VACANCIES} vacancies.`;
  } else {
    summary = `₹${JOB_POSTING_PACK_FEE_INR} pack, plus ${cappedBoosts} boost${cappedBoosts === 1 ? "" : "s"}.`;
  }

  return {
    vacancies: safeVacancies,
    boosts: cappedBoosts,
    packFee: needsDesk ? 0 : packFee,
    boostFee: needsDesk ? 0 : boostFee,
    total,
    needsDesk,
    largePack,
    summary,
  };
}
