'use client'

import Image from "next/image";
import Link from "next/link";
import Carousel from "../components/Carousel";
import ProjectReel from "../components/ProjectReel";

const expertiseAreas = [
  "Conceptual Design",
  "Drafting",
  "Interior Design",
  "3D Visualization",
];

export default function Home() {
  return (
    <div className="flex flex-col pb-20">
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden px-6 py-12 text-(--white) md:px-16 md:py-20">
        <Carousel />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 items-center">
          <div className="items-center">
           
            <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-7xl">
              <span className="text-(--primary-green)">Think Different.</span>{" "}
              <span className="text-(--primary-blue)">Think Creative.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
              ROVEB designs spaces that feel clear, lasting, and deeply connected to the people who use them.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="px-8 py-3 text-center border border-(--primary-green) font-medium transition hover:bg-(--primary-green) hover:text-black"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 text-center border border-(--primary-blue) font-medium transition hover:bg-(--primary-blue) hover:text-black"
            >
              Work With Us
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-(--primary-black) px-6 py-16 text-(--white) md:px-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-6xl text-2xl font-bold md:text-5xl">
            DESIGNING ARCHITECTURE THAT CREATES LASTING IMPACT.
          </h2>
          <p className="mt-4 max-w-4xl text-md text-neutral-300 md:text-lg">
            At ROVEB, we share a singular goal: creating buildings that transform communities and enhance the lives of the people who use them every day. Whether providing critical services or expanding the frontiers of knowledge, our work is designed to leave a legacy.
          </p>
        </div>
      </section>

      <section className="text-white">
        <div className="relative min-h-[720px] border-white/10">
          <Image
            src="/collage.png"
            alt="background collage of projects"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-20 mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:px-14">
            <div className="mt-4 text-center">
              <h2 className="text-3xl font-bold uppercase md:text-5xl">
                Our Core <span className="text-(--primary-green)">Expertise</span>
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/80 md:text-base">
                Our approach integrates multiple essential roles to bring your vision to life.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {expertiseAreas.map((area) => (
                <article
                  key={area}
                  className="min-h-32 rounded-md border border-(--primary-green)/45 bg-white/10 p-6 backdrop-blur-[2px] transition duration-300 hover:bg-white/15"
                >
                  <h3 className="text-2xl font-semibold leading-tight md:text-3xl">
                    {area}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-6 py-18 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-semibold md:text-4xl">
            Spaces designed to last, inspire, and connect
          </h2>

          <ProjectReel />

          <div className="mt-10 flex justify-end">
            <Link
              href="/projects"
              className="border border-(--primary-green) px-4 py-2 text-sm font-medium transition hover:bg-(--primary-green) hover:text-black"
            >
              View all projects
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl uppercase text-white md:text-3xl">
              Explore Our <span className="text-(--primary-blue)">Partners</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 text-white md:grid-cols-2">
            <div className="min-h-52 border border-(--primary-blue) bg-white/[0.02] p-8 text-2xl">
              Rovebuild
            </div>
            <div className="min-h-52 border border-(--primary-blue) bg-white/[0.02] p-8 text-2xl">
              Roveblur
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-6 py-16 md:px-16 md:py-24">
        <Image
          src="/banner.png"
          alt="banner image for call to action"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 text-white md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              Start your project
            </p>
            <h2 className="mt-3 text-3xl font-bold uppercase md:text-5xl">
              Start Your Project Today
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center justify-center border border-(--primary-blue) px-6 py-4 text-sm uppercase tracking-[0.28em] text-(--primary-blue) transition hover:bg-(--primary-blue) hover:text-black"
          >
            Contact ROVEB
          </Link>
        </div>
      </section>
    </div>
  );
}
