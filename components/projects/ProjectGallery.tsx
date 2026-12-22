'use client'

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "../ScrollReveal";
import { ArrowIcon } from "../ui/Button";
import type { ProjectImage } from "../../lib/projects";

export type GalleryGroup = { title?: string; images: ProjectImage[] };

const SWIPE_PX = 50;

const controlClass =
  "inline-flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-green hover:text-green";

/** The first image runs full width, the rest pair up; one left over runs full width too. */
function isFullWidth(index: number, total: number) {
  return index === 0 || (index === total - 1 && total % 2 === 0);
}

export default function ProjectGallery({ groups }: { groups: GalleryGroup[] }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // One flat list, so the viewer can step through every image on the page.
  const all = groups.flatMap((group) =>
    group.images.map((image) => ({ ...image, group: group.title }))
  );
  const starts = groups.map((_, i) =>
    groups.slice(0, i).reduce((sum, group) => sum + group.images.length, 0)
  );

  const isOpen = openIndex !== null;
  const current = isOpen ? all[openIndex] : null;

  const open = (index: number) => {
    setOpenIndex(index);
    dialogRef.current?.showModal();
  };
  const step = (by: number) =>
    setOpenIndex((index) => (index === null ? null : (index + by + all.length) % all.length));

  // Stop the page scrolling behind the viewer.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <section aria-label="Project images" className="px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto flex max-w-8xl flex-col gap-20 md:gap-28">
        {groups.map((group, groupIndex) => (
          <div key={group.title ?? "images"}>
            {group.title ? (
              <h2 className="mb-8 text-display-sm font-medium md:mb-10">{group.title}</h2>
            ) : null}
            <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
              {group.images.map((image, imageIndex) => {
                const full = isFullWidth(imageIndex, group.images.length);
                return (
                  <li key={image.src} className={full ? "md:col-span-2" : ""}>
                    <ScrollReveal amount={0.1}>
                      <button
                        type="button"
                        onClick={() => open(starts[groupIndex] + imageIndex)}
                        aria-label={`View full screen: ${image.alt}`}
                        className={`group relative block w-full cursor-zoom-in overflow-hidden bg-surface ${
                          full ? "aspect-3/2 md:aspect-video" : "aspect-3/2"
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt=""
                          fill
                          sizes={full ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                        />
                      </button>
                    </ScrollReveal>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const moved = event.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white"
      >
        {current && openIndex !== null ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
              <p className="text-sm text-white/70" aria-live="polite">
                <span className="font-mono tabular-nums text-white">
                  {openIndex + 1} / {all.length}
                </span>
                {current.group ? <span className="ml-4">{current.group}</span> : null}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close image viewer"
                className={controlClass}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                  <path d="m3.5 3.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="relative min-h-0 flex-1">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                loading="eager"
                // Full screen shows the original file at full resolution.
                unoptimized
                className="object-contain"
              />
            </div>

            <div className="flex justify-center gap-3 px-4 py-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={controlClass}>
                <ArrowIcon className="size-4 rotate-180" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className={controlClass}>
                <ArrowIcon />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
