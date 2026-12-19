CREATE TABLE IF NOT EXISTS "job_featured_boosts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "job_posting_id" uuid NOT NULL REFERENCES "job_postings"("id") ON DELETE CASCADE,
  "english_slug" text NOT NULL,
  "from_date" text NOT NULL,
  "until_date" text NOT NULL,
  "area_hub_slugs" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "context_en" text NOT NULL,
  "context_ta" text NOT NULL,
  "fee_inr" integer DEFAULT 49 NOT NULL,
  "ended_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "job_featured_boosts_job_idx"
  ON "job_featured_boosts" USING btree ("job_posting_id");

CREATE INDEX IF NOT EXISTS "job_featured_boosts_slug_idx"
  ON "job_featured_boosts" USING btree ("english_slug");

CREATE INDEX IF NOT EXISTS "job_featured_boosts_until_idx"
  ON "job_featured_boosts" USING btree ("until_date");

CREATE TABLE IF NOT EXISTS "job_boost_follow_ups" (
  "job_posting_id" uuid PRIMARY KEY REFERENCES "job_postings"("id") ON DELETE CASCADE,
  "sent_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
