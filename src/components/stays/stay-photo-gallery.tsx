"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function StayPhotoGallery({
  photos,
}: {
  photos: { src: string; alt: string }[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const preview = photos.slice(0, 5);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") {
        setOpen((current) => (current === null ? 0 : (current + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setOpen((current) =>
          current === null ? 0 : (current - 1 + photos.length) % photos.length,
        );
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, photos.length]);

  if (photos.length === 0) return null;

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:grid-rows-2">
        {preview.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(index)}
            className={
              index === 0
                ? "relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:aspect-auto sm:min-h-[280px]"
                : "relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:aspect-auto sm:min-h-0"
            }
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={index === 0 ? "(max-width: 640px) 100vw, 60vw" : "(max-width: 640px) 50vw, 20vw"}
              className="object-cover"
              priority={index === 0}
            />
            {index === preview.length - 1 && photos.length > preview.length ? (
              <span className="absolute inset-x-3 bottom-3 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white">
                View all {photos.length} photos
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="mt-3 text-sm font-semibold text-[var(--accent)] underline"
      >
        View all photos
      </button>

      {open !== null ? (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-black/90"
          role="dialog"
          aria-modal="true"
          aria-label="Photos"
        >
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <p className="text-sm">
              {open + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="rounded-full px-3 py-1.5 text-sm font-semibold"
            >
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              src={photos[open]!.src}
              alt={photos[open]!.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <p className="px-4 py-3 text-center text-sm text-white">{photos[open]!.alt}</p>
          {photos.length > 1 ? (
            <div className="flex justify-center gap-3 px-4 pb-6">
              <button
                type="button"
                className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white"
                onClick={() =>
                  setOpen((current) =>
                    current === null ? 0 : (current - 1 + photos.length) % photos.length,
                  )
                }
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white"
                onClick={() =>
                  setOpen((current) => (current === null ? 0 : (current + 1) % photos.length))
                }
              >
                Next
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
