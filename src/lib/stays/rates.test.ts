import { describe, expect, it } from "vitest";
import { lowestStayRate, parseStayRates, stayFromPriceLabel } from "./rates";

describe("stay rates", () => {
  it("keeps only labeled positive monthly or nightly amounts", () => {
    const rates = parseStayRates([
      { label: "Double sharing", amountInr: 8500, period: "month" },
      { label: "", amountInr: 1000, period: "month" },
      { label: "Private room", amountInr: 0, period: "night" },
      { label: "Dormitory", amountInr: "5500", period: "month" },
    ]);
    expect(rates).toEqual([
      { label: "Double sharing", amountInr: 8500, period: "month" },
      { label: "Dormitory", amountInr: 5500, period: "month" },
    ]);
  });

  it("prints the lowest rent as the from-price", () => {
    const rates = parseStayRates([
      { label: "Single sharing", amountInr: 15500, period: "month" },
      { label: "Dormitory", amountInr: 5500, period: "month" },
    ]);
    expect(lowestStayRate(rates)?.label).toBe("Dormitory");
    expect(stayFromPriceLabel(rates)).toBe("From ₹5,500 a month");
  });
});
