/**
 * Homemade butter in a Chennai kitchen — why store curd can churn into
 * lassi, and which non-homogenized milks still form malai.
 *
 * Prices and process words are from brand pages and one named shelf
 * listing checked 4 December 2026. A later checkout wins.
 *
 * Dev:  `npm run db:seed:homemade-butter-chennai`
 * Live: `npm run db:seed:homemade-butter-chennai:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const SLUG = "homemade-butter-chennai-non-homogenized-milk";
const SLUG_TA = "homemade-butter-chennai-non-homogenized-milk-tamil";

const AK_MILK = "https://akshayakalpa.org/products/milk/";
const AK_FAQ = "https://akshayakalpa.org/faq/";
const UB_MILK = "https://uzhavarbumi.com/our-products/pure-cow-milk";
const UB_FAQ = "https://uzhavarbumi.com/frequently-asked-questions";
const KAB_FAQ = "https://kabilaifarm.com/faq/";
const KAB_ANNA = "https://kabilaifarm.com/anna-nagar/";
const KAB_AREAS = "https://kabilaifarm.com/book-delivery/";
const CD = "https://countrydelight.in/products";
const ZEPTO_BUFF =
  "https://www.zepto.com/pn/country-delight-buffalo-fresh-milk-pouch/pvid/79b4e78f-01c2-4865-a105-5fcc8f45ae9f";
const SET_CURD_FAT =
  "https://hattah.in/store/hattah-daily-indiranagar/product/akshayakalpa-organic-artisanal-organic-set-cup-curd";
const SET_CURD_ING =
  "https://www.zepto.com/pn/akshayakalpa-artisanal-organic-set-curd-cup/pvid/a1f91e85-5ccc-4d8e-921a-b81ca9f8d896";

const TA_PATH = `/chennai-local-news/${SLUG_TA}`;
const EN_PATH = `/chennai-local-news/${SLUG}`;

const live =
  process.env.SEED_LIVE === "1" || process.argv.includes("--live");

if (live) {
  loadEnv({ path: ".env.production.local" });
} else {
  loadEnv({ path: "secrets/database.local.env" });
  loadEnv({ path: ".env.local" });
  loadEnv({ path: ".env" });
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error(
    live
      ? "Live: DATABASE_URL missing (.env.production.local)."
      : "DATABASE_URL missing — add to .env.local or secrets/database.local.env",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });

const reportBody = `## Disclaimer

This is a MyChennaiCity kitchen guide for people in Chennai who want homemade vennai (butter) from an electric mathani. Prices, fat lines, and process words are taken from the brand pages and one named shop listing linked below, as they stood on **4 December 2026**. Apps change the rupee by the hour. This is civic journalism about groceries. It is not a dairy’s label, a food-safety certificate, or medical advice. Boil raw milk before you drink it or set it. Read the pouch in your hand.

தமிழ் வழிகாட்டி: [வீட்டில் வெண்ணெய் — சென்னை பால் வழிகாட்டி](${TA_PATH}).

Prices in the tables were checked on **4 December 2026**. A milk app can change the rupee the same day. The pouch in your hand and the checkout screen are the price that matters. A Tamil PDF of the twenty mistakes sits on this page. It downloads after you leave an email or an Indian mobile. We keep that contact with the download. We do not put the file on a public link.

## The Sunday morning that becomes lassi

Picture a Sunday in a Perungudi or Anna Nagar kitchen. Two kilograms of a premium set curd go into an electric churner. The motor runs. Half an hour. An hour. At two hours the housing is warm and the vessel holds a smooth, frothy drink with no sugar and no butter.

The machine is doing what it was built to do. Butter appears when intact milkfat globules are cold, thin enough to collide, and present in enough quantity to clump. A thick cup of everyday cow-milk curd fails those three tests at once.

On a retail nutrition panel for Akshayakalpa’s artisanal organic set curd, total fat is **3.65 g per 100 g** — ordinary whole-cow level, [as copied on a Hattah listing of the 1 kg cup](${SET_CURD_FAT}). A [Zepto listing](${SET_CURD_ING}) gives the ingredients as pasteurized certified organic cow milk and active probiotic culture. [Akshayakalpa’s own FAQ](${AK_FAQ}) says the set curd is pasteurized milk cultured for a thick cup, and that those cultures are chosen so they do **not** wake up easily at room temperature. The FAQ also says the company’s farm milk is non-homogenized. The set-curd lines we could read do not use the word homogenized. So a two-hour failure is not proof that this particular cup was pressure-homogenized. It is proof that 3.6% fat, locked in a firm curd, warmed by a motor in a Chennai afternoon, does not behave like a bowl of cultured cream.

Homogenization is a real barrier, and it sits on a different pack. Dairies push milk through a narrow gap under high pressure so the fat droplets stay mixed and no cream plug forms in the carton. Once that is done, churning cannot put the droplets back together. Akshayakalpa sells that style of milk too: on [its milk page](${AK_MILK}) a paperboard SKU is named **Pasteurized & Homogenized**, at the same **₹47 for 500 ml** as the farm-fresh pouch. The names are the whole difference.

## Where the malai still rises

Butter starts with milk whose fat can still float. These are the Chennai options whose own pages describe that milk. Confirm the pin code in the app before you subscribe.

| Milk | What the seller says | Price on the page we checked | Butter note |
| --- | --- | --- | --- |
| [Akshayakalpa Organic Farm Fresh Cow Milk](${AK_MILK}) | “100% natural and unprocessed.” FAQ: non-homogenized, non-standardized, delivered as it comes from the cow. **3.60 g fat / 100 ml.** | **₹47 / 500 ml** (about ₹94 a litre), including GST, on the brand shop | Boil it. Chill it undisturbed. A malai sheet forms. There is no 6% “full cream” cow milk on this page. |
| [Akshayakalpa Amrutha A2](${AK_MILK}) | Same shop. **3.60 g fat / 100 ml.** | **₹53 / 500 ml** | Same fat band as the regular farm-fresh pouch. The A2 name is a protein type. It does not raise the fat. |
| Akshayakalpa paperboard | The shop title is **Pasteurized & Homogenized**. | Also **₹47 / 500 ml** | Skip this one for butter. Same price as farm fresh. Read the title. |
| [Country Delight buffalo milk](${CD}) | Pasteurized. The brand calls Murrah buffalo milk thick and high-fat, and points it at homemade ghee. | A [Zepto listing](${ZEPTO_BUFF}) on 4 December 2026 showed **450 ml**, MRP **₹59**, a selling price of **₹46**, and a line claiming **6.5%** milk fat | Highest fat in this table if that 6.5% line matches your pouch. App prices move. |
| [Country Delight Full Cream Cow Milk](${CD}) | Cow milk “enhanced with additional cream,” described by the brand as a base for ghee | Not printed on the public products page we read. The app is the price. | Useful when you want cow butter with more cream than a 3.6% pouch. |
| [Uzhavarbumi Pure Cow Milk](${UB_MILK}) | Raw. Chilled to 4°C. The [FAQ](${UB_FAQ}) says they do not homogenize, standardize, or pasteurize. Glass bottles. 195+ Chennai areas, including the OMR belt. | **₹60 / 500 ml**, **₹90 / 1 litre**. A month of 1 litre is **₹2,700** on their table. | Boil it the morning it arrives. They do not claim an A2 certificate. |
| [Kabilai Farm](${KAB_FAQ}) | Raw, unhomogenised, from the farm the same morning. [Anna Nagar page](${KAB_ANNA}): by 7 a.m., within about 8 hours of milking. [Area list](${KAB_AREAS}) includes Perungudi, Adyar, Velachery, Anna Nagar, and Ambattur. | FAQ: **₹40 for 500 ml**. Anna Nagar page: **₹59 a litre** as a new-customer offer. | The checkout is the price. Boil it. |

Country Delight’s public copy says the milk is pasteurized and not recombined. It does not, on the page we read, print the word “non-homogenized.” Buyers notice a cream layer, which is what unhomogenized milk does. If a pouch you receive is labelled homogenized, treat it like the paperboard carton.

Akshayakalpa Slim is the fat taken out. It will not make butter.

## Before you drink or set the curd

Farm-fresh Akshayakalpa, Uzhavarbumi, and Kabilai arrive raw. [Uzhavarbumi](${UB_FAQ}) tells customers to boil the bottle as soon as it is delivered. Unboiled raw milk can carry bacteria that a fridge only slows down. A gentle boil is the safety step and the step that lets fat gather at the top.

1. **Rolling boil, then a short simmer.** Rinse a wide, heavy pot with a splash of water. Bring the milk up until it froths at the rim. Drop the flame and let the edge barely bubble for two or three minutes. A wide pot gives the cream a larger surface. A violent boil for ten minutes scorches the bottom and the smell stays in the ghee.
2. **Cool under a mesh, then the fridge.** A tight plate drips condensate back onto the cream and breaks the sheet. Once the pot is at room temperature, leave it undisturbed in the fridge for **6 to 8 hours**. The fat firms into malai you can lift.
3. **Culture only when it is lukewarm.** A clean finger should feel comfortably warm, around body warmth, roughly **38°C to 42°C**. Hotter than that and the starter dies. Colder than about **35°C** and it sleeps. In December Chennai the pot can sit out for **6 to 8 hours**. Past 12 hours the curd goes sharply sour and the butter carries that sourness.
4. **Churn cold.** Butterfat clumps while it is solid, roughly **10°C to 15°C**, straight from the fridge. Above about **20°C** it softens and goes back into the liquid. Add about **one quarter to one third** ice-cold water by volume — on the order of **500 to 600 ml** for a **2 kg** curd, less for a bowl of malai. Run the motor **10 to 20 minutes**. If the housing is warm at the half-hour mark, stop. Heat from the shaft melts the grains you just made.

Use a starter that sets at room temperature: a spoon of yesterday’s homemade curd. [Akshayakalpa’s FAQ](${AK_FAQ}) says their packaged curd is a poor starter, because the culture is meant to stay quiet on the shelf.

## Two ways to fill the churner

**One big curd.** Buy two litres or more on a day you want butter. Keep the malai in the milk. Warm, culture, chill the set curd for two or three hours, thin it with ice water, and churn. You spend the whole litre on this batch.

**A week of malai, milk still for coffee.** Each morning lift the cream sheet into a box and put the box in the **freezer**. Chennai humidity turns fridge malai bitter in a few days. After five to seven days, thaw it in the fridge, bring it to room temperature, stir in a spoon of live curd, ferment, chill, and churn. The milk under the malai is still there for tea.

## Four kitchens, and what to do in each

**The two-hour lassi is already in the pot.** Chill the vessel for three or four hours. Add about 400 ml of ice water and run the machine for ten minutes. If any fat was still able to clump, small white grains float. If the pot is still smooth at fifteen minutes, stop. That batch is neer mor. Cumin, curry leaf, ginger, and salt are the honest ending. More motor time only warms it.

**You buy one litre a day, for coffee.** Use the freezer-malai method. A single litre of 3.6% milk does not hold enough cream for a satisfying churn on the same afternoon.

**Fifteen minutes in, the pot is foam and nothing else.** Switch off. Drop in five or six ice cubes, wait two minutes, and start again for a few minutes. The cold is what makes the fat grab. Leaving the motor on “to see” is how the foam becomes warm lassi.

**Pinhead grains appeared, and they will not scoop.** That is the sandy stage. Give it another two or three minutes, with a few more ice cubes, until the grains meet in lumps you can lift. Rinse the lumps in ice water two or three times, pressing gently, until the water runs clear. Buttermilk left inside sours the butter and spatters when you heat it for ghee. A wet spoon in the storage box is enough water to grow mould.

## Twenty mistakes that show up in the first month

1. Buying the homogenized paperboard because it costs the same as farm fresh.
2. Starting from toned or slim milk, under about 3.5% fat.
3. Boiling in a narrow, deep vessel so the cream has nowhere to spread.
4. Heating a dry pot on a high flame until the bottom browns.
5. Stirring the milk while it cools, so the rising fat never sheets.
6. Covering the hot pot with a plate.
7. Skimming as soon as the pot feels cool, before the night in the fridge.
8. Keeping a week of malai in the fridge door.
9. Stirring starter into milk that is still steaming.
10. Stirring starter into milk that is still fridge-cold.
11. Leaving the pot out past half a day in Chennai weather.
12. Churning curd that has been on the counter.
13. Churning thick curd with no cold water, so the paddles spin inside a protein gel.
14. Thinning with overhead-tank water. In Chennai that water often sits near **28°C to 32°C**.
15. Running the motor past half an hour because “it might still come.”
16. Filling the jar past halfway, so the vortex dies and the water splashes out.
17. Filling so little that the blades only whip air.
18. Stopping at the first sandy grains.
19. Skipping the ice-water wash.
20. Using the brand’s shelf-stable cup curd as the starter culture.

## What a litre is worth, as arithmetic

These figures assume every gram of fat becomes butter, and that butter is about four-fifths fat. A home churn recovers less. They are a ceiling, so you can compare milks. They are not a promise of what your jar will weigh.

| Milk | Fat used | Fat in 1 litre | Ceiling of butter | Milk cost | Ceiling cost of butter |
| --- | --- | --- | --- | --- | --- |
| Akshayakalpa farm fresh | 3.60 g / 100 ml | 36 g | about 45 g | about ₹94 | about ₹210 for 100 g |
| Country Delight buffalo, if the pouch really is 6.5% | 6.5 g / 100 ml | 65 g | about 80 g | MRP ₹59 / 450 ml is about ₹131 a litre | about ₹160 for 100 g |

The buffalo pouch can be the cheaper butter even though the litre costs more, because you are buying fat. The malai method changes the sum: the milk is still drunk, and the butter is the cream you would have stirred back in. The whole-curd method spends the litre.

A shop tub of butter is the other number to put beside this table. Read that sticker the week you churn. We are not printing a supermarket price here, because it moves and we did not stand in an aisle on 4 December.

## Key takeaways

- Two hours of churning and a warm motor mean the fat is liquid again. Cold, a little ice water, and a short run are the conditions that clump butter.
- Akshayakalpa farm fresh and Amrutha A2 are about **3.6%** fat. Their paperboard at the same ₹47 is the homogenized one. The set-curd cup is about **3.65%** fat and a poor starter.
- For more fat per litre, Country Delight’s buffalo milk is the pouch their own site aims at homemade ghee. Check the fat line on the pack you receive.
- Uzhavarbumi (₹90 a litre) and Kabilai (raw, unhomogenised) are Chennai subscriptions. Boil both the morning they arrive.
- Freeze collected malai. Fridge malai goes bitter in this weather.

## Sources

- [Akshayakalpa milk shop](${AK_MILK}) — farm fresh and Amrutha A2 at 3.60 g fat / 100 ml; ₹47 and ₹53 per 500 ml; homogenized paperboard listed separately.
- [Akshayakalpa FAQ](${AK_FAQ}) — non-homogenized, non-standardized farm milk; set curd vs cup curd; packaged curd as a starter.
- [Uzhavarbumi pure cow milk](${UB_MILK}) and [FAQ](${UB_FAQ}) — ₹90 / ₹60, no pasteurization or homogenization, boil on delivery, 195+ areas.
- [Kabilai FAQ](${KAB_FAQ}), [Anna Nagar](${KAB_ANNA}), [delivery areas](${KAB_AREAS}) — raw milk, two published prices, Perungudi on the south list.
- [Country Delight products](${CD}) — buffalo and full-cream described for ghee; pasteurized.
- [Zepto, Country Delight buffalo pouch](${ZEPTO_BUFF}) — 450 ml, MRP ₹59, 6.5% fat line, seen 4 December 2026.
- [Hattah listing](${SET_CURD_FAT}) and [Zepto set-curd listing](${SET_CURD_ING}) — 3.65 g fat / 100 g on one panel; pasteurized milk and culture on the other.

## Fine print

This guide was drafted with AI assistance and checked against the brand pages and shop listings linked above on 4 December 2026. AI can mix up two SKUs that share a price, and a brand can change a pouch after this page is published. Before you boil, culture, or churn, read the pack in the kitchen and the price in the app.`;

const reportBodyTa = `## பொறுப்புத்துறப்பு

இது சென்னையில் மின்சார மத்து வைத்து வீட்டில் வெண்ணெய் எடுக்க விரும்புவோருக்கான MyChennaiCity வழிகாட்டி. விலை, கொழுப்பு அளவு, பால் பதப்படுத்தும் முறை ஆகியவை கீழே இணைக்கப்பட்ட நிறுவனப் பக்கங்களிலும் ஒரு கடைப் பட்டியலிலும் **4 டிசம்பர் 2026** அன்று இருந்தபடி எழுதப்பட்டவை. செயலியில் விலை மாறும். இது பால் நிறுவனத்தின் லேபிள் அல்ல. பச்சைப் பாலைக் குடிப்பதற்கு முன்பும் தயிர் வைப்பதற்கு முன்பும் கண்டிப்பாகக் காய்ச்சவும். உங்கள் கையில் உள்ள பாக்கெட்டையே இறுதி ஆதாரமாக வைத்துக் கொள்ளுங்கள்.

English guide: [Two kilos of curd, two hours, and no butter](${EN_PATH}).

அட்டவணையில் உள்ள விலைகள் **4 டிசம்பர் 2026** அன்று பார்த்தவை. செயலியில் அதே நாளில் விலை மாறலாம். கையில் உள்ள பாக்கெட்டும் செக்அவுட்டும்தான் அன்றைய விலை. இருபது தவறுகளின் தமிழ் PDF இந்தப் பக்கத்தில் உள்ளது. மின்னஞ்சல் அல்லது இந்திய கைபேசி எண்ணைக் கொடுத்த பிறகு பதிவிறக்கம் ஆகும். அந்த தொடர்பை இந்தப் பதிவிறக்கத்துடன் வைத்துக் கொள்கிறோம். கோப்புக்கு பொது இணைப்பு இல்லை.

## ஞாயிறு காலை, இரண்டு மணி நேரம், வெண்ணெய் இல்லை

பெருங்குடி அல்லது அண்ணா நகரில் ஒரு ஞாயிறு காலை. இரண்டு கிலோ விலையுயர்ந்த செட் தயிரை மின்சார மத்து பாத்திரத்தில் ஊற்றி இயந்திரத்தைப் போடுகிறீர்கள். அரை மணி. ஒரு மணி. இரண்டு மணி நேரத்தில் மோட்டார் வெதுவெதுப்பாக இருக்கும். பாத்திரத்தில் சர்க்கரை சேர்க்காத மோர் மட்டும் இருக்கும். வெண்ணெய் மிதக்காது.

இயந்திரம் கெட்டுப்போகவில்லை. வெண்ணெய் வர மூன்று நிபந்தனைகள் வேண்டும். பாலில் உள்ள கொழுப்புத் துகள்கள் உடையாமல் இருக்க வேண்டும். அவை குளிர்ச்சியாக இருக்க வேண்டும். ஒன்றுடன் ஒன்று மோதும்படி தயிர் சிறிது நீர்த்து இருக்க வேண்டும். சாதாரண பசும்பால் தயிரில் இந்த மூன்றும் ஒரே நேரத்தில் தவறிவிடும்.

Akshayakalpa ஆர்ட்டிசானல் செட் தயிரின் ஒரு சில்லறை ஊட்டச்சத்து அட்டவணையில் மொத்த கொழுப்பு **100 கிராமுக்கு 3.65 கிராம்**. இது சாதாரண பசும்பால் அளவு. [Hattah-ல் இருந்த 1 கிலோ கப் பட்டியலில்](${SET_CURD_FAT}) அப்படி இருந்தது. [Zepto பட்டியலில்](${SET_CURD_ING}) மூலப்பொருள் பேஸ்டுரைஸ் செய்யப்பட்ட ஆர்கானிக் பசும்பால் மற்றும் புரோபயாடிக் கல்ச்சர். [Akshayakalpa-வின் சொந்த கேள்வி-பதிலில்](${AK_FAQ}) இந்த செட் தயிர் பேஸ்டுரைஸ் பாலில் இருந்து தடிமனுக்காக உறைய வைக்கப்படுகிறது என்றும், அந்த கல்ச்சர் அறை வெப்பத்தில் எளிதில் வேலை செய்யாது என்றும் உள்ளது. பண்ணைப் பால் ஹோமோஜெனைஸ் செய்யப்படவில்லை என்றும் அதே பக்கம் சொல்கிறது. நாங்கள் படித்த செட் தயிர் வரிகளில் “ஹோமோஜெனைஸ்” என்ற சொல் இல்லை. எனவே இரண்டு மணி நேரம் கடைந்தும் வெண்ணெய் வராதது, அந்த கப் கண்டிப்பாக ஹோமோஜெனைஸ் செய்யப்பட்டது என்பதற்கு ஆதாரம் அல்ல. 3.6% கொழுப்பு, கெட்டியான தயிருக்குள் அடைபட்டு, சென்னை மதிய வெப்பத்தில் மோட்டார் சூட்டால் உருகி, வெண்ணெயாகத் திரளாது என்பதற்குத்தான் ஆதாரம்.

ஹோமோஜெனைஸ் வேறு பாக்கெட்டில் இருக்கிறது. பாலை அதிக அழுத்தத்தில் நுண்ணிய துளையில் செலுத்தினால் கொழுப்புத் துளிகள் மிகச் சிறியதாகி பாலுடன் சேர்ந்துவிடும். பிறகு எவ்வளவு நேரம் கடைந்தாலும் அவை ஒட்டாது. [Akshayakalpa பால் பக்கத்தில்](${AK_MILK}) **Pasteurized & Homogenized** என்று பெயரிடப்பட்ட பேப்பர்போர்டு பால் உள்ளது. விலை பண்ணைப் பாலைப் போலவே **500 மில்லி ₹47**. பெயர்தான் வித்தியாசம்.

## ஆடை படியும் பால் எங்கே கிடைக்கும்

வெண்ணெய் வேண்டுமானால் கொழுப்பு மேலே வரக்கூடிய பால் வேண்டும். கீழே உள்ளவை நிறுவனங்களே அப்படிச் சொல்லும் சென்னை விருப்பங்கள். குழுசேரும் முன் உங்கள் பின் கோடு செயலியில் உள்ளதா என்று பாருங்கள்.

| பால் | விற்பவர் சொல்வது | பார்த்த விலை | வெண்ணெய்க்கு |
| --- | --- | --- | --- |
| [Akshayakalpa Farm Fresh](${AK_MILK}) | பதப்படுத்தாத பால். கேள்வி-பதில்: ஹோமோஜெனைஸ் இல்லை, கொழுப்பு சரிசெய்யப்படவில்லை. **100 மில்லிக்கு 3.60 கிராம் கொழுப்பு.** | **₹47 / 500 மில்லி** (லிட்டருக்கு சுமார் ₹94) | காய்ச்ச வேண்டும். குளிரவையில் ஆடை படியும். இவர்களிடம் 6% “ஃபுல் கிரீம்” பசும்பால் இல்லை. |
| [Amrutha A2](${AK_MILK}) | அதே கடை. **3.60 கிராம் / 100 மில்லி.** | **₹53 / 500 மில்லி** | கொழுப்பு அளவு சாதாரண பண்ணைப் பாலைப் போலவே. A2 என்பது புரத வகை. கொழுப்பைக் கூட்ட அது உதவாது. |
| Akshayakalpa பேப்பர்போர்டு | பெயர் **Pasteurized & Homogenized**. | அதுவும் **₹47 / 500 மில்லி** | வெண்ணெய்க்கு வேண்டாம். விலை ஒன்று. பெயரைப் படியுங்கள். |
| [Country Delight எருமைப் பால்](${CD}) | பேஸ்டுரைஸ். முர்ரா எருமைப் பால் தடிமன் அதிகம் என்றும் வீட்டு நெய்ய்க்கு ஏற்றது என்றும் நிறுவனம் சொல்கிறது. | [Zepto](${ZEPTO_BUFF}) 4 டிசம்பர் 2026: **450 மில்லி**, MRP **₹59**, விற்பனை **₹46**, கொழுப்பு **6.5%** என்ற வரி | உங்கள் பாக்கெட்டில் அந்த 6.5% இருந்தால் இந்தப் பட்டியலில் கொழுப்பு அதிகம். விலை மாறும். |
| [Country Delight Full Cream](${CD}) | கூடுதல் கிரீம் சேர்த்த பசும்பால். நெய்க்கு ஏற்றது என்கிறார்கள். | பொதுப் பக்கத்தில் விலை இல்லை. செயலியில் பாருங்கள். | 3.6% பாக்கெட்டை விட கிரீம் அதிகம் வேண்டுமென்றால். |
| [Uzhavarbumi](${UB_MILK}) | பச்சைப் பால். 4°C. [கேள்வி-பதில்](${UB_FAQ}): ஹோமோஜெனைஸ் இல்லை, பேஸ்டுரைஸ் இல்லை. கண்ணாடி பாட்டில். சென்னையில் 195-க்கும் மேற்பட்ட பகுதிகள். | **₹60 / 500 மில்லி**, **₹90 / 1 லிட்டர்**. மாதம் 1 லிட்டர் **₹2,700**. | வந்தவுடன் காய்ச்சவும். A2 சான்றிதழ் கிடையாது என்று அவர்களே சொல்கிறார்கள். |
| [Kabilai Farm](${KAB_FAQ}) | பச்சைப் பால். ஹோமோஜெனைஸ் இல்லை. [அண்ணா நகர் பக்கம்](${KAB_ANNA}): காலை 7 மணிக்குள். [பகுதிப் பட்டியலில்](${KAB_AREAS}) பெருங்குடி, அடையாறு, வேளச்சேரி, அண்ணா நகர், அம்பத்தூர் உள்ளன. | கேள்வி-பதில்: **500 மில்லி ₹40**. அண்ணா நகர் பக்கம்: புதிய வாடிக்கையாளருக்கு **லிட்டர் ₹59**. | செக்அவுட் விலையே சரி. காய்ச்சவும். |

Country Delight பால் பேஸ்டுரைஸ் செய்யப்படுகிறது என்றும் மறுபடியும் கலக்கப்படவில்லை என்றும் அவர்கள் பக்கம் சொல்கிறது. “ஹோமோஜெனைஸ் இல்லை” என்ற சொல் நாங்கள் படித்த பக்கத்தில் இல்லை. ஆடை பிரிவதை வாங்குபவர்கள் பார்க்கிறார்கள். உங்கள் பாக்கெட்டில் ஹோமோஜெனைஸ் என்று இருந்தால் அதை பேப்பர்போர்டு பாலைப் போலவே விடுங்கள்.

Akshayakalpa Slim-ல் கொழுப்பு எடுக்கப்பட்டிருக்கும். அதிலிருந்து வெண்ணெய் வராது.

## குடிப்பதற்கு முன், தயிர் வைப்பதற்கு முன்

Akshayakalpa பண்ணைப் பால், Uzhavarbumi, Kabilai ஆகியவை பச்சையாக வரும். [Uzhavarbumi](${UB_FAQ}) பாட்டில் வந்தவுடன் காய்ச்சச் சொல்கிறது. பச்சைப் பாலில் இருக்கும் கிருமிகளை பிரிட்ஜ் நிறுத்தாது. மெதுவாகக் காய்ச்சுவது பாதுகாப்பு. அதே நேரத்தில் கொழுப்பு மேலே சேரவும் உதவும்.

1. **கொதித்து, பிறகு மெதுவான தீ.** அகலமான பாத்திரத்தை சிறிது தண்ணீரால் கொப்பளிக்கவும். பால் விளிம்பு வரை நுரையுடன் எழட்டும். தீயைக் குறைத்து ஓரத்தில் சிறு குமிழி வரும்படி இரண்டு மூன்று நிமிடம் வைக்கவும். அகலமான பாத்திரத்தில்தான் ஆடை பரவும். பத்து நிமிடம் கடும் தீயில் காய்ச்சினால் அடி கருகும். அந்த வாசனை நெய்யில் நிற்கும்.
2. **வலை போட்டு ஆறவைத்து, பிறகு பிரிட்ஜ்.** தட்டை இறுக்கமாக வைத்தால் ஆவி நீராக ஆடையின் மேல் விழும். அறை வெப்பத்துக்கு வந்ததும் **6 முதல் 8 மணி** பிரிட்ஜில் அசைக்காமல் வையுங்கள்.
3. **வெதுவெதுப்பில் மட்டும் உறை ஊற்றவும்.** சுத்தமான விரல் ஐந்து வினாடி வைத்தால் சூடாக இருக்க வேண்டும். சுமார் **38°C–42°C**. அதற்கு மேல் சூடு இருந்தால் உறை இறந்துவிடும். **35°C**-க்கு கீழ் இருந்தால் உறை வேலை செய்யாது. டிசம்பர் சென்னையில் **6 முதல் 8 மணி** போதும். 12 மணிக்கு மேல் வெளியே வைத்தால் தயிர் அதிகம் புளிக்கும். வெண்ணெயிலும் அந்த புளிப்பு வரும்.
4. **குளிர்ச்சியாகக் கடையவும்.** வெண்ணெய் கொழுப்பு திடமாக இருக்கும்போது ஒட்டும். பிரிட்ஜில் இருந்து எடுத்த **10°C–15°C**. **20°C**-க்கு மேல் உருகி திரவத்தில் கலந்துவிடும். அளவில் கால் பங்கு முதல் மூன்றில் ஒரு பங்கு வரை ஐஸ் தண்ணீர் சேர்க்கவும். **2 கிலோ** தயிருக்கு சுமார் **500–600 மில்லி**. மோட்டாரை **10 முதல் 20 நிமிடம்** மட்டும் ஓட்டவும். அரை மணி நேரத்தில் மோட்டார் வெதுவெதுப்பாக இருந்தால் நிறுத்துங்கள். கம்பி வழியாக வரும் சூடு பிரிந்த வெண்ணெயை மீண்டும் கரைக்கும்.

அறை வெப்பத்தில் தயிராகும் உறையைப் பயன்படுத்துங்கள். நேற்று வீட்டில் வென்ற தயிரில் ஒரு கரண்டி போதும். [Akshayakalpa கேள்வி-பதில்](${AK_FAQ}) அவர்களின் பாக்கெட் தயிரை உறையாகப் பயன்படுத்த வேண்டாம் என்கிறது. அந்த கல்ச்சர் அலமாரியில் அமைதியாக இருக்கும்படி தேர்ந்தெடுக்கப்பட்டது.

## இரண்டு வேலை முறைகள்

**ஒரே நாளில் பெரிய தயிர்.** வெண்ணெய் வேண்டும் நாளில் இரண்டு லிட்டர் அல்லது அதற்கு மேல் வாங்குங்கள். ஆடையை பாலுடன் வைத்தே வெதுவெதுப்பாக்கி உறை ஊற்றுங்கள். உறைந்த தயிரை இரண்டு மூன்று மணி பிரிட்ஜில் வைத்து, ஐஸ் தண்ணீர் சேர்த்துக் கடையுங்கள். அந்த லிட்டர் முழுவதும் இந்த வேலைக்கே போகும்.

**ஒரு வார ஆடை, பால் காபிக்கு.** தினமும் காலையில் ஆடையை ஒரு பெட்டிக்கு எடுத்து **ஃப்ரீசரில்** வையுங்கள். சென்னை ஈரப்பதத்தில் பிரிட்ஜ் ஆடை சில நாளில் கசக்கும். ஐந்து ஏழு நாள் கழித்து பிரிட்ஜில் கரைத்து, அறை வெப்பத்துக்குக் கொண்டு வந்து, ஒரு கரண்டி தயிர் சேர்த்து உறைய வையுங்கள். குளிரவைத்துக் கடையுங்கள். ஆடைக்குக் கீழே உள்ள பால் காபிக்கும் டீக்கும் இருக்கும்.

## நான்கு சமையலறைகள்

**ஏற்கெனவே இரண்டு மணி நேரம் கடைந்து மோர் ஆகிவிட்டது.** பாத்திரத்தை மூன்று நான்கு மணி பிரிட்ஜில் வையுங்கள். சுமார் 400 மில்லி ஐஸ் தண்ணீர் விட்டு பத்து நிமிடம் மட்டும் ஓட்டுங்கள். கொழுப்பு இன்னும் ஒட்டக்கூடியதாக இருந்தால் சிறு வெள்ளைத் துகள்கள் மிதக்கும். பதினைந்து நிமிடத்திலும் வழுவழுப்பாகவே இருந்தால் நிறுத்துங்கள். அது நீர் மோர். சீரகம், கறிவேப்பிலை, இஞ்சி, உப்பு. இயந்திரத்தை இன்னும் ஓட்டினால் சூடு மட்டும் ஏறும்.

**தினமும் ஒரு லிட்டர், காபிக்கு.** ஃப்ரீசர் ஆடை முறையைப் பயன்படுத்துங்கள். 3.6% கொழுப்புள்ள ஒரு லிட்டரில் அன்று மாலையே திருப்தியான வெண்ணெய் வராது.

**பதினைந்து நிமிடம் ஆனது. நுரை மட்டும்.** இயந்திரத்தை அணையுங்கள். ஐந்து ஆறு ஐஸ் கட்டிகளைப் போட்டு இரண்டு நிமிடம் பொறுத்து மீண்டும் சில நிமிடம் ஓட்டுங்கள். குளிர்ந்தால்தான் கொழுப்பு ஒட்டும்.

**சிறு மணல் போன்ற துகள்கள் வந்தன. எடுக்க முடியவில்லை.** இன்னும் இரண்டு மூன்று நிமிடம், சில ஐஸ் கட்டிகளுடன் ஓட்டுங்கள். கையால் எடுக்கும் கட்டிகளாகச் சேரும். ஐஸ் நீரில் இரண்டு மூன்று முறை அழுத்திக் கழுவுங்கள். தண்ணீர் தெளிந்ததும் நிறுத்துங்கள். உள்ளே மோர் தங்கினால் வெண்ணெய் புளிக்கும். நெய் காய்ச்சும்போது தெறிக்கும். சேமிக்கும் பெட்டியில் ஈரக் கரண்டி பட்டாலே பூஞ்சை பிடிக்கும்.

## முதல் மாதத்தில் வரும் இருபது தவறுகள்

1. விலை ஒன்றாக இருப்பதால் ஹோமோஜெனைஸ் பேப்பர்போர்டை வாங்குவது.
2. 3.5%-க்குக் கீழ் கொழுப்புள்ள டோன் அல்லது ஸ்லிம் பால்.
3. குறுகிய ஆழமான பாத்திரத்தில் காய்ச்சுவது.
4. உலர்ந்த பாத்திரத்தை அதிக தீயில் காய்ச்சி அடி கருக விடுவது.
5. ஆறும்போது கலக்குவது.
6. சூடான பாத்திரத்தைத் தட்டால் மூடுவது.
7. இரவு முழுவதும் பிரிட்ஜில் வைக்காமல் ஆடை எடுப்பது.
8. ஒரு வார ஆடையை பிரிட்ஜ் கதவில் வைப்பது.
9. ஆவியில் உறை ஊற்றுவது.
10. பிரிட்ஜ் குளிரில் உறை ஊற்றுவது.
11. சென்னை வெப்பத்தில் அரை நாளுக்கு மேல் வெளியே வைப்பது.
12. கவுண்டரில் இருந்த தயிரைக் கடைவது.
13. குளிர்ந்த நீர் சேர்க்காமல் கெட்டியான தயிரைக் கடைவது.
14. மேல்நிலைத் தொட்டி நீரை ஊற்றுவது. சென்னையில் அது பெரும்பாலும் **28°C–32°C**.
15. “இன்னும் வரலாம்” என்று அரை மணிக்கு மேல் மோட்டாரை ஓட்டுவது.
16. பாத்திரத்தில் பாதிக்கு மேல் நிரப்புவது.
17. பிளேடு மூழ்காத அளவு குறைவாக ஊற்றுவது.
18. முதல் மணல் துகள் தெரிந்தவுடன் நிறுத்துவது.
19. ஐஸ் நீரில் கழுவாமல் விடுவது.
20. கடையில் வாங்கிய கப் தயிரை உறையாகப் பயன்படுத்துவது.

## ஒரு லிட்டர் எவ்வளவு வெண்ணெய் வாங்கும்

கொழுப்பு முழுவதும் வெண்ணெய் ஆகிறது என்றும் வெண்ணெயில் சுமார் ஐந்தில் நான்கு பங்கு கொழுப்பு என்றும் வைத்து இந்தக் கணக்கு. வீட்டில் கடைந்தால் இதை விடக் குறைவு கிடைக்கும். இது உச்ச வரம்பு. வாக்குறுதி அல்ல.

| பால் | 1 லிட்டர் கொழுப்பு | வெண்ணெய் உச்சம் | பால் விலை | 100 கிராம் உச்ச விலை |
| --- | --- | --- | --- | --- |
| Akshayakalpa பண்ணைப் பால் | 36 கிராம் | சுமார் 45 கிராம் | சுமார் ₹94 | சுமார் ₹210 |
| Country Delight எருமைப் பால், பாக்கெட்டில் உண்மையில் 6.5% இருந்தால் | 65 கிராம் | சுமார் 80 கிராம் | 450 மில்லி MRP ₹59 என்றால் லிட்டர் சுமார் ₹131 | சுமார் ₹160 |

லிட்டர் விலை அதிகமாக இருந்தாலும் எருமைப் பாலில் கொழுப்பு அதிகம் என்பதால் வெண்ணெய் கணக்கில் அது மலிவாக முடியும். ஆடை மட்டும் எடுத்தால் பால் காபிக்கு இருக்கும். தயிர் முழுவதையும் கடைந்தால் அந்த லிட்டர் வெண்ணெய்க்கே போகும்.

கடையில் வாங்கும் வெண்ணெய் டப்பாவின் விலையை அந்த வாரத்தில் பாருங்கள். 4 டிசம்பர் அன்று நாங்கள் ஒரு அங்காடி அலமாரியில் நிற்கவில்லை. அதனால் அந்த விலையை இங்கே போடவில்லை.

## சுருக்கம்

- இரண்டு மணி நேர கடைப்பும் சூடான மோட்டாரும் கொழுப்பு மீண்டும் திரவமாகிவிட்டது என்று அர்த்தம். குளிர், சிறிது ஐஸ் தண்ணீர், குறுகிய ஓட்டம்.
- Akshayakalpa பண்ணைப் பாலும் Amrutha A2-ம் சுமார் **3.6%** கொழுப்பு. அதே ₹47 பேப்பர்போர்டு ஹோமோஜெனைஸ் செய்யப்பட்டது. செட் தயிர் சுமார் **3.65%**. அதை உறையாகப் போட வேண்டாம்.
- கொழுப்பு அதிகம் வேண்டுமானால் Country Delight எருமைப் பால். பாக்கெட்டில் உள்ள கொழுப்பு வரியைப் பாருங்கள்.
- Uzhavarbumi (லிட்டர் ₹90) மற்றும் Kabilai பச்சைப் பால். இரண்டையும் வந்த காலையிலேயே காய்ச்சவும்.
- சேகரிக்கும் ஆடையை ஃப்ரீசரில் வையுங்கள்.

## நுண்ணெழுத்து

இந்த வழிகாட்டி AI உதவியுடன் எழுதப்பட்டு, மேலே உள்ள நிறுவனப் பக்கங்களுடன் 4 டிசம்பர் 2026 அன்று சரிபார்க்கப்பட்டது. ஒரே விலையில் இரண்டு பாக்கெட்டுகள் இருந்தால் AI குழப்பலாம். இந்தப் பக்கம் வெளியான பிறகும் நிறுவனம் பாக்கெட்டை மாற்றலாம். காய்ச்சுவதற்கு முன் கையில் உள்ள பாக்கெட்டையும் செயலியில் உள்ள விலையையும் படியுங்கள்.`;

async function main() {
  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);

  if (!city) {
    console.error("City slug 'chennai' not found.");
    process.exit(1);
  }

  /** 4 Dec 2026, 11:00 a.m. IST */
  const publishedAt = new Date("2026-12-04T05:30:00.000Z");
  const now = new Date();

  const rows = [
    {
      slug: SLUG,
      title: "Two kilos of curd, two hours, and no butter",
      summary:
        "Prices checked 4 December 2026, and milk apps change them. Why store curd churns into lassi, and which Chennai milks still form malai.",
      dek: "Homogenized paperboard and a 3.6% set curd behave differently. Here are the Chennai milks, temperatures, and mistakes that decide whether vennai floats.",
      body: "Two kilograms of set curd can spin in an electric churner for two hours and stay a smooth drink. Butter needs intact, cold milkfat and a little ice water. Akshayakalpa farm-fresh milk is about 3.6% fat and non-homogenized; their paperboard at the same price is labelled homogenized. Country Delight buffalo, Uzhavarbumi, and Kabilai are the other Chennai routes, with prices checked on 4 December 2026.",
      reportBody,
      faqs: [
        {
          question: "Why did two hours in the Harini churner make lassi?",
          answer:
            "Everyday set curd is about 3.6% fat and very thick. Butterfat clumps when it is cold, roughly 10°C to 15°C, and when the curd is thinned with ice water. A motor run past half an hour warms the pot and melts the fat back into the liquid.",
        },
        {
          question: "Is Akshayakalpa set curd homogenized?",
          answer:
            "The ingredient lines we could read say pasteurized organic cow milk and culture, at about 3.65 g fat per 100 g. They do not say homogenized. Akshayakalpa’s separate paperboard milk is labelled pasteurized and homogenized, and it will not form malai. Their farm-fresh pouch is the one the company describes as unprocessed.",
        },
        {
          question: "Which Chennai milk gives more butter per litre?",
          answer:
            "Fat decides it. Akshayakalpa farm fresh is 3.60 g per 100 ml. A Country Delight buffalo listing showed a 6.5% fat line on a 450 ml pouch. If your pouch matches that line, the same litre holds more butterfat than the cow milk. Confirm the number on the pack.",
        },
        {
          question: "Can I drink Uzhavarbumi or Kabilai milk as it arrives?",
          answer:
            "No. Both sell raw milk. Uzhavarbumi tells customers to boil the bottle as soon as it is delivered. Boil Akshayakalpa farm-fresh milk as well.",
        },
        {
          question: "The batch already failed. Can I save it?",
          answer:
            "Chill it for three or four hours, add ice water, and churn for about ten minutes. If no grains float by fifteen minutes, season it as neer mor. A longer motor run only heats it.",
        },
      ],
    },
    {
      slug: SLUG_TA,
      title: "இரண்டு கிலோ தயிர், இரண்டு மணி நேரம், வெண்ணெய் இல்லை",
      summary:
        "விலை 4 டிசம்பர் 2026 அன்று பார்த்தது. செயலியில் மாறும். கடைத் தயிர் மோராகும் காரணம், சென்னையில் ஆடை படியும் பால் எங்கே.",
      dek: "ஹோமோஜெனைஸ் பேப்பர்போர்டும் 3.6% செட் தயிரும் ஒன்றல்ல. வெண்ணெய் மிதக்க எந்த பால், எந்த வெப்பம், எந்த தவறு என்று இங்கே.",
      body: "இரண்டு கிலோ செட் தயிரை இரண்டு மணி நேரம் கடைந்தாலும் அது மோராகவே இருக்கலாம். வெண்ணெய் வர கொழுப்பு உடையாமல், குளிர்ச்சியாக, சிறிது ஐஸ் தண்ணீருடன் இருக்க வேண்டும். Akshayakalpa பண்ணைப் பால் சுமார் 3.6% கொழுப்பு. அதே விலை பேப்பர்போர்டு ஹோமோஜெனைஸ். Country Delight எருமைப் பால், Uzhavarbumi, Kabilai ஆகியவை மற்ற சென்னை வழிகள். விலை 4 டிசம்பர் 2026 அன்று பார்த்தது.",
      reportBody: reportBodyTa,
      faqs: [
        {
          question: "இரண்டு மணி நேரம் கடைந்தும் ஏன் மோர் மட்டும் வந்தது?",
          answer:
            "சாதாரண செட் தயிரில் கொழுப்பு சுமார் 3.6%. அது கெட்டியாக இருக்கும். வெண்ணெய் குளிரில், சுமார் 10°C–15°C, ஐஸ் தண்ணீர் சேர்த்துக் கடைந்தால் திரளும். அரை மணிக்கு மேல் மோட்டார் ஓடினால் பாத்திரம் சூடாகி கொழுப்பு உருகும்.",
        },
        {
          question: "Akshayakalpa செட் தயிர் ஹோமோஜெனைஸ் செய்யப்பட்டதா?",
          answer:
            "நாங்கள் படித்த மூலப்பொருள் வரி பேஸ்டுரைஸ் பசும்பால் மற்றும் கல்ச்சர். 100 கிராமுக்கு சுமார் 3.65 கிராம் கொழுப்பு. அதில் ஹோமோஜெனைஸ் என்ற சொல் இல்லை. அவர்களின் பேப்பர்போர்டு பாலில் அந்த சொல் உள்ளது. ஆடை வேண்டுமானால் பண்ணைப் பால் பாக்கெட்டை வாங்குங்கள்.",
        },
        {
          question: "எந்த பாலில் வெண்ணெய் அதிகம்?",
          answer:
            "கொழுப்பைப் பாருங்கள். Akshayakalpa பண்ணைப் பால் 100 மில்லிக்கு 3.60 கிராம். Country Delight எருமைப் பால் ஒரு பட்டியலில் 6.5% என்று இருந்தது. உங்கள் பாக்கெட்டில் அந்த எண் இருந்தால் அதே லிட்டரில் கொழுப்பு அதிகம்.",
        },
        {
          question: "Uzhavarbumi அல்லது Kabilai பாலை அப்படியே குடிக்கலாமா?",
          answer:
            "வேண்டாம். இரண்டும் பச்சைப் பால். Uzhavarbumi வந்தவுடன் காய்ச்சச் சொல்கிறது. Akshayakalpa பண்ணைப் பாலையும் காய்ச்சவும்.",
        },
        {
          question: "ஏற்கெனவே மோர் ஆகிவிட்டது. காப்பாற்ற முடியுமா?",
          answer:
            "மூன்று நான்கு மணி குளிரவையுங்கள். ஐஸ் தண்ணீர் விட்டு பத்து நிமிடம் கடையுங்கள். பதினைந்து நிமிடத்திலும் துகள் இல்லையென்றால் நீர் மோராகச் சாப்பிடுங்கள். இயந்திரத்தை இன்னும் ஓட்டுவது சூட்டை மட்டும் ஏற்றும்.",
        },
      ],
    },
  ] as const;

  for (const row of rows) {
    const [existing] = await db
      .select({ id: articles.id })
      .from(articles)
      .where(and(eq(articles.cityId, city.id), eq(articles.slug, row.slug)))
      .limit(1);

    const values = {
      cityId: city.id,
      slug: row.slug,
      title: row.title,
      summary: row.summary,
      dek: row.dek,
      body: row.body,
      reportBody: row.reportBody,
      analysisBody: "",
      category: "Consumer",
      status: "published" as const,
      publishedAt,
      featured: false,
      heroImageUrl: null,
      sourceUrl: AK_MILK,
      sourceName: "Akshayakalpa, Uzhavarbumi, Kabilai Farm, Country Delight — 4 December 2026",
      authorByline: "mychennaicity.in editorial",
      interactiveJson: {
        type: "faq",
        items: row.faqs,
      } as Record<string, unknown>,
      updatedAt: now,
    };

    if (existing) {
      await db.update(articles).set(values).where(eq(articles.id, existing.id));
      console.log("[seed-homemade-butter] Refreshed:", row.slug);
    } else {
      await db.insert(articles).values({ ...values, createdAt: now });
      console.log("[seed-homemade-butter] Inserted:", row.slug);
    }

    console.log(
      "[seed-homemade-butter] Public URL:",
      `https://mychennaicity.in/chennai-local-news/${row.slug}`,
    );
  }

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-homemade-butter",
    });
    await revalidateNewsAfterSeed({
      slug: SLUG_TA,
      label: "seed-homemade-butter-tamil",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
