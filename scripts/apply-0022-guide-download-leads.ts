/** Apply drizzle/0022_guide_download_leads.sql. Local by default; --live uses production env. */
import { readFileSync } from "node:fs";
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";

const live = process.argv.includes("--live");
if (live) {
  loadEnv({ path: ".env.production.local" });
} else {
  loadEnv({ path: "secrets/database.local.env" });
  loadEnv({ path: ".env.local" });
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

async function main() {
  const sql = neon(url!);
  const statements = readFileSync("drizzle/0022_guide_download_leads.sql", "utf8")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await sql.query(statement);
    console.log("[0022] ok:", statement.slice(0, 72).replace(/\s+/g, " "));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
