/**
 * Hitey Rehabilitation & Wellness, Vadapalani.
 * Two flyers, 15 Dec 2026. Full-time. Salary negotiable. Freshers and experienced.
 * 1. Physiotherapist — BPT / MPT
 * 2. Occupational Therapist — BOT / MOT
 * 3. Clinic Support Staff / Office Assistant (one headline)
 * CV: office@hitey.in. Phone icon: 97777 69114.
 * No street, seat count, or rupee figure.
 * Featured on kodambakkam-t-nagar through 15 Mar 2027.
 *
 * Dev:  `npm run db:seed:chennai-job:hitey-vadapalani`
 * Live: `npm run db:seed:chennai-job:hitey-vadapalani:live`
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

const EMPLOYER_SLUG = "hitey-rehabilitation-wellness";
const EMPLOYER_NAME = "Hitey Rehabilitation & Wellness";
const EMAIL = "office@hitey.in";
const PHONE = "9777769114";
const PHONE_DISPLAY = "97777 69114";
const TEL = `tel:+91${PHONE}`;
const CLINICAL_FLYER =
  "/images/listings/hitey-physiotherapist-occupational-therapist-vadapalani-december-2026.png";
const SUPPORT_FLYER =
  "/images/listings/hitey-clinic-support-staff-vadapalani-december-2026.png";

type RoleSeed = {
  slug: string;
  title: string;
  role: string;
  qualification: string;
  flyer: string;
  flyerAlt: string;
  duties: string[];
};

const ROLES: RoleSeed[] = [
  {
    slug: "physiotherapist-hitey-vadapalani-december-2026",
    title: "Physiotherapist — Hitey (Vadapalani)",
    role: "Physiotherapist",
    qualification: "BPT / MPT",
    flyer: CLINICAL_FLYER,
    flyerAlt:
      "Hitey hiring flyer — Physiotherapist and Occupational Therapist, Vadapalani",
    duties: [],
  },
  {
    slug: "occupational-therapist-hitey-vadapalani-december-2026",
    title: "Occupational Therapist — Hitey (Vadapalani)",
    role: "Occupational Therapist",
    qualification: "BOT / MOT",
    flyer: CLINICAL_FLYER,
    flyerAlt:
      "Hitey hiring flyer — Physiotherapist and Occupational Therapist, Vadapalani",
    duties: [],
  },
  {
    slug: "clinic-support-staff-office-assistant-hitey-vadapalani-december-2026",
    title: "Clinic Support Staff / Office Assistant — Hitey (Vadapalani)",
    role: "Clinic Support Staff / Office Assistant",
    qualification: "Basic computer knowledge",
    flyer: SUPPORT_FLYER,
    flyerAlt:
      "Hitey hiring flyer — Clinic Support Staff and Office Assistant, Vadapalani",
    duties: [
      "Printing, scanning, photocopying, and basic data entry",
      "Local errands and clinic support. A driving licence is preferred, not mandatory",
      "Day-to-day clinic activities, cleanliness, and organization",
    ],
  },
];

function mailApply(role: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Application - ${role} - Hitey`,
  )}`;
}

function roleBody(role: RoleSeed): string {
  const sisters = ROLES.filter((other) => other.slug !== role.slug)
    .map((other) => `[${other.role}](/chennai-jobs/${other.slug})`)
    .join(" and ");
  const dutyBlock =
    role.duties.length > 0
      ? `\n## What you will do\n\n${role.duties.map((line) => `- ${line}`).join("\n")}\n`
      : "";
  return `
![${role.flyerAlt}](${role.flyer})

**${EMPLOYER_NAME}** is hiring a **${role.role}** in **Vadapalani, Chennai**. The role is **full-time**. **Freshers and experienced** candidates can apply. The qualification on the flyer is **${role.qualification}**.

The same employer is also hiring ${sisters}.

Salary is **negotiable**. The flyer does not print a rupee figure, a street, or a seat count.

This page is compiled from the hiring flyer.

## Role at a glance

| | |
| --- | --- |
| **Role** | ${role.role} |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Vadapalani, Chennai |
| **Type** | Full-time |
| **Who they want** | ${role.qualification}. Freshers and experienced |
| **Pay** | Negotiable. No figure printed |
${dutyBlock}
## How to apply

Send your CV to **[${EMAIL}](${mailApply(role.role)})**.

Call **[${PHONE_DISPLAY}](${TEL})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Use only **${EMAIL}** and **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

The flyer says **salary negotiable**. It does not print a figure.

### Who can apply?

**${role.qualification}.** Freshers and experienced candidates can apply.

### Where is the job?

**Vadapalani, Chennai.** The flyer does not print a street or a door number.

### How do I apply?

Email your CV to **${EMAIL}**, or call **${PHONE_DISPLAY}**.
`.trim();
}

async function main() {
  const slugs = ROLES.map((role) => role.slug);
  const matches = await db
    .select({
      slug: jobPostings.slug,
      title: jobPostings.title,
      status: jobPostings.status,
    })
    .from(jobPostings)
    .where(
      or(
        ilike(jobPostings.body, `%${EMAIL}%`),
        ilike(jobPostings.applicationUrl, `%${EMAIL}%`),
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
        ...slugs.map((slug) => eq(jobPostings.slug, slug)),
      ),
    );

  const other = matches.filter((row) => !slugs.includes(row.slug));
  if (other.length > 0) {
    console.log("[seed-job] Same email or phone already on another listing. Skipping.");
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
      .set({ name: EMPLOYER_NAME, updatedAt: new Date() })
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

  const now = new Date();
  const validThrough = new Date(now);
  validThrough.setDate(validThrough.getDate() + 90);

  for (const role of ROLES) {
    const [existingJob] = await db
      .select({ id: jobPostings.id })
      .from(jobPostings)
      .where(and(eq(jobPostings.cityId, city.id), eq(jobPostings.slug, role.slug)))
      .limit(1);

    const values = {
      employerId,
      cityId: city.id,
      slug: role.slug,
      title: role.title,
      body: roleBody(role),
      locationLabel: "Vadapalani, Chennai",
      status: "open" as const,
      employmentType: "FULL_TIME",
      validThrough,
      applicationUrl: mailApply(role.role),
      salaryDisclosed: false,
      salaryMin: null,
      salaryMax: null,
      salaryUnit: null,
      schemaEligible: true,
      openingsCount: 1,
      remotePolicy: "onsite" as const,
      updatedAt: now,
    };

    if (existingJob) {
      await db
        .update(jobPostings)
        .set(values)
        .where(eq(jobPostings.id, existingJob.id));
      console.log("[seed-job] Refreshed:", role.slug);
    } else {
      await db.insert(jobPostings).values({
        ...values,
        publishedAt: now,
        createdAt: now,
      });
      console.log("[seed-job] Inserted:", role.slug);
    }
  }

  await finishListingSeedLive({
    jobSlug: ROLES[0]!.slug,
    label: "seed-chennai-job-hitey-vadapalani",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
