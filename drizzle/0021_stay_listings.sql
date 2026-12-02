DO $$ BEGIN
  CREATE TYPE "public"."stay_kind" AS ENUM('pg', 'hostel', 'homestay');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  CREATE TYPE "public"."stay_listing_status" AS ENUM('draft', 'open', 'closed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "stay_listings" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "city_id" uuid NOT NULL,
  "slug" text NOT NULL,
  "kind" "stay_kind" NOT NULL,
  "title" text NOT NULL,
  "summary" text NOT NULL,
  "body" text NOT NULL,
  "audience" text,
  "location_label" text,
  "area_hub_slug" text,
  "nearby" jsonb,
  "facilities" jsonb,
  "rates" jsonb,
  "contact_phone" text,
  "contact_phone_gated" boolean DEFAULT true NOT NULL,
  "image_urls" jsonb,
  "featured" boolean DEFAULT false NOT NULL,
  "status" "stay_listing_status" DEFAULT 'draft' NOT NULL,
  "published_at" timestamp with time zone,
  "expires_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "stay_listings" ADD CONSTRAINT "stay_listings_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "stay_listings_city_slug_uidx" ON "stay_listings" USING btree ("city_id","slug");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "stay_listings_city_kind_status_idx" ON "stay_listings" USING btree ("city_id","kind","status");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "stay_phone_reveals" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "listing_id" uuid NOT NULL,
  "enquirer_phone" text NOT NULL,
  "enquirer_name" text,
  "followed_up_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "stay_phone_reveals" ADD CONSTRAINT "stay_phone_reveals_listing_id_stay_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."stay_listings"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "stay_phone_reveals_listing_phone_uidx" ON "stay_phone_reveals" USING btree ("listing_id","enquirer_phone");
