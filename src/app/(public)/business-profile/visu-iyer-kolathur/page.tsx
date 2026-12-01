import type { Metadata } from "next";
import { VisuIyerKolathurProfile } from "@/components/business-profiles/visu-iyer-kolathur-profile";
import {
  buildVisuIyerJsonLd,
  visuIyerPageMetadata,
} from "@/lib/seo/visu-iyer-kolathur";

export const metadata: Metadata = visuIyerPageMetadata();

export default function VisuIyerKolathurPage() {
  const pageLd = buildVisuIyerJsonLd();

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600&family=Noto+Serif+Tamil:wght@700&display=swap"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }}
      />
      <VisuIyerKolathurProfile />
    </>
  );
}
