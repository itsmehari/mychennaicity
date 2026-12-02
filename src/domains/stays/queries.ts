import { and, desc, eq, gt, isNull, or } from "drizzle-orm";
import { getDb } from "@/db/client";
import { cities, stayListings } from "@/db/schema/tables";
import { CHENNAI_CITY_SLUG } from "@/domains/classifieds";
import type { StayKind } from "@/lib/routes/chennai-stays";

export type StayListingRow = typeof stayListings.$inferSelect;

async function getChennaiCityId(): Promise<string | null> {
  const db = getDb();
  const row = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, CHENNAI_CITY_SLUG))
    .limit(1);
  return row[0]?.id ?? null;
}

function openStayConditions(cityId: string, kind?: StayKind | null) {
  const live = and(
    eq(stayListings.cityId, cityId),
    eq(stayListings.status, "open"),
    or(isNull(stayListings.expiresAt), gt(stayListings.expiresAt, new Date())),
  );
  if (!kind) return live;
  return and(live, eq(stayListings.kind, kind));
}

export async function listOpenStayListings(
  kind?: StayKind | null,
): Promise<StayListingRow[]> {
  const cityId = await getChennaiCityId();
  if (!cityId) return [];
  const db = getDb();
  return db
    .select()
    .from(stayListings)
    .where(openStayConditions(cityId, kind))
    .orderBy(desc(stayListings.featured), desc(stayListings.publishedAt), desc(stayListings.createdAt));
}

export async function getOpenStayListingBySlug(
  slug: string,
): Promise<StayListingRow | null> {
  const cityId = await getChennaiCityId();
  if (!cityId) return null;
  const db = getDb();
  const rows = await db
    .select()
    .from(stayListings)
    .where(
      and(
        eq(stayListings.cityId, cityId),
        eq(stayListings.slug, slug),
        eq(stayListings.status, "open"),
        or(isNull(stayListings.expiresAt), gt(stayListings.expiresAt, new Date())),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

export async function listStayListingsForSitemap(): Promise<
  { slug: string; kind: StayKind; lastModified: Date }[]
> {
  const cityId = await getChennaiCityId();
  if (!cityId) return [];
  const db = getDb();
  const rows = await db
    .select({
      slug: stayListings.slug,
      kind: stayListings.kind,
      updatedAt: stayListings.updatedAt,
    })
    .from(stayListings)
    .where(openStayConditions(cityId));
  return rows.flatMap((row) => {
    if (row.kind !== "pg" && row.kind !== "hostel" && row.kind !== "homestay") return [];
    return [{ slug: row.slug, kind: row.kind, lastModified: row.updatedAt }];
  });
}
