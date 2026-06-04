'use client'

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MdOutlineMenu, MdOutlineClose } from "react-icons/md";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const partnerLinks = [
  { href: "/partners/rovebuild", label: "ROVEBUILD" },
  { href: "/partners/roveblur", label: "ROVEBLUR" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPartnersOpen, setIsPartnersOpen] = useState(false);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setIsPartnersOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const closeMenus = () => {
    setIsOpen(false);
    setIsPartnersOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 text-zinc-200 backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 md:px-3">
        <Link href="/" className="font-semibold tracking-tighter" onClick={closeMenus}>
          <Image
            src="/roveb.svg"
            alt="Roveb Logo"
            width={130}
            height={100}
            loading="eager"
          />
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 transition hover:text-white"
              aria-expanded={isPartnersOpen}
              aria-haspopup="menu"
              onClick={() => setIsPartnersOpen((current) => !current)}
            >
              Partners
            </button>

            {isPartnersOpen ? (
              <div className="absolute left-0 top-full mt-3 min-w-52 border border-white/10 bg-black/95 p-2 shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
                {partnerLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block border border-transparent px-4 py-3 text-sm uppercase tracking-[0.24em] text-white/78 transition hover:border-white/10 hover:bg-white/5 hover:text-white"
                    onClick={closeMenus}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <Link
          href="/contact"
          className="hidden border border-(--primary-green) px-4 py-2 text-sm font-medium text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black md:inline-flex"
          onClick={closeMenus}
        >
          Get Started
        </Link>

        <button
          type="button"
          className=" inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[11px] uppercase tracking-[0.2em] md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          <p className="text-white text-2xl">{isOpen ? <MdOutlineClose /> : <MdOutlineMenu />}</p>  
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
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            ))}

            <div className="border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                className="flex w-full items-center justify-between px-4 py-3 text-sm uppercase tracking-[0.24em] text-white/80 transition hover:text-white"
                aria-expanded={isPartnersOpen}
                aria-haspopup="menu"
                onClick={() => setIsPartnersOpen((current) => !current)}
              >
                <span>Partners</span>
                
              </button>

              {isPartnersOpen ? (
                <div className="border-t border-white/10 p-2">
                  {partnerLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.24em] text-white/70 transition hover:border-(--primary-blue) hover:text-white"
                      onClick={closeMenus}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center border border-(--primary-green) px-4 py-3 text-sm uppercase tracking-[0.24em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
              onClick={closeMenus}
            >
              Start A Project
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
