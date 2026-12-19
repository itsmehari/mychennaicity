import { describe, expect, it } from "vitest";
import {
  eventHeadingMentionsIstDate,
  splitEventDescription,
} from "./detect-event-tables";

const INAUGURATION = `### Grand inauguration — Friday 18 December 2026

Poster line: **Hon’ble Minister for Tourism Thiru S. RAJESH KUMAR**.

- 5:30–6:00 PM — Mangala Isai, **Govt. Music College, Chennai**
- 6:00–6:30 PM — Inauguration
- 6:30–7:00 PM — Bharathanatyam, **Padmashree Kalaimamani Smt. Meenakshi Sitharanjan**, Chennai
- 7:00–7:30 PM — Folk, **Kalaivalarmani Thiru. G. Sundharamoorthi**, Sundaramoorthi Dance Company, Kancheepuram
- 7:30–8:00 PM — Bharathanatyam, **Thiru. V. Sankar “Sankaralaya”**, The Temple of Music & Dance, Chennai`;

const SATURDAY = `### Saturday 19 December 2026 — official site, read 19 December

The festival site marked **Day 2 / 31** and listed:

- 5.30–6.00 PM — **Thiru. D. Kumar**, Sri Padavettamman, Sri Mariyamman Therukoothu Nadaga kuzhu, Tiruvannamalai (Folk)
- 6.00–6.30 PM — **Naatiya Kalaimani Guru Dr. S. Narmadha**, Sri Narumugai Naatyalaya, Chennai (Bharathanatyam)
- 6.30–7.00 PM — **Tmt. M. Sakthi**, Sri Om Sakthi puravi Natya Nayyandi mela kalai kuzhu, Cuddalore (Folk)
- 7.00–7.30 PM — **Ms. S. Sujitha & S. Vinitha**, Shri Bharatha Kala Mandhir, Chennai (Bharathanatyam)
- 7.30–8.00 PM — **Smt. Lalitha Ganapathi**, Sri Noopurlaya School of Performing arts, Chennai (Bharathanatyam)`;

describe("splitEventDescription", () => {
  it("turns timed inauguration bullets into a Time / Programme table", () => {
    const segments = splitEventDescription(INAUGURATION);
    const table = segments.find((s) => s.type === "table");
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.headers).toEqual(["Time", "Programme"]);
    expect(table.table.rows).toHaveLength(5);
    expect(table.table.rows[0]?.[0]).toBe("5:30–6:00 PM");
    expect(table.table.rows[1]?.[1]).toBe("Inauguration");
    expect(segments[0]).toMatchObject({ type: "prose" });
  });

  it("adds a Form column when every Saturday line ends with a dance form", () => {
    const segments = splitEventDescription(SATURDAY);
    const table = segments.find((s) => s.type === "table");
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.headers).toEqual(["Time", "Programme", "Form"]);
    expect(table.table.rows[0]?.[2]).toBe("Folk");
    expect(table.table.rows[1]?.[2]).toBe("Bharathanatyam");
    expect(table.table.rows[0]?.[1]).toContain("Thiru. D. Kumar");
  });

  it("keeps a Role column off when one session line has no trailing tag", () => {
    const markdown = `- 12:00 PM – 1:30 PM — **Photography as a way of life**, Avani Rai (X-Ambassador)
- 3:00 PM – 5:00 PM — **Beyond the frame**, Rathnavelu ISC (Randy), listed as Guest Mentor`;
    const segments = splitEventDescription(markdown);
    const table = segments.find((s) => s.type === "table");
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.headers).toEqual(["Time", "Programme"]);
  });

  it("turns labelled accompanist bullets into a Label / Detail table", () => {
    const markdown = `- **Violin:** S. Sayee Rakshith
- **Mridangam:** Sumesh Narayanan
- **Kanjira:** K.V. Gopalakrishnan`;
    const segments = splitEventDescription(markdown);
    expect(segments).toHaveLength(1);
    expect(segments[0]).toMatchObject({
      type: "table",
      table: {
        kind: "facts",
        headers: ["Label", "Detail"],
      },
    });
  });

  it("turns metro venue bullets into Venue / Day columns", () => {
    const markdown = `- **Chennai Airport** — Day 1: 9:00–10:00 AM. Day 2: 3:00–4:00 PM.
- **Guindy Metro** — Day 1: 11:00 AM–12:00 PM.
- **Nandanam Metro** — Day 1: 1:00–2:00 PM.
- **Wimco Nagar** — Day 2: 9:00–10:00 AM.`;
    const segments = splitEventDescription(markdown);
    const table = segments[0];
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.headers).toEqual(["Venue", "Day 1", "Day 2"]);
    expect(table.table.rows[1]?.[2]).toBe("");
    expect(table.table.rows[3]?.[1]).toBe("");
    expect(table.table.rows[3]?.[2]).toBe("9:00–10:00 AM");
  });

  it("turns park venue paragraphs into a venue-day table", () => {
    const markdown = `**Infinity Park · Kotturpuram** — Day 1: 6:00–7:00 AM, 5:00–6:00 PM. Day 2: 6:00–7:00 AM.

**Jeeva Park · T Nagar** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM, 6:30–7:30 PM. Day 2: 6:00–7:00 AM, 8:00–9:00 AM.

**Sivan Park** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 7:00–8:00 PM. No Day 2 line. The sheet does not print an area.`;
    const segments = splitEventDescription(markdown);
    const table = segments[0];
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.kind).toBe("venue-days");
    expect(table.table.headers).toEqual(["Venue", "Day 1", "Day 2", "Note"]);
    expect(table.table.rows).toHaveLength(3);
    expect(table.table.rows[2]?.[2]).toMatch(/No Day 2/);
    expect(table.table.rows[2]?.[3]).toMatch(/does not print an area/);
  });

  it("turns dated programme cards into a When / Programme table", () => {
    const markdown = `**Thursday, 31st Dec 2026, 6.30 pm – 8.30 pm**
Talk on Thyagesar Kuravanji by **Madhusudhanan Kalaiselvan**.

**Saturday, 2nd Jan 2027, 6.30 pm – 8.30 pm**
Talk by **Dr Chita Madhavan**.`;
    const segments = splitEventDescription(markdown);
    const table = segments[0];
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.kind).toBe("programme-cards");
    expect(table.table.rows).toHaveLength(2);
    expect(table.table.rows[0]?.[0]).toContain("31st Dec 2026");
  });

  it("leaves ordinary advice bullets as prose", () => {
    const markdown = `- December Season sabha kutcheri — seated indoor hall; arrive a little early
- Two concerts on one ticket day — check MDnD whether one booking covers both slots`;
    const segments = splitEventDescription(markdown);
    expect(segments).toEqual([{ type: "prose", markdown }]);
  });

  it("leaves a mixed bullet run as prose", () => {
    const markdown = `- 5:30–6:00 PM — Mangala Isai
- Bring a cushion`;
    const segments = splitEventDescription(markdown);
    expect(segments[0]?.type).toBe("prose");
  });

  it("reads a written GFM table", () => {
    const markdown = `| Time | Item |
| --- | --- |
| 6:00 PM | Vocal |`;
    const segments = splitEventDescription(markdown);
    const table = segments[0];
    expect(table?.type).toBe("table");
    if (table?.type !== "table") return;
    expect(table.table.kind).toBe("gfm");
    expect(table.table.headers).toEqual(["Time", "Item"]);
    expect(table.table.rows[0]).toEqual(["6:00 PM", "Vocal"]);
  });
});

describe("eventHeadingMentionsIstDate", () => {
  it("matches a printed Saturday heading", () => {
    expect(
      eventHeadingMentionsIstDate(
        "Saturday 19 December 2026 — official site, read 19 December",
        "2026-12-19",
      ),
    ).toBe(true);
  });
});
