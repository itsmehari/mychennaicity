/**
 * Thambi Vilas Cafe, Navalur. Flyer received 19 Dec 2026.
 * Same two phones as the August Navalur flyer, which did not print the cafe name.
 * This flyer names Thambi Vilas Cafe and lists four roles with seat counts.
 * Refresh the matching open URLs. Assistant Chef is a new URL.
 * Close South Indian Chef and Kitchen Assistant — those titles are not on this flyer.
 * No rupee figure on this flyer, so salary stays undisclosed.
 * Phone icon: 8754973833 and 8124537432. Call, not WhatsApp.
 * Featured on omr-perungudi-sholinganallur through 19 Mar 2027.
 *
 * Flyer: `public/images/listings/thambi-vilas-cafe-navalur-hiring-december-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:thambi-vilas-cafe-navalur`
 * Live: `npm run db:seed:chennai-job:thambi-vilas-cafe-navalur:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq, ilike, inArray, or } from "drizzle-orm";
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

const EMPLOYER_SLUG = "south-indian-restaurant-navalur";
const EMPLOYER_NAME = "Thambi Vilas Cafe";
const PHONE = "8754973833";
const PHONE_DISPLAY = "87549 73833";
const PHONE_TWO = "8124537432";
const PHONE_TWO_DISPLAY = "81245 37432";
const TEL = `tel:+91${PHONE}`;
const TEL_TWO = `tel:+91${PHONE_TWO}`;
const FLYER_IMAGE =
  "/images/listings/thambi-vilas-cafe-navalur-hiring-december-2026.jpg";

const CLOSE_SLUGS = [
  "south-indian-chef-navalur-chennai",
  "kitchen-assistant-south-indian-restaurant-navalur-chennai",
  "team-members-kitchen-service-thambi-vilas-cafe-navalur-december-2026",
  "shift-incharge-thambi-vilas-cafe-navalur-december-2026",
  "restaurant-manager-thambi-vilas-cafe-navalur-december-2026",
];

type RoleSeed = {
  slug: string;
  title: string;
  role: string;
  seats: number;
  lead: string;
};

const ROLES: RoleSeed[] = [
  {
    slug: "assistant-chef-thambi-vilas-cafe-navalur-december-2026",
    title: "Assistant Chef — Thambi Vilas Cafe (Navalur)",
    role: "Assistant Chef",
    seats: 2,
    lead: "Thambi Vilas Cafe in Navalur, Chennai is hiring an Assistant Chef. Two seats. Gents accommodation and food provided.",
  },
  {
    slug: "team-member-south-indian-restaurant-navalur-chennai",
    title: "Team Members (Kitchen & Service) — Thambi Vilas Cafe (Navalur)",
    role: "Team Members (Kitchen & Service)",
    seats: 8,
    lead: "Thambi Vilas Cafe in Navalur, Chennai is hiring Team Members for kitchen and service. Eight seats. Gents accommodation and food provided.",
  },
  {
    slug: "shift-in-charge-south-indian-restaurant-navalur-chennai",
    title: "Shift Incharge — Thambi Vilas Cafe (Navalur)",
    role: "Shift Incharge",
    seats: 2,
    lead: "Thambi Vilas Cafe in Navalur, Chennai is hiring a Shift Incharge. Two seats. Gents accommodation and food provided.",
  },
  {
    slug: "restaurant-manager-south-indian-restaurant-navalur-chennai",
    title: "Restaurant Manager — Thambi Vilas Cafe (Navalur)",
    role: "Restaurant Manager",
    seats: 1,
    lead: "Thambi Vilas Cafe in Navalur, Chennai is hiring a Restaurant Manager. One seat. Gents accommodation and food provided.",
  },
];

function roleBody(role: RoleSeed): string {
  const seatWord = role.seats === 1 ? "seat" : "seats";
  return `
![Thambi Vilas Cafe hiring flyer — Navalur](${FLYER_IMAGE})

${role.lead}

**${EMPLOYER_NAME}** (*Since 1959*, as printed) is a **South Indian Restaurant** hiring in **Navalur**. This page is for **${role.role}** only. The flyer prints **${role.seats}** ${seatWord}.

The flyer does not print a salary, a shift, a qualification, or years of experience. No street or door number is printed.

- **Benefits:** Gents accommodation provided and food provided.

## Other seats on the same flyer

The same flyer also lists Assistant Chef (2), Team Members for kitchen and service (8), Shift Incharge (2), and Restaurant Manager (1). Each role has its own page.

## Role at a glance

| | |
| --- | --- |
| **Role** | ${role.role} |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Navalur, Chennai |
| **Seats** | ${role.seats} |
| **Pay** | Not printed |
| **Stay and food** | Gents accommodation provided. Food provided. |

## How to apply

Call **[${PHONE_DISPLAY}](${TEL})** or **[${PHONE_TWO_DISPLAY}](${TEL_TWO})**.

Mention that you saw the opening on **MyChennaiCity jobs**, and that you are applying for **${role.role}**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only numbers on the flyer are **${PHONE_DISPLAY}** and **${PHONE_TWO_DISPLAY}**.

## Common questions

### What is the pay?

The flyer does not print a salary for **${role.role}**.

### How many seats are open?

**${role.seats}** ${seatWord} for **${role.role}**.

### What does the cafe provide?

**Gents accommodation** and **food**.

### Where is the job?

**Navalur, Chennai**, at **${EMPLOYER_NAME}**. The flyer does not print a street.

### How do I apply?

Call **${PHONE_DISPLAY}** or **${PHONE_TWO_DISPLAY}**.
`.trim();
}

async function main() {
  const keepSlugs = ROLES.map((role) => role.slug);
  const allowed = new Set([...keepSlugs, ...CLOSE_SLUGS]);
  const matches = await db
    .select({
      slug: jobPostings.slug,
      title: jobPostings.title,
      status: jobPostings.status,
    })
    .from(jobPostings)
    .where(
      or(
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_TWO}%`),
        ilike(jobPostings.body, `%${PHONE_TWO_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE_TWO}%`),
      ),
    );

  const other = matches.filter((row) => !allowed.has(row.slug));
  if (other.length > 0) {
    console.log("[seed-job] Same phone already on another listing. Skipping.");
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
      locationLabel: "Navalur, Chennai",
      status: "open" as const,
      employmentType: null,
      validThrough,
      applicationUrl: TEL,
      salaryDisclosed: false,
      salaryMin: null,
      salaryMax: null,
      salaryUnit: null,
      schemaEligible: true,
      openingsCount: role.seats,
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
    console.log("[seed-job] Done:", `/chennai-jobs/${role.slug}`);
    await finishListingSeedLive({
      jobSlug: role.slug,
      label: "seed-chennai-job-thambi-vilas-cafe-navalur",
    });
  }

  const closed = await db
    .update(jobPostings)
    .set({ status: "closed", updatedAt: now })
    .where(
      and(eq(jobPostings.cityId, city.id), inArray(jobPostings.slug, CLOSE_SLUGS)),
    )
    .returning({ slug: jobPostings.slug });
  for (const row of closed) {
    console.log("[seed-job] Closed:", row.slug);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
