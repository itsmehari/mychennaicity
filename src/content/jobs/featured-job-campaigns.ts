import { jobEnglishSlug } from "@/lib/jobs/job-language";

/**
 * Time-boxed job features. English slug is the key; the Tamil twin comes from
 * `job-language`. A campaign drops off the morning after `until` (IST, inclusive).
 * Add a row here — do not hardcode these slugs in page components.
 */
export type FeaturedJobCampaign = {
  id: string;
  englishSlug: string;
  /** Inclusive first day, YYYY-MM-DD, Asia/Kolkata. Omit to start immediately. */
  from?: string;
  /** Inclusive last day, YYYY-MM-DD, Asia/Kolkata. */
  until: string;
  /** Area hubs where the workplace sits in or beside the belt. */
  areaHubSlugs: readonly string[];
  contextEn: string;
  contextTa: string;
};

/** Grandmoss Energy Porur front desk through 19 Mar 2027. Thambi Vilas Cafe Navalur four roles through 19 Mar 2027. SHANVI OKOK TAXI Guindy telecaller through 19 Mar 2027. Seyan Imaging T. Nagar document scanning through 17 Mar 2027. VIHANA ENTERPRISES Guindy office staff through 16 Mar 2027. Bollineni Group AGM/DGM Projects through 15 Mar 2027. Hitey Vadapalani three roles through 15 Mar 2027. TI Cycles Ambattur warehouse associate through 13 Mar 2027. A Power Associates St Thomas Mount through 12 Mar 2027. SOURCECORP Anna Nagar BDE and Team Leader through 29 Dec 2026. Assetowns Padur OMR six-pack through 17 Jan 2027. Casting studio through 13 Dec 2026. Guindy office assistant through 1 Dec 2026. Lenskart walk-in through 27 Nov 2026. Wedding Assist Guindy telesales through 23 Feb 2027. */
export const FEATURED_JOB_CAMPAIGNS: readonly FeaturedJobCampaign[] = [
  {
    id: "grandmoss-energy-front-desk-porur-2026-12",
    englishSlug:
      "front-desk-admin-assistant-grandmoss-energy-porur-december-2026",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["valasaravakkam-porur"],
    contextEn:
      "Female Front Desk & Admin Assistant — Grandmoss Energy, Porur. ₹12,000–₹15,000 a month. Tally preferred; training provided. Call or WhatsApp 98404 94094.",
    contextTa:
      "பெண் ஃபிரண்ட் டெஸ்க் மற்றும் அட்மின் அசிஸ்டென்ட் — Grandmoss Energy, போரூர். மாதம் ₹12,000–₹15,000. Tally விருப்பம்; பயிற்சி தரப்படும். அழைப்பு அல்லது WhatsApp 98404 94094.",
  },
  {
    id: "thambi-vilas-assistant-chef-navalur-2026-12",
    englishSlug: "assistant-chef-thambi-vilas-cafe-navalur-december-2026",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Assistant Chef — Thambi Vilas Cafe, Navalur. Two seats. Gents accommodation and food provided. Call 87549 73833 or 81245 37432.",
    contextTa:
      "அசிஸ்டென்ட் செஃப் — Thambi Vilas Cafe, நாவலூர். இரண்டு இடங்கள். ஆண்கள் தங்குமிடம் மற்றும் உணவு. அழைப்பு 87549 73833 அல்லது 81245 37432.",
  },
  {
    id: "thambi-vilas-team-members-navalur-2026-12",
    englishSlug: "team-member-south-indian-restaurant-navalur-chennai",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Team Members (Kitchen & Service) — Thambi Vilas Cafe, Navalur. Eight seats. Gents accommodation and food provided. Call 87549 73833.",
    contextTa:
      "டீம் மெம்பர்கள் (சமையலறை மற்றும் சேவை) — Thambi Vilas Cafe, நாவலூர். எட்டு இடங்கள். ஆண்கள் தங்குமிடம் மற்றும் உணவு. அழைப்பு 87549 73833.",
  },
  {
    id: "thambi-vilas-shift-incharge-navalur-2026-12",
    englishSlug: "shift-in-charge-south-indian-restaurant-navalur-chennai",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Shift Incharge — Thambi Vilas Cafe, Navalur. Two seats. Gents accommodation and food provided. Call 87549 73833 or 81245 37432.",
    contextTa:
      "ஷிப்ட் இன்சார்ஜ் — Thambi Vilas Cafe, நாவலூர். இரண்டு இடங்கள். ஆண்கள் தங்குமிடம் மற்றும் உணவு. அழைப்பு 87549 73833 அல்லது 81245 37432.",
  },
  {
    id: "thambi-vilas-restaurant-manager-navalur-2026-12",
    englishSlug: "restaurant-manager-south-indian-restaurant-navalur-chennai",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Restaurant Manager — Thambi Vilas Cafe, Navalur. One seat. Gents accommodation and food provided. Call 87549 73833 or 81245 37432.",
    contextTa:
      "ரெஸ்டாரன்ட் மேலாளர் — Thambi Vilas Cafe, நாவலூர். ஒரு இடம். ஆண்கள் தங்குமிடம் மற்றும் உணவு. அழைப்பு 87549 73833 அல்லது 81245 37432.",
  },
  {
    id: "shanvi-okok-taxi-telecaller-guindy-2026-12",
    englishSlug: "telecaller-shanvi-okok-taxi-guindy-december-2026",
    from: "2026-12-19",
    until: "2027-03-19",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "Telecaller — SHANVI OKOK TAXI, Guindy. ₹15,000–₹20,000 a month plus weekly incentive. Freshers and 1–2 years. Call 73053 60999 or walk in.",
    contextTa:
      "டெலிகாலர் — SHANVI OKOK TAXI, கிண்டி. மாதம் ₹15,000–₹20,000, வாராந்திர ஊக்கத்தொகை. புதியவர்கள் மற்றும் 1–2 ஆண்டுகள். அழைப்பு 73053 60999 அல்லது நேரில்.",
  },
  {
    id: "seyan-imaging-document-scanning-t-nagar-2026-12",
    englishSlug:
      "document-scanning-seyan-imaging-t-nagar-pondy-bazaar-december-2026",
    from: "2026-12-17",
    until: "2027-03-17",
    areaHubSlugs: ["kodambakkam-t-nagar"],
    contextEn:
      "Document scanning — Seyan Imaging, T. Nagar Pondy Bazaar. ₹12,000 take-home a month. Minimum +2, any degree. WhatsApp Kannan on 86105 91712.",
    contextTa:
      "டாக்குமென்ட் ஸ்கேனிங் — Seyan Imaging, டி. நகர் பாண்டி பஜார். டேக் ஹோம் மாதம் ₹12,000. குறைந்தது +2, எந்த பட்டமும். கண்ணன் WhatsApp 86105 91712.",
  },
  {
    id: "vihana-enterprises-office-staff-guindy-2026-12",
    englishSlug:
      "office-staff-office-assistant-vihana-enterprises-guindy-december-2026",
    from: "2026-12-16",
    until: "2027-03-16",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "Office Staff / Office Assistant — VIHANA ENTERPRISES, Guindy. Tamil candidates. ₹23,000–₹45,000 a month. 10th, 12th, diploma, or any degree. Call or WhatsApp 86081 50560.",
    contextTa:
      "ஆபிஸ் ஸ்டாஃப் / ஆபிஸ் அசிஸ்டென்ட் — VIHANA ENTERPRISES, கிண்டி. தமிழ் விண்ணப்பதாரர்கள். மாதம் ₹23,000–₹45,000. 10th, 12th, டிப்ளமோ அல்லது எந்த பட்டமும். அழைப்பு அல்லது WhatsApp 86081 50560.",
  },
  {
    id: "bollineni-agm-dgm-projects-perumbakkam-2026-12",
    englishSlug:
      "agm-dgm-projects-bollineni-group-sithalapakkam-perumbakkam-december-2026",
    from: "2026-12-15",
    until: "2027-03-15",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "AGM/DGM — Projects at Bollineni Group, Sithalapakkam and Perumbakkam. B.Tech Civil, 20+ years, high-rise with Mivan. ₹20–25 LPA. Email hr@bscpl.net.",
    contextTa:
      "AGM/DGM — ப்ராஜெக்ட்ஸ், Bollineni Group, சித்தாலப்பாக்கம் மற்றும் பெரும்பாக்கம். B.Tech சிவில், 20+ ஆண்டுகள், Mivan உயரமான கட்டிடம். ஆண்டுக்கு ₹20–25 லட்சம். மின்னஞ்சல் hr@bscpl.net.",
  },
  {
    id: "hitey-physiotherapist-vadapalani-2026-12",
    englishSlug: "physiotherapist-hitey-vadapalani-december-2026",
    from: "2026-12-15",
    until: "2027-03-15",
    areaHubSlugs: ["kodambakkam-t-nagar"],
    contextEn:
      "Physiotherapist — Hitey Rehabilitation & Wellness, Vadapalani. BPT or MPT. Full-time. Salary negotiable. Email office@hitey.in.",
    contextTa:
      "பிசியோதெரபிஸ்ட் — Hitey, வடபழனி. BPT அல்லது MPT. முழு நேரம். சம்பளம் பேசி முடிவு. மின்னஞ்சல் office@hitey.in.",
  },
  {
    id: "hitey-occupational-therapist-vadapalani-2026-12",
    englishSlug: "occupational-therapist-hitey-vadapalani-december-2026",
    from: "2026-12-15",
    until: "2027-03-15",
    areaHubSlugs: ["kodambakkam-t-nagar"],
    contextEn:
      "Occupational Therapist — Hitey Rehabilitation & Wellness, Vadapalani. BOT or MOT. Full-time. Salary negotiable. Email office@hitey.in.",
    contextTa:
      "ஆக்குபேஷனல் தெரபிஸ்ட் — Hitey, வடபழனி. BOT அல்லது MOT. முழு நேரம். சம்பளம் பேசி முடிவு. மின்னஞ்சல் office@hitey.in.",
  },
  {
    id: "hitey-clinic-support-vadapalani-2026-12",
    englishSlug:
      "clinic-support-staff-office-assistant-hitey-vadapalani-december-2026",
    from: "2026-12-15",
    until: "2027-03-15",
    areaHubSlugs: ["kodambakkam-t-nagar"],
    contextEn:
      "Clinic Support Staff / Office Assistant — Hitey, Vadapalani. Basic computer work. Driving licence preferred. Full-time. Salary negotiable.",
    contextTa:
      "கிளினிக் சப்போர்ட் ஸ்டாஃப் / ஆபிஸ் அசிஸ்டென்ட் — Hitey, வடபழனி. அடிப்படை கணினி வேலை. ஓட்டுநர் உரிமம் விருப்பம். முழு நேரம். சம்பளம் பேசி முடிவு.",
  },
  {
    id: "ti-cycles-warehouse-associate-ambattur-2026-12",
    englishSlug: "warehouse-associate-ti-cycles-ambattur-december-2026",
    from: "2026-12-13",
    until: "2027-03-13",
    areaHubSlugs: ["ambattur-annanagar"],
    contextEn:
      "Warehouse Associate — TI Cycles, Ambattur. ₹18,000 take-home a month. 10th, 12th, or any degree. Male or female. Call 73974 24163.",
    contextTa:
      "வேர்ஹவுஸ் அசோசியேட் — TI Cycles, அம்பத்தூர். மாதம் ₹18,000 கைத்தொகை. 10th, 12th அல்லது எந்த பட்டமும். ஆண் அல்லது பெண். அழைப்பு 73974 24163.",
  },
  {
    id: "a-power-associates-marketing-bde-st-thomas-mount-2026-12",
    englishSlug:
      "marketing-business-development-executive-a-power-associates-chennai-december-2026",
    from: "2026-12-12",
    until: "2027-03-12",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "Marketing and Business Development Executive — A Power Associates, Magazine Road, St Thomas Mount 600016. Office, 9:00 AM–6:00 PM. The flyer asks for a female candidate. Email apowerassociates.mktg@gmail.com.",
    contextTa:
      "மார்க்கெட்டிங் மற்றும் பிசினஸ் டெவலப்மென்ட் எக்ஸிக்யூட்டிவ் — A Power Associates, மாகசின் ரோடு, செயின்ட் தாமஸ் மவுண்ட் 600016. ஆபிஸ், காலை 9:00 – மாலை 6:00. விளம்பரம் பெண் விண்ணப்பதாரரைக் கேட்கிறது. மின்னஞ்சல் apowerassociates.mktg@gmail.com.",
  },
  {
    id: "manali-carton-helper-manali-2026-12",
    englishSlug: "helper-manali-carton-industries-manali-december-2026",
    from: "2026-12-10",
    until: "2027-03-10",
    areaHubSlugs: ["tiruvottiyur-manali-belt"],
    contextEn:
      "Helper — Manali Carton Industries, Manali 600068. ₹18,000 a month. 10th, 12th, ITI, diploma, or any degree. Free food.",
    contextTa:
      "ஹெல்பர் — மணலி கார்டன் இண்டஸ்ட்ரீஸ், மணலி 600068. மாதம் ₹18,000. 10th, 12th, ITI, டிப்ளமோ அல்லது எந்த பட்டமும். உணவு இலவசம்.",
  },
  {
    id: "sourcecorp-bde-team-leader-anna-nagar-2026-11",
    englishSlug:
      "business-development-executive-team-leader-sourcecorp-anna-nagar-november-2026",
    from: "2026-11-29",
    until: "2026-12-29",
    areaHubSlugs: ["ambattur-annanagar"],
    contextEn:
      "Business Development Executive and Team Leader — SOURCECORP, Anna Nagar West Extension. Resume to hr@sourcecorp.in. Pay on the job description is ₹15,000–₹50,000 a month.",
    contextTa:
      "பிசினஸ் டெவலப்மென்ட் எக்ஸிக்யூட்டிவ் மற்றும் டீம் லீடர் — SOURCECORP, அண்ணா நகர் வெஸ்ட் எக்ஸ்டென்ஷன். ரெஸ்யூமே hr@sourcecorp.in. வேலை விவரத்தில் மாதம் ₹15,000–₹50,000.",
  },
  {
    id: "wedding-assist-tele-sales-guindy-2026-11",
    englishSlug:
      "tele-sales-executive-wedding-assist-guindy-walk-in-november-2026",
    from: "2026-11-25",
    until: "2027-02-23",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "Tele Sales Executive — Wedding Assist, Guindy walk-in (RR Tower 3). Full-time on-roll; Mon–Sat 9:30 AM–6:30 PM. 1–8 yrs telesales. Call HR Rahman.",
    contextTa:
      "டெலி சேல்ஸ் எக்ஸிக்யூட்டிவ் — Wedding Assist, கிண்டி வாக்-இன் (RR Tower 3). புல் டைம் ஆன்-ரோல்; திங்கள்–சனி காலை 9:30 – மாலை 6:30. டெலிசேல்ஸில் 1–8 வருடம். HR ரஹ்மானை அழைக்கவும்.",
  },
  {
    id: "lenskart-sales-associate-walk-in-2026-11",
    englishSlug: "sales-associate-lenskart-walk-in-chennai-november-2026",
    from: "2026-11-22",
    until: "2026-11-27",
    areaHubSlugs: [
      "omr-perungudi-sholinganallur",
      "ambattur-annanagar",
      "valasaravakkam-porur",
    ],
    contextEn:
      "Lenskart Sales Associate walk-in — Thoraipakkam 24 Nov, Anna Nagar 26 Nov, Porur 27 Nov. 11 AM–5 PM. ₹2.5–4 LPA + incentive. Freshers welcome.",
    contextTa:
      "Lenskart சேல்ஸ் அசோசியேட் வாக்-இன் — தோரப்பாக்கம் 24 நவ, அண்ணா நகர் 26 நவ, போரூர் 27 நவ. காலை 11 – மாலை 5. ₹2.5–4 LPA + இன்சென்டிவ். புதிதாக வேலை தேடுபவரும் வரவேற்பு.",
  },
  {
    id: "assetowns-senior-telecaller-padur-2026-11",
    englishSlug: "senior-telecaller-female-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Senior telecaller (female) at Assetowns Property Solutions, Padur OMR. Real-estate leads — WhatsApp CV.",
    contextTa:
      "Assetowns Property Solutions — சீனியர் டெலிகேல்லர் (பெண்), பாதூர் OMR. ரியல் எஸ்டேட் லீட்ஸ் — வாட்ஸ்அப் சீவி.",
  },
  {
    id: "assetowns-bde-male-padur-2026-11",
    englishSlug: "business-development-executive-male-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Business development executive (male), Padur OMR. Property / smart-asset sales — field role on the corridor.",
    contextTa:
      "பிசினஸ் டெவலப்மென்ட் எக்ஸிக்யூட்டிவ் (ஆண்), பாதூர் OMR. ப்ராபர்டி விற்பனை — OMR தெருவில் ஃபீல்ட் வேலை.",
  },
  {
    id: "assetowns-hr-manager-padur-2026-11",
    englishSlug: "hr-manager-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "HR manager at Assetowns, Padur OMR. Recruitment and employee coordination for a growing property desk.",
    contextTa:
      "Assetowns எச்ஆர் மேனேஜர், பாதூர் OMR. ரெக்ரூட்மென்ட் மற்றும் ஊழியர் ஒருங்கிணைப்பு.",
  },
  {
    id: "assetowns-sales-exec-male-padur-2026-11",
    englishSlug: "sales-executive-male-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Sales executive (male), Padur OMR. Client-facing property sales with telecaller and CRM support.",
    contextTa:
      "சேல்ஸ் எக்ஸிக்யூட்டிவ் (ஆண்), பாதூர் OMR. வாடிக்கையாளர் முன் ரியல் எஸ்டேட் விற்பனை.",
  },
  {
    id: "assetowns-crm-exec-female-padur-2026-11",
    englishSlug: "customer-relationship-executive-female-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Customer relationship executive (female), Padur OMR. Post-sale client updates and documentation.",
    contextTa:
      "கஸ்டமர் ரிலேஷன்ஷிப் எக்ஸிக்யூட்டிவ் (பெண்), பாதூர் OMR. விற்பனைக்குப் பிறகு வாடிக்கையாளர் ஒருங்கிணைப்பு.",
  },
  {
    id: "assetowns-crm-manager-padur-2026-11",
    englishSlug: "customer-relationship-manager-assetowns-padur-omr",
    from: "2026-11-18",
    until: "2027-01-17",
    areaHubSlugs: ["omr-perungudi-sholinganallur"],
    contextEn:
      "Customer relationship manager, Padur OMR. End-to-end client accounts for property solutions.",
    contextTa:
      "கஸ்டமர் ரிலேஷன்ஷிப் மேனேஜர், பாதூர் OMR. முழு வாடிக்கையாளர் கணக்கு மேலாண்மை.",
  },
  {
    id: "south-style-casting-studio-2026-11",
    englishSlug:
      "male-models-south-style-casting-studio-ponneri-minjur-thiruvallur-chennai",
    from: "2026-11-13",
    until: "2026-12-13",
    areaHubSlugs: ["tiruvottiyur-manali-belt"],
    contextEn:
      "Male models, ages 20–30, for fashion and commercial photoshoots. Ponneri, Minjur, Thiruvallur, and Chennai. Local talent welcome. Pay is per shoot.",
    contextTa:
      "ஆண் மாடல்கள், வயது 20–30. ஃபேஷன் மற்றும் கமர்ஷியல் போட்டோஷூட். பொன்னேரி, மிஞ்சூர், திருவள்ளூர், சென்னை. உள்ளூர் திறமை வரவேற்கப்படுகிறது. பணம் ஷூட் ஒன்றுக்கு.",
  },
  {
    id: "guindy-male-office-assistant-2026-11",
    englishSlug: "male-office-assistant-guindy-race-course",
    from: "2026-11-01",
    until: "2026-12-01",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "Male office assistant at Guindy Race Course. Tamil with Hindi, or Tamil with Telugu. Six hours a day, ₹15,000 a month.",
    contextTa:
      "கிண்டி ரேஸ் கோர்ஸில் ஆண் ஆபிஸ் அசிஸ்டென்ட். தமிழ் மற்றும் ஹிந்தி, அல்லது தமிழ் மற்றும் தெலுங்கு. நாள் ஒன்றுக்கு 6 மணி. மாதம் ₹15,000.",
  },
  {
    id: "vv-ac-madipakkam-2026-10",
    englishSlug: "ac-technician-helper-50-vacancies-madipakkam-chennai",
    until: "2026-11-12",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "50 AC technician and helper openings in Madipakkam, on the south side of the Guindy–Alandur belt.",
    contextTa:
      "மடிப்பாக்கத்தில் ஏசி டெக்னீஷன் மற்றும் ஹெல்பருக்கு 50 காலியிடங்கள். கிண்டி–ஆலந்தூர் பட்டிக்கு தெற்கே.",
  },
  {
    id: "vv-hr-sembakkam-2026-10",
    englishSlug: "hr-recruiter-10-vacancies-sembakkam-chennai",
    until: "2026-11-12",
    areaHubSlugs: ["saidapet-guindy-alandur"],
    contextEn:
      "10 HR recruiter openings in Sembakkam, south of Guindy toward Tambaram.",
    contextTa:
      "செம்பாக்கத்தில் எச்ஆர் ரெக்ரூட்டருக்கு 10 காலியிடங்கள். கிண்டிக்கு தெற்கே, தாம்பரம் பக்கம்.",
  },
];

/** Calendar date in Asia/Kolkata as YYYY-MM-DD. */
export function istCalendarDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Add whole days to an IST calendar date. `isoDate` is YYYY-MM-DD. */
export function addIstCalendarDays(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return next.toISOString().slice(0, 10);
}

/** Inclusive last day of a boost that starts on `from` and lasts `days` IST days. */
export function featuredBoostUntilDate(from: string, days: number): string {
  return addIstCalendarDays(from, Math.max(1, days) - 1);
}

export function featuredJobsPinnedThroughFrom(
  campaigns: readonly FeaturedJobCampaign[],
): string | null {
  if (campaigns.length === 0) return null;
  return campaigns.reduce(
    (latest, campaign) => (campaign.until > latest ? campaign.until : latest),
    campaigns[0].until,
  );
}

export function isFeaturedJobCampaignActive(
  until: string,
  now: Date = new Date(),
  from?: string,
): boolean {
  const today = istCalendarDate(now);
  if (from && today < from) return false;
  return today <= until;
}

export function activeFeaturedJobCampaigns(
  now: Date = new Date(),
): FeaturedJobCampaign[] {
  return FEATURED_JOB_CAMPAIGNS.filter((campaign) =>
    isFeaturedJobCampaignActive(campaign.until, now, campaign.from),
  );
}

export function isActiveFeaturedJobSlug(
  slug: string,
  now: Date = new Date(),
): boolean {
  const english = jobEnglishSlug(slug);
  return activeFeaturedJobCampaigns(now).some(
    (campaign) => campaign.englishSlug === english,
  );
}

/** Latest inclusive end date among active campaigns, or null when none are live. */
export function featuredJobsPinnedThrough(now: Date = new Date()): string | null {
  const active = activeFeaturedJobCampaigns(now);
  if (active.length === 0) return null;
  return active.reduce(
    (latest, campaign) => (campaign.until > latest ? campaign.until : latest),
    active[0].until,
  );
}

export function formatFeaturedUntilLabel(
  isoDate: string,
  language: "en" | "ta",
): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString(language === "ta" ? "ta-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const HIDE_CATCH_ALL_EXACT = new Set([
  "/",
  "/chennai-jobs",
  "/chennai-jobs/looking-for-work",
  "/chennai-local-news",
  "/chennai-today",
  "/chennai-today-tamil",
  "/chennai-local-events",
  "/chennai-classifieds",
  "/directory",
  "/chennai-gold-rate",
  "/areas/saidapet-guindy-alandur",
  "/privacy",
  "/terms",
  "/cookies",
  "/community-guidelines",
  "/editorial-standards",
  "/contact",
  "/about",
  "/disclaimer",
]);

/**
 * Pages that already show the featured rail in context, plus legal and admin.
 * Other public pages get the catch-all band above the footer.
 */
export function pageHidesFeaturedJobsCatchAll(pathname: string): boolean {
  const raw = pathname.trim() || "/";
  const path = raw === "/" ? "/" : raw.replace(/\/+$/, "") || "/";
  if (HIDE_CATCH_ALL_EXACT.has(path)) return true;
  if (
    path.startsWith("/admin") ||
    path.startsWith("/super-admin") ||
    path.startsWith("/advertise") ||
    path.startsWith("/login") ||
    path.startsWith("/register")
  ) {
    return true;
  }
  if (path.startsWith("/chennai-jobs/")) return true;
  if (path.startsWith("/chennai-local-events/")) return true;
  if (
    path.startsWith("/chennai-local-news/") &&
    !path.startsWith("/chennai-local-news/topic")
  ) {
    return true;
  }
  return false;
}
