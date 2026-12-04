CREATE TABLE IF NOT EXISTS "guide_download_leads" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "asset_slug" text NOT NULL,
  "email" text,
  "phone_e164" text,
  "locale" text DEFAULT 'en' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "guide_download_leads_contact_chk"
    CHECK ("email" IS NOT NULL OR "phone_e164" IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS "guide_download_leads_asset_created_idx"
  ON "guide_download_leads" USING btree ("asset_slug", "created_at");
