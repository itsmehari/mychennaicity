/**
 * Dr. Fabric Premium Garment Care — Steam Ironing Master, Koyambedu.
 * Note (2 Dec 2026): ₹25,000 per month + ₹150 allowance per working day.
 * Place: Baashyaam Crown Residence, basement near E2 Gate, Koyambedu, Chennai 600107.
 * Apply on WhatsApp 81243 21234 with name, pressing experience, and joining date.
 * One role, so JobPosting stays on. The daily allowance stays in the body.
 *
 * Dev:  `npm run db:seed:chennai-job:dr-fabric-steam-ironing-master`
 * Live: `npm run db:seed:chennai-job:dr-fabric-steam-ironing-master:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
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

const EMPLOYER_SLUG = "dr-fabric-premium-garment-care";
const EMPLOYER_NAME = "Dr. Fabric Premium Garment Care";
const JOB_SLUG =
  "steam-ironing-master-dr-fabric-koyambedu-december-2026";
const PHONE = "8124321234";
const PHONE_DISPLAY = "81243 21234";
const TEL = `tel:+91${PHONE}`;
const LOCATION_LABEL =
  "Baashyaam Crown Residence (basement near E2 Gate), Koyambedu, Chennai 600107";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Baashyaam+Crown+Residence+E2+Gate+Koyambedu+Chennai+600107";
/** 30 days from the 2 Dec 2026 note, through 11:59 PM IST. */
const VALID_THROUGH = new Date("2027-01-01T23:59:59+05:30");

const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hello Dr. Fabric, I want to apply for Steam Ironing Master.\nName:\nPressing experience:\nEarliest joining date:\nI saw this opening on MyChennaiCity.",
)}`;

const body = `
**${EMPLOYER_NAME}** is hiring a **Steam Ironing Master** (ஸ்டீம் அயர்னிங் மாஸ்டர்) at **Baashyaam Crown Residence**, basement near the **E2 Gate**, **Koyambedu, Chennai 600107**.

## Role at a glance

| | |
| --- | --- |
| **Role** | Steam Ironing Master |
| **Tamil line** | ஸ்டீம் அயர்னிங் மாஸ்டர் தேவை |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | ${LOCATION_LABEL} |
| **Pay** | ₹25,000 per month, plus ₹150 allowance per working day |
| **Apply** | WhatsApp **[${PHONE_DISPLAY}](${WA_APPLY})** with your name, pressing experience, and earliest joining date |
| **Open through** | 1 January 2027, 11:59 PM IST |

Hours, full-time or part-time, and the number of seats are not in the note.

## The work

Steam pressing for shirts, trousers, sarees, kurtas, and occasion wear.

## How to apply

Send a WhatsApp to **[${PHONE_DISPLAY}](${WA_APPLY})**. Include:

- Your name
- Your pressing experience
- The earliest date you can join

The green button opens that WhatsApp chat. The blue **Call** button uses the same number, **[${PHONE_DISPLAY}](${TEL})**.

[Map](${MAPS})
`.trim();

async function main() {
  if (process.argv.includes("--list")) {
    const rows = await db
      .select({
        slug: jobPostings.slug,
        title: jobPostings.title,
        status: jobPostings.status,
      })
      .from(jobPostings)
      .innerJoin(employers, eq(jobPostings.employerId, employers.id))
      .where(eq(employers.slug, EMPLOYER_SLUG));
    for (const row of rows) {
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
  const stillOpen = VALID_THROUGH.getTime() > now.getTime();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Steam Ironing Master — Dr. Fabric Premium Garment Care (Koyambedu, Chennai)",
    body,
    locationLabel: LOCATION_LABEL,
    status: (stillOpen ? "open" : "closed") as "open" | "closed",
    employmentType: null,
    validThrough: VALID_THROUGH,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 25_000,
    salaryMax: 25_000,
    salaryUnit: "MONTH",
    schemaEligible: true,
    remotePolicy: "unspecified",
    updatedAt: now,
  };

  if (existingJob) {
    await db.update(jobPostings).set(values).where(eq(jobPostings.id, existingJob.id));
    console.log("[seed-job] Refreshed:", JOB_SLUG);
  } else {
    await db.insert(jobPostings).values({
      ...values,
      publishedAt: now,
      createdAt: now,
    });
    console.log("[seed-job] Inserted:", JOB_SLUG);
  }

  console.log(
    "[seed-job] Detail:",
    `https://mychennaicity.in/chennai-jobs/${JOB_SLUG}`,
  );
  await finishListingSeedLive({
    jobSlug: JOB_SLUG,
    label: "seed-dr-fabric-steam-ironing-master",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
