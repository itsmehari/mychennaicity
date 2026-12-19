import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

/** Inline markdown for a detected event-table cell. */
export function EventCellMarkdown({ content }: { content: string }) {
  if (!content.trim()) return null;

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      urlTransform={(url) =>
        /^tel:/i.test(url) ? url : defaultUrlTransform(url)
      }
      components={{
        p: ({ children }) => <>{children}</>,
        strong: ({ children }) => (
          <strong className="font-semibold text-[var(--foreground)]">
            {children}
          </strong>
        ),
        em: ({ children }) => <em>{children}</em>,
        a: ({ href, children }) => {
          const external = href?.startsWith("http");
          return (
            <a
              href={href}
              className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {children}
            </a>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
