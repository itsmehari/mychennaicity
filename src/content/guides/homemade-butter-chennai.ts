/**
 * Dated kitchen guide. Rupees in the article were checked on PRICES_CHECKED_ON.
 * The Tamil mistakes PDF is not a public file. Download goes through the lead gate.
 */

export const BUTTER_GUIDE_SLUG = "homemade-butter-chennai-non-homogenized-milk";
export const BUTTER_GUIDE_SLUG_TA =
  "homemade-butter-chennai-non-homogenized-milk-tamil";

export const BUTTER_GUIDE_AEO_ID = "butter-guide-aeo";
export const BUTTER_PDF_ASSET = "homemade-butter-20-mistakes-tamil";
export const BUTTER_PDF_FILENAME = "homemade-butter-20-mistakes-tamil.pdf";

/** ISO date printed on the page. Change this when the price table is rechecked. */
export const BUTTER_PRICES_CHECKED_ON = "2026-12-04";

export function isButterGuideSlug(slug: string): boolean {
  return slug === BUTTER_GUIDE_SLUG || slug === BUTTER_GUIDE_SLUG_TA;
}

export function butterGuideLocale(slug: string): "en" | "ta" {
  return slug === BUTTER_GUIDE_SLUG_TA ? "ta" : "en";
}

export const BUTTER_GUIDE_KEYWORDS = [
  "homemade butter Chennai",
  "vennai",
  "malai",
  "non-homogenized milk",
  "Akshayakalpa",
  "Uzhavarbumi",
  "Country Delight buffalo milk",
  "electric mathani",
];

type Step = { name: string; text: string };

type Copy = {
  eyebrow: string;
  title: string;
  priceLabel: string;
  priceNote: string;
  answerLabel: string;
  answer: string;
  need: string;
  stepsTitle: string;
  steps: Step[];
  howToName: string;
  howToDescription: string;
  pdfTitle: string;
  pdfBody: string;
  email: string;
  phone: string;
  either: string;
  submit: string;
  pending: string;
  done: string;
  honeypot: string;
  shareWhatsApp: string;
  shareX: string;
  twinHref: string;
  twinLabel: string;
};

const stepsEn: Step[] = [
  {
    name: "Boil, then simmer",
    text: "Rinse a wide pot. Bring non-homogenized milk to a rolling froth, then simmer two to three minutes without stirring.",
  },
  {
    name: "Chill for malai",
    text: "Cool under a mesh cover, then refrigerate undisturbed for six to eight hours so the cream sheet firms.",
  },
  {
    name: "Culture lukewarm",
    text: "Warm to about 38°C–42°C, stir in a spoon of homemade curd, and ferment six to eight hours. Chill again before churning.",
  },
  {
    name: "Churn cold and short",
    text: "At about 10°C–15°C, add one quarter to one third ice-cold water and run the churner for 10 to 20 minutes. Stop if the motor housing turns warm.",
  },
];

const stepsTa: Step[] = [
  {
    name: "காய்ச்சி, பிறகு மெதுவாக வையுங்கள்",
    text: "அகலமான பாத்திரத்தை கொப்பளிக்கவும். ஹோமோஜெனைஸ் செய்யாத பாலை நுரை எழ காய்ச்சி, கலக்காமல் இரண்டு மூன்று நிமிடம் மெதுவாக வையுங்கள்.",
  },
  {
    name: "ஆடைக்கு குளிரவையுங்கள்",
    text: "வலை போட்டு ஆறவைத்து, ஆறு முதல் எட்டு மணி பிரிட்ஜில் அசைக்காமல் வையுங்கள். ஆடை உறுதியாகும்.",
  },
  {
    name: "வெதுவெதுப்பில் உறை",
    text: "சுமார் 38°C–42°C-க்குக் கொண்டு வந்து வீட்டுத் தயிரில் ஒரு கரண்டி சேர்த்து ஆறு முதல் எட்டு மணி உறைய வையுங்கள். கடைவதற்கு முன் மீண்டும் குளிரவையுங்கள்.",
  },
  {
    name: "குளிரில் குறுகிய நேரம் கடையுங்கள்",
    text: "சுமார் 10°C–15°C-ல் கால் பங்கு முதல் மூன்றில் ஒரு பங்கு ஐஸ் தண்ணீர் சேர்த்து 10 முதல் 20 நிமிடம் மட்டும் ஓட்டுங்கள். மோட்டார் வெதுவெதுப்பாக ஆனால் நிறுத்துங்கள்.",
  },
];

export function butterGuideCopy(locale: "en" | "ta"): Copy {
  if (locale === "ta") {
    return {
      eyebrow: "விலை தேதி",
      title: "இந்த வழிகாட்டியின் விலை எப்போது பார்க்கப்பட்டது",
      priceLabel: "4 டிசம்பர் 2026",
      priceNote:
        "பால் செயலிகளில் விலை மாறும். அன்றைய விலை பாக்கெட்டிலும் செக்அவுட்டிலும் இருக்கும். இந்தத் தேதியை மாற்றும்போது அட்டவணையை மறுபடி பார்க்க வேண்டும்.",
      answerLabel: "சுருக்கமாக",
      answer:
        "சென்னையில் இரண்டு கிலோ கடைத் தயிரை இரண்டு மணி நேரம் கடைந்தும் வெண்ணெய் வராமல் போவது, கொழுப்பு சுமார் 3.6% இருப்பதாலும் தயிர் கெட்டியாக இருப்பதாலும் மோட்டார் சூடு கொழுப்பை உருக்குவதாலும். ஆடை வேண்டுமானால் ஹோமோஜெனைஸ் செய்யாத பால் வேண்டும். Akshayakalpa பண்ணைப் பால் 100 மில்லிக்கு 3.60 கிராம் கொழுப்பு. அதே ₹47 பேப்பர்போர்டு ஹோமோஜெனைஸ் செய்யப்பட்டது. விலை 4 டிசம்பர் 2026 அன்று பார்த்தது.",
      need: "வேண்டியவை: ஹோமோஜெனைஸ் செய்யாத பால், அகலமான பாத்திரம், வீட்டுத் தயிர் உறை, ஐஸ் தண்ணீர், மின்சார மத்து.",
      stepsTitle: "நான்கு படிகள்",
      steps: stepsTa,
      howToName: "சென்னையில் வீட்டில் வெண்ணெய் எடுப்பது எப்படி",
      howToDescription:
        "ஹோமோஜெனைஸ் செய்யாத பாலைக் காய்ச்சி, ஆடை படிய குளிரவைத்து, வெதுவெதுப்பில் தயிராக்கி, ஐஸ் தண்ணீருடன் குறுகிய நேரம் கடையுங்கள். விலை 4 டிசம்பர் 2026.",
      pdfTitle: "இருபது தவறுகள் — தமிழ் PDF",
      pdfBody:
        "மின்னஞ்சல் அல்லது இந்திய கைபேசி எண் ஒன்றைக் கொடுங்கள். PDF இந்த உலாவியில் இறங்கும். அந்த தொடர்பை இந்தப் பதிவிறக்கத்துடன் வைத்துக் கொள்கிறோம். விற்க மாட்டோம்.",
      email: "மின்னஞ்சல்",
      phone: "கைபேசி",
      either: "ஏதாவது ஒன்று போதும்.",
      submit: "PDF பதிவிறக்கம்",
      pending: "இறக்குகிறது…",
      done: "PDF இறங்கியது.",
      honeypot: "நிறுவனம்",
      shareWhatsApp: "வாட்ஸ்அப்பில் பகிர்",
      shareX: "X-ல் பகிர்",
      twinHref: `/chennai-local-news/${BUTTER_GUIDE_SLUG}`,
      twinLabel: "English",
    };
  }
  return {
    eyebrow: "Price date",
    title: "When these milk prices were checked",
    priceLabel: "4 December 2026",
    priceNote:
      "Milk apps change the rupee. The pouch and the checkout are the price that day. Recheck the table before changing this date.",
    answerLabel: "In short",
    answer:
      "Two kilos of store curd can churn for two hours in Chennai and stay lassi because the fat is about 3.6%, the curd is thick, and motor heat melts the fat. Malai needs non-homogenized milk. Akshayakalpa farm fresh is 3.60 g fat per 100 ml. Their paperboard at the same ₹47 is labelled homogenized. Prices were checked on 4 December 2026.",
    need: "You need non-homogenized milk, a wide pot, homemade starter curd, ice water, and an electric churner.",
    stepsTitle: "Four steps",
    steps: stepsEn,
    howToName: "How to churn homemade butter in a Chennai kitchen",
    howToDescription:
      "Boil non-homogenized milk, chill it until malai firms, culture it lukewarm, then churn cold with ice water for 10 to 20 minutes. Prices checked 4 December 2026.",
    pdfTitle: "Twenty mistakes, in a Tamil PDF",
    pdfBody:
      "Leave an email or an Indian mobile. The PDF downloads in this browser. We keep that contact with this download. We do not sell the list.",
    email: "Email",
    phone: "Mobile",
    either: "One of the two is enough.",
    submit: "Download PDF",
    pending: "Downloading…",
    done: "PDF downloaded.",
    honeypot: "Company",
    shareWhatsApp: "WhatsApp",
    shareX: "Post on X",
    twinHref: `/chennai-local-news/${BUTTER_GUIDE_SLUG_TA}`,
    twinLabel: "தமிழ்",
  };
}

export function butterGuideHowToJsonLd(locale: "en" | "ta", pageUrl: string) {
  const copy = butterGuideCopy(locale);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: copy.howToName,
    description: copy.howToDescription,
    inLanguage: locale === "ta" ? "ta-IN" : "en-IN",
    url: `${pageUrl}#${BUTTER_GUIDE_AEO_ID}`,
    dateModified: BUTTER_PRICES_CHECKED_ON,
    step: copy.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
      url: `${pageUrl}#butter-step-${i + 1}`,
    })),
    supply: [
      { "@type": "HowToSupply", name: locale === "ta" ? "ஹோமோஜெனைஸ் செய்யாத பால்" : "Non-homogenized milk" },
      { "@type": "HowToSupply", name: locale === "ta" ? "வீட்டுத் தயிர்" : "Homemade starter curd" },
      { "@type": "HowToSupply", name: locale === "ta" ? "ஐஸ் தண்ணீர்" : "Ice-cold water" },
    ],
    tool: [
      { "@type": "HowToTool", name: locale === "ta" ? "அகலமான பாத்திரம்" : "Wide pot" },
      { "@type": "HowToTool", name: locale === "ta" ? "மின்சார மத்து" : "Electric churner" },
    ],
  };
}
