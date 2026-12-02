import type { Metadata } from "next";
import { NotFoundPanel } from "@/components/site/not-found-panel";
import { AlertBar } from "@/components/site/alert-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { fullSiteTitle } from "@/lib/seo/site-titles";

export const metadata: Metadata = {
  title: { absolute: fullSiteTitle("Page not found") },
  robots: { index: false, follow: true },
};

/**
 * Unmatched URLs never enter the public layout, so this file supplies the shell.
 * A missing row inside a public route uses `(public)/not-found.tsx` instead.
 */
export default function NotFound() {
  return (
    <>
      <AlertBar />
      <SiteHeader />
      <main className="flex-1">
        <NotFoundPanel />
      </main>
      <SiteFooter />
    </>
  );
}
