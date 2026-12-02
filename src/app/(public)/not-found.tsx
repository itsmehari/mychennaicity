import type { Metadata } from "next";
import { NotFoundPanel } from "@/components/site/not-found-panel";
import { fullSiteTitle } from "@/lib/seo/site-titles";

export const metadata: Metadata = {
  title: { absolute: fullSiteTitle("Page not found") },
  robots: { index: false, follow: true },
};

/** Rendered inside the public layout, which already has the header and footer. */
export default function PublicNotFound() {
  return <NotFoundPanel />;
}
