"use client";

import { usePathname } from "next/navigation";
import { isInternalMeasurementPath } from "@/lib/analytics/measurement-paths";
import { GoogleAdSenseScripts } from "./google-adsense-scripts";

function isAdFreePublicPath(pathname: string): boolean {
  const path = pathname.split("?")[0]?.replace(/\/+$/, "") || "/";
  return (
    path === "/business-profile" ||
    path.startsWith("/business-profile/") ||
    path === "/whatsapp-group-spammers-chennai-tamilnadu" ||
    path.startsWith("/whatsapp-group-spammers-chennai-tamilnadu/")
  );
}

/** Paid listing pages stay clear of Auto ads. The script is omitted on those routes. */
export function AdSensePathGate({ clientId }: { clientId: string }) {
  const pathname = usePathname() || "/";
  if (isAdFreePublicPath(pathname) || isInternalMeasurementPath(pathname)) return null;
  return <GoogleAdSenseScripts clientId={clientId} />;
}
