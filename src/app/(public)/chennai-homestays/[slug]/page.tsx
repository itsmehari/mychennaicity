import type { Metadata } from "next";
import { StayDetailRoute, stayDetailMetadata } from "@/components/stays/stay-detail-route";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return stayDetailMetadata("homestay", params);
}

export default function Page({ params }: Props) {
  return <StayDetailRoute kind="homestay" params={params} />;
}
