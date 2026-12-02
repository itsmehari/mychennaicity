/**
 * plan B fitouts — three interior turnkey fit-out roles, Chennai (Nov 2026 flyer).
 * Poster: Project Managers (5–10 yrs), Asst. Project Managers (3–4 yrs),
 * Project Executives Civil & Interiors (0–3 yrs). No rupee figure, no street.
 * hr@planbfitouts.in · 7013412060.
 *
 * Flyer: `public/images/listings/plan-b-fitouts-interior-turnkey-hiring-chennai-november-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:plan-b-fitouts-interior-turnkey`
 * Live: `npm run db:seed:chennai-job:plan-b-fitouts-interior-turnkey:live`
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

const EMPLOYER_SLUG = "plan-b-fitouts";
const EMPLOYER_NAME = "plan B fitouts";
const WEBSITE = "https://planbfitouts.in/";
const FLYER =
  "/images/listings/plan-b-fitouts-interior-turnkey-hiring-chennai-november-2026.jpg";
const EMAIL = "hr@planbfitouts.in";
const PHONE = "7013412060";
const PHONE_DISPLAY = "70134 12060";
const TEL = `tel:+91${PHONE}`;

type RoleSeed = {
  slug: string;
  title: string;
  designation: string;
  experienceLine: string;
};

const ROLES: RoleSeed[] = [
  {
    slug: "project-manager-plan-b-fitouts-interior-turnkey-chennai-november-2026",
    title: "Project Manager — plan B fitouts (interior turnkey · Chennai)",
    designation: "Project Manager",
    experienceLine: "5 to 10 years",
  },
  {
    slug: "assistant-project-manager-plan-b-fitouts-interior-turnkey-chennai-november-2026",
    title:
      "Asst. Project Manager — plan B fitouts (interior turnkey · Chennai)",
    designation: "Asst. Project Manager",
    experienceLine: "3 to 4 years",
  },
  {
    slug: "project-executive-civil-interiors-plan-b-fitouts-chennai-november-2026",
    title:
      "Project Executive (Civil & Interiors) — plan B fitouts · Chennai",
    designation: "Project Executive (Civil & Interiors)",
    experienceLine: "0 to 3 years",
  },
];

function mailApply(designation: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Application — ${designation} — plan B fitouts (Chennai)`,
  )}`;
}

function roleBody(role: RoleSeed): string {
  const sisters = ROLES.filter((other) => other.slug !== role.slug)
    .map((other) => `- [${other.designation}](/chennai-jobs/${other.slug})`)
    .join("\n");
  const apply = mailApply(role.designation);

  return `
![plan B fitouts — We are hiring, interior turnkey fit-out projects, Chennai](${FLYER})

**${EMPLOYER_NAME}** (DESIGN • BUILD • DELIVER) is hiring for **${role.designation}** on **interior turnkey fit-out projects** in **Chennai**. Corporate and commercial interior delivery for top clients — the flyer does not print a street or a rupee band.

This page is only the **${role.designation}** line. Experience on the poster: **${role.experienceLine}**.

## Role at a glance

| | |
| --- | --- |
| **Designation** | ${role.designation} |
| **Employer** | ${EMPLOYER_NAME} |
| **Experience** | ${role.experienceLine} |
| **Industry** | Interior turnkey fit-outs |
| **Location** | Chennai (onsite / project sites — street not on flyer) |
| **Job type** | Full time (not printed — confirm with HR) |

## Requirement (as printed)

- Experience in **interior turnkey fit-out projects** with a **corporate or commercial** background.

## How to apply

Email HR at **[${EMAIL}](${apply})** with your CV and the role: **${role.designation}**.

You can also call **[${PHONE_DISPLAY}](${TEL})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do not pay registration or “security” fees to third parties — verify you are dealing with ${EMPLOYER_NAME}.

This listing is compiled from the hiring flyer. It is not the employer’s own careers page. Confirm pay, workplace, and joining with HR before you share documents.

## Other openings on this flyer

${sisters}
`.trim();
}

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
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${EMAIL}%`),
        ilike(jobPostings.body, "%plan B fitouts%"),
      ),
    );

  const ours = new Set(ROLES.map((role) => role.slug));
  const other = matches.filter((row) => !ours.has(row.slug));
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

  const now = new Date();
  const validThrough = new Date(now);
  validThrough.setDate(validThrough.getDate() + 90);
  const stillOpen = validThrough.getTime() > now.getTime();

  for (const role of ROLES) {
    const [existingJob] = await db
      .select({ id: jobPostings.id })
      .from(jobPostings)
      .where(
        and(eq(jobPostings.cityId, city.id), eq(jobPostings.slug, role.slug)),
      )
      .limit(1);

    const values = {
      employerId,
      cityId: city.id,
      slug: role.slug,
      title: role.title,
      body: roleBody(role),
      locationLabel: "Chennai — interior turnkey fit-out projects",
      status: (stillOpen ? "open" : "closed") as "open" | "closed",
      employmentType: "FULL_TIME",
      validThrough,
      applicationUrl: mailApply(role.designation),
      salaryDisclosed: false,
      schemaEligible: false,
      remotePolicy: "field" as const,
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

    console.log(
      "[seed-job] Detail:",
      `https://mychennaicity.in/chennai-jobs/${role.slug}`,
    );
    await finishListingSeedLive({
      jobSlug: role.slug,
      label: "seed-plan-b-fitouts-interior-turnkey",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});