/**
 * Detect tabular runs inside standard event markdown.
 * Stored copy stays as printed; the event page upgrades matching blocks at render time.
 */

import {
  isMarkdownTableBlock,
  parseMarkdownTableBlock,
} from "@/lib/markdown-table";

export type EventDetectedTableKind =
  | "schedule"
  | "facts"
  | "venue-days"
  | "programme-cards"
  | "gfm";

export type EventDetectedTable = {
  kind: EventDetectedTableKind;
  headers: string[];
  rows: string[][];
};

export type EventDescriptionSegment =
  | { type: "prose"; markdown: string }
  | { type: "table"; table: EventDetectedTable };

const MIN_ROWS = 2;
const CLOCK = String.raw`\d{1,2}[:.]\d{2}`;
const AMPM = String.raw`(?:\s*[AaPp]\.?[Mm]\.?)`;
const TIME_RANGE = String.raw`${CLOCK}(?:${AMPM})?\s*[–—-]\s*${CLOCK}(?:${AMPM})?`;
const SCHEDULE_LINE = new RegExp(
  `^(${TIME_RANGE})\\s*[—–-]\\s+(.+)$`,
);
const LABELLED_FACT = /^\*\*(.+?):\*\*\s+(.+)$/;
const LABELLED_FACT_ALT = /^\*\*(.+?)\*\*:\s+(.+)$/;
const VENUE_DAY_LINE = /^\*\*(.+?)\*\*\s*[—–-]\s+(.+)$/;
const BOLD_ONLY = /^\*\*(.+)\*\*$/;
const TRAILING_TAG = /^(.*?)\s+\(([^)]{1,40})\)$/;
const DANCE_FORMS = new Set(
  [
    "folk",
    "bharathanatyam",
    "bharatanatyam",
    "kathak",
    "odissi",
    "kuchipudi",
    "mohiniyattam",
    "kathakali",
    "manipuri",
    "sattriya",
  ].map((s) => s.toLowerCase()),
);

function isBlank(line: string): boolean {
  return line.trim().length === 0;
}

function bulletText(line: string): string | null {
  const match = line.trim().match(/^[-*]\s+(.+)$/);
  return match?.[1]?.trim() ?? null;
}

function isGfmLine(line: string): boolean {
  return line.trim().includes("|");
}

function parseScheduleItem(text: string): { time: string; programme: string } | null {
  const match = text.match(SCHEDULE_LINE);
  if (!match) return null;
  return { time: match[1].trim(), programme: match[2].trim() };
}

function parseLabelledFact(text: string): { label: string; detail: string } | null {
  const match = text.match(LABELLED_FACT) ?? text.match(LABELLED_FACT_ALT);
  if (!match) return null;
  return { label: match[1].trim(), detail: match[2].trim() };
}

function clipSlot(value: string): { slot: string; note: string } {
  const trimmed = value.replace(/\.\s*$/, "").trim();
  const split = trimmed.match(
    /^(.+?(?:AM|PM|am|pm)(?:\s*,\s*[^,]+?(?:AM|PM|am|pm))*)\.\s+(.+)$/,
  );
  if (split?.[1] && split[2] && !/Day\s*[12]\s*:/i.test(split[2])) {
    return { slot: split[1].trim(), note: split[2].trim() };
  }
  return { slot: trimmed, note: "" };
}

function parseVenueDay(
  text: string,
): { venue: string; day1: string; day2: string | null; note: string } | null {
  const match = text.match(VENUE_DAY_LINE);
  if (!match) return null;
  const rest = match[2].trim();
  if (!/Day\s*[12]\s*:/i.test(rest)) return null;

  const day1Match = rest.match(
    /Day\s*1\s*:\s*(.+?)(?=(?:\.\s*)?(?:Day\s*2\s*:|No Day 2)|$)/i,
  );
  const day2Match = rest.match(/Day\s*2\s*:\s*(.+)$/i);
  const noDay2 = rest.match(/No Day 2[^.]*\.?/i);
  const day1Raw = (day1Match?.[1] ?? "").trim();
  const day1Clip = clipSlot(day1Raw);
  const day1 = day1Clip.slot;

  let day2: string | null = null;
  let note = day1Clip.note;
  if (day2Match?.[1]) {
    const day2Clip = clipSlot(day2Match[1]);
    day2 = day2Clip.slot;
    if (day2Clip.note) note = [note, day2Clip.note].filter(Boolean).join(" ");
  } else if (noDay2?.[0]) {
    day2 = noDay2[0].trim();
    const after = rest.slice((noDay2.index ?? 0) + noDay2[0].length).trim();
    if (after) note = [note, after.replace(/^\.\s*/, "")].filter(Boolean).join(" ");
  }

  if (!day1 && !day2) return null;

  return { venue: match[1].trim(), day1, day2, note };
}

function splitTrailingTag(
  programme: string,
): { programme: string; tag: string } | null {
  const match = programme.match(TRAILING_TAG);
  if (!match) return null;
  const tag = match[2].trim();
  if (!tag || tag.includes(",")) return null;
  return { programme: match[1].trim(), tag };
}

function tagColumnHeader(tags: string[]): string {
  const allDance = tags.every((tag) => DANCE_FORMS.has(tag.toLowerCase()));
  return allDance ? "Form" : "Role";
}

function scheduleTable(items: { time: string; programme: string }[]): EventDetectedTable {
  const tagged = items.map((item) => splitTrailingTag(item.programme));
  const useTags = tagged.every((item) => item != null);
  if (useTags) {
    const tags = tagged.map((item) => item!.tag);
    return {
      kind: "schedule",
      headers: ["Time", "Programme", tagColumnHeader(tags)],
      rows: items.map((item, i) => [
        item.time,
        tagged[i]!.programme,
        tagged[i]!.tag,
      ]),
    };
  }
  return {
    kind: "schedule",
    headers: ["Time", "Programme"],
    rows: items.map((item) => [item.time, item.programme]),
  };
}

function factsTable(
  items: { label: string; detail: string }[],
): EventDetectedTable {
  return {
    kind: "facts",
    headers: ["Label", "Detail"],
    rows: items.map((item) => [item.label, item.detail]),
  };
}

function venueDayTable(
  items: { venue: string; day1: string; day2: string | null; note: string }[],
): EventDetectedTable {
  const hasDay2 = items.some((item) => item.day2);
  const hasNote = items.some((item) => item.note);
  const headers = ["Venue", "Day 1"];
  if (hasDay2) headers.push("Day 2");
  if (hasNote) headers.push("Note");
  return {
    kind: "venue-days",
    headers,
    rows: items.map((item) => {
      const row = [item.venue, item.day1];
      if (hasDay2) row.push(item.day2 ?? "");
      if (hasNote) row.push(item.note);
      return row;
    }),
  };
}

function collectBulletRun(
  lines: string[],
  start: number,
): { items: string[]; end: number } | null {
  if (bulletText(lines[start] ?? "") == null) return null;
  const items: string[] = [];
  let i = start;
  while (i < lines.length) {
    const text = bulletText(lines[i] ?? "");
    if (text == null) break;
    items.push(text);
    i += 1;
  }
  return { items, end: i };
}

function classifyBulletRun(items: string[]): EventDetectedTable | null {
  if (items.length < MIN_ROWS) return null;

  const schedules = items.map(parseScheduleItem);
  if (schedules.every((item) => item != null)) {
    return scheduleTable(schedules as { time: string; programme: string }[]);
  }

  const facts = items.map(parseLabelledFact);
  if (facts.every((item) => item != null)) {
    return factsTable(facts as { label: string; detail: string }[]);
  }

  const venues = items.map(parseVenueDay);
  if (venues.every((item) => item != null)) {
    return venueDayTable(
      venues as {
        venue: string;
        day1: string;
        day2: string | null;
        note: string;
      }[],
    );
  }

  return null;
}

function nextNonBlank(lines: string[], start: number): number {
  let i = start;
  while (i < lines.length && isBlank(lines[i] ?? "")) i += 1;
  return i;
}

function collectVenueDayParagraphs(
  lines: string[],
  start: number,
): {
  items: { venue: string; day1: string; day2: string | null; note: string }[];
  end: number;
} | null {
  const first = parseVenueDay((lines[start] ?? "").trim());
  if (!first || bulletText(lines[start] ?? "") != null) return null;

  const items = [first];
  let i = start + 1;
  while (i < lines.length) {
    const look = nextNonBlank(lines, i);
    if (look >= lines.length) break;
    if (bulletText(lines[look] ?? "") != null) break;
    const parsed = parseVenueDay((lines[look] ?? "").trim());
    if (!parsed) break;
    items.push(parsed);
    i = look + 1;
  }

  if (items.length < MIN_ROWS) return null;
  return { items, end: i };
}

function isProgrammeCardTitle(line: string): boolean {
  const match = line.trim().match(BOLD_ONLY);
  if (!match) return false;
  const inner = match[1].trim();
  if (/^(when|where|entry|organiser|organizer|tickets|booking|presented by)\b/i.test(inner)) {
    return false;
  }
  return /\d{1,2}[.:]\d{2}/.test(inner);
}

function collectProgrammeCards(
  lines: string[],
  start: number,
): { rows: string[][]; end: number } | null {
  if (!isProgrammeCardTitle(lines[start] ?? "")) return null;

  const rows: string[][] = [];
  let i = start;

  while (i < lines.length) {
    const titleLine = (lines[i] ?? "").trim();
    if (!isProgrammeCardTitle(titleLine)) break;
    const title = titleLine.match(BOLD_ONLY)?.[1]?.trim() ?? titleLine;
    i += 1;
    const body: string[] = [];
    while (i < lines.length && !isBlank(lines[i] ?? "")) {
      const line = lines[i] ?? "";
      if (bulletText(line) != null) return null;
      if (line.trim().startsWith("#")) return null;
      if (isProgrammeCardTitle(line)) break;
      body.push(line.trim());
      i += 1;
    }
    if (body.length === 0) return null;
    rows.push([title, body.join(" ")]);
    i = nextNonBlank(lines, i);
  }

  if (rows.length < MIN_ROWS) return null;
  return { rows, end: i };
}

function collectGfmTable(
  lines: string[],
  start: number,
): { table: EventDetectedTable; end: number } | null {
  if (!isGfmLine(lines[start] ?? "")) return null;
  let i = start;
  const block: string[] = [];
  while (i < lines.length && isGfmLine(lines[i] ?? "") && !isBlank(lines[i] ?? "")) {
    block.push(lines[i] ?? "");
    i += 1;
  }
  const text = block.join("\n");
  if (!isMarkdownTableBlock(text)) return null;
  const parsed = parseMarkdownTableBlock(text);
  if (parsed.headers.length === 0 || parsed.rows.length === 0) return null;
  return {
    table: { kind: "gfm", headers: parsed.headers, rows: parsed.rows },
    end: i,
  };
}

function flushProse(
  segments: EventDescriptionSegment[],
  proseLines: string[],
): void {
  const markdown = proseLines.join("\n").replace(/^\n+|\n+$/g, "");
  if (markdown.trim()) segments.push({ type: "prose", markdown });
  proseLines.length = 0;
}

/** Split event markdown into prose and detected tables. */
export function splitEventDescription(
  markdown: string,
): EventDescriptionSegment[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const segments: EventDescriptionSegment[] = [];
  const proseLines: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const gfm = collectGfmTable(lines, i);
    if (gfm) {
      flushProse(segments, proseLines);
      segments.push({ type: "table", table: gfm.table });
      i = gfm.end;
      continue;
    }

    const bullets = collectBulletRun(lines, i);
    if (bullets) {
      const table = classifyBulletRun(bullets.items);
      if (table) {
        flushProse(segments, proseLines);
        segments.push({ type: "table", table });
        i = bullets.end;
        continue;
      }
      for (let j = i; j < bullets.end; j += 1) proseLines.push(lines[j] ?? "");
      i = bullets.end;
      continue;
    }

    const venues = collectVenueDayParagraphs(lines, i);
    if (venues) {
      flushProse(segments, proseLines);
      segments.push({ type: "table", table: venueDayTable(venues.items) });
      i = venues.end;
      continue;
    }

    const cards = collectProgrammeCards(lines, i);
    if (cards) {
      flushProse(segments, proseLines);
      segments.push({
        type: "table",
        table: {
          kind: "programme-cards",
          headers: ["When", "Programme"],
          rows: cards.rows,
        },
      });
      i = cards.end;
      continue;
    }

    proseLines.push(lines[i] ?? "");
    i += 1;
  }

  flushProse(segments, proseLines);
  return segments;
}

export function eventHeadingMentionsIstDate(
  heading: string,
  isoDate: string,
): boolean {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return false;
  const date = new Date(Date.UTC(year, month - 1, day, 6, 30));
  const long = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    timeZone: "Asia/Kolkata",
  }).format(date);
  const short = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
  const hay = heading.toLowerCase();
  return (
    hay.includes(long.toLowerCase()) ||
    hay.includes(short.toLowerCase()) ||
    hay.includes(`${day} ${long.split(" ")[1]?.toLowerCase() ?? ""}`)
  );
}

export function todayIsoInKolkata(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
