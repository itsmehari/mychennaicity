/**
 * GST rules from 1 December 2026 — cancellation, RFD-01, and the
 * January e-invoice window. Civic explainer for Chennai businesses.
 *
 * Notification 08/2026-Central Tax (25 Nov 2026) substitutes Rule 20(5)
 * and 20(6). Refund form changes are GSTN Advisory 691 (26 Nov 2026).
 * RCM self-invoice e-invoicing is the GSTN advisory of 17 Nov 2026.
 *
 * Dev:  `npm run db:seed:gst-rules-december-1-2026`
 * Live: `npm run db:seed:gst-rules-december-1-2026:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const SLUG = "gst-registration-cancellation-and-refund-rules-december-2026";

const NOTIFICATION =
  "https://taxguru.in/goods-and-service-tax/cbic-amends-rule-20-electronic-cancellation-gst-registration.html";
const TAXUPDATE =
  "https://taxupdate.in/gst/1082/gst-registration-cancellation-automatic-1-december-2026-rule-20-notification-08-2026/";
const RFD =
  "https://taxguru.in/goods-and-service-tax/gstn-revises-form-gst-rfd-01-adds-refund-categories-1-december-2026.html";
const EINVOICE = "https://einvoice.gst.gov.in/newsandupdates";
const MINT =
  "https://www.livemint.com/money/personal-finance/gst-changes-from-december-1-automatic-registration-cancellation-easier-amendments-and-new-refund-rules-explained-11795775804973.html";
const EXPLAINER =
  "https://cagurujitax.com/important-new-gst-income-tax-changes-from-1-december-2026/";
const PORTAL = "https://www.gst.gov.in/";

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

  const [existing] = await db
    .select({ id: articles.id })
    .from(articles)
    .where(and(eq(articles.cityId, city.id), eq(articles.slug, SLUG)))
    .limit(1);

  /** 1 Dec 2026, 10:00 a.m. IST */
  const publishedAt = new Date("2026-12-01T04:30:00.000Z");
  const now = new Date();

  const reportBody = `## Disclaimer

This is a MyChennaiCity explainer of GST rules that take effect on 1 December 2026, written for shops, exporters, and accountants in Chennai. The cancellation rule is [Notification No. 08/2026–Central Tax](${NOTIFICATION}) dated 25 November 2026. The refund-form changes are [GSTN Advisory No. 691](${RFD}) dated 26 November 2026. The e-invoice dates are the [GSTN advisory on the e-invoice portal](${EINVOICE}). This is civic journalism. It is not a CBIC circular, a GST portal screen, or advice for a particular GSTIN. File, pay, and cancel only on [gst.gov.in](${PORTAL}), and ask your consultant to match the form to your own returns.

## Summary

**Chennai, 1 December 2026** — A business that wants to close its GST registration can now get that cancellation from the portal itself, if every return is in on time and every rupee due is paid. The order comes as **FORM GST REG-38**. Turnover no longer decides who gets that route.

The same morning, the refund application **FORM GST RFD-01** is a new form on the portal. A claim that already has an acknowledgement number stays as it is. A draft that never received that number has to be filed again.

Both changes are the second wave of the package the 57th GST Council recommended on 8 October 2026. The first wave went live on 1 November. [Mint](${MINT}) reported the December set as automatic cancellation, easier amendments for a class of registrants, and the new refund form.

## Who gets a portal cancellation

[Notification No. 08/2026–Central Tax](${NOTIFICATION}), G.S.R. 1006(E), is the Central Goods and Services Tax (Second Amendment) Rules, 2026. It comes into force today. It replaces sub-rules (5) and (6) of Rule 20.

The new sub-rule (5) says this: where a person has applied for cancellation, the returns named in sub-rules (2) and (3) have been filed within the time those sub-rules allow, and tax, interest, fee, penalty, and any other amount payable has been paid, the common portal cancels the registration from the date asked for, and sends **FORM GST REG-38**.

Through November, a regular taxpayer reached that portal route only in a narrower case. Monthly output tax on supplies to registered persons had to stay at or below **₹2.5 lakh**, or the final return in **GSTR-10** had to be filed within three days. [Tax Update India](${TAXUPDATE}), reading the November text against today’s substitution, says both of those extra tests are out of the rule from today. A large Parrys wholesaler with a clean file is on the same route as a small T. Nagar shop.

Sub-rule (6) sends the application to the proper officer when a return, or a **CMP-08** statement where that applies, under sub-rule (3) has not been filed, or when any amount payable has not been paid.

## How a Chennai business closes a GSTIN

This route is the one you start. It sits under section 29(1) of the CGST Act. You file **FORM GST REG-16**. It covers a shop that has shut, a sale or transfer, a merger, a change from a partnership to a company, or a business that has fallen below the threshold and wants to leave the register.

The steps, as Rule 20 stands after the 1 November substitution and today’s amendment:

1. Write down the date of the event. Rule 20(1) asks for the application within **30 days** of that date. The death of a sole proprietor is handled by the legal heirs under a separate sub-rule.
2. File every return already due, for periods ending on or before the date from which you want cancellation. A composition dealer files **CMP-08** as well. If GSTR-1 or the invoice furnishing facility is in for a period, GSTR-3B for that period has to be in too. A closed shop usually means a run of nil returns. The application sits on that gate.
3. Pay tax, interest, late fee, penalty, and any other amount due. Look at the electronic liability register for an old demand. A Ministry position reported in October treats an amount stayed by a court, tribunal, or appellate authority as outside this payment condition. Confirm that stay is on your own ledger before you rely on it.
4. List stock, semi-finished goods, finished goods, and capital goods still held, and the input-tax credit to be reversed on them. From today, amended Rule 44 asks for that reversal inside REG-16. The revised form also offers a NIL return for the gap between the last return and the cancellation date. Sell remaining stock, with tax, before you close, if your consultant says that is the cleaner credit position. The form wants the stock figure either way.
5. Submit REG-16. From that moment, Rule 20(4) **suspends** the registration until the cancellation is finished. Raise the last tax invoice and the last e-way bill before you submit. Returns that fall due after the application still have to be filed by their due dates. That is Rule 20(3). A miss there is what sub-rule (6) sends to the officer.

| | Portal | Proper officer |
| --- | --- | --- |
| When | Returns under Rule 20(2) and 20(3) are in on time, and every amount due is paid | A Rule 20(3) return or CMP-08 is missing, or any amount is unpaid |
| Order | **FORM GST REG-38**, from the date you asked for | **FORM GST REG-19** to cancel, or a deficiency notice in **FORM GST REG-03** |
| Who decides | The common portal | The officer |

Notification 08/2026 does not rewrite the officer’s later steps. Under the rule as it has stood since 1 November, the officer has **15 days** from receiving the application to cancel in REG-19 or to raise REG-03. The reply is **FORM GST REG-04**. Watch the portal. The fifteen days run whether the shop in George Town is open or not.

The GST tutorial page on GSTR-10 still describes the November test: auto-cancellation tied to output tax above ₹2.5 lakh and a GSTR-10 filed before the order. Today’s notification is the rule. If the screen and the notification disagree, follow the notification and the form the portal actually opens, and keep a screenshot.

## After REG-38, the final return is still due

Today’s notification takes GSTR-10 out of the ticket for the portal route. It leaves the return itself where it was. Section 45 says a person who had to file returns under section 39(1), and whose registration is cancelled, files a final return within **three months** of the date of cancellation or the date of the order, whichever is later.

The date in REG-38 is the date you chose. Section 29(3) keeps the liability for any period before cancellation. Books and invoices stay for the years the law requires. A notice for an earlier period can still arrive after the GSTIN is gone.

## When the department starts the cancellation

That is a different file. Section 29(2), read with Rule 21, is the officer’s cancellation. You do not apply. Notification 08/2026 does not turn it into a silent REG-38.

The grounds substituted from 1 November include a composition dealer whose annual return is more than three months late, a monthly filer who misses six continuous months, a quarterly filer who misses two continuous periods, and a failure to give bank-account details under Rule 10A. A corrigendum of 25 November 2026, G.S.R. 1005(E), is reported to have put two further grounds back, treated as part of the rule from 1 November: no business from the declared premises, and an invoice or bill without a real supply. Those two are aimed at a registration that exists only on paper. Keep the rent agreement, the electricity bill, and the dispatch record current. An officer-started cancellation still needs a show-cause notice and a hearing.

From **1 April 2027**, a further version is already notified. The portal can suspend a registration under Rule 21A, with an electronic notice in REG-31, for the same kind of chronic non-filing. During suspension the business cannot make a taxable supply or charge GST. If the returns and the dues are cleared in the time the notice gives, the suspension is treated as revoked. Where the portal has cancelled the registration, revocation is an application in REG-21 within 180 days, after pending returns and dues are cleared.

## The refund form changed this morning

[GSTN Advisory No. 691](${RFD}), dated 26 November 2026, puts an enhanced **FORM GST RFD-01** on the portal from today, to match Notification No. 05/2026–Central Tax of 26 October 2026.

What the advisory itself lists:

- Statements are renamed where the new format requires it. Relevant statements gain columns for **HSN or SAC** and the tax rate, with Read Me instructions in the statement.
- Declarations and undertakings are revised to the amended rules.
- An optional field asks for a short description of the business.
- For an inverted-duty refund, and for export of goods without payment of tax (electricity excluded), each JSON statement is checked on its own when you upload it.

Two refund situations now have their own category.

| Category | Who it is for | From when |
| --- | --- | --- |
| Input-tax credit on supplies to merchant exporters at the 0.1 per cent rate (Notifications 40/2017 and 41/2017) | A supplier who sold to a merchant exporter under those notifications | Tax periods from **November 2024**, or from the date of registration if that is later. Earlier periods stay on the old category |
| Additional IGST paid when an export price is revised upwards after the goods have left | An exporter who paid more IGST because the price rose after export | Applications from **today**. This replaces the old “any other” route for that claim |

An Ambattur unit that invoices a merchant exporter, and a Manali or Ennore exporter whose buyer raised the price after the shipment, are the Chennai files this form is built for. Pick the new category on the portal. A claim for a period before November 2024 stays on the earlier category.

One trap is already closed. An application that was filed and has an **Application Reference Number** is left alone. An application that on 1 December was still in Draft, Saved Draft, or Submitted, and has no ARN, cannot be finished on the old form. It has to be filed again, with the new statements, the HSN or SAC columns, and the new declarations. There is no conversion of the saved draft.

Tax explainers reading the same advisory also say scanned supporting papers are no longer uploaded for zero-rated and inverted-duty claims, because the structured statement carries the detail. Use the upload list the portal shows on your category. If it still asks for a file, attach the file.

## Moving the shop

A change of legal name, of partners or directors, or of an additional godown has been accepted on the portal since 1 November, after online checks. From today, sub-rule (3) of the new Rule 19, brought in by Notification No. 05/2026–Central Tax, does the same for the **principal place of business** of a person registered under the simplified **Rule 14A** route, if that person has not opted out.

A regular registration, the ordinary Rule 9 GSTIN, still sends a change of the main shop or office to the proper officer. Check which rule the certificate sits under before you assume a T. Nagar or Anna Nagar address change will clear itself. File **FORM GST REG-14** from the date of the shift, within the time Rule 19 allows, and complete the one-time passwords the portal asks for while the window is open.

## What is dated, and what is still only a recommendation

| Date | What is on the calendar |
| --- | --- |
| Today, 1 December 2026 | Portal cancellation in REG-38 for a clean REG-16. Revised RFD-01. Rule 14A principal-place change on the portal. Stock and credit reversal inside REG-16 |
| 15–31 December 2026 | Voluntary Invoice Reference Number for two reverse-charge self-invoices: **RCMDOM** (goods or services from an unregistered person in India) and **RCMIMP** (import of services). The production system accepts documents dated 15 December 2026 or later. Sandbox testing is already open on all six invoice registration portals |
| 20 December 2026 | GSTR-3B for November |
| 31 December 2026 | GSTR-9 and GSTR-9C for the financial year 2025-26. The optional-table relaxations that applied to 2024-25 continue for 2025-26 onwards |
| 1 January 2027 | RCMDOM and RCMIMP become mandatory for taxpayers already covered by e-invoicing. GSTN’s October advisory sets that cover at aggregate annual turnover of **₹5 crore** and above. A new e-way bill number series is announced for the same day, because the current series is running out. Revised GSTR-7A and INV-01 are notified for the same date |
| 1 April 2027 | Portal suspension for chronic non-filing, revocation in REG-21, and a formal objection process when input-tax credit is blocked (DRC-26, DRC-27, DRC-28). Capital-goods credit enters the inverted-duty refund formula, spread over 60 months |

The GSTN note of 17 November is the one to hand an ERP vendor. Mandatory e-invoicing for those two supply types starts on 1 January 2027. December is the voluntary month. A business whose turnover never crossed ₹5 crore in a year from 2017-18 is outside that e-invoice net. A business that crossed it in any one of those years stays inside, even if this year’s turnover is lower. Confirm the exemption list in Notification No. 04/2026–Central Tax before a software vendor quotes a date.

A few lines travelling on WhatsApp are recommendations of the 57th Council, and they are not the law today. Removal of the arrest provision, a prosecution threshold of ₹5 crore, a lower general penalty, and a wider input-tax credit under section 17(5) still need an amendment of the Act. Section 69 is still in the Act. Do not plan a notice reply on a recommendation. The next Budget is on 1 February 2027.

## What to do this week

1. If a refund claim is half-saved, open it today. An ARN means leave it. No ARN means rebuild it in the new RFD-01, with HSN or SAC and the tax rate on every line that asks for them.
2. If you are closing a GSTIN, clear every return and every demand first, work out the stock and the credit, then file REG-16. Expect the registration to suspend the moment you submit. Put GSTR-10 on the calendar for three months after the order.
3. If you are only shifting premises, read the certificate. Rule 14A can clear a principal-place change on the portal. A regular GSTIN still goes to the officer for the main address.
4. If turnover has crossed ₹5 crore in any year since 2017-18, tell the billing software about RCMDOM and RCMIMP. Use December to test. The mandatory date is 1 January.
5. Keep the rent paper and the power bill with the GST file. The department’s power to cancel a paper registration is in force. That file starts with a notice.

## Fact box

| Detail | As notified or advised |
| --- | --- |
| Cancellation notification | No. 08/2026–Central Tax, 25 November 2026, in force 1 December 2026 |
| Clean-file order | FORM GST REG-38, from the date asked for |
| Application | FORM GST REG-16, within 30 days of the event |
| What still goes to the officer | A pending Rule 20(3) return or CMP-08, or any unpaid amount |
| Officer’s first window | 15 days to issue REG-19 or REG-03; reply in REG-04 |
| Final return | GSTR-10 within three months of the cancellation date or the order, whichever is later |
| Refund advisory | GSTN Advisory No. 691, 26 November 2026 |
| New refund categories | Merchant-exporter supplies from November 2024; extra IGST on a later export-price rise, from today |
| Drafts | An ARN stands. A draft without an ARN is filed again |
| E-invoice | Voluntary 15–31 December 2026; mandatory 1 January 2027 for taxpayers already in e-invoicing |

## Key takeaways

- From today, a clean REG-16 is cancelled by the portal in REG-38. The ₹2.5 lakh monthly test and the early GSTR-10 condition are out of that rule.
- One missing return, or one unpaid demand, still sends the file to the officer, who has 15 days to cancel or to ask for what is missing.
- GSTR-10 is still due within three months. Past-period tax stays payable after the GSTIN is closed.
- RFD-01 is a new form this morning. Save an ARN. Rebuild anything that does not have one.
- Reverse-charge self-invoices for unregistered domestic buys and for imported services can take an invoice reference number from 15 December, and must, for e-invoice taxpayers, from 1 January 2027.
- A Council recommendation on arrest, prosecution, or penalty is not a rule you can use this week.

## Fine print

This report was drafted with AI assistance and checked against Notification No. 08/2026–Central Tax as reproduced from the gazette, GSTN Advisory No. 691, and the GSTN e-invoice advisory of 17 November 2026. AI can miss a proviso or a later corrigendum. Before you cancel a registration, rebuild a refund, or change a billing system, read the notification and the screen on gst.gov.in for that GSTIN.`.trim();

  const analysisBody = "";

  const body = `From 1 December 2026, a GST registration cancellation filed in REG-16 is issued by the portal as REG-38 when every return is in on time and every amount due is paid. The ₹2.5 lakh monthly test is out of that rule. The refund form RFD-01 is rebuilt the same day: a draft without an acknowledgement number has to be filed again. Reverse-charge e-invoicing opens voluntarily on 15 December and becomes mandatory on 1 January 2027 for taxpayers already covered by e-invoicing.`;

  const values = {
    cityId: city.id,
    slug: SLUG,
    title:
      "From today, a clean GST file can be cancelled on the portal",
    summary:
      "Notification 08/2026 lets the GST portal issue REG-38 when returns and dues are clear. The ₹2.5 lakh test is gone. Refund form RFD-01 is new from 1 December, and a draft without an ARN has to be filed again.",
    dek: "Chennai shops closing a GSTIN, and exporters with a half-saved refund, are the files this morning’s rules actually change.",
    body,
    reportBody,
    analysisBody,
    category: "Chennai",
    status: "published" as const,
    publishedAt,
    featured: false,
    heroImageUrl: null,
    sourceUrl: NOTIFICATION,
    sourceName:
      "CBIC Notification No. 08/2026-Central Tax, 25 November 2026",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "Will GST cancel my registration because I stopped billing?",
          answer:
            "The portal cancels a registration after you file FORM GST REG-16 and the returns and dues named in Rule 20 are clear. Stopping invoices does not start that cancellation. A department cancellation is a separate proceeding and still begins with a notice.",
        },
        {
          question: "What do I need before REG-16 will go through on its own?",
          answer:
            "File every return due up to the cancellation date, including CMP-08 if you are a composition dealer, and where GSTR-1 or IFF is filed, file GSTR-3B for that period too. Pay tax, interest, fee, penalty, and any other amount due. From 1 December 2026 the ₹2.5 lakh monthly output-tax cap does not decide the route.",
        },
        {
          question: "Do I still file GSTR-10?",
          answer:
            "Yes. Notification 08/2026 removes GSTR-10 only as a condition for the portal route. Section 45 still requires the final return within three months of the date of cancellation or the date of the order, whichever is later.",
        },
        {
          question: "What happens to a refund draft saved before 1 December?",
          answer:
            "If the application has an Application Reference Number, leave it. If it was in Draft, Saved Draft, or Submitted without an ARN, file it again in the revised FORM GST RFD-01. The old draft is not converted.",
        },
        {
          question: "Does the new e-invoice rule apply to a small Chennai shop?",
          answer:
            "GSTN’s advisory applies the new reverse-charge self-invoice types, RCMDOM and RCMIMP, to taxpayers already covered by e-invoicing, which it describes as aggregate annual turnover of ₹5 crore and above. Voluntary IRN generation runs from 15 to 31 December 2026. It is mandatory from 1 January 2027. A business that never crossed that turnover is outside this change. Confirm the exemption list in Notification 04/2026-Central Tax.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-gst-december-2026] Refreshed:", SLUG);
  } else {
    await db.insert(articles).values({ ...values, createdAt: now });
    console.log("[seed-gst-december-2026] Inserted:", SLUG);
  }

  console.log(
    "[seed-gst-december-2026] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-gst-december-2026",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
