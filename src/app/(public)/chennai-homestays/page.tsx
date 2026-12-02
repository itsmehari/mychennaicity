import type { Metadata } from "next";
import { StayHubRoute, stayHubMetadata } from "@/components/stays/stay-hub-route";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return stayHubMetadata("homestay");
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ audience?: string }>;
}) {
  return <StayHubRoute kind="homestay" searchParams={searchParams} />;
}
