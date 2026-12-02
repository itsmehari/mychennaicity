import { describe, expect, it } from "vitest";
import { groupStayFacilities, stayHighlightBadges } from "./present";

describe("stay listing presentation", () => {
  it("turns the owner's words into badges and does not add a verified mark", () => {
    const badges = stayHighlightBadges("Men", [
      "AC rooms",
      "Washing machine",
      "Water purifier",
      "Covered car parking",
    ]);
    expect(badges[0]).toBe("Men only");
    expect(badges).toContain("AC rooms");
    expect(badges.join(" ")).not.toMatch(/verified|wi-fi|food included|power backup/i);
  });

  it("groups only the facilities that were sent", () => {
    const groups = groupStayFacilities([
      "AC rooms",
      "Washing machine",
      "Water purifier",
      "Covered car parking",
    ]);
    expect(groups.map((group) => group.title)).toEqual([
      "Room",
      "Food and water",
      "Safety and services",
    ]);
    expect(groups[0]?.items).toEqual(["AC rooms"]);
    expect(groups.flatMap((group) => group.items)).not.toContain("CCTV");
  });
});
