import { EventCellMarkdown } from "@/components/events/event-cell-markdown";
import type { EventDetectedTable } from "@/lib/events/detect-event-tables";

export function EventDetectedTableView({
  table,
  today = false,
}: {
  table: EventDetectedTable;
  today?: boolean;
}) {
  const colCount = table.headers.length;

  return (
    <div
      className={`mcc-event-detected-table${today ? " mcc-event-detected-table--today" : ""}`}
    >
      {today ? (
        <p className="mcc-event-detected-table__today">Today</p>
      ) : null}
      <table className="mcc-event-detected-table__grid">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${row[0] ?? "row"}-${rowIndex}`}>
              {table.headers.map((header, colIndex) => {
                const cell = row[colIndex] ?? "";
                const isKey = colIndex === 0;
                const isTag = colCount >= 3 && colIndex === colCount - 1;
                return (
                  <td
                    key={`${header}-${colIndex}`}
                    data-label={header}
                    className={
                      isKey
                        ? "mcc-event-detected-table__key"
                        : isTag
                          ? "mcc-event-detected-table__tag"
                          : "mcc-event-detected-table__value"
                    }
                  >
                    {isTag && cell ? (
                      <span className="mcc-event-detected-table__chip">
                        <EventCellMarkdown content={cell} />
                      </span>
                    ) : (
                      <EventCellMarkdown content={cell} />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
