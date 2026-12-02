import Link from "next/link";
import { buildFreePostHref } from "@/lib/free-posting-desk";

const FALLBACK_PATH = "/list-a-stay-in-chennai";

/** Approved owner strip. Same words on every PG, hostel, and homestay page. */
export function StayOwnerStrip() {
  const whatsapp = buildFreePostHref("stay");
  const href = whatsapp ?? FALLBACK_PATH;
  const external = href.startsWith("http");
  return (
    <aside className="rounded-2xl border border-[var(--border)] px-5 py-5 sm:px-6">
      <p className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
        Are you a PG, hostel, or homestay owner?
      </p>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        List your place on mychennaicity.in. Send the area, the rent, and photos on WhatsApp.
      </p>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)]"
        >
          List your place
        </a>
      ) : (
        <Link
          href={href}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)]"
        >
          List your place
        </Link>
      )}
    </aside>
  );
}
