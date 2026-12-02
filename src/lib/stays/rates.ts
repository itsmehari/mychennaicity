export type StayRate = {
  label: string;
  amountInr: number;
  period: "month" | "night";
};

export function parseStayRates(value: unknown): StayRate[] {
  if (!Array.isArray(value)) return [];
  const rates: StayRate[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const label = typeof row.label === "string" ? row.label.trim() : "";
    const amount = typeof row.amountInr === "number" ? row.amountInr : Number(row.amountInr);
    const period = row.period === "night" || row.period === "month" ? row.period : null;
    if (!label || !Number.isFinite(amount) || amount <= 0 || !period) continue;
    rates.push({ label, amountInr: Math.round(amount), period });
  }
  return rates;
}

export function parseStayLabels(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function stayRatePeriodLabel(period: StayRate["period"]): string {
  return period === "night" ? "a night" : "a month";
}

export function lowestStayRate(rates: StayRate[]): StayRate | null {
  if (rates.length === 0) return null;
  return rates.reduce((lowest, rate) =>
    rate.amountInr < lowest.amountInr ? rate : lowest,
  );
}

export function stayFromPriceLabel(rates: StayRate[]): string | null {
  const lowest = lowestStayRate(rates);
  if (!lowest) return null;
  return `From ${formatInr(lowest.amountInr)} ${stayRatePeriodLabel(lowest.period)}`;
}
