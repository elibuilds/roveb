'use client'

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 text-zinc-200 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 md:px-3">
        <Link href="/" className="font-bold tracking-tighter" onClick={() => setIsOpen(false)}>
          <Image
            src="/roveb.svg"
            alt="Roveb Logo"
            width={130}
            height={100}
          />
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden border border-(--primary-green) px-4 py-2 text-sm font-medium text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black md:inline-flex"
        >
          Get Started
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[11px] uppercase tracking-[0.2em] md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-black px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.24em] text-white/80 transition hover:border-(--primary-green) hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center border border-(--primary-green) px-4 py-3 text-sm uppercase tracking-[0.24em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
              onClick={() => setIsOpen(false)}
            >
              Start A Project
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
