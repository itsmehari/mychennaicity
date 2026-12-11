"use client";

import {
  useEffect,
  useId,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";

type PanelId = "group" | "resume";

/**
 * Right-edge peek for the job-page WhatsApp group and résumé offer.
 * A fine pointer opens a tab on hover or focus. A tap pins it until
 * another tap, Escape, or a press outside.
 */
export function JobDetailSidePeek({
  group,
  resume,
}: {
  group?: ReactNode;
  resume?: ReactNode;
}) {
  const [hover, setHover] = useState<PanelId | null>(null);
  const [pinned, setPinned] = useState<PanelId | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const rootId = useId();

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setFinePointer(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const open = pinned ?? (finePointer ? hover : null);

  useEffect(() => {
    if (!pinned) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      const root = document.getElementById(rootId);
      if (
        root &&
        event.target instanceof Node &&
        !root.contains(event.target)
      ) {
        setPinned(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [pinned, rootId]);

  const tabs: { id: PanelId; label: string; tone: "wa" | "resume" }[] = [];
  if (group) tabs.push({ id: "group", label: "Jobs group", tone: "wa" });
  if (resume) tabs.push({ id: "resume", label: "Resume ₹49", tone: "resume" });
  if (tabs.length === 0) return null;

  function show(id: PanelId) {
    if (finePointer) setHover(id);
  }

  function toggle(id: PanelId) {
    setPinned((current) => (current === id ? null : id));
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setHover(null);
    }
  }

  return (
    <aside
      id={rootId}
      className="job-side-peek"
      data-open={open ?? "closed"}
      aria-label="Jobs group and resume help"
      onMouseLeave={() => {
        if (finePointer) setHover(null);
      }}
      onBlur={onBlur}
    >
      <div className="job-side-peek__panels">
        {group ? (
          <div className="job-side-peek__panel" hidden={open !== "group"}>
            {group}
          </div>
        ) : null}
        {resume ? (
          <div className="job-side-peek__panel" hidden={open !== "resume"}>
            {resume}
          </div>
        ) : null}
      </div>
      <div className="job-side-peek__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`job-side-peek__tab job-side-peek__tab--${tab.tone}`}
            aria-expanded={open === tab.id}
            onMouseEnter={() => show(tab.id)}
            onFocus={() => show(tab.id)}
            onClick={() => toggle(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
