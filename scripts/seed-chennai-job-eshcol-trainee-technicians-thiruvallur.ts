/**
 * Eshcol Global Services — Trainee Technicians (on contract), Thiruvallur hydraulics plant.
 *
 * Flyer (8 Dec 2026): `public/images/listings/eshcol-trainee-technicians-thiruvallur-december-2026.jpg`
 * QR / scan: https://www.eshcolglobal.com/jobs/trainee-technicians/
 * Also: WhatsApp CV 81228 12340, or resume@eshcolglobal.com
 * Same URL as the November notice — refresh in place. 15 seats. Not featured.
 *
 * Dev:  `npm run db:seed:chennai-job:eshcol-trainee-technicians-thiruvallur`
 * Live: `npm run db:seed:chennai-job:eshcol-trainee-technicians-thiruvallur:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq, ilike, or } from "drizzle-orm";
import { finishListingSeedLive } from "./lib/seed-event-shared";
import * as schema from "../src/db/schema";
import { cities, employers, jobPostings } from "../src/db/schema/tables";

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
      : "DATABASE_URL missing — add to .env.local",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });

const EMPLOYER_SLUG = "eshcol-global-services";
const EMPLOYER_NAME = "Eshcol Global Services (P) Ltd";
const WEBSITE = "https://www.eshcolglobal.com/";
const APPLY_URL = "https://www.eshcolglobal.com/jobs/trainee-technicians/";
const EMAIL = "resume@eshcolglobal.com";
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application — Trainee Technician (MyChennaiCity)",
)}`;
const PHONE = "8122812340";
const PHONE_DISPLAY = "81228 12340";
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Trainee Technician opening at the Thiruvallur hydraulics plant on MyChennaiCity. I would like to apply and can share my CV.",
)}`;
const JOB_SLUG =
  "trainee-technicians-eshcol-global-thiruvallur-hydraulics-november-2026";
const FLYER_IMAGE =
  "/images/listings/eshcol-trainee-technicians-thiruvallur-december-2026.jpg";

async function main() {
  const matches = await db
    .select({
      slug: jobPostings.slug,
      title: jobPostings.title,
      status: jobPostings.status,
    })
    .from(jobPostings)
    .where(
      or(
        ilike(jobPostings.body, "%resume@eshcolglobal.com%"),
        ilike(jobPostings.body, "%Trainee Technicians%Eshcol%"),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
        eq(jobPostings.slug, JOB_SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Duplicate already live. Skipping.");
    for (const row of other) {
      console.log(`- ${row.status} /chennai-jobs/${row.slug} — ${row.title}`);
    }
    process.exit(0);
  }

  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);

  if (!city) {
    console.error("City slug 'chennai' not found. Seed cities first.");
    process.exit(1);
  }

  let employerId: string;
  const [existingEmp] = await db
    .select({ id: employers.id })
    .from(employers)
    .where(eq(employers.slug, EMPLOYER_SLUG))
    .limit(1);

  if (existingEmp) {
    employerId = existingEmp.id;
    await db
      .update(employers)
      .set({
        name: EMPLOYER_NAME,
        websiteUrl: WEBSITE,
        updatedAt: new Date(),
      })
      .where(eq(employers.id, employerId));
    console.log("[seed-job] Employer refreshed:", EMPLOYER_SLUG);
  } else {
    const [ins] = await db
      .insert(employers)
      .values({
        name: EMPLOYER_NAME,
        slug: EMPLOYER_SLUG,
        websiteUrl: WEBSITE,
        verified: false,
      })
      .returning({ id: employers.id });
    employerId = ins.id;
    console.log("[seed-job] Inserted employer:", EMPLOYER_SLUG);
  }

  const [existingJob] = await db
    .select({ id: jobPostings.id })
    .from(jobPostings)
    .where(and(eq(jobPostings.cityId, city.id), eq(jobPostings.slug, JOB_SLUG)))
    .limit(1);

  const now = new Date();
  const validThrough = new Date(now);
  validThrough.setDate(validThrough.getDate() + 90);

  const body = `
![Eshcol hiring flyer — 15 trainee technician jobs on contract, Thiruvallur hydraulics plant](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring **15 Trainee Technicians (on contract)** for a **global hydraulics plant in Thiruvallur**, near Chennai. The role is on **Eshcol’s payroll**. The workplace is the **client’s plant**, in **Assembly & Testing**, **Quality**, or **Warehouse**.

The week is **five days**. **Saturday and Sunday are off, every week.**

This is a community listing from the employer’s December 2026 flyer. Confirm the plant address, the contract, and the package with Eshcol before you relocate.

## Role at a glance

| | |
| --- | --- |
| **Role** | Trainee Technician (on contract) |
| **Openings** | 15 |
| **Employer** | ${EMPLOYER_NAME} |
| **Workplace** | Client’s global hydraulics plant, Thiruvallur (near Chennai) |
| **Departments** | Assembly & Testing · Quality · Warehouse |
| **Schedule** | Monday–Friday, **8:30 AM – 6:00 PM** |
| **Pay (as printed)** | **₹21,500 / month** gross (about **₹19,500** in hand); annual CTC **₹3 LPA+** |
| **Job type** | Contract · onsite |

## Benefits (as printed)

- Learning and skill development
- Double wages for overtime
- Free breakfast and lunch
- Free transport from the city
- Provident Fund and bonus
- Medical insurance ₹1 lakh
- Leave benefits
- Free uniform

## Who can apply

- **B.E. / B.Tech:** freshers, or up to 2 years
- **Diploma:** 3 to 5 years
- Experience in assembly, quality, or warehouse work is a plus

**Branches:** Mechanical, EEE, Electrical, Mechatronics, Electromechanical, ECE, EIE, Electrical & Computer, Production / Manufacturing, Industrial.

**Not for CS / IT / software graduates.**

Open to candidates from **any district in Tamil Nadu** who are willing to **relocate**.

## How to apply

The QR on the flyer opens the company form. You can also WhatsApp your CV, or email it.

1. **Apply online:** [eshcolglobal.com/jobs/trainee-technicians](${APPLY_URL})
2. **WhatsApp your CV:** **[${PHONE_DISPLAY}](${WA_APPLY})**
3. **Email:** **[${EMAIL}](${EMAIL_APPLY})**

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront “registration” or “security” fee to third parties — verify that you are dealing with the real Eshcol Global hiring desk (${EMAIL} or ${PHONE_DISPLAY}).

## Common questions

### What is the pay?

**₹21,500 per month** gross, about **₹19,500** in hand, as printed on the flyer. The company form says that in-hand figure is after PF (and ESI, if it applies). Annual CTC is **₹3 LPA+**. Bonus and the ₹1 lakh medical cover are named separately.

### Who can apply?

**B.E. / B.Tech** freshers or up to 2 years, or a **diploma** with 3 to 5 years. Branches on the flyer: Mechanical, EEE, Electrical, Mechatronics, Electromechanical, ECE, EIE, Electrical & Computer, Production / Manufacturing, and Industrial. **CS, IT, and software graduates are not eligible.**

### Where is the job?

A **global hydraulics plant in Thiruvallur**, near Chennai. The flyer does not print a street or a door number. Candidates from any district in Tamil Nadu can apply if they will relocate. The contract is on the payroll of ${EMPLOYER_NAME}, at the client’s plant.

### How do I apply?

Use the form at [eshcolglobal.com/jobs/trainee-technicians](${APPLY_URL}), WhatsApp your CV to **${PHONE_DISPLAY}**, or email **${EMAIL}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Trainee Technicians (on contract) — Eshcol Global, Thiruvallur hydraulics plant",
    body,
    locationLabel:
      "Thiruvallur (client hydraulics plant) · relocate from any TN district",
    status: "open" as const,
    employmentType: "CONTRACTOR",
    validThrough,
    applicationUrl: APPLY_URL,
    salaryDisclosed: true,
    salaryMin: 21_500,
    salaryMax: 21_500,
    salaryUnit: "MONTH",
    schemaEligible: true,
    openingsCount: 15,
    remotePolicy: "onsite" as const,
    updatedAt: now,
  };

  if (existingJob) {
    await db
      .update(jobPostings)
      .set(values)
      .where(eq(jobPostings.id, existingJob.id));
    console.log("[seed-job] Refreshed:", JOB_SLUG);
  } else {
    await db.insert(jobPostings).values({
      ...values,
      publishedAt: now,
      createdAt: now,
    });
    console.log("[seed-job] Inserted:", JOB_SLUG);
  }

  console.log("[seed-job] Done:", `/chennai-jobs/${JOB_SLUG}`);
  await finishListingSeedLive({
    jobSlug: JOB_SLUG,
    label: "seed-chennai-job-eshcol-trainee-technicians-thiruvallur",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
