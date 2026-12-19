import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  index,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

import { users } from "./auth";

export const articleStatusEnum = pgEnum("article_status", [
  "draft",
  "published",
  "archived",
]);

export const eventStatusEnum = pgEnum("event_status", [
  "draft",
  "scheduled",
  "cancelled",
  "completed",
]);

export const jobPostingStatusEnum = pgEnum("job_posting_status", [
  "draft",
  "open",
  "closed",
]);

export const jobSeekerPostStatusEnum = pgEnum("job_seeker_post_status", [
  "draft",
  "open",
  "closed",
]);

export const classifiedListingStatusEnum = pgEnum("classified_listing_status", [
  "draft",
  "open",
  "closed",
]);

export const stayKindEnum = pgEnum("stay_kind", ["pg", "hostel", "homestay"]);

export const stayListingStatusEnum = pgEnum("stay_listing_status", [
  "draft",
  "open",
  "closed",
]);

export const whatsappJoinStatusEnum = pgEnum("whatsapp_join_status", [
  "submitted",
  "approved",
  "declined",
  "spam",
  "waitlist",
]);

export const cities = pgTable("cities", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  countryCode: text("country_code").notNull().default("IN"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const articles = pgTable(
  "articles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    authorId: text("author_id").references(() => users.id, { onDelete: "set null" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    summary: text("summary"),
    /** Legacy / RSS plain fallback; prefer reportBody + analysisBody when set. */
    body: text("body").notNull(),
    reportBody: text("report_body"),
    analysisBody: text("analysis_body"),
    interactiveJson: jsonb("interactive_json").$type<Record<string, unknown> | null>(),
    sourceUrl: text("source_url"),
    sourceName: text("source_name"),
    category: text("category"),
    dek: text("dek"),
    status: articleStatusEnum("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    featured: boolean("featured").notNull().default(false),
    heroImageUrl: text("hero_image_url"),
    /** Optional macro hub slug; must match `chennaiZones` when set. */
    areaHubSlug: text("area_hub_slug"),
    authorByline: text("author_byline"),
    /** Comma-separated profile URLs for JSON-LD Person.sameAs */
    authorSameAs: text("author_same_as"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("articles_city_slug_uidx").on(t.cityId, t.slug),
  }),
);

export const employers = pgTable("employers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  websiteUrl: text("website_url"),
  logoUrl: text("logo_url"),
  /** Editorial: employer vetted before prominent placement. */
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const events = pgTable(
  "events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    allDay: boolean("all_day").notNull().default(false),
    venueName: text("venue_name"),
    venueAddress: text("venue_address"),
    localityLabel: text("locality_label"),
    status: eventStatusEnum("status").notNull().default("draft"),
    featured: boolean("featured").notNull().default(false),
    /** When set with `contentRef`, detail page uses a registered rich layout; NULL = legacy prose layout. */
    presentationKey: text("presentation_key"),
    /** Keys the code content module (e.g. festival schedule bundle). */
    contentRef: text("content_ref"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("events_city_slug_uidx").on(t.cityId, t.slug),
  }),
);

/** One row per anonymous visitor (`mcc_vid` cookie) per event — unique reader views. */
export const eventPageViewers = pgTable(
  "event_page_viewers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    visitorId: text("visitor_id").notNull(),
    viewedAt: timestamp("viewed_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    eventVisitorUidx: uniqueIndex("event_page_viewers_event_visitor_uidx").on(
      t.eventId,
      t.visitorId,
    ),
  }),
);

/** One row per anonymous visitor (`mcc_vid` cookie) per job — unique page views. */
export const jobPageViewers = pgTable(
  "job_page_viewers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobPostings.id, { onDelete: "cascade" }),
    visitorId: text("visitor_id").notNull(),
    viewedAt: timestamp("viewed_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    jobVisitorUidx: uniqueIndex("job_page_viewers_job_visitor_uidx").on(
      t.jobId,
      t.visitorId,
    ),
  }),
);

export const jobPostings = pgTable(
  "job_postings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    employerId: uuid("employer_id")
      .notNull()
      .references(() => employers.id, { onDelete: "cascade" }),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    locationLabel: text("location_label"),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    salaryDisclosed: boolean("salary_disclosed").notNull().default(true),
    /** MONTH or YEAR when the employer stated the unit. Null keeps the display heuristic. */
    salaryUnit: text("salary_unit"),
    /** False for a poster that lists several roles, so the page stays up without JobPosting. */
    schemaEligible: boolean("schema_eligible").notNull().default(true),
    remotePolicy: text("remote_policy").notNull().default("onsite"),
    openingsCount: integer("openings_count").notNull().default(1),
    status: jobPostingStatusEnum("status").notNull().default("draft"),
    validThrough: timestamp("valid_through", { withTimezone: true }),
    /** When the role first went live as `open` — used for JobPosting `datePosted` when set. */
    publishedAt: timestamp("published_at", { withTimezone: true }),
    /** Official apply URL (employer ATS or careers page). */
    applicationUrl: text("application_url"),
    /** e.g. FULL_TIME, PART_TIME, CONTRACTOR */
    employmentType: text("employment_type"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("job_postings_city_slug_uidx").on(t.cityId, t.slug),
  }),
);

/** Job seeker / “looking for work” listings — people hiring managers can reach out to. */
export const jobSeekerPosts = pgTable(
  "job_seeker_posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    /** Short label, e.g. “Watchman · family of 3”. */
    seekerLabel: text("seeker_label"),
    locationLabel: text("location_label"),
    roleSought: text("role_sought"),
    needsAccommodation: boolean("needs_accommodation").notNull().default(false),
    /** e.g. immediate, 2 weeks notice */
    availability: text("availability"),
    contactPhone: text("contact_phone"),
    contactWhatsApp: text("contact_whatsapp"),
    contactEmail: text("contact_email"),
    status: jobSeekerPostStatusEnum("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("job_seeker_posts_city_slug_uidx").on(t.cityId, t.slug),
  }),
);

export const directoryEntryTypeEnum = pgEnum("directory_entry_type", [
  "bank",
  "school",
  "hospital",
  "park",
  "restaurant",
  "atm",
  "it_company",
  "it_park",
  "government_office",
  "industry",
]);

export const directoryEntries = pgTable(
  "directory_entries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    type: directoryEntryTypeEnum("type").notNull(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    address: text("address"),
    localityLabel: text("locality_label"),
    phone: text("phone"),
    websiteUrl: text("website_url"),
    verified: boolean("verified").notNull().default(false),
    metadata: text("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    cityTypeSlug: uniqueIndex("directory_city_type_slug_uidx").on(
      t.cityId,
      t.type,
      t.slug,
    ),
  }),
);

/** Reader-submitted classified ads — tuition, services, wanted posts, etc. */
export const classifiedListings = pgTable(
  "classified_listings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    /** e.g. tuition, services, wanted */
    category: text("category"),
    posterName: text("poster_name"),
    posterUrl: text("poster_url"),
    locationLabel: text("location_label"),
    contactPhone: text("contact_phone"),
    /**
     * When true, the public page must not render `contact_phone`.
     * The enquirer submits their name and mobile first. If a poster number
     * is stored, the API returns it only after that row is saved.
     */
    contactPhoneGated: boolean("contact_phone_gated").notNull().default(false),
    areaHubSlug: text("area_hub_slug"),
    /** Pin on the classifieds hub and homepage spotlight. */
    featured: boolean("featured").notNull().default(false),
    /** Self-hosted or https photo URLs, first image is the cover. */
    imageUrls: jsonb("image_urls").$type<string[] | null>(),
    /** Self-hosted walkthrough, under /videos/classifieds/. */
    videoUrl: text("video_url"),
    status: classifiedListingStatusEnum("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("classified_listings_city_slug_uidx").on(t.cityId, t.slug),
  }),
);

/**
 * First-party counts for news, jobs, events, and classifieds.
 * Anonymous visitor cookie only. No IP address.
 */
export const contentEngagementEvents = pgTable(
  "content_engagement_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** news | job | event | classified | job_seeker | banner */
    contentKind: text("content_kind").notNull(),
    contentSlug: text("content_slug").notNull(),
    /** pageview | call_click | whatsapp_click | banner_click */
    eventKind: text("event_kind").notNull(),
    visitorId: text("visitor_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    lookup: index("content_engagement_events_lookup_idx").on(
      t.contentKind,
      t.contentSlug,
      t.eventKind,
      t.createdAt,
    ),
    visitorRecent: index("content_engagement_events_visitor_idx").on(
      t.contentKind,
      t.contentSlug,
      t.eventKind,
      t.visitorId,
      t.createdAt,
    ),
  }),
);

/** Name and mobile collected before a gated classified contact is shown. */
export const classifiedPhoneReveals = pgTable(
  "classified_phone_reveals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    listingId: uuid("listing_id")
      .notNull()
      .references(() => classifiedListings.id, { onDelete: "cascade" }),
    enquirerPhone: text("enquirer_phone").notNull(),
    enquirerName: text("enquirer_name"),
    /** Set when the desk marks the enquiry as followed up. */
    followedUpAt: timestamp("followed_up_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    listingPhone: uniqueIndex("classified_phone_reveals_listing_phone_uidx").on(
      t.listingId,
      t.enquirerPhone,
    ),
  }),
);

/** Owner-supplied PG, hostel, and homestay listings. */
export const stayListings = pgTable(
  "stay_listings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    kind: stayKindEnum("kind").notNull(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    body: text("body").notNull(),
    /** Men, Women, or All — only when the owner said so. */
    audience: text("audience"),
    locationLabel: text("location_label"),
    areaHubSlug: text("area_hub_slug"),
    nearby: jsonb("nearby").$type<string[] | null>(),
    facilities: jsonb("facilities").$type<string[] | null>(),
    /** `{ label, amountInr, period: "month" | "night" }` lines the owner sent. */
    rates: jsonb("rates").$type<
      { label: string; amountInr: number; period: "month" | "night" }[] | null
    >(),
    contactPhone: text("contact_phone"),
    contactPhoneGated: boolean("contact_phone_gated").notNull().default(true),
    imageUrls: jsonb("image_urls").$type<string[] | null>(),
    featured: boolean("featured").notNull().default(false),
    status: stayListingStatusEnum("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    citySlug: uniqueIndex("stay_listings_city_slug_uidx").on(t.cityId, t.slug),
    cityKindStatus: index("stay_listings_city_kind_status_idx").on(
      t.cityId,
      t.kind,
      t.status,
    ),
  }),
);

/** Name and mobile collected before a gated stay contact is shown. */
export const stayPhoneReveals = pgTable(
  "stay_phone_reveals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    listingId: uuid("listing_id")
      .notNull()
      .references(() => stayListings.id, { onDelete: "cascade" }),
    enquirerPhone: text("enquirer_phone").notNull(),
    enquirerName: text("enquirer_name"),
    followedUpAt: timestamp("followed_up_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    listingPhone: uniqueIndex("stay_phone_reveals_listing_phone_uidx").on(
      t.listingId,
      t.enquirerPhone,
    ),
  }),
);

/** Mobile collected before the employer call button is shown on a job listing. */
export const jobPhoneReveals = pgTable(
  "job_phone_reveals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobPostings.id, { onDelete: "cascade" }),
    enquirerPhone: text("enquirer_phone").notNull(),
    followedUpAt: timestamp("followed_up_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    jobPhone: uniqueIndex("job_phone_reveals_job_phone_uidx").on(t.jobId, t.enquirerPhone),
  }),
);

/** Mobile collected before a call on a job-seeker profile. */
export const jobSeekerPhoneReveals = pgTable(
  "job_seeker_phone_reveals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobSeekerPostId: uuid("job_seeker_post_id")
      .notNull()
      .references(() => jobSeekerPosts.id, { onDelete: "cascade" }),
    enquirerPhone: text("enquirer_phone").notNull(),
    followedUpAt: timestamp("followed_up_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    postPhone: uniqueIndex("job_seeker_phone_reveals_post_phone_uidx").on(
      t.jobSeekerPostId,
      t.enquirerPhone,
    ),
  }),
);

/**
 * WhatsApp community join gate. One row per phone. Not an article.
 * Admins match `phone_last4` to WhatsApp's pending-request list.
 */
export const whatsappJoinVerifications = pgTable(
  "whatsapp_join_verifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    displayName: text("display_name").notNull(),
    phoneRaw: text("phone_raw").notNull(),
    phoneE164: text("phone_e164").notNull(),
    phoneLast4: text("phone_last4").notNull(),
    locality: text("locality").notNull(),
    intent: text("intent").notNull(),
    intro: text("intro"),
    status: whatsappJoinStatusEnum("status").notNull().default("submitted"),
    source: text("source"),
    ipHash: text("ip_hash"),
    userAgent: text("user_agent"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    approvedBy: text("approved_by"),
    lastContactedAt: timestamp("last_contacted_at", { withTimezone: true }),
  },
  (t) => ({
    phoneUnique: uniqueIndex("whatsapp_join_verifications_phone_uidx").on(t.phoneE164),
    last4: index("whatsapp_join_verifications_last4_idx").on(t.phoneLast4),
    statusCreated: index("whatsapp_join_verifications_status_created_idx").on(
      t.status,
      t.createdAt,
    ),
  }),
);

/** Community boundary feedback — does not modify authoritative geo data. */
export const boundaryFeedback = pgTable("boundary_feedback", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: text("type").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  wardHint: text("ward_hint"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Daily Chennai retail gold/silver benchmark — one row per IST calendar day. */
export const goldRateSnapshots = pgTable(
  "gold_rate_snapshots",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    /** IST calendar date `YYYY-MM-DD`. */
    rateDate: text("rate_date").notNull(),
    /** INR per gram, whole rupees. */
    rate24kPerGram: integer("rate_24k_per_gram").notNull(),
    rate22kPerGram: integer("rate_22k_per_gram").notNull(),
    rate18kPerGram: integer("rate_18k_per_gram").notNull(),
    silverPerGram: integer("silver_per_gram"),
    platinumPerGram: integer("platinum_per_gram"),
    sourceName: text("source_name").notNull(),
    sourceNote: text("source_note"),
    fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    cityRateDate: uniqueIndex("gold_rate_snapshots_city_date_uidx").on(
      t.cityId,
      t.rateDate,
    ),
  }),
);

/**
 * Paid ₹49 featured boosts. Super-admin writes a dated row after WhatsApp
 * payment. The public rail merges these with editorial campaigns.
 */
export const jobFeaturedBoosts = pgTable(
  "job_featured_boosts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobPostingId: uuid("job_posting_id")
      .notNull()
      .references(() => jobPostings.id, { onDelete: "cascade" }),
    englishSlug: text("english_slug").notNull(),
    /** Inclusive first IST day, YYYY-MM-DD. */
    fromDate: text("from_date").notNull(),
    /** Inclusive last IST day, YYYY-MM-DD. */
    untilDate: text("until_date").notNull(),
    areaHubSlugs: jsonb("area_hub_slugs").$type<string[]>().notNull().default([]),
    contextEn: text("context_en").notNull(),
    contextTa: text("context_ta").notNull(),
    feeInr: integer("fee_inr").notNull().default(49),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    jobIdx: index("job_featured_boosts_job_idx").on(t.jobPostingId),
    slugIdx: index("job_featured_boosts_slug_idx").on(t.englishSlug),
    untilIdx: index("job_featured_boosts_until_idx").on(t.untilDate),
  }),
);

/** Desk marked the “Boost this role for ₹49” follow-up as sent. */
export const jobBoostFollowUps = pgTable("job_boost_follow_ups", {
  jobPostingId: uuid("job_posting_id")
    .primaryKey()
    .references(() => jobPostings.id, { onDelete: "cascade" }),
  sentAt: timestamp("sent_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Email or Indian mobile left before a gated guide PDF downloads. */
export const guideDownloadLeads = pgTable(
  "guide_download_leads",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    assetSlug: text("asset_slug").notNull(),
    email: text("email"),
    phoneE164: text("phone_e164"),
    locale: text("locale").notNull().default("en"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    assetCreated: index("guide_download_leads_asset_created_idx").on(
      t.assetSlug,
      t.createdAt,
    ),
  }),
);
