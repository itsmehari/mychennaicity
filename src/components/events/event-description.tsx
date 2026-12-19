import { ArticleProse } from "@/components/news/article-prose";
import { EventDetectedTableView } from "@/components/events/event-detected-table";
import {
  eventHeadingMentionsIstDate,
  splitEventDescription,
  todayIsoInKolkata,
} from "@/lib/events/detect-event-tables";

function proseMentionsToday(markdown: string, isoDate: string): boolean {
  return markdown
    .replace(/\r\n/g, "\n")
    .split("\n")
    .some((line) => eventHeadingMentionsIstDate(line, isoDate));
}

export function EventDescription({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const segments = splitEventDescription(content);
  const today = todayIsoInKolkata();
  let previousProse = "";

  return (
    <div className={["mcc-event-description", className].filter(Boolean).join(" ")}>
      {segments.map((segment, index) => {
        if (segment.type === "prose") {
          previousProse = segment.markdown;
          return (
            <ArticleProse
              key={`prose-${index}`}
              content={segment.markdown}
              className={index === 0 ? undefined : "mt-6"}
            />
          );
        }

        const isToday = previousProse
          ? proseMentionsToday(previousProse, today)
          : false;

        return (
          <EventDetectedTableView
            key={`table-${index}`}
            table={segment.table}
            today={isToday}
          />
        );
      })}
    </div>
  );
}
