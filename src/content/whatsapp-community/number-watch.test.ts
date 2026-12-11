import { describe, expect, it } from "vitest";
import { isWhatsappJoinSpamNumber } from "@/lib/whatsapp-join";
import {
  WHATSAPP_NUMBER_WATCH,
  WHATSAPP_NUMBER_WATCH_PATH,
  findWhatsAppNumberWatch,
  whatsappNumberWatchPath,
} from "@/content/whatsapp-community/number-watch";

describe("WhatsApp number watch list", () => {
  it("publishes Visanka on the Chennai Tamil Nadu URL", () => {
    const row = findWhatsAppNumberWatch("917010095990");
    expect(WHATSAPP_NUMBER_WATCH_PATH).toBe(
      "/whatsapp-group-spammers-chennai-tamilnadu",
    );
    expect(row).toMatchObject({
      digits: "917010095990",
      nationalNumber: "7010095990",
      profileName: "Visanka",
      tag: "annoyance",
      displayNumber: "+91 70100 95990",
    });
    expect(whatsappNumberWatchPath("917010095990")).toBe(
      "/whatsapp-group-spammers-chennai-tamilnadu/917010095990",
    );
    expect(WHATSAPP_NUMBER_WATCH).toHaveLength(1);
  });

  it("rejects the listed number on the join form", () => {
    expect(isWhatsappJoinSpamNumber("917010095990")).toBe(true);
  });
});
