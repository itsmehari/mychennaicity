import type { StayRate } from "@/lib/stays/rates";

export type StayFacilityGroup = {
  title: string;
  items: string[];
};

const FACILITY_GROUPS: { title: string; test: RegExp }[] = [
  { title: "Room", test: /\bac\b|air[- ]?condition|cot|mattress|wardrobe|cupboard|study|bed\b/i },
  { title: "Food and water", test: /food|meal|dining|water|purifier|\bro\b/i },
  { title: "Safety and services", test: /cctv|biometric|housekeep|washing|laundry|parking|power|backup|wifi|wi-fi/i },
];

export function stayAudienceBadge(audience: string | null | undefined): string | null {
  const value = audience?.trim().toLowerCase();
  if (!value) return null;
  if (value === "men") return "Men only";
  if (value === "women") return "Women only";
  if (value === "all") return "Open to all";
  return audience!.trim();
}

/** Badges drawn only from audience and facility words the owner sent. */
export function stayHighlightBadges(
  audience: string | null | undefined,
  facilities: string[],
): string[] {
  const badges: string[] = [];
  const who = stayAudienceBadge(audience);
  if (who) badges.push(who);
  for (const facility of facilities) {
    const label = facility.trim();
    if (!label) continue;
    if (badges.some((badge) => badge.toLowerCase() === label.toLowerCase())) continue;
    badges.push(label);
  }
  return badges.slice(0, 6);
}

export function groupStayFacilities(facilities: string[]): StayFacilityGroup[] {
  const buckets = new Map<string, string[]>();
  const other: string[] = [];
  for (const facility of facilities) {
    const label = facility.trim();
    if (!label) continue;
    const group = FACILITY_GROUPS.find((entry) => entry.test.test(label));
    if (!group) {
      other.push(label);
      continue;
    }
    const list = buckets.get(group.title) ?? [];
    list.push(label);
    buckets.set(group.title, list);
  }
  const groups = FACILITY_GROUPS.flatMap((entry) => {
    const items = buckets.get(entry.title);
    return items && items.length > 0 ? [{ title: entry.title, items }] : [];
  });
  if (other.length > 0) groups.push({ title: "Listed by the owner", items: other });
  return groups;
}

export function stayPhotoAlt(title: string, src: string, index: number): string {
  const file = src.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") ?? "";
  const known: Record<string, string> = {
    corridor: "Corridor",
    "room-two": "Two-bed room",
    "room-three": "Three-bed room",
    "room-three-light": "Three-bed room with the light on",
    "bathroom-shower": "Bathroom and shower",
    "bathroom-wash": "Bathroom and wash basin",
  };
  const label = known[file];
  return label ? `${title} — ${label}` : `${title} — photo ${index + 1}`;
}

/** Neighbourhood frame only. Not a door pin. */
export function stayAreaEmbedUrl(locationLabel: string | null | undefined): string | null {
  if (!locationLabel || !/ramapuram/i.test(locationLabel)) return null;
  return "https://www.openstreetmap.org/export/embed.html?bbox=80.155%2C13.015%2C80.205%2C13.050&layer=mapnik&marker=13.0328%2C80.1805";
}

export function stayAreaMapsUrl(locationLabel: string | null | undefined): string | null {
  const label = locationLabel?.trim();
  if (!label) return null;
  const query = /chennai/i.test(label) ? label : `${label}, Chennai`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function stayVisitEnquiry(title: string, rate: StayRate | null, when: string | null): string {
  const rent = rate ? `${rate.label} (${rate.amountInr})` : "a room";
  const slot = when ? ` I can visit ${when}.` : "";
  return `Hello, I saw ${title} on MyChennaiCity. I am asking about ${rent}.${slot}`;
}
