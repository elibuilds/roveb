'use client'

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import ScrollReveal from "../ScrollReveal";
import Button from "../ui/Button";

export default function Intro() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="intro-title" className="px-6 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-8xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <p className="eyebrow text-green">About us</p>
          <p className="eyebrow text-white/50">Est. 2017</p>
        </div>

        <ScrollReveal>
          <h2 id="intro-title" className="mt-14 max-w-6xl text-display font-medium md:mt-20">
            <span className="relative mr-[0.3em] ml-[0.15em] inline-block">
              <span className="relative z-10">Design</span>
              <motion.svg
                className="hand-drawn-circle pointer-events-none absolute -inset-x-[18%] -inset-y-[30%] h-[160%] w-[136%]"
                viewBox="0 0 370 120"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.ellipse
                  cx="185"
                  cy="60"
                  rx="160"
                  ry="50"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0, rotate: -4 }}
                  whileInView={{ pathLength: 1, opacity: 1, rotate: -4 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 1.1, ease: "easeOut", delay: 0.4 }}
                />
              </motion.svg>
            </span>
            that creates <span className="accent text-green">lasting impact.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-20">
          <ScrollReveal>
            <figure>
              <div className="relative aspect-4/5 w-full max-w-md overflow-hidden bg-surface">
                <Image
                  src="/profile.png"
                  alt="Kingdom Gbevor, ROVEB"
                  fill
                  sizes="(max-width: 768px) 100vw, 28rem"
                  className="object-cover"
                />
              </div>
              <figcaption className="eyebrow mt-4 text-white/55">
                Kingdom Gbevor · Design Technologist
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="flex flex-col justify-center">
            <p className="text-2xl leading-snug text-white md:text-3xl md:leading-snug">
              At ROVEB, we share a singular goal: creating buildings that transform
              communities and enhance the lives of the people who use them every day.
            </p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60">
              Whether providing critical services or expanding the frontiers of
              knowledge, our work is designed to leave a legacy. Our design, technical
              systems, planning and documentation work together as one unified team.
            </p>
            <div className="mt-10">
              <Button href="/about" variant="outline" arrow>
                Discover the studio
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
