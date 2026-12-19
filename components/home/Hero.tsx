'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import Button from "../ui/Button";

const SLIDE_MS = 5500;

const slides = [
  { src: "/projects/prampram/IRR.1A.jpg", project: "Prampram Residence", place: "Greater Accra" },
  { src: "/projects/ngleshie/ED 1A.jpg", project: "Ngleshie-Amanfro Residence", place: "Greater Accra" },
  { src: "/projects/atobiase/APARTMENT/BGA 1A.jpg", project: "Atobiase Apartment", place: "Ashanti Region" },
  { src: "/projects/amamoma/ID 3A.jpg", project: "Ama Moma Residence", place: "Central Region" },
  { src: "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 4.jpg", project: "Cape Coast Hospital Housing", place: "Central Region" },
  { src: "/projects/herman/TWO STOREY/01.jpg", project: "Herman Residence", place: "Ashanti Region" },
  { src: "/projects/ngleshie/ED 3A.jpg", project: "Ngleshie-Amanfro Residence", place: "Greater Accra" },
  { src: "/projects/herman/SINGLE STOREY/View.2.jpg", project: "Herman Residence", place: "Ashanti Region" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  // null until the visitor presses play/pause; by default it plays unless
  // they've asked their system for reduced motion.
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  // Images are mounted one slide ahead of when they're shown, so the page
  // only downloads the first render up front.
  const [loadedUpTo, setLoadedUpTo] = useState(1);
  const playing = userPlaying ?? !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = (index + 1) % slides.length;
      setIndex(next);
      setLoadedUpTo((current) => Math.max(current, Math.min(next + 1, slides.length - 1)));
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  const current = slides[index];

  return (
    <section
      aria-label="Introduction"
      className="relative isolate -mt-[4.75rem] flex min-h-svh items-end overflow-hidden px-6 pb-10 pt-32 text-white md:px-16 md:pb-14"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {i <= loadedUpTo ? (
              <Image
                src={slide.src}
                alt=""
                fill
                sizes="100vw"
                className={`object-cover ${
                  i === index ? "motion-safe:animate-[hero-zoom_7s_ease-out_forwards]" : ""
                }`}
                {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : {})}
              />
            ) : null}
          </div>
        ))}
        {/* One overlay: dark at the top for the navbar, darker at the bottom for the text. */}
        <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/15 to-black/85" />
      </div>

      <div className="mx-auto grid w-full max-w-8xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-5xl">
          <p className="eyebrow text-white/85">Building &amp; interior design studio</p>
          <h1 className="mt-6 text-display-xl font-medium">
            Spaces designed to{" "}
            <span className="accent text-green">last, inspire &amp; connect.</span>
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/projects">Explore projects</Button>
            <Button href="/contact" variant="outline">
              Start a project
            </Button>
          </div>
        </div>

        {/* Slide counter, progress and caption, as on the reference sites. */}
        <div className="flex w-full flex-col gap-3 md:w-72">
          <div className="flex items-center gap-4">
            <span className="eyebrow tabular-nums text-white">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <span className="relative h-px flex-1 overflow-hidden bg-white/25">
              <span
                key={`${index}-${playing}`}
                className="absolute inset-y-0 left-0 bg-green"
                style={
                  playing
                    ? { animation: `hero-progress ${SLIDE_MS}ms linear forwards` }
                    : { width: "100%" }
                }
              />
            </span>
            <button
              type="button"
              onClick={() => setUserPlaying(!playing)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              {!playing ? (
                <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                  <path d="M3 2v8l7-4z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                  <path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-sm text-white/70">
            {current.project} <span className="text-white/40">· {current.place}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
