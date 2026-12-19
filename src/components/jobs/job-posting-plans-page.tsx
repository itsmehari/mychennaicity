import Link from "next/link";
import { WhatsAppDeskButton } from "@/components/contact/whatsapp-desk-button";
import { DeskPostAnchor } from "@/components/free-posting/desk-post-context";
import { JobPostingPlanPicker } from "@/components/jobs/job-posting-plan-picker";
import {
  PageBreadcrumbs,
  interiorMainClassName,
} from "@/components/site/interior-chrome";
import { CHENNAI_SALARY_GUIDE_PATH } from "@/content/guides/chennai-salary-guide-2026";
import {
  JOB_POSTING_BOOST_DAYS,
  JOB_POSTING_BOOST_FEE_INR,
  JOB_POSTING_CYCLE_DAYS,
  JOB_POSTING_LARGE_PACK_MAX_VACANCIES,
  JOB_POSTING_LARGE_PACK_MIN_VACANCIES,
  JOB_POSTING_PACK_FEE_INR,
  JOB_POSTING_PACK_MAX_VACANCIES,
  JOB_POSTING_PLANS_DESCRIPTION,
  JOB_POSTING_PLANS_DESCRIPTION_TA,
  JOB_POSTING_PLANS_PATH,
  JOB_POSTING_PLANS_TA_PATH,
  JOB_POSTING_PLANS_TITLE,
  JOB_POSTING_PLANS_TITLE_TA,
  jobPostingPlansBoostPrefill,
  jobPostingPlansDeskPrefill,
  jobPostingPlansFaqs,
  jobPostingPlansLargePackPrefill,
  jobPostingPlansPackPrefill,
  type JobPostingPlansLocale,
} from "@/content/jobs/job-posting-plans";
import { getSiteUrl } from "@/lib/env";
import { buildFaqPageJsonLdFromItems } from "@/lib/seo/faq-jsonld";

export function JobPostingPlansPage({
  locale = "en",
}: {
  locale?: JobPostingPlansLocale;
}) {
  const ta = locale === "ta";
  const path = ta ? JOB_POSTING_PLANS_TA_PATH : JOB_POSTING_PLANS_PATH;
  const title = ta ? JOB_POSTING_PLANS_TITLE_TA : JOB_POSTING_PLANS_TITLE;
  const description = ta
    ? JOB_POSTING_PLANS_DESCRIPTION_TA
    : JOB_POSTING_PLANS_DESCRIPTION;
  const faqs = jobPostingPlansFaqs(locale);
  const pageUrl = `${getSiteUrl()}${path}`;
  const faqLd = buildFaqPageJsonLdFromItems(faqs, {
    pageUrl,
    fragment: "job-plans-faq",
  });
  const offerLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: title,
    url: pageUrl,
    itemListElement: [
      {
        "@type": "Offer",
        name: ta ? "மாதாந்திர இலவச வேலைப் பதிவு" : "Monthly free job post",
        price: "0",
        priceCurrency: "INR",
        description: ta
          ? `ஒவ்வொரு நிறுவனம் அல்லது கல்வி நிறுவனத்திற்கும் ${JOB_POSTING_CYCLE_DAYS} நாளுக்கு ஒரு நேரடி வேலைப் பதிவு.`
          : `One live job post per company or institution every ${JOB_POSTING_CYCLE_DAYS} days.`,
      },
      {
        "@type": "Offer",
        name: ta ? "காலியிடத் தொகுப்பு" : "Vacancy pack",
        price: String(JOB_POSTING_PACK_FEE_INR),
        priceCurrency: "INR",
        description: ta
          ? `${JOB_POSTING_CYCLE_DAYS} நாளுக்கு ${JOB_POSTING_PACK_MAX_VACANCIES} நேரடி காலியிடங்கள் வரை.`
          : `Up to ${JOB_POSTING_PACK_MAX_VACANCIES} live vacancies for ${JOB_POSTING_CYCLE_DAYS} days.`,
      },
      {
        "@type": "Offer",
        name: ta ? "பூஸ்ட் செய்த வேலைப் பதிவு" : "Boosted job post",
        price: String(JOB_POSTING_BOOST_FEE_INR),
        priceCurrency: "INR",
        description: ta
          ? `${JOB_POSTING_BOOST_DAYS} நாள் சிறப்பு இடம்.`
          : `Featured placement for ${JOB_POSTING_BOOST_DAYS} days.`,
      },
    ],
  };
  const webLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: pageUrl,
    inLanguage: ta ? "ta-IN" : "en-IN",
  };

  const compareRows = ta
    ? ([
        ["30 நாளில் நேரடி காலியிடங்கள்", "1", `${JOB_POSTING_PACK_MAX_VACANCIES} வரை`, "பூஸ்ட் செய்யும் பதிவு"],
        ["பொது வேலைப் பக்கம்", "ஆம்", "ஆம்", "ஆம்"],
        ["வேலைப் பலகையில் வழக்கமான இடம்", "ஆம்", "ஆம்", "ஆம்"],
        ["வேலைப் பட்டியலின் மேல்", "இல்லை", "இல்லை", "ஆம்"],
        ["முகப்பு மற்றும் முக்கிய இடங்கள்", "இல்லை", "இல்லை", "ஆம்"],
        ["விளம்பரப் பட்டைகள்", "இல்லை", "இல்லை", "ஆம்"],
        ["விலை", "₹0", `₹${JOB_POSTING_PACK_FEE_INR} / மாதம்`, `₹${JOB_POSTING_BOOST_FEE_INR} / பதிவு`],
      ] as const)
    : ([
        ["Live vacancies in 30 days", "1", `Up to ${JOB_POSTING_PACK_MAX_VACANCIES}`, "Same as the post you boost"],
        ["Public job page", "Yes", "Yes", "Yes"],
        ["Standard place on the jobs board", "Yes", "Yes", "Yes"],
        ["Top of the jobs list", "No", "No", "Yes"],
        ["Front page and prominent places", "No", "No", "Yes"],
        ["Ad banners", "No", "No", "Yes"],
        ["Price", "₹0", `₹${JOB_POSTING_PACK_FEE_INR} / month`, `₹${JOB_POSTING_BOOST_FEE_INR} / post`],
      ] as const);

  return (
    <div className={`${interiorMainClassName} mcc-job-plans`} lang={ta ? "ta" : "en"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      <PageBreadcrumbs
        items={[
          { label: ta ? "முகப்பு" : "Home", href: "/" },
          { label: ta ? "சென்னை வேலைகள்" : "Jobs in Chennai", href: "/chennai-jobs" },
          { label: ta ? "வேலை விளம்பரத் திட்டங்கள்" : "Job posting plans" },
        ]}
      />

      <section className="mcc-job-plans__hero">
        <p className="mcc-job-plans__hero-kicker">
          {ta ? "நிறுவனங்கள் · சென்னை" : "Employers · Chennai"}
        </p>
        <h1>
          {ta ? (
            <>
              சென்னையில் வேலை விளம்பரத் <em>திட்டங்கள்</em>
            </>
          ) : (
            <>
              Job posting plans in <em>Chennai</em>
            </>
          )}
        </h1>
        <p className="mcc-job-plans__hero-lede">
          {ta
            ? `ஒவ்வொரு நிறுவனம் அல்லது கல்வி நிறுவனத்திற்கும் 30 நாளுக்கு ஒரு வேலைப் பதிவு இலவசம். ஒன்றுக்கு மேல் காலியிடம் இருந்தால் தொகுப்பு மாதம் ₹${JOB_POSTING_PACK_FEE_INR}, ${JOB_POSTING_PACK_MAX_VACANCIES} காலியிடங்கள் வரை. ஒரு பதிவை ₹${JOB_POSTING_BOOST_FEE_INR}-க்கு பூஸ்ட் செய்தால் ${JOB_POSTING_BOOST_DAYS} நாள் பட்டியலின் மேல், முகப்பில், விளம்பரப் பட்டைகளில் தெரியலாம்.`
            : `One job post is free every 30 days for each company or institution. Hire for more than one vacancy and the pack is ₹${JOB_POSTING_PACK_FEE_INR} a month, up to ${JOB_POSTING_PACK_MAX_VACANCIES} vacancies. Boost a post for ₹${JOB_POSTING_BOOST_FEE_INR} and it can sit at the top of the list, on the front page, and in ad banners for ${JOB_POSTING_BOOST_DAYS} days.`}
        </p>
        <div className="mcc-job-plans__hero-actions">
          <DeskPostAnchor kind="job" className="mcc-supply-cta mcc-supply-cta--on-dark">
            {ta ? "இலவச வேலையைப் போடுங்கள்" : "Post the free job"}
          </DeskPostAnchor>
          <a href="#plans" className="mcc-job-plans__ghost">
            {ta ? "மூன்று திட்டங்களைப் பாருங்கள்" : "See the three plans"}
          </a>
          <Link href="/chennai-jobs" className="mcc-job-plans__ghost">
            {ta ? "திறந்த வேலைகளைப் பாருங்கள்" : "Browse open jobs"}
          </Link>
          <Link
            href={ta ? JOB_POSTING_PLANS_PATH : JOB_POSTING_PLANS_TA_PATH}
            className="mcc-job-plans__ghost"
          >
            {ta ? "English" : "தமிழ்"}
          </Link>
        </div>
        <div className="mcc-job-plans__price-row">
          <div className="mcc-job-plans__price-chip">
            <strong>₹0</strong>
            <span>
              {ta ? "1 இலவசப் பதிவு · 30 நாள் சுழற்சி" : "1 free post · 30-day cycle"}
            </span>
          </div>
          <div className="mcc-job-plans__price-chip">
            <strong>₹{JOB_POSTING_PACK_FEE_INR}</strong>
            <span>
              {ta
                ? `2 முதல் ${JOB_POSTING_PACK_MAX_VACANCIES} காலியிடங்கள் · மாதம்`
                : `2 to ${JOB_POSTING_PACK_MAX_VACANCIES} vacancies · per month`}
            </span>
          </div>
          <div className="mcc-job-plans__price-chip">
            <strong>₹{JOB_POSTING_BOOST_FEE_INR}</strong>
            <span>
              {ta
                ? "பூஸ்ட் / சிறப்புப் பதிவு · 30 நாள்"
                : "Boosted / featured post · 30 days"}
            </span>
          </div>
        </div>
      </section>

      <section className="mcc-job-plans__section" id="plans" aria-labelledby="job-plans-cards">
        <p className="mcc-job-plans__kicker">
          {ta ? "மூன்று தெளிவான சலுகைகள்" : "Three clear offers"}
        </p>
        <h2 id="job-plans-cards">
          {ta
            ? "இலவசமாகத் தொடங்குங்கள். கூடுதல் பதவி அல்லது கூடுதல் பார்வை தேவைப்படும்போது செலுத்துங்கள்."
            : "Start free. Pay when you need more roles or more eyes."}
        </h2>
        <p className="mcc-job-plans__muted">
          {ta
            ? "ஒரு இலவசப் பதிவு ஒரு கடை அல்லது பள்ளியைப் பலகையில் வைக்கும். தொகுப்பு, ஒன்றுக்கு மேல் நேரடி காலியிடம் உள்ள நிறுவனத்திற்கு. பூஸ்ட், முதலில் தெரிய வேண்டிய பதவிக்கு."
            : "One free post keeps a shop or school on the board. The pack is for a company or institution with more than one live vacancy. The boost is for a role that needs to be seen first."}
        </p>
        <div className="mcc-job-plans__cards">
          <article className="mcc-job-plans__card">
            <h3>{ta ? "மாதாந்திர இலவசப் பதிவு" : "Free monthly post"}</h3>
            <p className="mcc-job-plans__card-price">
              ₹0 <small>{ta ? "/ 30 நாள்" : "/ 30 days"}</small>
            </p>
            <ul>
              <li>
                {ta
                  ? "ஒரு நிறுவனம் அல்லது கல்வி நிறுவனத்திற்கு ஒரு நேரடி வேலைப் பதிவு"
                  : "One live job post per company or institution"}
              </li>
              <li>
                {ta
                  ? "ஒருவரை வேலைக்கு எடுக்கும் வீடும் இந்தப் பதிவைப் பயன்படுத்தலாம்"
                  : "A household hiring one person can use this post"}
              </li>
              <li>
                {ta
                  ? "சென்னை வேலைப் பலகையில் பொதுப் பக்கம்"
                  : "Public page on the Chennai jobs board"}
              </li>
              <li>
                {ta
                  ? "விண்ணப்பம் உங்கள் அழைப்பு, WhatsApp அல்லது படிவத்தில்"
                  : "Candidates apply on your call, WhatsApp, or form"}
              </li>
            </ul>
            <DeskPostAnchor kind="job" className="mcc-supply-cta">
              {ta ? "இலவச வேலையைப் போடுங்கள்" : "Post the free job"}
            </DeskPostAnchor>
          </article>

          <article className="mcc-job-plans__card mcc-job-plans__card--featured">
            <p className="mcc-job-plans__badge">
              {ta ? "ஒன்றுக்கு மேல் காலியிடம்" : "For more than one vacancy"}
            </p>
            <h3>{ta ? "காலியிடத் தொகுப்பு" : "Vacancy pack"}</h3>
            <p className="mcc-job-plans__card-price">
              ₹{JOB_POSTING_PACK_FEE_INR} <small>{ta ? "/ மாதம்" : "/ month"}</small>
            </p>
            <ul>
              <li>
                {ta
                  ? `2 முதல் ${JOB_POSTING_PACK_MAX_VACANCIES} நேரடி காலியிடங்கள் உள்ள நிறுவனம் அல்லது கல்வி நிறுவனம்`
                  : `For a company or institution with 2 to ${JOB_POSTING_PACK_MAX_VACANCIES} live vacancies`}
              </li>
              <li>
                {ta
                  ? "இலவசப் பதிவின் அதே 30 நாள் சுழற்சி"
                  : "Same 30-day cycle as the free post"}
              </li>
              <li>
                {ta
                  ? "ஒவ்வொரு பதவிக்கும் தனிப் பொதுப் பக்கம்"
                  : "Each role still gets its own public page"}
              </li>
              <li>
                {ta
                  ? "அந்தப் பதிவுகளில் எதற்கும் பூஸ்ட் சேர்க்கலாம்"
                  : "Add a boost to any of those posts"}
              </li>
            </ul>
            <WhatsAppDeskButton
              text={jobPostingPlansPackPrefill(locale)}
              source="job_plans_pack"
              className="mcc-supply-cta"
            >
              {ta ? "தொகுப்பை WhatsApp-ல் அனுப்புங்கள்" : "Send the pack on WhatsApp"}
            </WhatsAppDeskButton>
          </article>

          <article className="mcc-job-plans__card mcc-job-plans__card--boost">
            <p className="mcc-job-plans__badge">
              {ta ? "சிறப்பு இடம்" : "Featured placement"}
            </p>
            <h3>{ta ? "பூஸ்ட் செய்த பதிவு" : "Boosted post"}</h3>
            <p className="mcc-job-plans__card-price">
              ₹{JOB_POSTING_BOOST_FEE_INR}{" "}
              <small>{ta ? "/ பதிவு · 30 நாள்" : "/ post · 30 days"}</small>
            </p>
            <ul>
              <li>{ta ? "வேலைப் பட்டியலின் மேல்" : "Top of the jobs list"}</li>
              <li>
                {ta
                  ? "முகப்பு மற்றும் பிற முக்கிய இடங்கள்"
                  : "Front page and other prominent places"}
              </li>
              <li>
                {ta
                  ? "பூஸ்ட் நேரலையில் இருக்கும்போது விளம்பரப் பட்டைகள்"
                  : "Ad banners while the boost is live"}
              </li>
              <li>
                {ta
                  ? "இலவசப் பதிவிலோ தொகுப்புப் பதிவிலோ வேலை செய்யும்"
                  : "Works on the free post or a pack post"}
              </li>
            </ul>
            <WhatsAppDeskButton
              text={jobPostingPlansBoostPrefill(locale)}
              source="job_plans_boost"
              className="mcc-supply-cta"
            >
              {ta ? "ஒரு பதிவை பூஸ்ட் செய்" : "Boost a post"}
            </WhatsAppDeskButton>
          </article>
        </div>
      </section>

      <JobPostingPlanPicker locale={locale} />

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-places">
        <p className="mcc-job-plans__kicker">
          {ta ? "பூஸ்ட் எங்கே தெரியும்" : "Where a boost shows"}
        </p>
        <h2 id="job-plans-places">
          {ta
            ? "சிறப்புப் பதிவு என்றால் வேலை தவறவிடக் கடினம்."
            : "Featured means the job is harder to miss."}
        </h2>
        <p className="mcc-job-plans__muted">
          {ta
            ? "வழக்கமான பதிவு பலகையில் வழக்கமான வரிசையில் இருக்கும். பூஸ்ட் செய்த பதிவு சிறப்பு அட்டை. அந்த நாளின் நேரலைப் பக்கங்களைப் பொறுத்து இடம் மாறும். பூஸ்ட் தொடங்கும் முன் மேசை இடங்களை உறுதி செய்யும்."
            : "A standard post stays on the board in the usual order. A boosted post is the featured card. Placement depends on the live pages that day. The desk confirms the slots before the boost starts."}
        </p>
        <div className="mcc-job-plans__places">
          <div className="mcc-job-plans__board" aria-hidden="true">
            <div className="mcc-job-plans__board-row mcc-job-plans__board-row--boost">
              <span>
                {ta
                  ? "சிறப்பு · ஆபிஸ் அசிஸ்டென்ட், கிண்டி"
                  : "Featured · Office assistant, Guindy"}
              </span>
              <span>{ta ? "பூஸ்ட்" : "Boost"}</span>
            </div>
            <div className="mcc-job-plans__board-row mcc-job-plans__board-row--boost">
              <span>
                {ta
                  ? "சிறப்பு · ஸ்டாஃப் நர்ஸ், அடையாறு"
                  : "Featured · Staff nurse, Adyar"}
              </span>
              <span>{ta ? "பூஸ்ட்" : "Boost"}</span>
            </div>
            <div className="mcc-job-plans__board-row mcc-job-plans__board-row--plain">
              <span>
                {ta ? "கணக்கு உதவியாளர், டி. நகர்" : "Accounts helper, T. Nagar"}
              </span>
              <span>{ta ? "வழக்கமான" : "Standard"}</span>
            </div>
            <div className="mcc-job-plans__board-row mcc-job-plans__board-row--plain">
              <span>
                {ta ? "டெலிவரி ரைடர், வேளச்சேரி" : "Delivery rider, Velachery"}
              </span>
              <span>{ta ? "வழக்கமான" : "Standard"}</span>
            </div>
          </div>
          <div className="mcc-job-plans__place-list">
            <article>
              <h3>{ta ? "பட்டியலின் மேல்" : "Top of the list"}</h3>
              <p>
                {ta ? (
                  <>
                    பூஸ்ட் செய்த பதவிகள்{" "}
                    <Link href="/chennai-jobs">சென்னை வேலைகள்</Link> மற்றும்{" "}
                    <Link href="/chennai-jobs/openings">திறந்த வேலைகள்</Link>{" "}
                    பக்கங்களில் வழக்கமான பதிவுகளுக்கு மேல் இருக்கும்.
                  </>
                ) : (
                  <>
                    Boosted roles sit above standard posts on{" "}
                    <Link href="/chennai-jobs">Jobs in Chennai</Link> and{" "}
                    <Link href="/chennai-jobs/openings">open jobs</Link>.
                  </>
                )}
              </p>
            </article>
            <article>
              <h3>{ta ? "முகப்பு" : "Front page"}</h3>
              <p>
                {ta ? (
                  <>
                    30 நாள் பூஸ்ட் நேரலையில் இருக்கும்போது சிறப்பு வேலைகள்{" "}
                    <Link href="/">MyChennaiCity முகப்பில்</Link> தெரியலாம்.
                  </>
                ) : (
                  <>
                    Featured jobs can appear on the{" "}
                    <Link href="/">MyChennaiCity home page</Link> while the 30-day
                    boost is live.
                  </>
                )}
              </p>
            </article>
            <article>
              <h3>
                {ta ? "விளம்பரப் பட்டைகள் மற்றும் முக்கிய இடங்கள்" : "Ad banners and prominent places"}
              </h3>
              <p>
                {ta
                  ? "பூஸ்ட் தளத்தின் வேலை விளம்பரப் பட்டைகளிலும், செய்தி மற்றும் உள்ளூர் கருவிகளுக்காக வாசகர்கள் ஏற்கனவே திறக்கும் பக்கங்களிலும் ஓடலாம்."
                  : "A boost can also run in the site’s job banners and other prominent slots, including pages readers already open for news and local tools."}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-compare">
        <h2 id="job-plans-compare">{ta ? "திட்டங்களை ஒப்பிடுங்கள்" : "Compare the plans"}</h2>
        <div className="mcc-job-plans__table-wrap">
          <table className="mcc-job-plans__table">
            <thead>
              <tr>
                <th>{ta ? "கிடைப்பது" : "What you get"}</th>
                <th>{ta ? "இலவசப் பதிவு" : "Free post"}</th>
                <th>
                  {ta
                    ? `₹${JOB_POSTING_PACK_FEE_INR} தொகுப்பு`
                    : `₹${JOB_POSTING_PACK_FEE_INR} pack`}
                </th>
                <th>
                  {ta
                    ? `₹${JOB_POSTING_BOOST_FEE_INR} பூஸ்ட்`
                    : `₹${JOB_POSTING_BOOST_FEE_INR} boost`}
                </th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-steps">
        <h2 id="job-plans-steps">{ta ? "பதிவு எப்படி நடக்கிறது" : "How posting works"}</h2>
        <ol className="mcc-job-plans__steps">
          <li>
            <span>01</span>
            <strong>{ta ? "திட்டத்தைத் தேர்ந்தெடுங்கள்" : "Pick the plan"}</strong>
            <p>
              {ta
                ? "ஒரு பதவி இலவசம். கூடுதல் பதவிகளுக்குத் தொகுப்பு. பதவி அவசரம் என்றால் பூஸ்ட் சேர்க்கவும்."
                : "One role is free. More roles use the pack. Add a boost if the role is urgent."}
            </p>
          </li>
          <li>
            <span>02</span>
            <strong>{ta ? "WhatsApp அனுப்புங்கள்" : "Send WhatsApp"}</strong>
            <p>
              {ta
                ? "இந்தப் பக்கத்தின் பொத்தானைப் பயன்படுத்துங்கள். பதவி, நிறுவனம், சென்னை பகுதி, விண்ணப்பதாரர்கள் உங்களை எப்படி அணுக வேண்டும் என்பதைச் சேர்க்கவும். கட்டணம் இப்போது WhatsApp-லேயே."
                : "Use the button on this page. Add the role, company, Chennai area, and how candidates should reach you. Payment stays on WhatsApp for now."}
            </p>
          </li>
          <li>
            <span>03</span>
            <strong>{ta ? "மேசை சரிபார்ப்பு" : "Desk check"}</strong>
            <p>
              {ta
                ? "மேசை திட்டம், தேதிகள், தொகையை உறுதி செய்யும். பிறகு அறிவிப்பு நேரலைக்கு வரும்."
                : "The desk confirms the plan, the dates, and the amount. Then the notice goes live."}
            </p>
          </li>
          <li>
            <span>04</span>
            <strong>
              {ta ? "விண்ணப்பம் உங்களிடமே" : "Candidates apply to you"}
            </strong>
            <p>
              {ta
                ? "விண்ணப்பம் உங்கள் வழியிலேயே. பொது வேலை இணைப்பை உங்கள் அரட்டைகளில் பகிருங்கள்."
                : "Applications stay on your channel. Share the public job link in your own chats."}
            </p>
          </li>
        </ol>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-who">
        <h2 id="job-plans-who">{ta ? "இந்தத் திட்டங்கள் யாருக்கு" : "Who these plans are for"}</h2>
        <p className="mcc-job-plans__muted">
          {ta ? (
            <>
              டி. நகர் கடைகள், அடையாறு மருத்துவமனைகள், பள்ளிகள், அம்பத்தூர்
              தொழிற்சாலைகள், OMR அலுவலகங்கள், ஒன்றுக்கு மேல் பதவி எடுக்கும்
              நிறுவனங்கள். உங்கள் அறிவிப்பை அனுப்பும் முன் நேரலைப் பலகையில் ஒரு
              அறிவிப்பு எப்படித் தெரிகிறது என்று பாருங்கள். சம்பளச் சூழல்{" "}
              <Link href={CHENNAI_SALARY_GUIDE_PATH}>சென்னை சம்பள வழிகாட்டி</Link>
              யில். வேலைக்குத் தயாராக இருப்பவர்கள்{" "}
              <Link href="/chennai-jobs/looking-for-work">வேலை தேடுகிறேன்</Link>{" "}
              பக்கத்தில்.
            </>
          ) : (
            <>
              Shops in T. Nagar, clinics in Adyar, schools, factories in Ambattur,
              offices on OMR, and institutions hiring more than one role. Read how a
              notice looks on the live board before you send yours. Salary context
              sits on the{" "}
              <Link href={CHENNAI_SALARY_GUIDE_PATH}>Chennai salary guide</Link>.
              People who are available are on{" "}
              <Link href="/chennai-jobs/looking-for-work">looking for work</Link>.
            </>
          )}
        </p>
      </section>

      <section className="mcc-job-plans__section" id="job-plans-faq" aria-labelledby="job-plans-faq-title">
        <h2 id="job-plans-faq-title">{ta ? "கேள்விகள்" : "Questions"}</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-[var(--border)] px-4 py-3"
            >
              <summary className="cursor-pointer font-semibold">{item.question}</summary>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-large">
        <h2 id="job-plans-large">
          {ta
            ? `${JOB_POSTING_LARGE_PACK_MIN_VACANCIES} முதல் ${JOB_POSTING_LARGE_PACK_MAX_VACANCIES} காலியிடங்கள்?`
            : `${JOB_POSTING_LARGE_PACK_MIN_VACANCIES} to ${JOB_POSTING_LARGE_PACK_MAX_VACANCIES} vacancies?`}
        </h2>
        <p className="mcc-job-plans__muted">
          {ta
            ? `இது பெரிய தொகுப்பு. ${JOB_POSTING_LARGE_PACK_MIN_VACANCIES} முதல் ${JOB_POSTING_LARGE_PACK_MAX_VACANCIES} நேரடி காலியிடங்களுக்கு இந்தப் பக்கம் ரூபாய் தொகையை வெளியிடவில்லை. மேசை கட்டணத்தை அரட்டையில் உறுதி செய்யும்.`
            : `This is a larger pack. This page does not publish a rupee amount for ${JOB_POSTING_LARGE_PACK_MIN_VACANCIES} to ${JOB_POSTING_LARGE_PACK_MAX_VACANCIES} live vacancies. The desk confirms the fee in chat.`}
        </p>
        <div className="mt-4">
          <WhatsAppDeskButton
            text={jobPostingPlansLargePackPrefill(locale)}
            source="job_plans_large_pack"
            className="mcc-supply-cta"
          >
            {ta ? "11–25 தொகுப்பைக் கேளுங்கள்" : "Ask about the 11–25 pack"}
          </WhatsAppDeskButton>
        </div>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-more">
        <h2 id="job-plans-more">
          {ta
            ? `${JOB_POSTING_LARGE_PACK_MAX_VACANCIES}-க்கு மேல் காலியிடங்கள்?`
            : `More than ${JOB_POSTING_LARGE_PACK_MAX_VACANCIES} vacancies?`}
        </h2>
        <p className="mcc-job-plans__muted">
          {ta
            ? "பெரிய ஆட்சேர்ப்புக்கு மேசைக்கு எழுதுங்கள். எதுவும் நேரலைக்கு வரும் முன் அரட்டையில் உறுதி செய்யப்படும்."
            : "Write to the desk for a larger hiring drive. The desk confirms it in chat before anything goes live."}
        </p>
        <div className="mt-4">
          <WhatsAppDeskButton
            text={jobPostingPlansDeskPrefill(locale)}
            source="job_plans_desk"
            className="mcc-supply-cta"
          >
            {ta ? "பெரிய ஆட்சேர்ப்பைக் கேளுங்கள்" : "Ask about a larger pack"}
          </WhatsAppDeskButton>
        </div>
      </section>

      <section className="mcc-job-plans__section" aria-labelledby="job-plans-links">
        <h2 id="job-plans-links">{ta ? "தொடர்புடைய பக்கங்கள்" : "Related pages"}</h2>
        <div className="mcc-job-plans__links">
          <Link href="/post-a-job-in-chennai">
            {ta ? "வேலை எப்படிப் போடுவது" : "How to post a job"}
          </Link>
          <Link href="/chennai-jobs">{ta ? "சென்னை வேலைகள்" : "Jobs in Chennai"}</Link>
          <Link href="/chennai-jobs/openings">
            {ta ? "திறந்த வேலைகள்" : "Open jobs"}
          </Link>
          <Link href="/post-free">{ta ? "இலவசமாகப் போடுங்கள்" : "Post for free"}</Link>
          <Link href="/guides/chennai-tech-careers">
            {ta ? "வேலை விளம்பரத்தை எப்படிப் படிப்பது" : "How to read job ads"}
          </Link>
          <Link href={CHENNAI_SALARY_GUIDE_PATH}>
            {ta ? "சம்பள வழிகாட்டி 2026" : "Salary guide 2026"}
          </Link>
          <Link href="/contact#jobs">
            {ta ? "வேலை மேசையைத் தொடர்பு கொள்ளுங்கள்" : "Contact the jobs desk"}
          </Link>
          <Link href="/contact#advertise">{ta ? "விளம்பரம்" : "Advertise"}</Link>
          <Link href={ta ? JOB_POSTING_PLANS_PATH : JOB_POSTING_PLANS_TA_PATH}>
            {ta ? "English plans" : "தமிழ் திட்டங்கள்"}
          </Link>
        </div>
      </section>

      <p className="mcc-job-plans__fine">
        {ta
          ? "விலைகள் இந்தப் பக்கத்தில் வெளியிட்ட ரூபாயில். GST பொருந்தினால், செலுத்தும் முன் மேசை மொத்தத்தை WhatsApp-ல் உறுதி செய்யும். பதிவு உண்மையான சென்னை காலியிடமாக இருக்க வேண்டும். MyChennaiCity வேலை கிடைக்கும் என்று உத்தரவாதம் அளிக்காது. வேலை பெற நிறுவனத்திற்கு வேலை தேடுபவர் பணம் செலுத்தக் கூடாது. தளத்தில் UPI செக்அவுட் பின்னர் வரும். "
          : "Prices are in rupees as published on this page. If GST applies, the desk confirms the total on WhatsApp before you pay. A listing still has to qualify as a real Chennai opening. MyChennaiCity does not guarantee a hire. Candidates should never pay an employer to get a job. UPI checkout on the site will come later. "}
        <Link href="/terms">{ta ? "விதிமுறைகள்" : "Terms"}</Link>
        {ta ? " மற்றும் " : " and "}
        <Link href="/contact#jobs">{ta ? "திருத்தங்கள்" : "corrections"}</Link>.
      </p>
    </div>
  );
}
