"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ClassifiedPhoneGate } from "@/components/classifieds/classified-phone-gate";
import type { StayRate } from "@/lib/stays/rates";
import { formatInr, stayRatePeriodLabel } from "@/lib/stays/rates";
import { stayVisitEnquiry } from "@/lib/stays/present";

const SLOTS = ["10:00–12:00", "12:00–3:00", "3:00–6:00", "6:00–8:00"];

export function StayInquiry({
  slug,
  title,
  rates,
  selectedIndex,
  gated,
}: {
  slug: string;
  title: string;
  rates: StayRate[];
  selectedIndex: number;
  gated: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(SLOTS[0]!);
  const rate = rates[selectedIndex] ?? rates[0] ?? null;
  const when = date ? `${date}, ${slot}` : null;
  const enquiry = useMemo(() => stayVisitEnquiry(title, rate, when), [title, rate, when]);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <div id="stay-contact">
        <StayInquiryCard
          rate={rate}
          onVisit={() => setOpen(true)}
          contact={
            gated ? (
              <ClassifiedPhoneGate
                slug={slug}
                mode="reveal"
                endpoint="/api/stays/reveal-phone"
                enquiryText={enquiry}
                intro="The owner’s number stays hidden until you share your name and mobile. We store both with this listing."
              />
            ) : (
              <p className="text-sm text-[var(--muted)]">The owner has not shared a number.</p>
            )
          }
        />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] lg:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 pr-16">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-[var(--muted)]">{rate?.label ?? "Rent"}</p>
            <p className="text-base font-semibold text-[var(--foreground)]">
              {rate ? `${formatInr(rate.amountInr)} ${stayRatePeriodLabel(rate.period)}` : "Ask the owner"}
            </p>
          </div>
          <a
            href="#stay-contact"
            className="rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-fg)]"
          >
            Call
          </a>
          <a
            href="#stay-contact"
            className="rounded-full border border-[#128C7E] px-3 py-2 text-xs font-semibold text-[#128C7E]"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stay-visit-title"
            className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 sm:max-w-md sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="stay-visit-title" className="text-xl font-semibold text-[var(--foreground)]">
                Request a visit
              </h2>
              <button type="button" onClick={() => setOpen(false)} className="text-sm font-semibold">
                Close
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Pick a time to suggest. The owner confirms it. This is a request, not a reserved slot. Then use Call or WhatsApp on this page. The suggested time is included in that message.
            </p>
            <div className="mt-4 grid gap-3">
                <label className="text-xs font-medium" htmlFor="stay-visit-date">
                  Date
                </label>
                <input
                  id="stay-visit-date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                />
                <label className="text-xs font-medium" htmlFor="stay-visit-slot">
                  Time
                </label>
                <select
                  id="stay-visit-slot"
                  value={slot}
                  onChange={(event) => setSlot(event.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
                >
                  {SLOTS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function StayInquiryCard({
  rate,
  onVisit,
  contact,
}: {
  rate: StayRate | null;
  onVisit: () => void;
  contact: ReactNode;
}) {
  return (
    <aside className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        {rate ? rate.label : "Rent"}
      </p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
        {rate ? formatInr(rate.amountInr) : "—"}
      </p>
      <p className="text-sm text-[var(--muted)]">
        {rate ? stayRatePeriodLabel(rate.period) : "The owner has not sent a rent"}
      </p>
      <div className="mt-5">{contact}</div>
      <button
        type="button"
        onClick={onVisit}
        className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#e8a317] px-4 py-3 text-sm font-semibold text-[#1a1408]"
      >
        Request a visit
      </button>
    </aside>
  );
}
