export const STAY_KINDS = ["pg", "hostel", "homestay"] as const;

export type StayKind = (typeof STAY_KINDS)[number];

export const CHENNAI_STAYS_HUB_PATH = "/chennai-stays";

export const STAY_HUB_PATHS: Record<StayKind | "all", string> = {
  all: CHENNAI_STAYS_HUB_PATH,
  pg: "/chennai-pg",
  hostel: "/chennai-hostels",
  homestay: "/chennai-homestays",
};

export const STAY_KIND_LABEL: Record<StayKind, string> = {
  pg: "PG",
  hostel: "Hostel",
  homestay: "Homestay",
};

export const STAY_KIND_PLURAL: Record<StayKind, string> = {
  pg: "PGs",
  hostel: "Hostels",
  homestay: "Homestays",
};

export function isStayKind(value: string | null | undefined): value is StayKind {
  return value === "pg" || value === "hostel" || value === "homestay";
}

export function stayHubPath(kind: StayKind | null): string {
  if (!kind) return CHENNAI_STAYS_HUB_PATH;
  return STAY_HUB_PATHS[kind];
}

export function stayDetailPath(kind: StayKind, slug: string): string {
  return `${stayHubPath(kind)}/${slug}`;
}

export function stayListPath(kind: StayKind): string {
  if (kind === "hostel") return "/list-a-hostel-in-chennai";
  if (kind === "homestay") return "/list-a-homestay-in-chennai";
  return "/list-a-pg-in-chennai";
}
